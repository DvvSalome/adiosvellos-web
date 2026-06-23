"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SEDES } from "@/lib/site";

const getCookie = (n: string) => (typeof document !== "undefined" ? document.cookie.split("; ").find((c) => c.startsWith(n + "="))?.split("=")[1] : undefined);

export function SedeNav() {
  const [active, setActive] = useState<string | null>(null);
  const pathname = usePathname();
  useEffect(() => {
    const c = getCookie("av_sede");
    if (c) setActive(c);
    // si la cookie aún no está (primera visita), preguntá al endpoint geo
    else fetch("/api/geo").then((r) => r.json()).then((d) => d?.sede && setActive(d.sede)).catch(() => {});
  }, [pathname]); // reevalúa al navegar (p. ej. tras elegir sede en el banner)

  return (
    <>
      {SEDES.map((s) => {
        const on = s.slug === active;
        return (
          <Link
            key={s.slug}
            href={`/depilacion-laser/${s.slug}`}
            className="nav-hide"
            aria-current={on ? "true" : undefined}
            style={{ fontSize: 14, fontFamily: "'Oswald',sans-serif", letterSpacing: ".04em", color: on ? "#703080" : "#5a4a66", fontWeight: on ? 600 : 400, display: "inline-flex", alignItems: "center", gap: 4, borderBottom: on ? "2px solid #9a5bb0" : "2px solid transparent", paddingBottom: 2 }}
          >
            {on && <span aria-hidden="true" style={{ fontSize: 11 }}>📍</span>}{s.ciudad}
          </Link>
        );
      })}
    </>
  );
}
