// Registracija nadimkom i lozinkom, nova lozinka preko rezervnog koda i brisanje naloga.
// Bez e-mail adresa: Supabase Auth dobija tehničku adresu izvedenu iz nadimka.
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const fail = (error: string, status = 400) => reply({ error }, status);

const sha = async (s: string) =>
  [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
const clean = (s: string) => s.normalize("NFKC").trim().replace(/\s+/g, " ");
const keyOf = (s: string) => clean(s).toLowerCase();
const mail = async (key: string) => `u${(await sha(key)).slice(0, 40)}@players.invalid`;
const ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 znaka, bez onih koji se mešaju
const newCode = () => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => ABC[b % 32]).join("").replace(/(.{4})(?=.)/g, "$1-");
const codeHash = (c: string) => sha(c.toUpperCase().replace(/[^A-Z0-9]/g, ""));
const allowed = async (k: string, max: number, win: string) => {
  const { data, error } = await db.rpc("svc_throttle", { k: await sha(k), max_n: max, win });
  if (error) throw error;
  return data === true;
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return fail("method", 405);
  try {
    const b = await req.json().catch(() => null);
    if (!b || typeof b !== "object") return fail("bad_request");
    const ip = (req.headers.get("x-forwarded-for") ?? "?").split(",")[0].trim();

    if (b.action === "delete") {
      const { data } = await db.auth.getUser((req.headers.get("authorization") ?? "").replace(/^Bearer /i, ""));
      if (!data.user) return fail("auth", 401);
      const { error } = await db.auth.admin.deleteUser(data.user.id);
      if (error) throw error;
      return reply({ ok: true });
    }

    if (typeof b.nick !== "string" || typeof b.password !== "string") return fail("bad_request");
    const nick = clean(b.nick), key = keyOf(b.nick);
    if (nick.length < 3 || nick.length > 20 || !/^[\p{L}\p{M}\p{N} ._-]+$/u.test(nick)) return fail("bad_nick");
    if (b.password.length < 8 || new TextEncoder().encode(b.password).length > 72) return fail("bad_password");

    if (b.action === "signup") {
      // cela učionica često deli jednu mrežu, pa je granica široka
      if (!(await allowed("signup:" + ip, 40, "1 hour"))) return fail("too_many", 429);
      const { data, error } = await db.auth.admin.createUser({
        email: await mail(key), password: b.password, email_confirm: true,
      });
      if (error) {
        if (error.code === "email_exists") return fail("nick_taken", 409);
        if (error.code === "weak_password") return fail("bad_password");
        throw error;
      }
      const code = newCode();
      const { error: e2 } = await db.rpc("svc_create_profile", { uid: data.user.id, n: nick, nk: key, ch: await codeHash(code) });
      if (e2) { await db.auth.admin.deleteUser(data.user.id); throw e2; }
      return reply({ code });
    }

    if (b.action === "reset") {
      if (!(await allowed("reset:" + key, 10, "1 hour")) || !(await allowed("reset-ip:" + ip, 30, "1 hour"))) return fail("too_many", 429);
      const { data: uid, error } = await db.rpc("svc_check_recovery", { nk: key, ch: await codeHash(String(b.code ?? "")) });
      if (error) throw error;
      if (!uid) return fail("bad_code");
      const { error: e2 } = await db.auth.admin.updateUserById(uid, { password: b.password });
      if (e2) { if (e2.code === "weak_password") return fail("bad_password"); throw e2; }
      const code = newCode();
      const { error: e3 } = await db.rpc("svc_set_recovery", { uid, ch: await codeHash(code) });
      if (e3) throw e3;
      return reply({ code });
    }
    return fail("bad_request");
  } catch (e) {
    console.error(e);
    return fail("server", 500);
  }
});
