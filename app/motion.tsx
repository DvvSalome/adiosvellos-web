"use client";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import type { ReactNode, CSSProperties } from "react";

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

// Aparición suave al entrar en viewport.
export function Reveal({ children, delay = 0, style }: { children: ReactNode; delay?: number; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}
