import Link from "next/link";
import Image from "next/image";
import { Header, Footer, WhatsAppFloat, Eyebrow, ctaHref, ctaLabel } from "./ui";
import { SEDES, ZONAS, FAQ } from "@/lib/site";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />

      {/* HERO */}
      <section style={{ background: "linear-gradient(118deg,#2a1433 0%,#5a2570 55%,#763088 100%)", color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "90px 24px 96px", position: "relative", zIndex: 1 }}>
          <Eyebrow><span style={{ color: "#cbaad9" }}>DEPILACIÓN LÁSER DIODO · CÚCUTA · IBAGUÉ · BARRANQUILLA</span></Eyebrow>
          <h1 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(40px,7vw,76px)", lineHeight: .98, letterSpacing: ".02em", color: "#fff", margin: "16px 0 0", maxWidth: 760 }}>
            Dile <span style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontWeight: 500, color: "#e6c9f0" }}>adiós</span> a los vellos.
          </h1>
          <p style={{ fontSize: 19, color: "#e6d5ee", maxWidth: 560, margin: "22px 0 0", lineHeight: 1.6 }}>
            Depilación láser de diodo: resultados duraderos, seguros y para todo tipo de piel. Agendá tu valoración hoy.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 34, flexWrap: "wrap" }}>
            <a href={ctaHref()} target="_blank" rel="noopener" className="btn btn-primary" style={{ background: "#fff", color: "#703080" }}>{ctaLabel}</a>
            <a href="#zonas" className="btn btn-ghost">Ver zonas</a>
          </div>
        </div>
        <div style={{ position: "absolute", right: -80, top: -80, width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle,#9a5bb055,transparent 70%)" }} />
      </section>

      {/* PROPUESTA */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "70px 24px 30px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
          {[
            { t: "Tecnología diodo", d: "El estándar de oro en depilación láser: eficaz, con cabezal frío para tu comodidad." },
            { t: "Para todo tipo de piel", d: "Parámetros ajustados a tu fototipo en una valoración previa personalizada." },
            { t: "Resultados que duran", d: "Reducción progresiva y permanente del vello, sesión tras sesión." },
          ].map((c) => (
            <div key={c.t} className="reveal-card" style={{ background: "#fff", borderRadius: 14, padding: "26px 24px", border: "1px solid #ece2f1" }}>
              <h3 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 500, fontSize: 18, letterSpacing: ".06em", margin: "0 0 8px" }}>{c.t}</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ZONAS */}
      <section id="zonas" style={{ maxWidth: 1120, margin: "0 auto", padding: "50px 24px" }}>
        <Eyebrow>ZONAS</Eyebrow>
        <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: 40, letterSpacing: ".06em", margin: "8px 0 28px" }}>Tratamientos por zona</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {ZONAS.map((z) => (
            <div key={z.nombre} className="reveal-card" style={{ background: "#fff", borderRadius: 14, padding: "22px", border: "1px solid #ece2f1" }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: 22, color: "#9a5bb0" }}>{z.nombre}</div>
              <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.55 }}>{z.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEDES */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "50px 24px" }}>
        <Eyebrow>NUESTRAS SEDES</Eyebrow>
        <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: 40, letterSpacing: ".06em", margin: "8px 0 28px" }}>Estamos cerca tuyo</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {SEDES.map((s) => (
            <Link key={s.slug} href={`/depilacion-laser/${s.slug}`} className="reveal-card" style={{ background: "linear-gradient(160deg,#fffdfe,#f5eff8)", borderRadius: 16, padding: "28px 24px", border: "1px solid #e6dbec", display: "block" }}>
              <h3 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 500, fontSize: 24, letterSpacing: ".04em", margin: 0, color: "#2e1638" }}>{s.ciudad}</h3>
              <div style={{ color: "#8a7795", fontSize: 14, marginTop: 4 }}>{s.departamento}</div>
              <div style={{ color: "#703080", fontFamily: "'Oswald',sans-serif", fontSize: 13, letterSpacing: ".08em", marginTop: 16 }}>VER SEDE →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ maxWidth: 820, margin: "0 auto", padding: "50px 24px" }}>
        <Eyebrow>PREGUNTAS FRECUENTES</Eyebrow>
        <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: 40, letterSpacing: ".06em", margin: "8px 0 24px" }}>Lo que más nos preguntan</h2>
        <div style={{ display: "grid", gap: 12 }}>
          {FAQ.map((f) => (
            <details key={f.q} style={{ background: "#fff", borderRadius: 12, padding: "18px 22px", border: "1px solid #ece2f1" }}>
              <summary style={{ cursor: "pointer", fontFamily: "'Jost',sans-serif", fontWeight: 500, color: "#2e1638", fontSize: 16 }}>{f.q}</summary>
              <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.6 }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "20px 24px 10px" }}>
        <div style={{ background: "linear-gradient(118deg,#2a1433,#763088)", borderRadius: 20, padding: "48px 40px", textAlign: "center", color: "#fff" }}>
          <Image src="/assets/logo-wht.png" alt="Adiós Vellos" width={120} height={60} style={{ height: 54, width: "auto", margin: "0 auto" }} />
          <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: 34, letterSpacing: ".06em", color: "#fff", margin: "18px 0 8px" }}>Empezá tu tratamiento hoy</h2>
          <p style={{ color: "#e6d5ee", margin: "0 0 24px" }}>Escribinos y agendá tu valoración en la sede más cercana.</p>
          <a href={ctaHref()} target="_blank" rel="noopener" className="btn btn-primary" style={{ background: "#fff", color: "#703080" }}>{ctaLabel}</a>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
