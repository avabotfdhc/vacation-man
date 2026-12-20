import { NextResponse } from "next/server";
import { supabaseInsert } from "@/lib/supabase";
import { isEmail, rateLimited } from "@/lib/rate-limit";

const INTERESTS = ["cabins-on-the-green", "future-properties", "both"];

/** Opening-2027 waitlist → Supabase vm_subscribers (insert-only). A repeat email counts as success. */
export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  if (rateLimited(req, "waitlist", 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }
  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 200);
  if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email" }, { status: 400 });
  const interest = INTERESTS.includes(body.interest) ? body.interest : "both";

  const ok = await supabaseInsert(
    "vm_subscribers",
    { email, name: name || null, interest, source_path: String(body.path ?? "").slice(0, 300) || null },
    { duplicateOk: true }
  );
  if (!ok) return NextResponse.json({ error: "Sorry, that didn't go through. Please try again in a moment." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
