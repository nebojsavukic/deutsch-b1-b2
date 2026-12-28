// Ulazak imenom, dodavanje lozinke, registracija imenom i lozinkom, nova lozinka preko rezervnog koda i brisanje naloga.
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
// oblik imena bez kvačica, razmaka i sličnih slova iz drugih pisama: "Nеbojša", "Neb0jsa" i "nebojsa" su isto
const LOOK: Record<string, string> = { "а": "a", "в": "b", "е": "e", "к": "k", "м": "m", "н": "h", "о": "o", "р": "p", "с": "c", "т": "t", "у": "y", "х": "x", "ѕ": "s", "і": "i", "ј": "j", "ԁ": "d", "α": "a", "ε": "e", "ι": "i", "κ": "k", "ν": "v", "ο": "o", "ρ": "p", "τ": "t", "υ": "u", "χ": "x", "ı": "i", "ł": "l", "đ": "d", "ø": "o", "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "l": "i" };
const look = (s: string) => {
  const x = [...keyOf(s).normalize("NFD").replace(/[\u0300-\u036f ._-]/g, "")].map((c) => LOOK[c] ?? c).join("");
  return x || keyOf(s);
};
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

    const goodPass = (p: unknown): p is string => typeof p === "string" && p.length >= 8 && new TextEncoder().encode(p).length <= 72;

    // nalog napravljen samo imenom dobija lozinku i rezervni kod
    if (b.action === "secure") {
      const { data } = await db.auth.getUser((req.headers.get("authorization") ?? "").replace(/^Bearer /i, ""));
      if (!data.user) return fail("auth", 401);
      if (!goodPass(b.password)) return fail("bad_password");
      const { data: p, error } = await db.from("profiles").select("has_password").eq("id", data.user.id).single();
      if (error) throw error;
      if (p.has_password) return fail("bad_request");
      const { error: e2 } = await db.auth.admin.updateUserById(data.user.id, { password: b.password });
      if (e2) { if (e2.code === "weak_password") return fail("bad_password"); throw e2; }
      const code = newCode();
      const { error: e3 } = await db.rpc("svc_set_recovery", { uid: data.user.id, ch: await codeHash(code) });
      if (e3) throw e3;
      return reply({ code });
    }

    if (typeof b.nick !== "string") return fail("bad_request");
    const nick = clean(b.nick), key = keyOf(b.nick);
    if (nick.length < 2 || nick.length > 20 || !/^[\p{L}\p{M}\p{N} ._-]+$/u.test(nick)) return fail("bad_nick");
    const join = b.action === "join";
    // kod ulaska imenom lozinku pravi server; aplikacija se njom odmah prijavi i ne čuva je
    const password = join ? btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))) : b.password;
    if (!goodPass(password)) return fail("bad_password");

    if (join || b.action === "signup") {
      // cela učionica često deli jednu mrežu, pa je granica široka
      if (!(await allowed("signup:" + ip, 60, "1 hour"))) return fail("too_many", 429);
      const mine = look(nick);
      if (/^(admin|administrator|moderator)\d*$/.test(keyOf(nick).replace(/[ ._-]/g, "")) || ["admin", "administrator", "moderator"].map(look).includes(mine)) return fail("nick_taken", 409);
      const { data: names, error: e0 } = await db.from("profiles").select("nick").order("created_at").limit(1000);
      if (e0) throw e0;
      if (names.some((p) => look(p.nick) === mine)) return fail("nick_taken", 409);
      const { data, error } = await db.auth.admin.createUser({
        email: await mail(key), password, email_confirm: true,
      });
      if (error) {
        if (error.code === "email_exists") return fail("nick_taken", 409);
        if (error.code === "weak_password") return fail("bad_password");
        throw error;
      }
      const code = join ? null : newCode();
      const { error: e2 } = await db.rpc("svc_create_profile", { uid: data.user.id, n: nick, nk: key, ch: code && await codeHash(code) });
      if (e2) { await db.auth.admin.deleteUser(data.user.id); throw e2; }
      return reply(join ? { key: password } : { code });
    }

    if (b.action === "reset") {
      if (!(await allowed("reset:" + key, 10, "1 hour")) || !(await allowed("reset-ip:" + ip, 30, "1 hour"))) return fail("too_many", 429);
      const { data: uid, error } = await db.rpc("svc_check_recovery", { nk: key, ch: await codeHash(String(b.code ?? "")) });
      if (error) throw error;
      if (!uid) return fail("bad_code");
      const { error: e2 } = await db.auth.admin.updateUserById(uid, { password });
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
