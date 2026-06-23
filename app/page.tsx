import Link from "next/link";
import Image from "next/image";
import { Header, Footer, WhatsAppFloat, Eyebrow, ctaHref, ctaLabel } from "./ui";
import { Reveal, Parallax, Hero3DLayers } from "./motion";
import { ScrollProgress, LaserScroll, Stats, HeroTitle, Magnetic, LightThread, PielReveal } from "./gsap";
import { SEDES, ZONAS, FAQ, NEGOCIO } from "@/lib/site";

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
      <ScrollProgress />
      <Header />

      {/* HERO con fondo visual (malla aurora + grano) y parallax */}
      <section className="hero-grain" style={{ color: "#fff", position: "relative", overflow: "hidden" }}>
        <Parallax speed={150} zoom style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <div className="hero-bg" />
        </Parallax>
        <Parallax speed={-130} style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <span className="float-a" style={{ ...orb("#e6c9f055"), right: -120, top: -140, width: 520, height: 520 }} />
        </Parallax>
        <Parallax speed={230} style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <span className="float-b" style={{ ...orb("#cbaad94d"), left: -100, bottom: -180, width: 380, height: 380 }} />
        </Parallax>
        <Hero3DLayers />
        <div className="laser-sweep" />
        <div className="hero-veil" />
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "112px 24px 118px", position: "relative", zIndex: 1 }}>
          <Eyebrow><span style={{ color: "#cbaad9" }}>DEPILACIÓN LÁSER DIODO · CÚCUTA · IBAGUÉ · BARRANQUILLA</span></Eyebrow>
          <HeroTitle>
            Dile <span style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontWeight: 500, color: "#e6c9f0" }}>adiós</span> a los vellos.
          </HeroTitle>
          <p style={{ fontSize: 19, color: "#e6d5ee", maxWidth: 560, margin: "22px 0 0", lineHeight: 1.6 }}>
            Depilación láser de diodo: resultados duraderos, seguros y para todo tipo de piel. Agendá tu valoración hoy.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 34, flexWrap: "wrap" }}>
            <Magnetic>
              <a href={ctaHref()} target="_blank" rel="noopener" className="btn btn-primary" style={{ background: "#fff", color: "#703080" }}>{ctaLabel}</a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a href="#zonas" className="btn btn-ghost">Ver zonas</a>
            </Magnetic>
          </div>
          <p style={{ margin: "16px 0 0", fontSize: 14, color: "#e6d5ee", letterSpacing: ".02em" }}><span aria-hidden="true">✓</span> Primera valoración <b style={{ color: "#fff" }}>sin costo</b> · sin compromiso</p>
        </div>
      </section>

      {/* PROPUESTA */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "70px 24px 30px" }}>
        <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(24px,4.5vw,36px)", letterSpacing: ".06em", margin: "0 0 28px", color: "#2e1638", textAlign: "center" }}>Por qué la depilación láser de diodo</h2>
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

      {/* hilo de luz divisor */}
      <LightThread />

      {/* STATS animados */}
      <section style={{ padding: "34px 0 8px" }}>
        <Stats />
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
              <a href={ctaHref(`Hola, quiero agendar depilación de ${z.nombre}`)} target="_blank" rel="noopener" className="reveal-card" style={{ background: "#fff", borderRadius: 14, padding: "22px", border: "1px solid #ece2f1", height: "100%", display: "block", textDecoration: "none", color: "#5a4a66" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: 22, color: "#834aa0" }}>{z.nombre}</div>
                <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.55 }}>{z.desc}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TRATAMIENTO REAL — video del cliente con scroll-3D (canvas + image sequence) */}
      <LaserScroll />

      {/* INSTAGRAM — nuestro día a día (tarjetas al IG, igual que en Nosotros) */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "56px 24px 20px" }}>
        <Reveal>
          <Eyebrow>NUESTRO DÍA A DÍA</Eyebrow>
          <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(26px,5vw,40px)", letterSpacing: ".06em", margin: "8px 0 6px", color: "#2e1638" }}>Seguinos en Instagram</h2>
          <a href={NEGOCIO.instagram} target="_blank" rel="noopener" style={{ color: "#703080", fontWeight: 500, fontSize: 15 }}>{NEGOCIO.instagramUser} →</a>
        </Reveal>
        <div className="grid-3" style={{ marginTop: 20 }}>
          {[1, 2, 3, 4, 5, 6].map((n, i) => (
            <Reveal key={n} delay={(i % 3) * 70}>
              <a href={NEGOCIO.instagram} target="_blank" rel="noopener" className="reveal-card" style={{ display: "block", borderRadius: 14, overflow: "hidden", border: "1px solid #ece2f1", lineHeight: 0 }}>
                <Image src={`/ig/ig-${n}.jpg`} alt={`Adiós Vellos · depilación láser de diodo en Cúcuta e Ibagué — publicación ${n} de Instagram`} width={500} height={625} style={{ width: "100%", height: "auto" }} />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ANTES / DESPUÉS — slider de piel */}
      <PielReveal />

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
                <div style={{ color: "#6e5a7a", fontSize: 14, marginTop: 4 }}>{s.departamento}</div>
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
            <Magnetic>
              <a href={ctaHref()} target="_blank" rel="noopener" className="btn btn-primary" style={{ background: "#fff", color: "#703080" }}>{ctaLabel}</a>
            </Magnetic>
          </div>
        </Reveal>
      </section>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
