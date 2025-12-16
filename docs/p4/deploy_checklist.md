# Checklist de Despliegue (Deploy) - Vercel

## Pre-Deploy (Local)
- [ ] **Build Clean**: Ejecutar `npm run build` sin errores.
- [ ] **Variables de Entorno**: Verificar que `.env.example` esté actualizado (sin secretos).
- [ ] **Limpieza**: Remover `console.log` innecesarios o código comentado muerto.
- [ ] **Tipado**: Verificar que no hay errores críticos de TypeScript (`npm run type-check` si aplica).

## Configuración Vercel
- [ ] **Proyecto Nuevo**: Importar repositorio desde GitHub.
- [ ] **Framework Preset**: Detectado automáticamente como Vite / Vue.
- [ ] **Environment Variables**:
  - `VITE_SUPABASE_URL`: (Valor de Project Settings > API en Supabase)
  - `VITE_SUPABASE_ANON_KEY`: (Valor de Project Settings > API en Supabase)
- [ ] **Build Command**: `npm run build` (default).
- [ ] **Output Directory**: `dist` (default).

## Configuración Supabase (Producción)
- [ ] **URL Sitio**: Actualizar "Site URL" en Auth > URL Configuration con el dominio de Vercel (ej. `https://mi-app.vercel.app`).
- [ ] **Redirect URLs**: Agregar `https://mi-app.vercel.app/**` para callbacks de auth.
- [ ] **Email Auth**: Verificar que Email Provider esté habilitado.
- [ ] **RLS Checker**: Verificar en Database > RLS que `todos` tiene policies activas.

## Validación Post-Deploy (Smoke Test)
- [ ] Carga la Home/Login correctamente (sin 404 ni errores de consola por env vars faltantes).
- [ ] Registro de usuario nuevo funciona.
- [ ] Login funciona y redirige.
- [ ] CRUD de tareas persiste (refrescar página y datos siguen ahí).
- [ ] Logout funciona.
