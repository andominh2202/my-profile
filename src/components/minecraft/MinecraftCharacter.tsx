import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface MinecraftCharacterProps {
  skinUrl: string;
  capeUrl: string;
  side?: 'left' | 'right';
}

function mapBoxUV(
  geom: THREE.BoxGeometry,
  u: number,
  v: number,
  w: number,
  h: number,
  d: number,
  texW: number,
  texH: number
) {
  const toUV = (x: number, y: number, bw: number, bh: number): [number, number, number, number] => [
    x / texW,
    1 - (y + bh) / texH,
    (x + bw) / texW,
    1 - y / texH
  ];

  const faces = [
    toUV(u + d + w, v + d, d, h),
    toUV(u, v + d, d, h),
    toUV(u + d, v, w, d),
    toUV(u + d + w, v, w, d),
    toUV(u + d, v + d, w, h),
    toUV(u + d + w + d, v + d, w, h)
  ];

  const uvAttr = geom.attributes.uv as THREE.BufferAttribute;
  faces.forEach(([u0, v0, u1, v1], faceIdx) => {
    const base = faceIdx * 4;
    uvAttr.setXY(base + 0, u0, v1);
    uvAttr.setXY(base + 1, u1, v1);
    uvAttr.setXY(base + 2, u0, v0);
    uvAttr.setXY(base + 3, u1, v0);
  });
  uvAttr.needsUpdate = true;
}

function makePart(
  w: number,
  h: number,
  d: number,
  u: number,
  v: number,
  texW: number,
  texH: number,
  mat: THREE.Material,
  inflate = 0
) {
  const geom = new THREE.BoxGeometry(w + inflate * 2, h + inflate * 2, d + inflate * 2);
  mapBoxUV(geom, u, v, w, h, d, texW, texH);
  return new THREE.Mesh(geom, mat);
}

export function MinecraftCharacter({ skinUrl, capeUrl, side = 'right' }: MinecraftCharacterProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const width = host.clientWidth || 240;
    const height = host.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 1.3, 4.1);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    const dir = new THREE.DirectionalLight(0xffffff, 0.9);
    dir.position.set(3, 5, 4);
    scene.add(ambient, dir);

    const loader = new THREE.TextureLoader();
    const skinTex = loader.load(skinUrl);
    skinTex.magFilter = THREE.NearestFilter;
    skinTex.minFilter = THREE.NearestFilter;
    skinTex.colorSpace = THREE.SRGBColorSpace;

    const capeTex = loader.load(capeUrl);
    capeTex.magFilter = THREE.NearestFilter;
    capeTex.minFilter = THREE.NearestFilter;
    capeTex.colorSpace = THREE.SRGBColorSpace;

    const skinMat = new THREE.MeshStandardMaterial({
      map: skinTex,
      roughness: 0.85,
      metalness: 0.05,
      alphaTest: 0.1,
      transparent: true
    });
    const overlayMat = new THREE.MeshStandardMaterial({
      map: skinTex,
      roughness: 0.85,
      metalness: 0.05,
      alphaTest: 0.1,
      transparent: true,
      side: THREE.DoubleSide
    });
    const capeMat = new THREE.MeshStandardMaterial({
      map: capeTex,
      roughness: 0.8,
      metalness: 0.05
    });

    const scale = 0.072;
    const root = new THREE.Group();
    root.scale.setScalar(scale);
    root.position.y = 0.35;
    scene.add(root);

    const head = makePart(8, 8, 8, 0, 0, 64, 64, skinMat);
    head.position.set(0, 12, 0);
    const hat = makePart(8, 8, 8, 32, 0, 64, 64, overlayMat, 0.35);
    head.add(hat);
    root.add(head);

    const body = makePart(8, 12, 4, 16, 16, 64, 64, skinMat);
    body.position.set(0, 2, 0);
    const jacket = makePart(8, 12, 4, 16, 32, 64, 64, overlayMat, 0.25);
    body.add(jacket);
    root.add(body);

    // Right arm (-x)
    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(-6, 7, 0);
    const rightArm = makePart(4, 12, 4, 40, 16, 64, 64, skinMat);
    rightArm.position.set(0, -5, 0);
    rightArmPivot.add(rightArm);
    root.add(rightArmPivot);

    // Left arm (+x)
    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(6, 7, 0);
    const leftArm = makePart(4, 12, 4, 32, 48, 64, 64, skinMat);
    leftArm.position.set(0, -5, 0);
    leftArmPivot.add(leftArm);
    root.add(leftArmPivot);

    const rightLeg = makePart(4, 12, 4, 0, 16, 64, 64, skinMat);
    rightLeg.position.set(-2, -10, 0);
    const leftLeg = makePart(4, 12, 4, 16, 48, 64, 64, skinMat);
    leftLeg.position.set(2, -10, 0);
    root.add(rightLeg, leftLeg);

    const capePivot = new THREE.Group();
    capePivot.position.set(0, 7.5, -2.3);
    const cape = makePart(10, 16, 1, 0, 0, 64, 32, capeMat);
    cape.position.set(0, -8, -0.5);
    capePivot.add(cape);
    capePivot.rotation.x = 0.14;
    root.add(capePivot);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startTime = performance.now();

    // Face slightly inward toward screen center and show both skin & cape
    const baseYaw = side === 'left' ? 0.55 : -0.55;
    root.rotation.y = baseYaw;

    // Raise the arm on the side peeking into the screen
    if (side === 'left') {
      leftArmPivot.rotation.z = 2.4;
      rightArmPivot.rotation.z = -0.1;
    } else {
      rightArmPivot.rotation.z = -2.4;
      leftArmPivot.rotation.z = 0.1;
    }

    const renderFrame = () => {
      if (!reducedMotion) {
        const elapsed = (performance.now() - startTime) / 1000;
        // ~2.5 waves over 3.2s
        const wave = Math.sin(elapsed * 5.2) * 0.42;
        if (side === 'left') {
          leftArmPivot.rotation.z = 2.4 + wave;
          leftArmPivot.rotation.x = Math.cos(elapsed * 3.5) * 0.12;
        } else {
          rightArmPivot.rotation.z = -2.4 - wave;
          rightArmPivot.rotation.x = Math.cos(elapsed * 3.5) * 0.12;
        }
        head.rotation.y = Math.sin(elapsed * 2.2) * 0.16;
        capePivot.rotation.x = 0.16 + Math.sin(elapsed * 3.5) * 0.05;
        root.rotation.y = baseYaw + Math.sin(elapsed * 1.6) * 0.35;
        rafId = window.requestAnimationFrame(renderFrame);
      }
      renderer.render(scene, camera);
    };

    renderFrame();

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 240;
      const h = host.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
      renderer.dispose();
      skinTex.dispose();
      capeTex.dispose();
      skinMat.dispose();
      overlayMat.dispose();
      capeMat.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [skinUrl, capeUrl, side]);

  return <div ref={hostRef} className="mc-stage" aria-label="Nhân vật Minecraft 3D Nopaniaa26M đang vẫy chào" />;
}
