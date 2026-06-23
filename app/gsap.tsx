"use client";
import { useRef, useState, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Eyebrow } from "./ui";

if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);

const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Barra de progreso de scroll
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.to(ref.current, {
      scaleX: 1, ease: "none", transformOrigin: "left center",
      scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
    });
  });
  return <div ref={ref} style={{ position: "fixed", top: 0, left: 0, height: 3, width: "100%", transform: "scaleX(0)", background: "linear-gradient(90deg,#9a5bb0,#cbaad9,#763088)", zIndex: 60 }} />;
}

// vellos repartidos por toda la piel (deterministas → sin mismatch SSR)
const HAIRS = [
  { x: 12, y: 19, len: 26, ang: -8 }, { x: 25, y: 29, len: 34, ang: 6 }, { x: 38, y: 17, len: 22, ang: -3 },
  { x: 51, y: 33, len: 38, ang: 4 }, { x: 63, y: 23, len: 28, ang: -6 }, { x: 76, y: 29, len: 32, ang: 7 },
  { x: 87, y: 20, len: 24, ang: -2 }, { x: 18, y: 47, len: 30, ang: 5 }, { x: 32, y: 55, len: 36, ang: -7 },
  { x: 46, y: 49, len: 26, ang: 3 }, { x: 59, y: 59, len: 34, ang: -4 }, { x: 71, y: 51, len: 28, ang: 6 },
  { x: 83, y: 57, len: 32, ang: -5 }, { x: 28, y: 71, len: 30, ang: 4 }, { x: 55, y: 73, len: 26, ang: -6 },
  { x: 75, y: 69, len: 30, ang: 5 },
];

// Escena de láser: pinned + scrubbed. El haz baja y DISPARA cada vello (destello + onda), deja piel suave.
export function LaserProceso() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reduce()) return;
    const D = 10;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: ref.current, start: "top top", end: "+=320%", pin: true, scrub: 1, anticipatePin: 1 },
    });
    // el haz recorre la piel de arriba a abajo
    tl.fromTo(".lp-beam", { top: "1%", opacity: 1 }, { top: "95%", ease: "none", duration: D }, 0);
    // brillo de piel suave que crece + barrido de luz
    tl.to(".lp-glow", { opacity: 1, duration: D * 0.55, ease: "power1.out" }, D * 0.45)
      .fromTo(".lp-sheen2", { xPercent: -60, opacity: 0 }, { xPercent: 60, opacity: 1, duration: D * 0.4, ease: "power1.inOut" }, D * 0.55)
      .to(".lp-sheen2", { opacity: 0, duration: D * 0.15, ease: "power1.in" }, D * 0.9);
    // pasos
    tl.to(".lp-step-1", { opacity: 0, y: -14, duration: 0.8 }, D * 0.26)
      .fromTo(".lp-step-2", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, D * 0.30)
      .to(".lp-step-2", { opacity: 0, y: -14, duration: 0.8 }, D * 0.64)
      .fromTo(".lp-step-3", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, D * 0.70);
    // ZAP por vello, sincronizado a la posición vertical del haz
    HAIRS.forEach((h, i) => {
      const at = ((h.y - 1) / (95 - 1)) * D;
      const s = `.lp-spot-${i}`;
      tl.to(`${s} .lp-spark`, { opacity: 1, scale: 1.5, duration: 0.05, ease: "none" }, at)
        .to(`${s} .lp-spark`, { opacity: 0, scale: 0.6, duration: 0.22, ease: "power1.out" }, at + 0.05)
        .fromTo(`${s} .lp-ring`, { scale: 0, opacity: 0.85 }, { scale: 2.6, opacity: 0, duration: 0.45, ease: "power2.out" }, at)
        .to(`${s} .lp-hair`, { scaleY: 0, opacity: 0, duration: 0.32, ease: "power1.in" }, at + 0.03);
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="lp-sec">
      <div className="lp-stage">
        <div className="lp-steps">
          <div className="lp-step lp-step-1"><span>01</span> Vello a tratar</div>
          <div className="lp-step lp-step-2"><span>02</span> Láser de diodo</div>
          <div className="lp-step lp-step-3"><span>03</span> Piel suave</div>
        </div>
        <div className="lp-panel">
          <div className="lp-glow" />
          <span className="lp-sheen2" />
          {HAIRS.map((h, i) => (
            <span key={i} className={`lp-spot lp-spot-${i}`} style={{ left: `${h.x}%`, top: `${h.y}%` }}>
              <span className="lp-hair" style={{ height: h.len, transform: `rotate(${h.ang}deg)` }} />
              <span className="lp-ring" />
              <span className="lp-spark" />
            </span>
          ))}
          <div className="lp-beam" />
        </div>
        <p className="lp-caption">Así funciona la depilación láser de diodo</p>
      </div>
    </section>
  );
}

// Contadores animados
const STATS = [
  { target: 3, suffix: "", label: "Sedes · Cúcuta · Ibagué · Barranquilla" },
  { target: 6, suffix: "+", label: "Zonas tratadas" },
  { target: 100, suffix: "%", label: "Para todo tipo de piel" },
];
export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".counter").forEach((el) => {
      const target = Number(el.dataset.target || 0);
      if (reduce()) { el.textContent = target.toLocaleString("es-CO"); return; }
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 2, ease: "power2.out",
        onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString("es-CO"); },
        scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
      });
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="grid-3" style={{ maxWidth: 1000, margin: "0 auto", padding: "10px 24px", gap: 24 }}>
      {STATS.map((s) => (
        <div key={s.label} style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(40px,7vw,64px)", color: "#703080", lineHeight: 1 }}>
            <span className="counter" data-target={s.target}>0</span>{s.suffix}
          </div>
          <div style={{ color: "#8a7795", fontSize: 14, marginTop: 8 }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ===== HeroTitle: revelado del titular palabra por palabra (preserva el <span> Cormorant) =====
function splitWords(root: HTMLElement) {
  const words: HTMLElement[] = [];
  const wrapTextNode = (node: Text, parent: Node) => {
    const frag = document.createDocumentFragment();
    const parts = (node.textContent || "").split(/(\s+)/);
    for (const part of parts) {
      if (part === "") continue;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); continue; }
      const w = document.createElement("span");
      w.className = "ht-word"; w.setAttribute("aria-hidden", "true"); w.textContent = part;
      frag.appendChild(w); words.push(w);
    }
    parent.replaceChild(frag, node);
  };
  Array.from(root.children).forEach((child) => {
    const el = child as HTMLElement;
    el.classList.add("ht-word"); el.setAttribute("aria-hidden", "true"); words.push(el);
  });
  Array.from(root.childNodes).forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE && n.textContent && n.textContent.trim()) wrapTextNode(n as Text, root);
  });
  return words.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
}

export function HeroTitle({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    el.setAttribute("aria-label", el.textContent || "");
    if (reduce()) return;
    const words = splitWords(el);
    gsap.set(words, { yPercent: 115, opacity: 0, willChange: "transform, opacity" });
    gsap.to(words, { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.07, delay: 0.12, onComplete: () => gsap.set(words, { clearProps: "willChange" }) });
  }, { scope: ref });
  return (
    <h1 ref={ref} className="ht-title" style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(40px,7vw,78px)", lineHeight: 0.98, letterSpacing: ".02em", color: "#fff", margin: "16px 0 0", maxWidth: 780 }}>
      {children}
    </h1>
  );
}

// ===== Magnetic: envuelve un CTA y lo atrae al cursor (no toca el <a>) =====
const finePointer = () => typeof window !== "undefined" && window.matchMedia("(pointer: fine) and (hover: hover)").matches && !reduce();

export function Magnetic({ children, strength = 0.25 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const wrap = ref.current;
    if (!wrap || !finePointer()) return;
    const xTo = gsap.quickTo(wrap, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(wrap, "y", { duration: 0.5, ease: "power3.out" });
    let rect = wrap.getBoundingClientRect();
    const measure = () => { rect = wrap.getBoundingClientRect(); };
    const onMove = (e: PointerEvent) => {
      xTo((e.clientX - (rect.left + rect.width / 2)) * strength);
      yTo((e.clientY - (rect.top + rect.height / 2)) * strength);
    };
    const reset = () => { xTo(0); yTo(0); };
    wrap.addEventListener("pointerenter", measure);
    wrap.addEventListener("pointermove", onMove, { passive: true });
    wrap.addEventListener("pointerleave", reset);
    window.addEventListener("resize", measure);
    return () => {
      wrap.removeEventListener("pointerenter", measure);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", measure);
    };
  }, { scope: ref });
  return <span ref={ref} className="mag-wrap">{children}</span>;
}

// ===== LightThread: hilo de luz SVG que se dibuja al scrollear (divisor) =====
export function LightThread() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const path = ref.current?.querySelector<SVGPathElement>(".lt-path");
    const dot = ref.current?.querySelector<SVGCircleElement>(".lt-dot");
    if (!path) return;
    const len = path.getTotalLength();
    if (!len) return;
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    if (dot) gsap.set(dot, { opacity: 0 });
    if (reduce()) { gsap.set(path, { strokeDashoffset: 0 }); return; }
    const obj = { p: 0 };
    gsap.to(obj, {
      p: 1, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 55%", scrub: 0.6 },
      onUpdate: () => {
        path.style.strokeDashoffset = String(len * (1 - obj.p));
        if (dot) {
          const pt = path.getPointAtLength(len * obj.p);
          dot.setAttribute("cx", String(pt.x));
          dot.setAttribute("cy", String(pt.y));
          dot.style.opacity = String(Math.min(1, obj.p * 8) * Math.min(1, (1 - obj.p) * 8));
        }
      },
    });
  }, { scope: ref });
  return (
    <div ref={ref} className="lt-wrap" aria-hidden="true">
      <svg className="lt-svg" viewBox="0 0 1200 80" fill="none">
        <defs>
          <linearGradient id="ltGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#5a2570" stopOpacity="0" />
            <stop offset="0.18" stopColor="#703080" />
            <stop offset="0.5" stopColor="#9a5bb0" />
            <stop offset="0.82" stopColor="#cbaad9" />
            <stop offset="1" stopColor="#cbaad9" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="lt-path" d="M0 40 C 180 40, 240 14, 420 14 S 660 66, 840 40 S 1080 18, 1200 40" stroke="url(#ltGrad)" strokeWidth="2.5" strokeLinecap="round" />
        <circle className="lt-dot" r="4" fill="#fffdfe" />
      </svg>
    </div>
  );
}

// ===== PielReveal: slider antes/después (piel con vello -> piel suave) =====
const FOLLICLES = Array.from({ length: 52 }, (_, i) => {
  const r = ((i * 9301 + 49297) % 233280) / 233280;
  const r2 = (((i + 7) * 9301 + 49297) % 233280) / 233280;
  return { x: 4 + ((i * 13) % 92) + (r - 0.5) * 4, y: 18 + r2 * 70, len: 7 + r * 7, ang: (r2 - 0.5) * 34 };
});

export function PielReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const dragging = useRef(false);
  const posRef = useRef(50);
  const rafA = useRef(0);
  const [ariaPos, setAriaPos] = useState(50);

  const measure = useCallback(() => { rectRef.current = stageRef.current?.getBoundingClientRect() ?? null; }, []);

  // transform-only: el divisor se mueve en PX (calc desde el ancho del stage), el fill recorta con width
  const paint = useCallback((p: number) => {
    const v = Math.max(4, Math.min(96, p));
    posRef.current = v;
    const w = rectRef.current?.width ?? stageRef.current?.offsetWidth ?? 0;
    if (wipeRef.current) wipeRef.current.style.transform = `translateX(${(w * v) / 100}px)`;
    if (fillRef.current) fillRef.current.style.width = `${v}%`;
    if (!rafA.current) rafA.current = requestAnimationFrame(() => { rafA.current = 0; setAriaPos(Math.round(posRef.current)); });
  }, []);

  const fromClientX = useCallback((clientX: number) => {
    const rect = rectRef.current;
    if (!rect || rect.width === 0) return;
    paint(((clientX - rect.left) / rect.width) * 100);
  }, [paint]);

  useGSAP(() => {
    measure();
    paint(50);
    const onResize = () => { measure(); paint(posRef.current); };
    window.addEventListener("resize", onResize);
    if (reduce()) { paint(50); return () => window.removeEventListener("resize", onResize); }
    const obj = { v: 66 };
    const tween = gsap.to(obj, {
      v: 26, ease: "power2.out",
      onUpdate: () => { if (!dragging.current) paint(obj.v); },
      scrollTrigger: { trigger: ref.current, start: "top 78%", end: "top 30%", scrub: 0.6 },
    });
    return () => { window.removeEventListener("resize", onResize); tween.scrollTrigger?.kill(); tween.kill(); };
  }, { scope: ref });

  const onDown = (clientX: number) => { dragging.current = true; measure(); fromClientX(clientX); };
  const onMove = (clientX: number) => { if (dragging.current) fromClientX(clientX); };
  const stop = () => { dragging.current = false; };
  const nudge = (d: number) => paint(posRef.current + d);

  return (
    <section ref={ref} className="pr-sec" aria-labelledby="pr-title">
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "8px 24px 0", textAlign: "center" }}>
        <Eyebrow>EL RESULTADO</Eyebrow>
        <h2 id="pr-title" className="pr-title">Antes <span className="pr-amp">&amp;</span> después</h2>
      </div>
      <div ref={stageRef} className="pr-stage"
        onMouseDown={(e) => onDown(e.clientX)} onMouseMove={(e) => onMove(e.clientX)} onMouseUp={stop} onMouseLeave={stop}
        onTouchStart={(e) => onDown(e.touches[0].clientX)} onTouchMove={(e) => onMove(e.touches[0].clientX)} onTouchEnd={stop}>
        {/* BASE: piel suave (el resultado) */}
        <div className="pr-skin pr-skin--smooth"><span className="pr-sheen" aria-hidden="true" /></div>
        {/* FILL izquierda: piel con vello (el antes), recortada por el wrapper */}
        <div ref={fillRef} className="pr-fill" style={{ width: "50%" }}>
          <div className="pr-fill-inner">
            <div className="pr-skin pr-skin--hairy">
              <svg className="pr-follicles" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {FOLLICLES.map((f, i) => (
                  <line key={i} x1={f.x} y1={f.y} x2={f.x + Math.sin((f.ang * Math.PI) / 180) * f.len} y2={f.y - Math.cos((f.ang * Math.PI) / 180) * f.len} stroke="#4a2e22" strokeWidth={0.7} strokeLinecap="round" opacity={0.9} />
                ))}
              </svg>
            </div>
          </div>
        </div>
        <div ref={wipeRef} className="pr-wipe">
          <button className="pr-handle" role="slider" aria-label="Revelar piel suave" aria-valuemin={4} aria-valuemax={96} aria-valuenow={ariaPos} aria-valuetext={`${ariaPos}% piel tratada`}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); nudge(4); }
              if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); nudge(-4); }
              if (e.key === "Home") { e.preventDefault(); paint(4); }
              if (e.key === "End") { e.preventDefault(); paint(96); }
            }}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6l-4 6 4 6M16 6l4 6-4 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <span className="pr-tag pr-tag--l" aria-hidden="true">Con vello</span>
        <span className="pr-tag pr-tag--r" aria-hidden="true">Piel suave</span>
      </div>
      <p className="pr-caption">Arrastrá para ver la diferencia · sesión tras sesión</p>
    </section>
  );
}
