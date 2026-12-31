"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ShieldCheck, Sparkles, ScanLine, Layers } from "lucide-react";

const TECH_MODULES = [
  {
    id: "scanner",
    num: "01",
    label: "Scanner 3D",
    title: "Empreinte numérique 3D sans pâte",
    desc: "Une caméra intra-orale ultra-précise modélise votre dentition en quelques minutes, sans inconfort, pour planifier couronnes et aligneurs.",
    metric: "Précision 20 µm",
    image: "/images/scanner-3d.jpg",
    color: 0x1560d4,
    icon: ScanLine,
  },
  {
    id: "sterilisation",
    num: "02",
    label: "Classe B",
    title: "Stérilisation hospitalière traçable",
    desc: "Chaque instrument suit un cycle complet autoclave Classe B en sachet scellé individuel avant d'arriver en salle de soin.",
    metric: "100% traçable",
    image: "/images/sterilisation-lab.jpg",
    color: 0x2e7cf6,
    icon: ShieldCheck,
  },
  {
    id: "aligneurs",
    num: "03",
    label: "Aligneurs",
    title: "Simulation du sourire avant traitement",
    desc: "Visualisez l'évolution de votre alignement étape par étape avant même de porter votre première gouttière transparente.",
    metric: "Sur mesure",
    image: "/images/sourire-patient.jpg",
    color: 0x0b439e,
    icon: Layers,
  },
  {
    id: "confort",
    num: "04",
    label: "Confort",
    title: "Cadre apaisant & anesthésie douce",
    desc: "Un espace pensé comme un lieu de calme : lumière naturelle, fauteuil ergonomique et anesthésie progressive sans brusquerie.",
    metric: "Soin serein",
    image: "/images/espace-attente.jpg",
    color: 0x6aa3ff,
    icon: Sparkles,
  },
];

export function Dental3DShowcase() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeModule = TECH_MODULES[activeIdx];
  const activeColorRef = useRef(TECH_MODULES[0].color);

  useEffect(() => {
    activeColorRef.current = TECH_MODULES[activeIdx].color;
  }, [activeIdx]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.2);

    // Éclairage studio blanc pur & reflets sarcelle
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x6aa3ff, 8, 18);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0x1560d4, 10, 16);
    accentLight.position.set(3.5, 2.5, 2.5);
    scene.add(accentLight);

    const group = new THREE.Group();
    scene.add(group);

    // Noyau sculptural porcelaine/cristal inspiré d'une facette dentaire lisse
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 4);
    // Déforme légèrement pour une silhouette organique porcelaine
    const pos = coreGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const pinch = y < 0 ? 1 - Math.abs(y) * 0.24 : 1 + y * 0.08;
      pos.setXYZ(i, x * pinch * 0.94, y * 1.16, z * pinch * 0.88);
    }
    coreGeo.computeVertexNormals();

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4fbfc,
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.55,
      thickness: 1.4,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      sheen: 0.6,
      sheenColor: new THREE.Color(0x6aa3ff),
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Enveloppe wireframe de scan 3D numérique
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x1560d4,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const wireMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.52, 2),
      wireMat
    );
    group.add(wireMesh);

    // 3 anneaux orbitaux de précision (scanner 3D)
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x1560d4,
      metalness: 0.7,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.022, 16, 120),
      ring1Mat
    );
    ring1.rotation.x = Math.PI * 0.38;
    group.add(ring1);

    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x6aa3ff,
      metalness: 0.5,
      roughness: 0.25,
      transparent: true,
      opacity: 0.65,
    });
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.015, 16, 120),
      ring2Mat
    );
    ring2.rotation.y = Math.PI * 0.32;
    ring2.rotation.x = -Math.PI * 0.22;
    group.add(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(1.82, 0.01, 12, 90),
      new THREE.MeshBasicMaterial({
        color: 0x0b439e,
        transparent: true,
        opacity: 0.3,
      })
    );
    ring3.rotation.x = -Math.PI * 0.44;
    group.add(ring3);

    // Particules flottantes façon nuage de points 3D
    const pCount = 90;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 1.9 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x1560d4,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    // Suivi fluide du curseur
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = nx * 0.95;
      targetY = ny * 0.65;
    };
    container.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const targetColor = new THREE.Color(activeColorRef.current);
    let frameId = 0;
    let isVisible = false;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible) {
        frameId = 0;
        return;
      }
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        group.rotation.y += (targetX * 1.15 - group.rotation.y) * 0.04 + 0.003;
        group.rotation.x += (targetY * 0.75 - group.rotation.x) * 0.04;
        group.position.y = Math.sin(t * 1.1) * 0.14;

        wireMesh.rotation.y = -t * 0.18;
        ring1.rotation.z = t * 0.25;
        ring2.rotation.z = -t * 0.18;
        ring3.rotation.y = t * 0.22;
        points.rotation.y = t * 0.08;
      }

      targetColor.setHex(activeColorRef.current);
      ring1Mat.color.lerp(targetColor, 0.05);
      wireMat.color.lerp(targetColor, 0.05);
      accentLight.color.lerp(targetColor, 0.05);

      renderer.render(scene, camera);
      if (!reducedMotion) {
        frameId = requestAnimationFrame(animate);
      }
    };

    // Pause WebGL dès que la section quitte l'écran (fluidité mobile ++)
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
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
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireMat.dispose();
      ring1Mat.dispose();
      ring2Mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-ink/[0.06] bg-gradient-to-b from-canvas via-ice/80 to-canvas py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="medical-grid pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Technologie &amp; Précision 3D
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
              La dentisterie moderne,{" "}
              <span className="text-teal-gradient">sculptée en 3D.</span>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Interactif · Déplacez le curseur sur la scène
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Scène 3D WebGL interactive */}
          <div className="relative overflow-hidden rounded-3xl border border-teal/15 bg-gradient-to-br from-canvas via-ice to-ice-deep/70 shadow-[0_24px_60px_-30px_rgba(21,96,212,0.28)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(50% 50% at 50% 50%, rgba(106,163,255,0.24) 0%, rgba(255,255,255,0) 72%)",
              }}
            />
            <div
              ref={mountRef}
              className="relative h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[430px]"
            />

            {/* Badge HUD discret */}
            <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-canvas/85 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal-dark backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-teal pulse-teal" />
                Modèle 3D · Temps réel
              </span>
              <span className="rounded-full bg-canvas/85 px-3 py-1 font-mono text-[10px] font-semibold text-ink backdrop-blur-md">
                {activeModule.metric}
              </span>
            </div>
          </div>

          {/* Hotspots interactifs + photo réelle associée */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {TECH_MODULES.map((m, idx) => {
                const Icon = m.icon;
                const active = idx === activeIdx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`flex min-h-[58px] flex-col items-start justify-center rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                      active
                        ? "border-teal bg-teal text-white shadow-sm"
                        : "border-ink/[0.08] bg-canvas text-ink-soft hover:border-teal/40 hover:bg-ice"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="mt-1 font-mono text-[10.5px] font-medium">
                      {m.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-3xl border border-ink/[0.08] bg-canvas shadow-[0_18px_42px_-28px_rgba(21,96,212,0.22)]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-ice">
                  <Image
                    src={activeModule.image}
                    alt={activeModule.title}
                    fill
                    sizes="(max-width: 1024px) 95vw, 520px"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-canvas/90 px-3 py-1 font-mono text-[10px] font-semibold text-teal-dark backdrop-blur-md">
                    {activeModule.num} / {activeModule.label}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold tracking-tight text-ink">
                    {activeModule.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {activeModule.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
