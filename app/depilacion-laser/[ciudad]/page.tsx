import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header, Footer, WhatsAppFloat, Eyebrow, ctaHref, ctaLabel } from "../../ui";
import { SEDES, getSede, ZONAS, NEGOCIO, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return SEDES.map((s) => ({ ciudad: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ ciudad: string }> }): Promise<Metadata> {
  const { ciudad } = await params;
  const s = getSede(ciudad);
  if (!s) return {};
  const title = `Depilación Láser en ${s.ciudad}`;
  const description = `Depilación láser de diodo en ${s.ciudad}, ${s.departamento}. Resultados permanentes para todo tipo de piel. Agendá tu valoración en Adiós Vellos.`;
  return {
    title,
    description,
    alternates: { canonical: `/depilacion-laser/${s.slug}` },
    openGraph: { title: `${title} | Adiós Vellos`, description, images: ["/assets/logo-purple.png"] },
  };
}

export default async function SedePage({ params }: { params: Promise<{ ciudad: string }> }) {
  const { ciudad } = await params;
  const s = getSede(ciudad);
  if (!s) notFound();

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: `Adiós Vellos · ${s.ciudad}`,
    description: `Depilación láser de diodo en ${s.ciudad}, ${s.departamento}.`,
    url: `${SITE_URL}/depilacion-laser/${s.slug}`,
    image: `${SITE_URL}/assets/logo-purple.png`,
    sameAs: [NEGOCIO.instagram],
    address: { "@type": "PostalAddress", addressLocality: s.ciudad, addressRegion: s.departamento, addressCountry: "CO", streetAddress: s.direccion || undefined },
    ...(s.telefono ? { telephone: s.telefono } : {}),
    ...(s.geo ? { geo: { "@type": "GeoCoordinates", latitude: s.geo.lat, longitude: s.geo.lng } } : {}),
    ...(s.mapsUrl ? { hasMap: s.mapsUrl } : {}),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "18:00",
    },
    priceRange: "$$",
    areaServed: { "@type": "City", name: s.ciudad },
    makesOffer: { "@type": "Offer", itemOffered: { "@type": "Service", name: "Depilación láser de diodo" } },
  };

  const mapHref = s.mapsUrl || (s.direccion ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Adiós Vellos ${s.direccion} ${s.ciudad}`)}` : "");

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: `Depilación láser en ${s.ciudad}`, item: `${SITE_URL}/depilacion-laser/${s.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Header />

      <section style={{ background: "linear-gradient(118deg,#2a1433 0%,#5a2570 55%,#763088 100%)", color: "#fff" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "72px 24px 78px" }}>
          <Eyebrow><span style={{ color: "#cbaad9" }}>{s.departamento.toUpperCase()}</span></Eyebrow>
          <h1 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: "clamp(34px,6vw,60px)", lineHeight: 1, color: "#fff", margin: "14px 0 0" }}>
            Depilación Láser en {s.ciudad}
          </h1>
          <p style={{ fontSize: 18, color: "#e6d5ee", maxWidth: 600, margin: "20px 0 0", lineHeight: 1.6 }}>
            Depilación láser de diodo en {s.ciudad}: tecnología de punta, atención personalizada y resultados que duran. Dile adiós a los vellos.
          </p>
          <div style={{ marginTop: 30 }}>
            <a href={ctaHref(`Hola, quiero agendar mi valoración gratis de depilación láser en ${s.ciudad}`, s.whatsapp)} target="_blank" rel="noopener" className="btn btn-primary" style={{ background: "#fff", color: "#703080" }}>{s.whatsapp ? "Agendar valoración gratis" : ctaLabel}</a>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "56px 24px" }}>
        <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 300, fontSize: 32, letterSpacing: ".05em", margin: "0 0 8px" }}>
          ¿Por qué elegir Adiós Vellos en {s.ciudad}?
        </h2>
        <p style={{ maxWidth: 720, lineHeight: 1.7, fontSize: 16 }}>
          En nuestra sede de {s.ciudad} trabajamos con láser de diodo, el estándar de oro en depilación definitiva: seguro,
          cómodo gracias a su cabezal frío y eficaz en todo tipo de piel. Cada tratamiento arranca con una valoración para
          ajustar los parámetros a tu fototipo y zona. Atendemos a {s.ciudad} y alrededores en {s.departamento}.
        </p>

        <div style={{ marginTop: 18, padding: "16px 20px", background: "#f5eff8", border: "1px solid #e6dbec", borderRadius: 10, fontSize: 14, color: "#6a5c74", lineHeight: 1.7 }}>
          {s.direccion ? (
            <>
              <span aria-hidden="true">📍</span> <b>{s.direccion}</b> — {s.ciudad}, {s.departamento}.<br />
              {s.telefono ? <><span aria-hidden="true">☎</span> WhatsApp <b>{s.telefono}</b> · </> : null}<span aria-hidden="true">🕗</span> {NEGOCIO.horario}.
              {mapHref ? <> · <a href={mapHref} target="_blank" rel="noopener" style={{ color: "#703080", fontWeight: 500 }}>Cómo llegar →</a></> : null}
            </>
          ) : (
            <><span aria-hidden="true">📍</span> Próximamente en <b>{s.ciudad}, {s.departamento}</b>. Escribinos por Instagram para agendar tu cita. <span aria-hidden="true">🕗</span> {NEGOCIO.horario}.</>
          )}
        </div>

        <h3 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 500, fontSize: 20, letterSpacing: ".06em", margin: "40px 0 16px" }}>Zonas que tratamos en {s.ciudad}</h3>
        <div className="grid-3">
          {ZONAS.map((z) => (
            <a key={z.nombre} href={ctaHref(`Hola, quiero agendar depilación de ${z.nombre} en ${s.ciudad}`, s.whatsapp)} target="_blank" rel="noopener" className="reveal-card" style={{ background: "#fff", borderRadius: 12, padding: "20px", border: "1px solid #ece2f1", display: "block", textDecoration: "none", color: "#5a4a66" }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: 20, color: "#834aa0" }}>{z.nombre}</div>
              <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.5 }}>{z.desc}</p>
            </a>
          ))}
        </div>

        <div style={{ marginTop: 40, fontSize: 15 }}>
          <span style={{ color: "#6e5a7a" }}>Otras sedes: </span>
          {SEDES.filter((o) => o.slug !== s.slug).map((o, i) => (
            <span key={o.slug}>
              {i > 0 && " · "}
              <Link href={`/depilacion-laser/${o.slug}`} style={{ color: "#703080", fontWeight: 500 }}>Depilación láser en {o.ciudad}</Link>
            </span>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
