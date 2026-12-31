"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Scène 3D WebGL interactive en rotation continue :
 * - Arcade dentaire translucide stylisée
 * - Implant en titane fileté + col bleu cobalt + couronne céramique flottante
 * - Anneau de précision lumineux cobalt
 * - Rotation fluide continue + interaction au glissement/survol
 */
export function ImplantArch3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.clientWidth || 560;
    let height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 6.9);
    camera.lookAt(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Éclairage studio platine & bleu cobalt électrique (DENTAX)
    const ambient = new THREE.AmbientLight(0xf3f6fc, 1.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x6aa3ff, 12, 18);
    rimLight.position.set(-4, 2.5, -2.5);
    scene.add(rimLight);

    const cobaltLight = new THREE.PointLight(0x1560d4, 14, 14);
    cobaltLight.position.set(3.2, -1.5, 3);
    scene.add(cobaltLight);

    const root = new THREE.Group();
    root.rotation.x = 0.24;
    scene.add(root);

    // Matériaux
    const archGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdce7f7,
      roughness: 0.18,
      metalness: 0.05,
      transmission: 0.58,
      thickness: 0.8,
      transparent: true,
      opacity: 0.82,
      ior: 1.45,
    });

    const gumMat = new THREE.MeshPhysicalMaterial({
      color: 0xbfd2f2,
      roughness: 0.35,
      metalness: 0.0,
      transparent: true,
      opacity: 0.45,
    });

    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.1,
      metalness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      sheen: 0.65,
      sheenColor: new THREE.Color(0x6aa3ff),
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0xc2ccd9,
      metalness: 0.92,
      roughness: 0.22,
    });

    const cobaltRingMat = new THREE.MeshStandardMaterial({
      color: 0x1560d4,
      metalness: 0.72,
      roughness: 0.18,
      emissive: 0x0b439e,
      emissiveIntensity: 0.35,
    });

    // Base arcade en U (tube lisse translucide)
    const curvePoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = (i / 24) * Math.PI;
      const x = Math.cos(t) * 1.9;
      const z = Math.sin(t) * 1.45 - 0.55;
      curvePoints.push(new THREE.Vector3(x, -0.45, z));
    }
    const archCurve = new THREE.CatmullRomCurve3(curvePoints);
    const archGeo = new THREE.TubeGeometry(archCurve, 64, 0.36, 20, false);
    const archMesh = new THREE.Mesh(archGeo, gumMat);
    root.add(archMesh);

    // Dents translucides disposées sur l'arcade (sauf la position de l'implant)
    const toothCount = 11;
    const implantIndex = 2; // position vedette sur le côté avant droit
    let implantPos = new THREE.Vector3();

    for (let i = 0; i < toothCount; i++) {
      const u = 0.08 + (i / (toothCount - 1)) * 0.84;
      const pos = archCurve.getPoint(u);
      const tangent = archCurve.getTangent(u);
      const angleY = Math.atan2(tangent.x, tangent.z);

      if (i === implantIndex) {
        implantPos = pos.clone();
        continue;
      }

      const isFront = i >= 3 && i <= 7;
      const toothGeo = isFront
        ? new THREE.BoxGeometry(0.38, 0.58, 0.24)
        : new THREE.CylinderGeometry(0.24, 0.2, 0.54, 16);
      const tooth = new THREE.Mesh(toothGeo, archGlassMat);
      tooth.position.set(pos.x, pos.y + 0.42, pos.z);
      tooth.rotation.y = angleY + Math.PI / 2;
      tooth.scale.set(1, 1, 1);
      root.add(tooth);
    }

    // Assemblage vedette : Implant en titane fileté + Col bleu cobalt + Couronne céramique flottante
    const implantGroup = new THREE.Group();
    implantGroup.position.set(implantPos.x, implantPos.y, implantPos.z);
    root.add(implantGroup);

    // Vis titane
    const screwCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.14, 1.05, 28),
      titaniumMat
    );
    screwCore.position.y = -0.35;
    implantGroup.add(screwCore);

    // Filetage de la vis
    for (let r = 0; r < 6; r++) {
      const thread = new THREE.Mesh(
        new THREE.TorusGeometry(0.215 - r * 0.011, 0.028, 12, 32),
        titaniumMat
      );
      thread.rotation.x = Math.PI / 2;
      thread.position.y = -0.05 - r * 0.125;
      implantGroup.add(thread);
    }

    // Pilier / anneau de connexion bleu cobalt électrique (signature DENTAX)
    const abutmentRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.05, 16, 40),
      cobaltRingMat
    );
    abutmentRing.rotation.x = Math.PI / 2;
    abutmentRing.position.y = 0.26;
    implantGroup.add(abutmentRing);

    const abutmentBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.34, 28),
      titaniumMat
    );
    abutmentBody.position.y = 0.44;
    implantGroup.add(abutmentBody);

    // Couronne céramique blanche surélevée (flotte légèrement en rythme)
    const crownGroup = new THREE.Group();
    crownGroup.position.y = 1.08;
    implantGroup.add(crownGroup);

    const crownMain = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 36, 28),
      porcelainMat
    );
    crownMain.scale.set(1.05, 0.92, 0.95);
    crownGroup.add(crownMain);

    const crownBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.23, 0.28, 28),
      porcelainMat
    );
    crownBase.position.y = -0.18;
    crownGroup.add(crownBase);

    // Anneaux orbitaux techniques ultra-fins
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0x1560d4,
      transparent: true,
      opacity: 0.28,
    });
    const orbit1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.012, 12, 120),
      orbitMat
    );
    orbit1.rotation.x = Math.PI / 2 + 0.14;
    orbit1.position.y = -0.2;
    root.add(orbit1);

    const orbit2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.008, 12, 120),
      new THREE.MeshBasicMaterial({
        color: 0x6aa3ff,
        transparent: true,
        opacity: 0.32,
      })
    );
    orbit2.rotation.x = Math.PI / 2 - 0.18;
    orbit2.rotation.y = 0.22;
    orbit2.position.y = 0.15;
    root.add(orbit2);

    // Interaction douce au curseur / glisser
    let dragging = false;
    let lastX = 0;
    let manualRotY = -0.35;
    let targetTiltX = 0.24;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltX = 0.24 + ny * 0.22;
      if (dragging) {
        const dx = e.clientX - lastX;
        manualRotY += dx * 0.01;
        lastX = e.clientX;
      }
    };
    const onPointerUp = () => {
      dragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 560;
      height = container.clientHeight || 360;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let isVisible = false;

    const animate = () => {
      if (!isVisible) {
        frameId = 0;
        return;
      }

      const t = clock.getElapsedTime();

      if (!reducedMotion && !dragging) {
        manualRotY += 0.0065; // Rotation continue ultra-fluide
      }

      root.rotation.y += (manualRotY - root.rotation.y) * 0.12;
      root.rotation.x += (targetTiltX - root.rotation.x) * 0.08;

      if (!reducedMotion) {
        crownGroup.position.y = 1.1 + Math.sin(t * 1.8) * 0.1;
        abutmentRing.scale.setScalar(1 + Math.sin(t * 2.4) * 0.04);
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        frameId = requestAnimationFrame(animate);
      }
    };

    // Ne rend la 3D que lorsqu'elle est visible à l'écran (fluidité mobile ++)
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && frameId === 0) {
          renderer.render(scene, camera);
          if (!reducedMotion) {
            frameId = requestAnimationFrame(animate);
          }
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Modèle 3D interactif d'arcade dentaire et implant en rotation continue"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
