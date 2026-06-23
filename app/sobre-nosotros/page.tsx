import type { Metadata } from "next";
import Image from "next/image";
import { Header, Footer, WhatsAppFloat, Eyebrow, ctaHref, ctaLabel } from "../ui";
import { Reveal } from "../motion";
import { NEGOCIO, EQUIPO, FUNDACION, SEDES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description: "Conocé a Adiós Vellos: depilación láser de diodo en Cúcuta, Ibagué y Barranquilla. Nuestro equipo, nuestra tecnología y por qué miles de mujeres nos eligen.",
  alternates: { canonical: "/sobre-nosotros" },
};

const VALORES = [
  { t: "Tecnología de diodo", d: "Trabajamos con láser de diodo de cabezal frío, el estándar de oro: eficaz, cómodo y seguro en todo tipo de piel." },
  { t: "Seguridad y confianza", d: "Cada tratamiento arranca con una valoración personalizada. Ajustamos los parámetros a tu fototipo y cuidamos cada sesión." },
  { t: "Libertad", d: "Menos tiempo depilándote, más tiempo disfrutando. Nuestra meta es que te olvides de la cuchilla y la cera para siempre." },
  { t: "Piel suave, siempre", d: "Resultados que duran, sesión tras sesión. Acompañamos tu proceso hasta que la piel quede como querés." },
];

// las placas reales del Instagram del cliente, traídas de @adiosvellos_col
const IG = [1, 2, 3, 4, 5, 6];

export default function SobreNosotros() {
  const equipoReal = EQUIPO.filter((m) => !m.nombre.startsWith("["));
  const fundacionReal = !FUNDACION.startsWith("[");
  return (
    <>
      <Header />

      {/* HERO */}
      <section style={{ background: "linear-gradient(118deg,#2a1433 0%,#5a2570 55%,#763088 100%)", color: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "78px 24px 84px", textAlign: "center" }}>
          <Eyebrow><span style={{ color: "#cbaad9" }}>QUIÉNES SOMOS</span></Eyebrow>
          <h1 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(36px,6vw,64px)", lineHeight: 1, letterSpacing: ".04em", color: "#fff", margin: "14px 0 0" }}>
            Depilación láser, <span style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontWeight: 500, color: "#e6c9f0" }}>para mujeres libres</span>.
          </h1>
          <p style={{ fontSize: 18, color: "#e6d5ee", margin: "22px auto 0", maxWidth: 620, lineHeight: 1.6 }}>
            Somos Adiós Vellos. Hacemos depilación láser de diodo en Cúcuta, Ibagué y Barranquilla, con un objetivo simple: que dejes de pelear con el vello y vuelvas a tu vida.
          </p>
        </div>
      </section>

      {/* HISTORIA */}
      <section style={{ maxWidth: 820, margin: "0 auto", padding: "64px 24px 20px" }}>
        <Reveal>
          <Eyebrow>NUESTRA HISTORIA</Eyebrow>
          <h2 className="h-sec" style={{ margin: "8px 0 18px", fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(26px,5vw,40px)", letterSpacing: ".06em", color: "#2e1638" }}>
            Por qué existimos
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: "#5a4a66", margin: "0 0 16px" }}>
            Adiós Vellos nació{fundacionReal ? ` en ${FUNDACION}` : ""} con una idea clara: la depilación láser no tiene por qué ser cara, incómoda ni intimidante. Empezamos en una sede y hoy acompañamos a mujeres en Cúcuta, Ibagué y Barranquilla.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: "#5a4a66", margin: 0 }}>
            Creemos en explicar todo de frente, en cuidar cada piel como si fuera la nuestra, y en resultados reales que se ven sesión tras sesión. Eso es lo que nos trae clientas nuevas cada semana por recomendación de las que ya pasaron.
          </p>
        </Reveal>
      </section>

      {/* VALORES */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 24px" }}>
        <Reveal><Eyebrow>LO QUE NOS MUEVE</Eyebrow></Reveal>
        <div className="grid-3" style={{ marginTop: 18 }}>
          {VALORES.map((v, i) => (
            <Reveal key={v.t} delay={(i % 3) * 80}>
              <div className="reveal-card" style={{ background: "#fff", borderRadius: 14, padding: "24px", border: "1px solid #ece2f1", height: "100%" }}>
                <h3 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 500, fontSize: 18, letterSpacing: ".05em", margin: "0 0 8px", color: "#2e1638" }}>{v.t}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EQUIPO */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 24px" }}>
        <Reveal>
          <Eyebrow>NUESTRO EQUIPO</Eyebrow>
          <h2 className="h-sec" style={{ margin: "8px 0 8px", fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(26px,5vw,40px)", letterSpacing: ".06em", color: "#2e1638" }}>
            Quién te atiende
          </h2>
          <p style={{ fontSize: 15, color: "#6e5a7a", margin: "0 0 22px" }}>Profesionales formadas en depilación láser, que te explican cada paso y cuidan tu piel.</p>
        </Reveal>
        {equipoReal.length > 0 ? (
          <div className="grid-3">
            {equipoReal.map((m, i) => (
              <Reveal key={i} delay={(i % 3) * 80}>
                <div className="reveal-card" style={{ background: "linear-gradient(160deg,#fffdfe,#f5eff8)", borderRadius: 14, padding: "26px 24px", border: "1px solid #e6dbec", textAlign: "center", height: "100%" }}>
                  <div style={{ width: 72, height: 72, borderRadius: "50%", margin: "0 auto 14px", background: "linear-gradient(135deg,#9a5bb0,#763088)", display: "grid", placeItems: "center", color: "#fff", fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: 30 }}>AV</div>
                  <div style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 500, fontSize: 17, color: "#2e1638", letterSpacing: ".04em" }}>{m.nombre}</div>
                  <div style={{ color: "#703080", fontSize: 13, fontFamily: "'Oswald',sans-serif", letterSpacing: ".08em", margin: "4px 0" }}>{m.rol}</div>
                  <div style={{ color: "#6e5a7a", fontSize: 13 }}>{m.cred}</div>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div style={{ background: "linear-gradient(160deg,#fffdfe,#f5eff8)", border: "1px solid #e6dbec", borderRadius: 16, padding: "30px 28px", textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: 21, color: "#5a4a66", margin: 0, lineHeight: 1.6 }}>
                Un equipo de profesionales formadas en depilación láser de diodo, que te explican cada paso, cuidan tu piel y te acompañan sesión tras sesión.
              </p>
            </div>
          </Reveal>
        )}
      </section>

      {/* INSTAGRAM */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 24px" }}>
        <Reveal>
          <Eyebrow>NUESTRO DÍA A DÍA</Eyebrow>
          <h2 className="h-sec" style={{ margin: "8px 0 6px", fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(26px,5vw,40px)", letterSpacing: ".06em", color: "#2e1638" }}>
            Seguinos en Instagram
          </h2>
          <a href={NEGOCIO.instagram} target="_blank" rel="noopener" style={{ color: "#703080", fontWeight: 500, fontSize: 15 }}>{NEGOCIO.instagramUser} →</a>
        </Reveal>
        <div className="grid-3" style={{ marginTop: 20 }}>
          {IG.map((n, i) => (
            <Reveal key={n} delay={(i % 3) * 70}>
              <a href={NEGOCIO.instagram} target="_blank" rel="noopener" className="reveal-card" style={{ display: "block", borderRadius: 14, overflow: "hidden", border: "1px solid #ece2f1", lineHeight: 0 }}>
                <Image src={`/ig/ig-${n}.jpg`} alt={`Adiós Vellos · depilación láser de diodo — publicación ${n} de Instagram`} width={500} height={625} style={{ width: "100%", height: "auto" }} />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "24px 24px 10px" }}>
        <Reveal>
          <div style={{ background: "linear-gradient(118deg,#2a1433,#763088)", borderRadius: 20, padding: "44px 40px", textAlign: "center", color: "#fff" }}>
            <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(26px,4vw,34px)", letterSpacing: ".06em", color: "#fff", margin: "0 0 8px" }}>¿Lista para empezar?</h2>
            <p style={{ color: "#e6d5ee", margin: "0 0 24px" }}>Agendá tu valoración en {SEDES.map((s) => s.ciudad).join(", ")}.</p>
            <a href={ctaHref()} target="_blank" rel="noopener" className="btn btn-primary" style={{ background: "#fff", color: "#703080" }}>{ctaLabel}</a>
          </div>
        </Reveal>
      </section>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
