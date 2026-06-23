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

// ===== LaserScroll: el VIDEO REAL del tratamiento, fotograma a fotograma con el scroll =====
// Técnica Apple/OPTIKKA: canvas + secuencia de imágenes (no video.currentTime). Frames en /public/laser.
const LS_CAPS = [
  "Láser de diodo, última tecnología",
  "Cabezal frío · prácticamente sin dolor",
  "Resultados visibles desde la primera sesión",
  "También empareja y aclara la piel",
];

export function LaserScroll() {
  const sec = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);
  useGSAP(() => {
    const cv = cvRef.current, host = sec.current;
    if (!cv || !host) return;
    const ctx = cv.getContext("2d", { alpha: false });
    if (!ctx) return;
    const mobile = window.matchMedia("(max-width: 640px)").matches;
    const COUNT = mobile ? 96 : 144;
    const dir = mobile ? "mobile" : "desktop";
    const url = (i: number) => `/laser/${dir}/f_${String(i + 1).padStart(3, "0")}.webp`;
    const frames: HTMLImageElement[] = [];
    let curr = -1;

    // dibuja el fotograma idx con cover-fit sobre el lienzo (ya escalado por DPR)
    const draw = (idx: number, force = false) => {
      if (idx < 0 || (idx === curr && !force)) return;
      const img = frames[idx];
      if (!img || !img.naturalWidth) return;
      curr = idx;
      const cw = cv.width, ch = cv.height, cr = cw / ch;
      const iw = img.naturalWidth, ih = img.naturalHeight, ir = iw / ih;
      let sx, sy, sw, sh;
      if (cr > ir) { sw = iw; sh = iw / cr; sx = 0; sy = (ih - sh) / 2; }
      else { sh = ih; sw = ih * cr; sx = (iw - sw) / 2; sy = 0; }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
    };
    const fit = () => {
      const DPR = Math.min(window.devicePixelRatio || 1, 2);
      const r = cv.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(r.width * DPR));
      cv.height = Math.max(1, Math.round(r.height * DPR));
      draw(curr < 0 ? 0 : curr, true);
    };
    const loadFrame = (i: number) => {
      if (frames[i]) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => { if (i === Math.max(0, curr)) draw(i, true); };
      img.src = url(i);
      frames[i] = img;
    };

    loadFrame(0);
    fit();
    window.addEventListener("resize", fit);

    if (reduce()) {
      // sin movimiento: primer fotograma + primer texto fijos
      gsap.set(".ls-cap-1", { opacity: 1 });
      gsap.set(".ls-bar", { scaleX: 1 });
      return () => window.removeEventListener("resize", fit);
    }

    // carga escalonada (patrón OPTIKKA): prioridad + lotes en background
    const PRI = 12;
    for (let i = 1; i < PRI && i < COUNT; i++) loadFrame(i);
    const queue = Array.from({ length: Math.max(0, COUNT - PRI) }, (_, i) => i + PRI);
    const batch = () => { const b = queue.splice(0, 6); if (!b.length) return; b.forEach(loadFrame); setTimeout(batch, 30); };
    setTimeout(batch, 120);

    const playhead = { f: 0 };
    const dist = mobile ? 130 : 190; // ~1.3vh/frame (scrub más ágil)
    const tl = gsap.timeline({
      scrollTrigger: { trigger: host, start: "top top", end: `+=${dist}%`, pin: true, scrub: 0.6, anticipatePin: 1 },
    });
    tl.to(playhead, { f: COUNT - 1, ease: "none", duration: 10, onUpdate: () => draw(Math.round(playhead.f)) }, 0);
    tl.fromTo(".ls-bar", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 10 }, 0);
    const cap = (n: number, inAt: number, outAt: number) => {
      tl.fromTo(`.ls-cap-${n}`, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, inAt)
        .to(`.ls-cap-${n}`, { opacity: 0, y: -16, duration: 0.5, ease: "power2.in" }, outAt);
    };
    cap(1, 0.3, 2.5); cap(2, 2.8, 5.0); cap(3, 5.3, 7.5); cap(4, 7.8, 9.7);

    return () => { window.removeEventListener("resize", fit); tl.scrollTrigger?.kill(); tl.kill(); };
  }, { scope: sec });

  return (
    <section ref={sec} className="ls-sec" aria-label="El tratamiento de depilación láser en Adiós Vellos">
      <div className="ls-stage">
        <Eyebrow><span style={{ color: "#cbaad9" }}>NUESTRA TECNOLOGÍA</span></Eyebrow>
        <div className="ls-frame">
          <canvas ref={cvRef} className="ls-canvas" />
          <span className="ls-scrim" aria-hidden="true" />
          <div className="ls-caps" aria-hidden="true">
            {LS_CAPS.map((c, i) => <p key={i} className={`ls-cap ls-cap-${i + 1}`}>{c}</p>)}
          </div>
          <div className="ls-track"><span className="ls-bar" /></div>
        </div>
        <p className="ls-foot">Láser de diodo de cabezal frío</p>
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
// vellos deterministas (sin Math.random → sin mismatch SSR). Densos, finos, cortos
// y afilados (anchos en la raíz, en punta arriba) sobre una grilla con jitter →
// cobertura pareja y natural, como vello real y no comas dispersas.
const PR_COLS = 30, PR_ROWS = 17;
const FOLLICLES = Array.from({ length: PR_COLS * PR_ROWS }, (_, i) => {
  const col = i % PR_COLS, row = Math.floor(i / PR_COLS);
  const a = ((i * 9301 + 49297) % 233280) / 233280;
  const b = (((i + 7) * 4099 + 25117) % 233280) / 233280;
  const c = (((i + 19) * 6173 + 1559) % 233280) / 233280;
  const d = (((i + 31) * 7919 + 104729) % 233280) / 233280;
  return {
    x: ((col + 0.5) / PR_COLS) * 100 + (a - 0.5) * (100 / PR_COLS) * 1.5, // jitter > celda → rompe la grilla
    y: 3 + ((row + 0.5) / PR_ROWS) * 94 + (b - 0.5) * (94 / PR_ROWS) * 1.5,
    len: 2 + c * 4.4,
    ang: -8 + (d - 0.5) * 64,       // varias direcciones (no peinado)
    w: 0.07 + a * 0.11,             // semiancho de la raíz — muy finos
    curve: (b - 0.5) * 1.5,
    dark: 24 + Math.round(c * 22),
    op: 0.5 + a * 0.4,
  };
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
                {FOLLICLES.map((f, i) => {
                  const a = (f.ang * Math.PI) / 180;
                  const dx = Math.sin(a), dy = -Math.cos(a);   // dirección del pelo
                  const px = Math.cos(a), py = Math.sin(a);    // perpendicular (ancho de raíz)
                  const rlx = f.x - px * f.w, rly = f.y - py * f.w;
                  const rrx = f.x + px * f.w, rry = f.y + py * f.w;
                  const mx = f.x + dx * f.len * 0.5 + px * f.curve, my = f.y + dy * f.len * 0.5 + py * f.curve;
                  const tx = f.x + dx * f.len + px * f.curve * 1.6, ty = f.y + dy * f.len + py * f.curve * 1.6;
                  // pelo afilado y curvo: dos lados que convergen en la punta
                  return <path key={i} d={`M${rlx} ${rly} Q${mx - px * f.w * 0.4} ${my} ${tx} ${ty} Q${mx + px * f.w * 0.4} ${my} ${rrx} ${rry} Z`} fill={`hsl(24 36% ${f.dark}%)`} opacity={f.op} />;
                })}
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
