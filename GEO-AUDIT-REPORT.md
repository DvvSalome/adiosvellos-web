# GEO Audit Report: Adiós Vellos

**Audit Date:** 2026-06-23
**URL:** https://adiosvellos-web.vercel.app
**Business Type:** Local Business (clínica de depilación láser, multisede: Cúcuta · Ibagué · Barranquilla)
**Pages Analyzed:** 4 (home + 3 páginas de ciudad)
**Método:** skill `geo` + 5 subagentes especializados en paralelo

---

## Executive Summary

**Overall GEO Score: 38/100 (Critical, al borde de Poor)**

El sitio tiene una **base técnica excelente** (Next.js SSG: todo el contenido y el JSON-LD viajan en el HTML, robots abierto a todos los bots de IA) y un schema válido. Pero como **negocio local** es casi invisible para los motores de IA: faltan los datos que de verdad mueven la aguja — **NAP real (dirección/teléfono), Google Business Profile, contenido sustancial, autoridad de marca y dominio propio**. Hay además una **colisión de entidad** seria: existe otra "Adios Vellos" consolidada en `adiosvellos.com`/`.co`.

### Score Breakdown

| Categoría | Score | Peso | Ponderado |
|---|---|---|---|
| AI Citability | 34/100 | 25% | 8.5 |
| Brand Authority | 8/100 | 20% | 1.6 |
| Content E-E-A-T | 25/100 | 20% | 5.0 |
| Technical GEO | 86/100 | 15% | 12.9 |
| Schema & Structured Data | 58/100 | 10% | 5.8 |
| Platform Optimization | 41/100 | 10% | 4.1 |
| **Overall GEO Score** | | | **38/100** |

**Lectura:** la nota técnica (86) sostiene el puntaje; lo hunden Brand Authority (8) y Content (25). Es un sitio bien construido pero **vacío de las señales de negocio real** que la IA necesita para recomendarlo.

---

## Critical Issues (Fix Immediately)

1. **Colisión de entidad.** Otra "Adios Vellos" (cadena Bogotá, `adiosvellos.com`/`.co`) ya es la entidad reconocida. Una IA que oiga "Adiós Vellos" resuelve a ESA marca. → Diferenciar siempre como **"Adiós Vellos | Depilación Láser (Cúcuta/Ibagué)"** + `@adiosvellos_col` como `sameAs`. El `.com` está tomado → elegir otro dominio (ej. `adiosvelloslaser.co`).
2. **Sin Google Business Profile + NAP real.** Las páginas dicen literalmente "Dirección por confirmar"; el JSON-LD no tiene `streetAddress`/`telephone`/`geo`. Sin esto el sitio es **estructuralmente inelegible** para el local pack de Google/Gemini y para que cualquier IA lo recomiende como negocio físico. Palanca #1.
3. **Contenido crítico (24/100) en un sector YMYL (salud/piel).** Sin "Sobre nosotros", sin credenciales del equipo, sin testimonios reales, datos placeholder. La confianza es lo que más pesa acá y casi no existe.

## High Priority Issues

4. **Nota de desarrollo visible en producción:** el texto "(Cargá la dirección y teléfono reales para activar el mapa…)" aparece en las páginas de ciudad. Sacar ya — parece sin terminar.
5. **Contenido animado con `opacity:0` inline (~21 bloques):** el texto está en el DOM, pero crawlers de IA que parsean DOM sin ejecutar JS (GPTBot/ClaudeBot/Perplexity) podrían descartarlo como "no visible". Hacer que el estado inicial sea visible y animar solo con JS.
6. **Dominio `*.vercel.app`** (no marca) → erosiona autoridad en las 5 plataformas. Migrar a dominio propio.
7. **Brand authority casi nula fuera de Instagram:** sin Wikipedia, Reddit, YouTube, LinkedIn, reseñas Google. `sameAs` solo IG.
8. **Citabilidad baja (34):** bloques cortos, densidad estadística 0, sin datos concretos (sesiones, duración, fototipos, precios).

## Medium Priority Issues

9. **Cookie de geo cacheada:** el `Set-Cookie: av_sede` se sirve desde caché estático (todos reciben el mismo valor) → la auto-detección por IP no personaliza. Mover la detección a un endpoint edge sin cache o al cliente post-hidratación.
10. **`Service` por zona no modelado** (solo `makesOffer` genérico) → agregar `hasOfferCatalog` con las 6 zonas.
11. **Sin `AggregateRating`/`Review`** (agregar solo con reseñas reales).
12. **Páginas de ciudad delgadas (~290 palabras) y duplicadas** (misma plantilla) + sin FAQ local.
13. **Headers de seguridad faltantes** (solo HSTS): falta CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
14. **Sin `llms.txt`** (404).

## Low Priority Issues

15. Sitemap sin `<lastmod>`. · 16. Sin fechas de publicación/actualización visibles. · 17. Title del home algo largo (73 chars). · 18. `image` del schema apunta al logo en todas las sedes (idealmente foto real del local). · 19. FAQ sin profundidad ni FAQs YMYL (contraindicaciones, embarazo, post-sesión).

---

## Category Deep Dives

### AI Citability (34/100) — Poor
Home: 2 bloques extraíbles, promedio 31 (D/F). `statistical_density = 0` y `uniqueness_signals = 0` en todos. El FAQPage es el mejor activo pero las respuestas son genéricas. Fragmentación del texto por spans animados ("Adiós Vellos enCúcuta").

### Brand Authority (8/100) — Critical
Wikipedia 0/30, Reddit 0/20, YouTube 0/15, LinkedIn 0/10, nicho ~8/25 (solo IG ~8.3k + Facebook con 0 reseñas). Colisión de entidad con la cadena homónima. Barranquilla no corroborada externamente (coherente: es sede nueva).

### Content E-E-A-T (25/100) — Critical
Experience 4/25 · Expertise 5/25 · Authoritativeness 6/25 · Trust 11/25 (solo HTTPS+HSTS salvan). Sin About, sin equipo/credenciales, sin precios, sin política de privacidad. ~150 palabras en home, ~70-90 por ciudad. Las 3 ciudades = misma plantilla.

### Technical GEO (86/100) — Good
SSG real (HTML prerenderizado, `X-Nextjs-Prerender:1`), robots `Allow:/` para todos los bots IA, sitemap válido, canonicals correctos, meta/OG/Twitter completos, mobile OK. Baja por: bloques `opacity:0`, headers de seguridad ausentes, cookie geo cacheada. **Sin issues críticos** — la fundación es la fortaleza del sitio.

### Schema & Structured Data (58/100) — Fair
100% JSON-LD válido, cero errores. HealthAndBeautyBusiness (global + sede) + FAQPage + BreadcrumbList. Techo limitado por NAP placeholder. Falta: `geo`, `openingHoursSpecification`, `Service`/`OfferCatalog` por zona, `AggregateRating`, `@id`/`branchOf` para enlazar sedes al global, `sameAs` ampliado.

### Platform Optimization (41/100) — Poor
Bing Copilot 50 (mejor, por robots abierto), ChatGPT 42, Perplexity 40, AI Overviews 38, Gemini 33 (peor, depende del ecosistema Google que no existe aquí). Sin GBP = inelegible para el local pack.

---

## Quick Wins (Esta semana — los que SÍ dependen de código)

1. **Sacar la nota de dev "Cargá la dirección…"** de las páginas de ciudad.
2. **Arreglar el `opacity:0`**: estado inicial visible, animar solo con JS (clase `.js` en `<html>` o keyframes que terminen en opacity:1).
3. **Publicar `/llms.txt`** (nombre completo + 1 línea + secciones por sede con enlaces).
4. **Agregar headers de seguridad** en `next.config`/`vercel.json` (sube Security de 55 a ~95).
5. **`<lastmod>` en el sitemap** + `Service`/`OfferCatalog` con las 6 zonas en el JSON-LD.

## 30-Day Action Plan

### Semana 1 — Desbloqueo de negocio (depende de datos del cliente)
- [ ] Definir **dominio propio** (el `.com` está tomado → ej. `adiosvelloslaser.co`).
- [ ] Reunir **NAP real** (dirección + teléfono/WhatsApp) de Cúcuta e Ibagué (Barranquilla cuando exista físicamente).
- [ ] Abrir/verificar **Google Business Profile** por sede.

### Semana 2 — Confianza y contenido
- [ ] Página **"Sobre nosotros"** + credenciales del equipo (quién opera el láser, formación, equipo/dispositivo) + política de privacidad.
- [ ] Cargar NAP real en el JSON-LD (`streetAddress`, `telephone`, `geo`, `openingHoursSpecification`, `branchOf`).
- [ ] Quitar placeholders del sitio; conectar mapa por sede.

### Semana 3 — Citabilidad y schema
- [ ] Reescribir FAQ como answer-blocks con **números concretos** (duración, nº de sesiones, fototipos I-VI, 808 nm).
- [ ] Engordar páginas de ciudad a 600-900 palabras útiles (cuidados pre/post, contraindicaciones, qué esperar por fototipo) — diferenciadas por ciudad.
- [ ] `Service`/`OfferCatalog` por zona + `llms.txt` + `<lastmod>`.

### Semana 4 — Autoridad fuera de Instagram
- [ ] LinkedIn company page; Reels → YouTube con transcripción; impulsar reseñas en Google.
- [ ] Ítem en **Wikidata** + perfiles consistentes (Facebook, directorios tipo clinicasesteticas.com.co).
- [ ] `sameAs` ampliado; `AggregateRating` con reseñas reales.

---

## Appendix: Pages Analyzed

| URL | Tipo | Estado |
|---|---|---|
| / | Home (hero, zonas, FAQ, sedes) | 200 · SSG · schema OK |
| /depilacion-laser/cucuta | Landing ciudad | 200 · NAP placeholder |
| /depilacion-laser/ibague | Landing ciudad | 200 · NAP placeholder |
| /depilacion-laser/barranquilla | Landing ciudad | 200 · NAP placeholder · sede no corroborada |
