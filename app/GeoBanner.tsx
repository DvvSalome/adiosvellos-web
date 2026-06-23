"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const CIUDAD: Record<string, string> = { cucuta: "Cúcuta", ibague: "Ibagué", barranquilla: "Barranquilla" };
const VALID = Object.keys(CIUDAD);

const getCookie = (n: string) => document.cookie.split("; ").find((c) => c.startsWith(n + "="))?.split("=")[1];
const setCookie = (v: string) => { document.cookie = `av_sede=${v};path=/;max-age=${60 * 60 * 24 * 30};samesite=lax`; };

export function GeoBanner() {
  const [sede, setSede] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (sessionStorage.getItem("av_geo_dismiss")) return;
    // 1) ?sede= en la URL (link de campaña, compartible) — manda y persiste
    const q = new URLSearchParams(window.location.search).get("sede");
    if (q && VALID.includes(q)) { setCookie(q); setSede(q); return; }
    // 2) cookie guardada (elección previa o detección anterior)
    const c = getCookie("av_sede");
    if (c && VALID.includes(c)) { setSede(c); return; }
    // 3) detección por IP vía endpoint edge sin cache
    fetch("/api/geo")
      .then((r) => r.json())
      .then((d) => { if (d?.sede && VALID.includes(d.sede)) { setCookie(d.sede); setSede(d.sede); } })
      .catch(() => {});
  }, []);

  if (!sede) return null;

  const cambiar = (e: React.ChangeEvent<HTMLSelectElement>) => { const v = e.target.value; setCookie(v); setSede(v); router.push(`/depilacion-laser/${v}`); };
  const cerrar = () => { sessionStorage.setItem("av_geo_dismiss", "1"); setSede(null); };

  return (
    <div style={{ background: "linear-gradient(90deg,#2a1433,#5a2570)", color: "#e6d5ee", fontSize: 14, padding: "9px 16px", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, flexWrap: "wrap", textAlign: "center" }}>
      <span><span aria-hidden="true">📍</span> Te detectamos cerca de <b style={{ color: "#fff" }}>{CIUDAD[sede]}</b></span>
      <Link href={`/depilacion-laser/${sede}`} style={{ color: "#fff", fontFamily: "'Oswald',sans-serif", letterSpacing: ".08em", fontSize: 13, textDecoration: "underline", textUnderlineOffset: 3 }}>Ver sede →</Link>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "#cbaad9" }}>
        ¿Otra?
        <select value={sede} onChange={cambiar} aria-label="Cambiar sede" style={{ background: "transparent", color: "#fff", border: "1px solid #9a5bb0", borderRadius: 6, padding: "2px 6px", fontFamily: "'Jost',sans-serif" }}>
          {Object.entries(CIUDAD).map(([slug, c]) => <option key={slug} value={slug} style={{ color: "#2e1638" }}>{c}</option>)}
        </select>
      </label>
      <button onClick={cerrar} aria-label="Cerrar" style={{ background: "transparent", border: 0, color: "#cbaad9", fontSize: 16, cursor: "pointer", lineHeight: 1 }}>✕</button>
    </div>
  );
}
