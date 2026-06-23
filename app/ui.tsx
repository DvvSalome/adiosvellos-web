import Link from "next/link";
import Image from "next/image";
import { NEGOCIO, SEDES } from "@/lib/site";

const BAND = "linear-gradient(118deg,#2a1433 0%,#5a2570 55%,#763088 100%)";

// Sin WhatsApp todavía → caemos al Instagram (su canal real). Cuando carguen el número, va a wa.me.
export const ctaHref = (msg = "Hola, quiero agendar mi depilación láser") =>
  NEGOCIO.whatsapp ? `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(msg)}` : NEGOCIO.instagram;
export const ctaLabel = NEGOCIO.whatsapp ? "Agendar por WhatsApp" : "Agendar por Instagram";

export function Header() {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 40, background: "rgba(247,243,249,.85)", backdropFilter: "blur(10px)", borderBottom: "1px solid #ece2f1" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" aria-label="Adiós Vellos · inicio" style={{ display: "flex", alignItems: "center" }}>
          <Image src="/assets/logo-purple.png" alt="Adiós Vellos · Depilación Láser" width={150} height={48} priority style={{ height: 44, width: "auto" }} />
        </Link>
        <nav style={{ display: "flex", gap: 22, alignItems: "center" }}>
          {SEDES.map((s) => (
            <Link key={s.slug} href={`/depilacion-laser/${s.slug}`} style={{ fontSize: 14, color: "#5a4a66", fontFamily: "'Oswald',sans-serif", letterSpacing: ".04em" }} className="nav-hide">{s.ciudad}</Link>
          ))}
          <Link href="/sobre-nosotros" style={{ fontSize: 14, color: "#5a4a66", fontFamily: "'Oswald',sans-serif", letterSpacing: ".04em" }} className="nav-hide">Nosotros</Link>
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
      ● {NEGOCIO.whatsapp ? "WhatsApp" : "Agendar"}
    </a>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 400, fontSize: 12, letterSpacing: ".34em", color: "#9a5bb0" }}>{children}</div>;
}
