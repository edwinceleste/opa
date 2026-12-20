"""Genera supabase/functions/web/index.ts con la página de OPA incrustada (comprimida en base64)."""
import base64, gzip, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
html = (raiz / "web/index.html").read_bytes()
b64 = base64.b64encode(gzip.compress(html, 9)).decode()
ts = f'''// Generado por scripts/build_web.py. No editar a mano: editar web/index.html.
const B64 = "{b64}";
let html: Uint8Array | null = null;
async function pagina() {{
  if (html) return html;
  const bin = Uint8Array.from(atob(B64), (c) => c.charCodeAt(0));
  const ds = new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"));
  html = new Uint8Array(await new Response(ds).arrayBuffer());
  return html;
}}
Deno.serve(async () => new Response(await pagina(), {{
  headers: {{
    "content-type": "text/html; charset=utf-8",
    "x-content-type": "text/html; charset=utf-8",
    "cache-control": "no-cache",
  }},
}}));
'''
(raiz / "supabase/functions/web/index.ts").write_text(ts)
print(f"web/index.html {len(html):,} bytes -> función web lista")
