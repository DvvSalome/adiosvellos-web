import { NextRequest, NextResponse } from "next/server";

// Edge + sin cache: detecta la sede por IP en CADA request (los headers geo los
// inyecta Vercel). Devuelve solo la sede; el cliente decide qué hacer.
export const runtime = "edge";
export const dynamic = "force-dynamic";

const SLUGS = ["cucuta", "ibague", "barranquilla"];

export function GET(req: NextRequest) {
  const city = decodeURIComponent(req.headers.get("x-vercel-ip-city") || "").toLowerCase();
  const region = (req.headers.get("x-vercel-ip-country-region") || "").toUpperCase();
  const country = (req.headers.get("x-vercel-ip-country") || "").toUpperCase();

  let sede: string | null = null;
  if (city.includes("ibagu")) sede = "ibague";
  else if (city.includes("barranquilla")) sede = "barranquilla";
  else if (city.includes("cucut")) sede = "cucuta";
  else if (country === "CO") {
    if (region === "TOL") sede = "ibague";
    else if (region === "ATL") sede = "barranquilla";
    else if (region === "NSA") sede = "cucuta";
  }
  if (sede && !SLUGS.includes(sede)) sede = null;

  return NextResponse.json({ sede }, { headers: { "Cache-Control": "no-store" } });
}
