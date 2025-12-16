# Project P4: To-Do App MVP (Vue + Supabase)

Este documento centraliza las instrucciones clave para configurar, validar y desplegar el proyecto.

## 1. Configuración de Variables de Entorno
Crea un archivo `.env` en la raíz (basado en `.env.example`) y configura las credenciales de tu proyecto Supabase.

| Variable                 | Descripción                 | Dónde obtenerla                     |
| ------------------------ | --------------------------- | ----------------------------------- |
| `VITE_SUPABASE_URL`      | URL de la API del proyecto. | Supabase Dashboard > Settings > API |
| `VITE_SUPABASE_ANON_KEY` | Llave pública anónima.      | Supabase Dashboard > Settings > API |

> **Importante**: Nunca commitear el archivo `.env` real al repositorio.

## 2. Validación de Seguridad (RLS)
Antes de ir a producción, es crítico verificar que **Row Level Security** está aislando los datos correctamente.

**Protocolo de Prueba Manual:**
1.  **Usuario A**: Abre la app en Chrome. Regístrate como `userA@test.com`. Crea la tarea "Secreto de A".
2.  **Usuario B**: Abre la app en **Incógnito** o Firefox. Regístrate como `userB@test.com`.
3.  **Verificación**:
    *   La lista de Usuario B debe estar **vacía**.
    *   Usuario B no debe ver "Secreto de A".
4.  **Prueba de Consola** (Avanzado):
    *   Estando logueado como Usuario B, abre DevTools > Console.
    *   Ejecuta: `await supabase.from('todos').select('*')` (asumiendo cliente global expuesto para debug, o usa Network tab).
    *   El array resultante debe tener longitud 0 o contener solo tareas de B.

## 3. Despliegue en Vercel
1.  **Importar Proyecto**: Conecta tu cuenta de GitHub y selecciona el repositorio `p4-todo-app`.
2.  **Framework Preset**: Vercel detectará automáticamente **Vite**.
3.  **Variables de Entorno**:
    *   Copia y pega las claves `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en la sección "Environment Variables" de Vercel.
4.  **Deploy**: Ejecuta el despliegue.
5.  **Post-Deploy (Supabase Auth)**:
    *   Ve a Supabase > Authentication > URL Configuration.
    *   Añade la URL de producción (ej. `https://mi-app.vercel.app`) en **Site URL** y **Redirect URLs**.

## 4. Troubleshooting Checklist

| Síntoma                           | Causa Probable                  | Solución                                                                      |
| --------------------------------- | ------------------------------- | ----------------------------------------------------------------------------- |
| **Pantalla blanca al inicio**     | Variables de entorno faltantes. | Verificar `.env` local o Vercel Env Vars.                                     |
| **Login falla (sin error)**       | Redirect URL no autorizada.     | Agregar dominio a "Redirect URLs" en Supabase.                                |
| **Veo tareas vacías o error RLS** | Tabla sin Policies.             | Correr script SQL de políticas (ver `rls_policies.md`).                       |
| **No puedo crear tareas**         | Policy INSERT bloquea.          | Revisar que se envíe `user_id` o que la DB lo infiera (`default auth.uid()`). |
| **Estilos rotos en Prod**         | Tailwind no purgado/incluido.   | Verificar `tailwind.config.js` (`content` path).                              |
