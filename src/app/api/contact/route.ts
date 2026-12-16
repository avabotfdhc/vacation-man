import { NextResponse } from "next/server";
import { supabaseInsert } from "@/lib/supabase";
import { isEmail, rateLimited } from "@/lib/rate-limit";

/** Contact + "list your property" form → Supabase vm_inquiries (insert-only). */
export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  if (rateLimited(req, "contact", 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }
  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 4000);
  if (!name) return NextResponse.json({ error: "Please enter your name" }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email" }, { status: 400 });
  const kind = body.kind === "list_property" ? "list_property" : "contact";

  const ok = await supabaseInsert("vm_inquiries", {
    kind,
    name,
    email,
    phone: String(body.phone ?? "").trim().slice(0, 40) || null,
    property_location: String(body.property_location ?? "").trim().slice(0, 200) || null,
    message: message || null,
    source_path: String(body.path ?? "").slice(0, 300) || null,
  });
  if (!ok) return NextResponse.json({ error: "Sorry, that didn't go through. Please email us instead." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
