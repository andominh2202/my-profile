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

    const width = host.clientWidth || 320;
    const height = host.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 4.6);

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

    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(-6, 7, 0);
    const rightArm = makePart(4, 12, 4, 40, 16, 64, 64, skinMat);
    rightArm.position.set(0, -5, 0);
    rightArmPivot.add(rightArm);
    root.add(rightArmPivot);

    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(6, 7, 0);
    const leftArm = makePart(4, 12, 4, 32, 48, 64, 64, skinMat);
    leftArm.position.set(0, -5, 0);
    leftArmPivot.add(leftArm);
    root.add(leftArmPivot);

    const rightLegPivot = new THREE.Group();
    rightLegPivot.position.set(-2, -4, 0);
    const rightLeg = makePart(4, 12, 4, 0, 16, 64, 64, skinMat);
    rightLeg.position.set(0, -6, 0);
    rightLegPivot.add(rightLeg);
    root.add(rightLegPivot);

    const leftLegPivot = new THREE.Group();
    leftLegPivot.position.set(2, -4, 0);
    const leftLeg = makePart(4, 12, 4, 16, 48, 64, 64, skinMat);
    leftLeg.position.set(0, -6, 0);
    leftLegPivot.add(leftLeg);
    root.add(leftLegPivot);

    const capePivot = new THREE.Group();
    capePivot.position.set(0, 7.5, -2.3);
    const cape = makePart(10, 16, 1, 0, 0, 64, 32, capeMat);
    cape.position.set(0, -8, -0.5);
    capePivot.add(cape);
    capePivot.rotation.x = 0.14;
    root.add(capePivot);

    // Ender Pearl + Teleport Particles
    const pearlGeom = new THREE.SphereGeometry(0.14, 16, 16);
    const pearlMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      emissive: 0x2dd4bf,
      emissiveIntensity: 0.9,
      roughness: 0.2
    });
    const enderPearl = new THREE.Mesh(pearlGeom, pearlMat);
    enderPearl.visible = false;
    scene.add(enderPearl);

    const particleGeom = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const particleMat = new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.9 });
    const particles: { mesh: THREE.Mesh; vx: number; vy: number; vz: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(particleGeom, particleMat);
      m.visible = false;
      scene.add(m);
      const angle = (i / 14) * Math.PI * 2;
      particles.push({
        mesh: m,
        vx: Math.cos(angle) * (0.8 + (i % 3) * 0.4),
        vy: 0.4 + (i % 4) * 0.35,
        vz: Math.sin(angle) * 0.6
      });
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startTime = performance.now();
    const dirSign = side === 'left' ? 1 : -1;
    const baseYaw = side === 'left' ? 0.55 : -0.55;

    const resetLimbs = () => {
      rightArmPivot.rotation.set(0, 0, -0.08);
      leftArmPivot.rotation.set(0, 0, 0.08);
      rightLegPivot.rotation.set(0, 0, 0);
      leftLegPivot.rotation.set(0, 0, 0);
      root.rotation.x = 0;
    };

    const renderFrame = () => {
      if (reducedMotion) {
        root.rotation.y = baseYaw;
        renderer.render(scene, camera);
        return;
      }

      const t = (performance.now() - startTime) / 1000;
      resetLimbs();

      if (t < 1.4) {
        // Phase 1: Peek out & wave #1
        root.rotation.y = baseYaw;
        const wave = Math.sin(t * 7.5) * 0.4;
        if (side === 'left') leftArmPivot.rotation.z = 2.4 + wave;
        else rightArmPivot.rotation.z = -2.4 - wave;
        head.rotation.y = Math.sin(t * 3) * 0.14;
      } else if (t < 3.0) {
        // Phase 2: Run into the page
        const runT = t - 1.4;
        root.rotation.y = dirSign * 1.15;
        root.rotation.x = 0.08;
        const swing = Math.sin(runT * 13) * 0.75;
        rightArmPivot.rotation.x = swing;
        leftArmPivot.rotation.x = -swing;
        rightLegPivot.rotation.x = -swing;
        leftLegPivot.rotation.x = swing;
        capePivot.rotation.x = 0.35 + Math.abs(Math.sin(runT * 13)) * 0.2;
      } else if (t < 4.3) {
        // Phase 3: Turn back & wave #2
        const waveT = t - 3.0;
        root.rotation.y = baseYaw * 0.5;
        const wave = Math.sin(waveT * 8) * 0.42;
        if (side === 'left') leftArmPivot.rotation.z = 2.4 + wave;
        else rightArmPivot.rotation.z = -2.4 - wave;
        head.rotation.y = Math.sin(waveT * 3.5) * 0.15;
      } else if (t < 5.2) {
        // Phase 4: Throw Ender Pearl
        const throwT = (t - 4.3) / 0.9; // 0..1
        root.rotation.y = baseYaw * 0.4;
        if (side === 'left') leftArmPivot.rotation.x = -2.2 + throwT * 2.4;
        else rightArmPivot.rotation.x = -2.2 + throwT * 2.4;

        enderPearl.visible = true;
        enderPearl.position.set(
          dirSign * (0.25 + throwT * 1.15),
          0.95 + Math.sin(throwT * Math.PI) * 1.15 - throwT * 0.4,
          0.35 + throwT * 0.9
        );
      } else {
        // Phase 5: Ender teleport burst & vanish
        const burstT = Math.min((t - 5.2) / 0.6, 1);
        enderPearl.visible = false;
        const shrink = Math.max(1 - burstT * 1.35, 0.01);
        root.scale.setScalar(scale * shrink);
        root.rotation.y = baseYaw + burstT * 2.5;

        particles.forEach((p) => {
          p.mesh.visible = true;
          p.mesh.position.set(
            p.vx * burstT * 1.1,
            0.5 + p.vy * burstT * 1.1,
            p.vz * burstT * 1.1
          );
          p.mesh.scale.setScalar(Math.max(1 - burstT, 0.05));
        });
      }

      renderer.render(scene, camera);
      if (t < 5.85) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 320;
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
      pearlGeom.dispose();
      pearlMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [skinUrl, capeUrl, side]);

  return <div ref={hostRef} className="mc-stage" aria-label="Nhân vật Minecraft 3D Nopaniaa26M" />;
}
