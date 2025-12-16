# Modelo de Datos - To-Do App (Supabase/Postgres)

## Tabla: `public.todos`

Tabla principal para almacenar las tareas. Cada fila representa una única tarea perteneciente a un usuario.

### Esquema de Campos

| Campo          | Tipo PostgreSQL | Restricciones / Default                      | Descripción                                                |
| -------------- | --------------- | -------------------------------------------- | ---------------------------------------------------------- |
| `id`           | `uuid`          | **PK**, `default gen_random_uuid()`          | Identificador único global de la tarea.                    |
| `user_id`      | `uuid`          | **FK** (`auth.users.id`), `NOT NULL`         | ID del usuario propietario. **CRÍTICO** para RLS.          |
| `title`        | `text`          | `NOT NULL`, `CHECK (char_length(title) > 0)` | El contenido de la tarea. No puede estar vacío.            |
| `is_completed` | `boolean`       | `default false`, `NOT NULL`                  | Estado de la tarea (Pendiente/Completada).                 |
| `created_at`   | `timestamptz`   | `default now()`, `NOT NULL`                  | Fecha de creación (con zona horaria).                      |
| `updated_at`   | `timestamptz`   | `default now()`                              | Fecha de última actualización (opcional pero recomendada). |

### Índices Sugeridos

1.  **`todos_user_id_idx` ON `public.todos` (`user_id`)**
    *   **Motivo**: Acelera drásticamente las consultas filtradas por RLS (`WHERE user_id = auth.uid()`), que serán el 100% de las consultas de la app.
2.  **`todos_user_id_created_at_idx` ON `public.todos` (`user_id`, `created_at` DESC)**
    *   **Motivo**: Optimiza la carga del dashboard, donde usualmente mostramos las tareas del usuario ordenadas por fecha (más recientes primero).

### Definición SQL (DDL)

```sql
create table public.todos (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid(), -- Auto-asignar al crear si no se envía
  title text not null,
  is_completed boolean not null default false,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone default now(),
  
  constraint todos_pkey primary key (id),
  constraint todos_user_id_fkey foreign key (user_id) references auth.users (id) on delete cascade,
  constraint todos_title_check check (char_length(title) > 0)
);

-- Índices
create index todos_user_id_idx on public.todos (user_id);
create index todos_created_at_idx on public.todos (created_at desc);

-- Habilitar seguridad
alter table public.todos enable row level security;
```

### Ejemplos de Registros (JSON)

**Ejemplo 1: Tarea pendiente recién creada**
```json
{
  "id": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
  "user_id": "d0d8fdc1-8888-4444-9999-123456789abc",
  "title": "Comprar leche y pan",
  "is_completed": false,
  "created_at": "2023-10-27T10:00:00.123Z",
  "updated_at": "2023-10-27T10:00:00.123Z"
}
```

**Ejemplo 2: Tarea completada antigua**
```json
{
  "id": "b1ffcd88-1d1c-5ff9-8877-0cc0bd123b22",
  "user_id": "d0d8fdc1-8888-4444-9999-123456789abc",
  "title": "Renovar suscripción del gimnasio",
  "is_completed": true,
  "created_at": "2023-10-20T08:30:00.000Z",
  "updated_at": "2023-10-21T15:45:00.000Z"
}
```
