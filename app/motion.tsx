"use client";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef, useState, useEffect, type ReactNode, type CSSProperties } from "react";

// Capa parallax ligada al scroll de la página (Framer Motion).
// speed = px de desplazamiento en Y al llegar a 800px de scroll (negativo = sube).
// zoom = escala sutil para dar profundidad 3D.
export function Parallax({ children, speed = 100, zoom = false, style }: { children: ReactNode; speed?: number; zoom?: boolean; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : speed]);
  const scale = useTransform(scrollY, [0, 800], [1, reduce || !zoom ? 1 : 1.18]);
  return <motion.div style={{ y, scale, willChange: "transform", ...style }}>{children}</motion.div>;
}

// Capas de profundidad 3D que siguen el cursor a distinta velocidad (parallax 3D).
// Se combinan con el parallax por scroll del hero. Sin efecto en touch / reduced-motion.
export function Hero3DLayers() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--mx", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
        el.style.setProperty("--my", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className="p3d" aria-hidden="true">
      <span className="p3d-l p3d-1" />
      <span className="p3d-l p3d-2" />
      <span className="p3d-l p3d-3" />
      <span className="p3d-l p3d-4" />
    </div>
  );
}

// Aparición suave al entrar en viewport — basada en CLASES CSS (no opacity inline).
// El estado oculto solo aplica bajo .js-anim (ver globals.css), así un crawler sin JS
// ve el contenido visible. IntersectionObserver agrega .in para animar.
export function Reveal({ children, delay = 0, style }: { children: ReactNode; delay?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={"reveal" + (seen ? " in" : "")} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}
