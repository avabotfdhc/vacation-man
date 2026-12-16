import { site } from "@/config/site";

/**
 * Server-side Supabase REST insert with the public (publishable) key.
 * vm_* tables allow INSERT only under Row Level Security. Never throws.
 */
export async function supabaseInsert(table: string, row: Record<string, unknown>, opts: { duplicateOk?: boolean } = {}) {
  const { url, anonKey } = site.supabase;
  try {
    const res = await fetch(`${url}/rest/v1/${table}`, {
      method: "POST",
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row),
      cache: "no-store",
    });
    if (opts.duplicateOk && res.status === 409) return true;
    if (!res.ok) console.error(`[supabase] insert ${table} failed`, res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error(`[supabase] insert ${table} error`, e);
    return false;
  }
}
