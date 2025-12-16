# Arquitectura y Plan de Integración - To-Do App (P4)

## 1. Arquitectura Conceptual

### 1.1 Stack Tecnológico
- **Frontend**: Vue 3 (Composition API, `<script setup>`) + Vite.
- **Estilos**: Tailwind CSS (Utility-first).
- **Gestión de Estado**: Pinia (Stores modulares).
- **Backend/BaaS**: Supabase (Auth, Postgres DB, RLS, API automática).
- **Infraestructura**: Vercel (Hosting Frontend).

### 1.2 Estructura de Componentes (Frontend)
Diseño jerárquico para separar responsabilidades.

```text
App.vue
├── Navbar.vue (Logo, UserMenu/Logout)
└── RouterView
    ├── Auth/
    │   ├── LoginView.vue       <-- Formulario Login
    │   └── RegisterView.vue    <-- Formulario Registro
    └── DashboardView.vue       <-- Vista Principal (Privada)
        ├── TaskStats.vue       <-- (Opcional) Contadores (Total/Completadas)
        ├── TaskInput.vue       <-- Input + Botón "Agregar"
        └── TaskList.vue        <-- Contenedor de lista
            ├── TaskItem.vue    <-- Componente Tarea (Checkbox + Texto + Delete)
            └── EmptyState.vue  <-- Feedback visual si no hay tareas
```

### 1.3 Flujo de Autenticación
1.  **Entrada**: Usuario introduce credenciales en `LoginView`.
2.  **Acción**: `AuthStore.login(email, password)` llama a `supabase.auth.signInWithPassword()`.
3.  **Sesión**: Si es exitoso, Supabase devuelve `session` y `user`. El cliente JS persiste el JWT en `localStorage`.
4.  **Estado**: `AuthStore` actualiza `currentUser`.
5.  **Navegación**: El `Router` (con `beforeEach` guard) detecta la sesión y redirige a `/dashboard`.

### 1.4 Operaciones CRUD y Flujo de Datos
El `TaskStore` actúa como única fuente de verdad (Single Source of Truth).

| Operación  | Flujo UI -> Store -> Supabase                              | Feedback UX                                                  |
| ---------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| **READ**   | `onMounted` -> `taskStore.fetchTasks()` -> `select *`      | Skeleton loading mientras carga.                             |
| **CREATE** | `TaskInput` -> `taskStore.addTask()` -> `insert`           | Input se limpia. Tarea aparece al final (o principio).       |
| **UPDATE** | `TaskItem` (Click) -> `taskStore.toggleTask()` -> `update` | Checkbox cambia instantáneamente (Optimistic UI preferible). |
| **DELETE** | `TaskItem` (Btn) -> `taskStore.deleteTask()` -> `delete`   | Tarea se desvanece/desaparece de la lista.                   |

### 1.5 Manejo de Estados de UI
Para garantizar una UX robusta, gestionaremos explícitamente:
- **Loading**: Spinner o Skeleton durante la carga inicial de datos.
- **Empty**: Componente ilustrativo cuando `tasks.length === 0`.
- **Error**: Notificación (Toast) si falla una operación de red. No bloquear la UI permanentemente.
- **Submitting**: Deshabilitar botones (disabled state) durante peticiones en vuelo (evitar doble submit).

### 1.6 Seguridad (RLS y Protección)
- **Nivel BD (Supabase)**: Row Level Security habilitado.
    - *Regla de Oro*: `user_id = auth.uid()`. Ningún usuario puede leer/escribir datos ajenos, incluso si manipulan el cliente JS.
- **Nivel Rutas (Vue Router)**:
    - Global Guard verifica `supabase.auth.getSession()` antes de entrar a rutas protegidas.
    - Redirección a `/auth/login` si no hay sesión.

---

## 2. Plan de Integración (Implementación Paso a Paso)

### Fase 1: Fundamentos y Configuración
1.  **Proyecto**: Inicializar Vue 3 + Vite + TypeScript.
2.  **Estilos**: Instalar y configurar Tailwind CSS.
3.  **Supabase Client**: Crear `/src/lib/supabase.ts` con credenciales de env vars.
4.  **Router**: Configurar Vue Router con rutas stub (`/`, `/login`, `/dashboard`).

### Fase 2: Módulo de Autenticación
1.  **Vistas Auth**: Maquetar `LoginView` y `RegisterView`.
2.  **Auth Store**: Implementar acciones `signIn`, `signUp`, `signOut` en Pinia.
3.  **Integración**: Conectar formularios a las acciones del Store.
4.  **Guards**: Proteger ruta `/dashboard`.

### Fase 3: Core (Gestión de Tareas)
1.  **Componentes UI**: Crear `TaskItem`, `TaskInput` (sin lógica aún, solo visual).
2.  **Task Store**: Definir state (`tasks: []`) y acción `fetchTasks`.
3.  **Create**: Implementar `addTask` conectando con `supabase.from('todos').insert()`.
4.  **Real-time (Opcional MVP)**: Suscribirse a cambios o simplemente recargar/actualizar localmente.
5.  **Update/Delete**: Implementar lógica de modificación y borrado.

### Fase 4: Pulido y UX
1.  **Estados de Carga**: Agregar feedbacks visuales (spinners/disabled).
2.  **Manejo de Errores**: Mostrar alertas si falla el backend.
3.  **Empty State**: Diseño amigable cuando no hay tareas.

### Fase 5: Despliegue
1.  **Build**: Verificar `npm run build` localmente.
2.  **Vercel**: Conectar repo y configurar variables de entorno.
3.  **Smoke Test**: Verificar flujo completo en producción.
