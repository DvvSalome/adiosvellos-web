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
