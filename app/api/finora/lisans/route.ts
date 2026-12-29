import { NextResponse, type NextRequest } from "next/server";
import { checkSchema } from "@/lib/finora/license";
import { getRelease } from "@/lib/finora/release";
import { checkIn } from "@/lib/finora/store";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/*
 * Finora programının lisans denetimi. Yanıttaki belge imzalıdır; program imzayı kendisi doğrular. Durdurulan veya
 * cihazı çıkarılan lisansta da son belge döner, böylece program durumu öğrenir.
 */
const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: NextRequest) {
  const limited = await rateLimit(`finora:${await clientIp()}`, 60, 3600);
  if (!limited.ok) return json({ error: "Çok fazla istek." }, 429);
  const text = await request.text();
  if (text.length > 1000) return json({ error: "Geçersiz istek." }, 400);
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: "Geçersiz istek." }, 400);
  }
  const parsed = checkSchema.safeParse(body);
  if (!parsed.success) return json({ error: "Geçersiz istek." }, 400);
  const document = await checkIn(parsed.data);
  if (!document) return json({ error: "Lisans bulunamadı." }, 404);
  return json({ document, latest: getRelease()?.version ?? "" });
}
