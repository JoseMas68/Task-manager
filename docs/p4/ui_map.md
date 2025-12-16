# Mapa de UI y Rutas (Frontend)

## Estructura de Rutas (Vue Router)

| Ruta             | Vista (Componente)      | Protección                  | Descripción                                         |
| ---------------- | ----------------------- | --------------------------- | --------------------------------------------------- |
| `/`              | `HomeView` (o redirect) | Pública (o redirect a Auth) | Landing simple o redirección a Login si no auth.    |
| `/auth/login`    | `LoginView`             | Public (Guest only)         | Formulario de inicio de sesión.                     |
| `/auth/register` | `RegisterView`          | Public (Guest only)         | Formulario de registro.                             |
| `/dashboard`     | `DashboardView`         | Privada (Requires Auth)     | Vista principal. Lista de tareas y form de agregar. |

## Wireframes / Componentes Clave

### 1. App Layout
- **Navbar**: Logo, Saludo usuario (si auth), Botón Logout (si auth).
- **Main Container**: Centrado, max-width responsive.
- **Footer**: Copyright simple.

### 2. Dashboard (`/dashboard`)
- **Header**: "Mis Tareas".
- **NewTaskInput**: Componente con input texto + botón "+".
- **TaskList**: Contenedor de items.
  - **TaskItem**:
    - Checkbox (toggle completion).
    - Texto Tarea (click para editar o botón edit).
    - Botón Eliminar (icono basura).
- **EmptyState**: Mensaje "No tienes tareas pendientes" si la lista está vacía.
- **ErrorState**: Mensaje de error si falla la carga.

### 3. Auth Screens
- Diseño limpio, centrado verticalmente.
- Feedback de errores claro (ej. "Contrasena incorrecta", "Email ya registrado").
