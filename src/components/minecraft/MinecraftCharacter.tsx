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

    const width = host.clientWidth || 440;
    const height = host.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 5.2);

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
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(particleGeom, particleMat);
      m.visible = false;
      scene.add(m);
      const angle = (i / 16) * Math.PI * 2;
      particles.push({
        mesh: m,
        vx: Math.cos(angle) * (0.9 + (i % 3) * 0.45),
        vy: 0.35 + (i % 4) * 0.35,
        vz: Math.sin(angle) * 0.7
      });
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startTime = performance.now();
    // Side: 'left' enters from -x toward +x & deeper -z; 'right' enters from +x toward -x & deeper -z
    const dirSign = side === 'left' ? 1 : -1;
    const startX = side === 'left' ? -2.9 : 2.9;
    const peekX = side === 'left' ? -1.45 : 1.45;
    const endX = side === 'left' ? 0.55 : -0.55;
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
        root.position.set(peekX, 0.35, 0.4);
        root.rotation.y = baseYaw;
        renderer.render(scene, camera);
        return;
      }

      const t = (performance.now() - startTime) / 1000;
      resetLimbs();

      if (t < 0.45) {
        // Phase 0: Step out from edge in 3D
        const p = t / 0.45;
        root.position.set(THREE.MathUtils.lerp(startX, peekX, p), 0.35, THREE.MathUtils.lerp(0.8, 0.5, p));
        root.rotation.y = baseYaw;
      } else if (t < 1.65) {
        // Phase 1: Wave #1 at edge
        const wT = t - 0.45;
        root.position.set(peekX, 0.35, 0.5);
        root.rotation.y = baseYaw;
        const wave = Math.sin(wT * 7.5) * 0.42;
        if (side === 'left') leftArmPivot.rotation.z = 2.4 + wave;
        else rightArmPivot.rotation.z = -2.4 - wave;
        head.rotation.y = Math.sin(wT * 3) * 0.14;
      } else if (t < 3.25) {
        // Phase 2: Actually run in 3D space (x + z depth + bounce)
        const p = (t - 1.65) / 1.6;
        const runT = t - 1.65;
        const bounce = Math.abs(Math.sin(runT * 13)) * 0.12;
        root.position.set(
          THREE.MathUtils.lerp(peekX, endX, p),
          0.35 + bounce,
          THREE.MathUtils.lerp(0.5, -1.1, p)
        );
        // Face direction of running (into screen + inward)
        root.rotation.y = dirSign * 2.15;
        root.rotation.x = 0.1;
        const swing = Math.sin(runT * 13) * 0.85;
        rightArmPivot.rotation.x = swing;
        leftArmPivot.rotation.x = -swing;
        rightLegPivot.rotation.x = -swing;
        leftLegPivot.rotation.x = swing;
        capePivot.rotation.x = 0.38 + Math.abs(Math.sin(runT * 13)) * 0.25;
      } else if (t < 4.55) {
        // Phase 3: Smoothly turn back toward viewer & wave #2
        const turnT = t - 3.25;
        const turnProgress = Math.min(turnT / 0.35, 1);
        root.position.set(endX, 0.35, -1.1);
        root.rotation.y = THREE.MathUtils.lerp(dirSign * 2.15, baseYaw * 0.45, turnProgress);
        const wave = Math.sin(turnT * 8.2) * 0.42;
        if (side === 'left') leftArmPivot.rotation.z = 2.4 + wave;
        else rightArmPivot.rotation.z = -2.4 - wave;
        head.rotation.y = Math.sin(turnT * 3.5) * 0.15;
      } else if (t < 5.35) {
        // Phase 4: Throw Ender Pearl deep into 3D space
        const throwT = (t - 4.55) / 0.8;
        root.position.set(endX, 0.35, -1.1);
        root.rotation.y = baseYaw * 0.4;
        if (side === 'left') leftArmPivot.rotation.x = -2.2 + throwT * 2.4;
        else rightArmPivot.rotation.x = -2.2 + throwT * 2.4;

        enderPearl.visible = true;
        enderPearl.position.set(
          endX + dirSign * (0.2 + throwT * 0.9),
          0.9 + Math.sin(throwT * Math.PI) * 1.15 - throwT * 0.3,
          -1.1 + throwT * -1.4
        );
      } else {
        // Phase 5: Ender teleport burst & vanish
        const burstT = Math.min((t - 5.35) / 0.55, 1);
        enderPearl.visible = false;
        const shrink = Math.max(1 - burstT * 1.4, 0.01);
        root.position.set(endX, 0.35, -1.1);
        root.scale.setScalar(scale * shrink);
        root.rotation.y = baseYaw + burstT * 2.8;

        particles.forEach((p) => {
          p.mesh.visible = true;
          p.mesh.position.set(
            endX + p.vx * burstT * 1.15,
            0.5 + p.vy * burstT * 1.15,
            -1.1 + p.vz * burstT * 1.15
          );
          p.mesh.scale.setScalar(Math.max(1 - burstT, 0.05));
        });
      }

      renderer.render(scene, camera);
      if (t < 5.95) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 440;
      const h = host.clientHeight || 340;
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
