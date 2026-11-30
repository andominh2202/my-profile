import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface MinecraftCharacterProps {
  skinUrl: string;
  capeUrl: string;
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

  // Three.js BoxGeometry face order: +x (left), -x (right), +y (top), -y (bottom), +z (front), -z (back)
  const faces = [
    toUV(u + d + w, v + d, d, h),     // +x
    toUV(u, v + d, d, h),             // -x
    toUV(u + d, v, w, d),             // +y
    toUV(u + d + w, v, w, d),         // -y
    toUV(u + d, v + d, w, h),         // +z (front)
    toUV(u + d + w + d, v + d, w, h)  // -z (back)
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

export function MinecraftCharacter({ skinUrl, capeUrl }: MinecraftCharacterProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const width = host.clientWidth || 160;
    const height = host.clientHeight || 200;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 5.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.45);
    const dir = new THREE.DirectionalLight(0xffffff, 0.85);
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

    const scale = 0.062;
    const root = new THREE.Group();
    root.scale.setScalar(scale);
    root.position.y = 0.35;
    scene.add(root);

    // Head + Hat layer
    const head = makePart(8, 8, 8, 0, 0, 64, 64, skinMat);
    head.position.set(0, 12, 0);
    const hat = makePart(8, 8, 8, 32, 0, 64, 64, overlayMat, 0.35);
    head.add(hat);
    root.add(head);

    // Body + Jacket
    const body = makePart(8, 12, 4, 16, 16, 64, 64, skinMat);
    body.position.set(0, 2, 0);
    const jacket = makePart(8, 12, 4, 16, 32, 64, 64, overlayMat, 0.25);
    body.add(jacket);
    root.add(body);

    // Right arm (waving arm) with pivot at shoulder
    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(-6, 7, 0);
    const rightArm = makePart(4, 12, 4, 40, 16, 64, 64, skinMat);
    rightArm.position.set(0, -5, 0);
    rightArmPivot.add(rightArm);
    root.add(rightArmPivot);

    // Left arm
    const leftArm = makePart(4, 12, 4, 32, 48, 64, 64, skinMat);
    leftArm.position.set(6, 2, 0);
    root.add(leftArm);

    // Legs
    const rightLeg = makePart(4, 12, 4, 0, 16, 64, 64, skinMat);
    rightLeg.position.set(-2, -10, 0);
    const leftLeg = makePart(4, 12, 4, 16, 48, 64, 64, skinMat);
    leftLeg.position.set(2, -10, 0);
    root.add(rightLeg, leftLeg);

    // Cape behind back
    const capePivot = new THREE.Group();
    capePivot.position.set(0, 7.5, -2.3);
    const cape = makePart(10, 16, 1, 0, 0, 64, 32, capeMat);
    cape.position.set(0, -8, -0.5);
    capePivot.add(cape);
    capePivot.rotation.x = 0.14;
    root.add(capePivot);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let t = 0;

    // Default welcoming pose: slightly angled so both skin and cape are visible
    root.rotation.y = -0.55;
    rightArmPivot.rotation.z = -2.45;

    const renderFrame = () => {
      if (!reducedMotion) {
        t += 0.04;
        // Gentle wave + slow showcase sway showing skin & cape
        rightArmPivot.rotation.z = -2.45 + Math.sin(t * 2.2) * 0.35;
        rightArmPivot.rotation.x = Math.cos(t * 1.4) * 0.12;
        head.rotation.y = Math.sin(t * 0.8) * 0.14;
        capePivot.rotation.x = 0.16 + Math.sin(t * 1.5) * 0.05;
        root.rotation.y = -0.55 + Math.sin(t * 0.55) * 0.7;
        rafId = window.requestAnimationFrame(renderFrame);
      }
      renderer.render(scene, camera);
    };

    renderFrame();

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 160;
      const h = host.clientHeight || 200;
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
  }, [skinUrl, capeUrl]);

  return <div ref={hostRef} className="mc-stage" aria-label="Nhân vật Minecraft 3D Nopaniaa26M đang vẫy chào" />;
}
