# Políticas de Seguridad (RLS) - Supabase

La seguridad se basa en Row Level Security (RLS) de PostgreSQL. La aplicación **nunca** debe hacer consultas sin filtrar por usuario, pero RLS actúa como red de seguridad final.

## Objetivo
Un usuario SOLO puede ver, crear, editar y borrar sus propias tareas (`user_id = auth.uid()`).

## Políticas Definidas

### 1. SELECT (Lectura)
Permitir a los usuarios ver sus propias tareas.
```sql
create policy "Usuarios pueden ver sus propias tareas"
on public.todos for select
using ( auth.uid() = user_id );
```

### 2. INSERT (Creación)
Permitir a los usuarios insertar tareas, asegurando que se asignen a sí mismos.
```sql
create policy "Usuarios pueden crear sus tareas"
on public.todos for insert
with check ( auth.uid() = user_id );
```

### 3. UPDATE (Edición)
Permitir actualizar solo sus propias tareas.
```sql
create policy "Usuarios pueden actualizar sus propias tareas"
on public.todos for update
using ( auth.uid() = user_id );
```

### 4. DELETE (Eliminación)
Permitir borrar solo sus propias tareas.
```sql
create policy "Usuarios pueden eliminar sus propias tareas"
on public.todos for delete
using ( auth.uid() = user_id );
```
