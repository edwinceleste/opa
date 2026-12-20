# OPA · Operaciones Plataforma Aurora

Plataforma interna de Grupo Aurora Celeste (Aurora, Celeste, Celeste Colonial).

**Producción:** https://op.aurora.com.do

| Carpeta | Contenido |
|---|---|
| `web/index.html` | La aplicación completa (una sola página) |
| `cloudflare/worker.js` | Sirve la página con cabeceras de seguridad y pasa `/sb/` hacia Supabase |
| `wrangler.jsonc` | Configuración del Worker `opa-aurora` y del dominio op.aurora.com.do |

Despliegue: Cloudflare Workers Builds conectado a este repositorio. Cada push a `main` publica la nueva versión.

Base de datos: Supabase `ckfctxndhsaqjbsggzql` (Postgres con RLS; toda escritura pasa por funciones con permisos y queda en auditoría).

## Módulos en producción
- Credit Link: préstamos a empleados por nómina, presupuestos, cobro mensual automático, transferencia de nómina, reportes.
- Gastos y cajas chicas: cajas compartidas, comprobantes, arqueo, solicitudes de fondos, advertencias.
