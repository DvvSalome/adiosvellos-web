import Link from "next/link";
import Image from "next/image";
import { NEGOCIO, SEDES } from "@/lib/site";
import { SedeNav } from "./SedeNav";

const BAND = "linear-gradient(118deg,#2a1433 0%,#5a2570 55%,#763088 100%)";

// Sin WhatsApp todavía → caemos al Instagram (su canal real). Cuando carguen el número, va a wa.me.
export const ctaHref = (msg = "Hola, quiero agendar mi valoración gratis de depilación láser", phone?: string) => {
  const wa = phone || NEGOCIO.whatsapp;
  return wa ? `https://wa.me/${wa}?text=${encodeURIComponent(msg)}` : NEGOCIO.instagram;
};
export const ctaLabel = NEGOCIO.whatsapp ? "Agendar por WhatsApp" : "Agendar por Instagram";

export function Header() {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 40, background: "rgba(247,243,249,.85)", backdropFilter: "blur(10px)", borderBottom: "1px solid #ece2f1" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" aria-label="Adiós Vellos · inicio" style={{ display: "flex", alignItems: "center" }}>
          <Image src="/assets/logo-purple.png" alt="Adiós Vellos · Depilación Láser" width={150} height={48} priority style={{ height: 44, width: "auto" }} />
        </Link>
        <nav style={{ display: "flex", gap: 22, alignItems: "center" }}>
          <SedeNav />
          <Link href="/sobre-nosotros" style={{ fontSize: 14, color: "#5a4a66", fontFamily: "'Oswald',sans-serif", letterSpacing: ".04em", paddingBottom: 2, borderBottom: "2px solid transparent" }} className="nav-hide">Nosotros</Link>
          <a href={ctaHref()} target="_blank" rel="noopener" className="btn btn-primary" style={{ padding: "9px 18px" }}>Agendar</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer style={{ background: BAND, color: "#e6d5ee", marginTop: 80 }}>
      <div className="footer-grid" style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 24px 30px" }}>
        <div>
          <Image src="/assets/logo-wht.png" alt="Adiós Vellos" width={120} height={60} style={{ height: 56, width: "auto" }} />
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: 18, color: "#cbaad9", margin: "12px 0 0" }}>{NEGOCIO.tagline}</p>
        </div>
        <div>
          <div style={{ fontFamily: "'Oswald',sans-serif", letterSpacing: ".2em", fontSize: 13, color: "#cbaad9", marginBottom: 12 }}>SEDES</div>
          {SEDES.map((s) => <div key={s.slug} style={{ marginBottom: 6 }}><Link href={`/depilacion-laser/${s.slug}`} style={{ color: "#e6d5ee", fontSize: 14 }}>{s.ciudad}, {s.departamento}</Link></div>)}
        </div>
        <div>
          <div style={{ fontFamily: "'Oswald',sans-serif", letterSpacing: ".2em", fontSize: 13, color: "#cbaad9", marginBottom: 12 }}>CONTACTO</div>
          <a href={NEGOCIO.instagram} target="_blank" rel="noopener" style={{ color: "#e6d5ee", fontSize: 14, display: "block", marginBottom: 6 }}>Instagram {NEGOCIO.instagramUser}</a>
          <a href={ctaHref()} target="_blank" rel="noopener" style={{ color: "#e6d5ee", fontSize: 14 }}>{ctaLabel}</a>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(203,170,217,.2)", padding: "16px 24px", textAlign: "center", fontSize: 12, color: "#c9b6d4" }}>
        © {new Date().getFullYear()} Adiós Vellos · Depilación láser de diodo · Cúcuta · Ibagué · Barranquilla
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={ctaHref()} target="_blank" rel="noopener" className="wa-float" aria-label={ctaLabel}>
      <span className="wa-ic" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.04a9.87 9.87 0 0 0 4.71 1.197h.005zm5.683-5.207c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
        </svg>
      </span>
      <span className="wa-tx">{NEGOCIO.whatsapp ? "Escríbenos" : "Agendar"}</span>
    </a>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 400, fontSize: 12, letterSpacing: ".34em", color: "#7d3f95" }}>{children}</div>;
}
