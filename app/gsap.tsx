"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

// posiciones fijas de los "vellos" (deterministas → sin mismatch SSR)
const HAIRS = [10, 22, 31, 44, 53, 62, 71, 80, 88, 17, 37, 66, 76, 49];

// Escena de láser: pinned + scrubbed. El haz baja, los vellos desaparecen, los pasos cambian.
export function LaserProceso() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reduce()) return;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: ref.current, start: "top top", end: "+=260%", pin: true, scrub: 1, anticipatePin: 1 },
    });
    tl.to(".lp-beam", { top: "86%", opacity: 1, duration: 3, ease: "none" }, 0)
      .to(".lp-hair", { opacity: 0, scaleY: 0, stagger: 0.22, duration: 0.5, ease: "power1.out" }, 0.45)
      .to(".lp-glow", { opacity: 1, scale: 1.15, duration: 1.5, ease: "power1.out" }, 1.8)
      .to(".lp-step-1", { opacity: 0, y: -14, duration: 0.6 }, 0.9)
      .fromTo(".lp-step-2", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, 1.0)
      .to(".lp-step-2", { opacity: 0, y: -14, duration: 0.6 }, 2.0)
      .fromTo(".lp-step-3", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, 2.1);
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
          {HAIRS.map((left, i) => (
            <span key={i} className="lp-hair" style={{ left: `${left}%`, height: 28 + (i % 4) * 10, transform: `rotate(${(i % 5) - 2}deg)` }} />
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
