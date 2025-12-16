# Seguridad y Row Level Security (RLS) en Supabase

## 1. ¿Qué es RLS (Row Level Security)?
**Row Level Security** es una característica de PostgreSQL que restringe qué filas (registros) puede consultar o modificar un usuario.
A diferencia de la seguridad tradicional basada en "permisos de tabla" (donde tienes acceso a toda la tabla o a nada), RLS filtra los datos **fila por fila** basándose en políticas lógicas.

## 2. ¿Por qué es necesario en este proyecto?
En nuestra arquitectura (Supabase + Vue 3), **el Frontend habla directamente con la Base de Datos**.
- No hay un "Backend API" tradicional que valide `if (task.owner == user)`.
- El cliente Javascript tiene las llaves para hacer `SELECT * FROM todos`.

**Sin RLS**, cualquier usuario logueado podría descargar la lista completa de tareas de TODOS los usuarios simplemente abriendo la consola del navegador.
**Con RLS**, Postgres intercepta la consulta y le inyecta automáticamente un filtro: *"Solo muestra las filas donde el ID del dueño coincida con el ID del usuario actual"*.

## 3. Políticas Definidas (The "Golden Rules")

Para el MVP, implementaremos un modelo de propiedad estricta: **"Yo solo veo y toco lo mío"**.

### Habilitar RLS (Paso 0)
Antes de nada, debemos "encender" la seguridad en la tabla.
```sql
ALTER TABLE public.todos ENABLE ROW LEVEL SECURITY;
```

### Política 1: Lectura (SELECT)
*Permitir ver solo mis propias tareas.*
```sql
CREATE POLICY "Users can view own todos"
ON public.todos
FOR SELECT
USING ( auth.uid() = user_id );
```
> **Explicación**: `auth.uid()` es una función de Supabase que devuelve el ID del usuario que hace la petición. Si coincide con la columna `user_id` de la fila, se muestra. Si no, se oculta.

### Política 2: Creación (INSERT)
*Permitir crear tareas solo si me las asigno a mí mismo.*
```sql
CREATE POLICY "Users can insert own todos"
ON public.todos
FOR INSERT
WITH CHECK ( auth.uid() = user_id );
```
> **Explicación**: `WITH CHECK` valida que la nueva fila cumpla la condición. Impide que User A cree una tarea asignada a User B.

### Política 3: Actualización (UPDATE)
*Permitir modificar solo mis tareas.*
```sql
CREATE POLICY "Users can update own todos"
ON public.todos
FOR UPDATE
USING ( auth.uid() = user_id );
```
> **Nota**: Esto aplica a cambiar texto, marcar como completada, etc.

### Política 4: Eliminación (DELETE)
*Permitir borrar solo mis tareas.*
```sql
CREATE POLICY "Users can delete own todos"
ON public.todos
FOR DELETE
USING ( auth.uid() = user_id );
```

---
**Resumen de Seguridad:**
Con estas 4 políticas, la base de datos está blindada. Incluso si un atacante modifica el código JS del cliente, la base de datos rechazará cualquier intento de leer o escribir datos ajenos.
