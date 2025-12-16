# Guía de Despliegue en Vercel (Vue 3 + Vite)

Esta guía detalla el proceso para llevar la aplicación a producción utilizando Vercel.

## 1. Conexión con GitHub
El método recomendado es la integración continua (CI/CD) automática.

1.  Sube tu código a un repositorio de **GitHub**.
2.  Inicia sesión en [Vercel](https://vercel.com/).
3.  En el Dashboard, haz clic en **"Add New..."** -> **"Project"**.
4.  Busca tu repositorio en la lista "Import Git Repository" y haz clic en **Import**.

## 2. Configuración de Build (Build Settings)
Vercel suele detectar automáticamente que es un proyecto **Vite**. Verifica los siguientes ajustes:

-   **Framework Preset**: `Vite`
-   **Root Directory**: `./` (o la carpeta donde esté tu `package.json`).
-   **Build Command**: `npm run build`
    -   *Comando que genera los estáticos para producción.*
-   **Output Directory**: `dist`
    -   *Carpeta donde Vite coloca los archivos compilados.*
-   **Install Command**: `npm install` (default).

## 3. Variables de Entorno (Environment Variables)
Es crucial configurar las credenciales de Supabase para que la app funcione.

1.  Despliega la sección **Environment Variables**.
2.  Agrega las variables definidas en tu `.env` local:

| Nombre                   | Valor (Ejemplo)           | Entornos (Targets)               |
| ------------------------ | ------------------------- | -------------------------------- |
| `VITE_SUPABASE_URL`      | `https://xyz.supabase.co` | Production, Preview, Development |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1...`     | Production, Preview, Development |

> **Nota sobre Entornos**:
> - **Production**: Rama `main`. Es tu sitio en vivo.
> - **Preview**: Pull Requests. Vercel crea una URL única por cada PR. Útil para probar cambios antes de fusionar.
> - **Development**: Para uso con `vercel dev` local (opcional).

## 4. Validaciones Post-Deploy

Una vez que el despliegue finalice (status **Ready**), realiza las siguientes verificaciones:

1.  **Carga Inicial**: Abre la URL proporcionada (ej. `proyecto-p4.vercel.app`).
    -   *Verifica*: No debe haber pantalla blanca. Abre la consola (F12) y asegúrate de que no hay errores rojos tipo "404 Not Found" en archivos JS/CSS ni errores de "undefined variable".
2.  **Rutas (SPA)**: Navega a `/auth/login` y recarga la página (F5).
    -   *Verifica*: Debe cargar correctamente. Si da 404, necesitas un archivo `vercel.json` de reescritura (aunque el preset de Vite suele manejarlo).
3.  **Supabase Auth**: Intenta hacer Log In.
    -   *Verifica*: Si falla silenciosamente o redirige mal, revisa que hayas agregado la URL de Vercel (incluyendo `https://`) en la **Auth Configuration** de Supabase (Site URL y Redirect URLs).

## Apéndice: Configuración SPA (vercel.json)
Si tienes problemas con las rutas al recargar (Error 404 en rutas internas), crea un archivo `vercel.json` en la raíz del proyecto:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
Esto asegura que todas las peticiones sean manejadas por el `index.html` y el Vue Router.
