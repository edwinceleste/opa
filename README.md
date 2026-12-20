# OPA · Operaciones Plataforma Aurora

Plataforma interna de Grupo Aurora Celeste (Aurora, Celeste, Celeste Colonial).

**Producción:** https://op.aurora.com.do

| Carpeta | Contenido |
|---|---|
| `web/index.html` | La aplicación completa (una sola página) |
| `scripts/build_web.py` | Incrusta la página en `supabase/functions/web/index.ts` |
| `cloudflare/worker.js` | Proxy del dominio op.aurora.com.do hacia la función `web` y paso `/sb/` hacia Supabase |
| `.github/workflows/desplegar.yml` | Despliegue automático al subir cambios a `main` |

Base de datos: Supabase `ckfctxndhsaqjbsggzql` (Postgres con RLS; toda escritura pasa por funciones con permisos y queda en auditoría).

## Módulos en producción
- Credit Link: préstamos a empleados por nómina, presupuestos, cobro mensual automático, transferencia de nómina, reportes.
- Gastos y cajas chicas: cajas compartidas, comprobantes, arqueo, solicitudes de fondos, advertencias.
