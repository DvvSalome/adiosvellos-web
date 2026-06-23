import { NextResponse, type NextRequest } from "next/server";

const SLUGS = ["cucuta", "ibague", "barranquilla"];

// Prioridad: ?sede= (link compartible) → cookie (elección guardada) → geo por IP (Vercel headers).
function detectarSede(req: NextRequest): string | null {
  const q = req.nextUrl.searchParams.get("sede");
  if (q && SLUGS.includes(q)) return q;

  const cookie = req.cookies.get("av_sede")?.value;
  if (cookie && SLUGS.includes(cookie)) return cookie;

  const city = decodeURIComponent(req.headers.get("x-vercel-ip-city") || "").toLowerCase();
  const region = (req.headers.get("x-vercel-ip-country-region") || "").toUpperCase();
  const country = (req.headers.get("x-vercel-ip-country") || "").toUpperCase();

  if (city.includes("ibagu")) return "ibague";
  if (city.includes("barranquilla")) return "barranquilla";
  if (city.includes("cucut")) return "cucuta";

  if (country === "CO") {
    if (region === "TOL") return "ibague";        // Tolima
    if (region === "ATL") return "barranquilla";  // Atlántico
    if (region === "NSA") return "cucuta";         // Norte de Santander
  }
  return null;
}

export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const sede = detectarSede(req);
  if (sede) {
    res.cookies.set("av_sede", sede, { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets|.*\\.(?:png|jpg|jpeg|svg|ico|webp)).*)"],
};
