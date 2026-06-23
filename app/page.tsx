import Link from "next/link";
import Image from "next/image";
import { Header, Footer, WhatsAppFloat, Eyebrow, ctaHref, ctaLabel } from "./ui";
import { Reveal, Parallax } from "./motion";
import { SEDES, ZONAS, FAQ } from "@/lib/site";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const orb = (color: string): React.CSSProperties => ({ position: "absolute", borderRadius: "50%", background: `radial-gradient(circle,${color},transparent 70%)`, pointerEvents: "none" });

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />

      {/* HERO con fondo visual (malla aurora + grano) y parallax */}
      <section className="hero-grain" style={{ color: "#fff", position: "relative", overflow: "hidden" }}>
        <Parallax speed={0.18} style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <div className="hero-bg" />
        </Parallax>
        <Parallax speed={0.4} style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <span className="float-a" style={{ ...orb("#e6c9f055"), right: -120, top: -140, width: 520, height: 520 }} />
        </Parallax>
        <Parallax speed={0.65} style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <span className="float-b" style={{ ...orb("#cbaad94d"), left: -100, bottom: -180, width: 380, height: 380 }} />
        </Parallax>
        <div className="hero-veil" />
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "112px 24px 118px", position: "relative", zIndex: 1 }}>
          <Eyebrow><span style={{ color: "#cbaad9" }}>DEPILACIÓN LÁSER DIODO · CÚCUTA · IBAGUÉ · BARRANQUILLA</span></Eyebrow>
          <h1 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(40px,7vw,78px)", lineHeight: .98, letterSpacing: ".02em", color: "#fff", margin: "16px 0 0", maxWidth: 780 }}>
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
      </section>

      {/* MARQUEE de marca */}
      <div className="marquee" style={{ background: "#2a1433", borderTop: "1px solid #5a2570", borderBottom: "1px solid #5a2570", padding: "13px 0" }}>
        <div className="marquee-track" style={{ fontFamily: "'Oswald',sans-serif", letterSpacing: ".24em", fontSize: 13, color: "#cbaad9" }}>
          {[0, 1].map((i) => (
            <span key={i} style={{ paddingRight: 0 }}>{"DILE ADIÓS A LOS VELLOS · DEPILACIÓN LÁSER DIODO · CÚCUTA · IBAGUÉ · BARRANQUILLA · ".repeat(4)}</span>
          ))}
        </div>
      </div>

      {/* PROPUESTA */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "70px 24px 30px" }}>
        <div className="grid-3">
          {[
            { t: "Tecnología diodo", d: "El estándar de oro en depilación láser: eficaz, con cabezal frío para tu comodidad." },
            { t: "Para todo tipo de piel", d: "Parámetros ajustados a tu fototipo en una valoración previa personalizada." },
            { t: "Resultados que duran", d: "Reducción progresiva y permanente del vello, sesión tras sesión." },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 90}>
              <div className="reveal-card" style={{ background: "#fff", borderRadius: 14, padding: "26px 24px", border: "1px solid #ece2f1", height: "100%" }}>
                <h3 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 500, fontSize: 18, letterSpacing: ".06em", margin: "0 0 8px" }}>{c.t}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ZONAS */}
      <section id="zonas" style={{ maxWidth: 1120, margin: "0 auto", padding: "50px 24px" }}>
        <Reveal>
          <Eyebrow>ZONAS</Eyebrow>
          <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(26px,5vw,40px)", letterSpacing: ".06em", margin: "8px 0 28px" }}>Tratamientos por zona</h2>
        </Reveal>
        <div className="grid-3">
          {ZONAS.map((z, i) => (
            <Reveal key={z.nombre} delay={(i % 3) * 80}>
              <div className="reveal-card" style={{ background: "#fff", borderRadius: 14, padding: "22px", border: "1px solid #ece2f1", height: "100%" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: 22, color: "#9a5bb0" }}>{z.nombre}</div>
                <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.55 }}>{z.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BANDA PARALLAX (frase de marca) */}
      <section style={{ position: "relative", overflow: "hidden", background: "linear-gradient(118deg,#2a1433,#5a2570)", color: "#fff", margin: "40px 0" }}>
        <Parallax speed={0.4} style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <span style={{ ...orb("#9a5bb055"), left: "10%", top: -120, width: 360, height: 360 }} />
          <span style={{ ...orb("#cbaad93d"), right: "8%", bottom: -150, width: 300, height: 300 }} />
        </Parallax>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "90px 24px", position: "relative", zIndex: 1, textAlign: "center" }}>
          <Reveal>
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: "clamp(26px,4vw,40px)", lineHeight: 1.3, color: "#f0e6f4", margin: 0 }}>
              “Tecnología de diodo, manos expertas y un trato que se siente. Tu piel suave, sin vueltas.”
            </p>
            <div style={{ fontFamily: "'Oswald',sans-serif", letterSpacing: ".26em", fontSize: 12, color: "#cbaad9", marginTop: 22 }}>ADIÓS VELLOS</div>
          </Reveal>
        </div>
      </section>

      {/* SEDES */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "50px 24px" }}>
        <Reveal>
          <Eyebrow>NUESTRAS SEDES</Eyebrow>
          <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(26px,5vw,40px)", letterSpacing: ".06em", margin: "8px 0 28px" }}>Estamos cerca tuyo</h2>
        </Reveal>
        <div className="grid-3">
          {SEDES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 90}>
              <Link href={`/depilacion-laser/${s.slug}`} className="reveal-card" style={{ background: "linear-gradient(160deg,#fffdfe,#f5eff8)", borderRadius: 16, padding: "28px 24px", border: "1px solid #e6dbec", display: "block", height: "100%" }}>
                <h3 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 500, fontSize: 24, letterSpacing: ".04em", margin: 0, color: "#2e1638" }}>{s.ciudad}</h3>
                <div style={{ color: "#8a7795", fontSize: 14, marginTop: 4 }}>{s.departamento}</div>
                <div style={{ color: "#703080", fontFamily: "'Oswald',sans-serif", fontSize: 13, letterSpacing: ".08em", marginTop: 16 }}>VER SEDE →</div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ maxWidth: 820, margin: "0 auto", padding: "50px 24px" }}>
        <Reveal>
          <Eyebrow>PREGUNTAS FRECUENTES</Eyebrow>
          <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(26px,5vw,40px)", letterSpacing: ".06em", margin: "8px 0 24px" }}>Lo que más nos preguntan</h2>
        </Reveal>
        <div style={{ display: "grid", gap: 12 }}>
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={(i % 3) * 70}>
              <details style={{ background: "#fff", borderRadius: 12, padding: "18px 22px", border: "1px solid #ece2f1" }}>
                <summary style={{ cursor: "pointer", fontFamily: "'Jost',sans-serif", fontWeight: 500, color: "#2e1638", fontSize: 16 }}>{f.q}</summary>
                <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.6 }}>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "20px 24px 10px" }}>
        <Reveal>
          <div style={{ background: "linear-gradient(118deg,#2a1433,#763088)", borderRadius: 20, padding: "48px 40px", textAlign: "center", color: "#fff", position: "relative", overflow: "hidden" }}>
            <Image src="/assets/logo-wht.png" alt="Adiós Vellos" width={120} height={60} style={{ height: 54, width: "auto", margin: "0 auto" }} />
            <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: 34, letterSpacing: ".06em", color: "#fff", margin: "18px 0 8px" }}>Empezá tu tratamiento hoy</h2>
            <p style={{ color: "#e6d5ee", margin: "0 0 24px" }}>Escribinos y agendá tu valoración en la sede más cercana.</p>
            <a href={ctaHref()} target="_blank" rel="noopener" className="btn btn-primary" style={{ background: "#fff", color: "#703080" }}>{ctaLabel}</a>
          </div>
        </Reveal>
      </section>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
