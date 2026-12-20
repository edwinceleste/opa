// Worker `opa-aurora` · dominio op.aurora.com.do
// Sirve OPA desde la función `web` de Supabase. Supabase entrega las funciones como text/plain,
// por eso la función manda el tipo real en `x-content-type` y aquí se pasa a `content-type`.
// /sb/...: paso hacia Supabase por este mismo dominio, para redes de empresa que bloquean supabase.co.
const PROYECTO = "https://ckfctxndhsaqjbsggzql.supabase.co";
const ORIGEN = PROYECTO + "/functions/v1/web";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.protocol === "http:") { url.protocol = "https:"; return Response.redirect(url.toString(), 301); }
    if (url.pathname.startsWith("/sb/")) {
      const destino = PROYECTO + url.pathname.slice(3) + url.search;
      const hd = new Headers(request.headers);
      hd.delete("host"); hd.delete("cf-connecting-ip"); hd.delete("x-forwarded-for");
      const rr = await fetch(destino, { method: request.method, headers: hd, body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body, redirect: "manual" });
      const hs = new Headers(rr.headers);
      hs.set("cache-control", "no-store");
      return new Response(rr.body, { status: rr.status, statusText: rr.statusText, headers: hs });
    }
    const r = await fetch(ORIGEN, { method: "GET", headers: { accept: "text/html" } });
    const h = new Headers(r.headers);
    const tipo = h.get("x-content-type");
    if (tipo) { h.set("content-type", tipo); h.delete("x-content-type"); }
    h.delete("set-cookie");
    h.set("strict-transport-security", "max-age=31536000; includeSubDomains; preload");
    h.set("x-content-type-options", "nosniff");
    h.set("x-frame-options", "DENY");
    h.set("referrer-policy", "strict-origin-when-cross-origin");
    h.set("permissions-policy", "geolocation=(), camera=(self), microphone=()");
    return new Response(r.body, { status: r.status, headers: h });
  },
};
