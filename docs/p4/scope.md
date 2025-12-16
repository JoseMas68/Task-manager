# Alcance del Proyecto (Scope) - MVP To-Do App

## Objetivo Principal
Desarrollar un MVP de una aplicación de gestión de tareas (To-Do List) funcional, segura y desplegada en producción, utilizando Vue 3 y Supabase.

## Historias de Usuario (Core MVP)
| ID    | Rol     | Quiero...                    | Para...                       | Criterios de "Done" (Aceptación)                                                                                            |
| ----- | ------- | ---------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| HU-01 | Usuario | Registrarme e iniciar sesión | Acceder a mis tareas privadas | Auth con email/pass. Validación de formato. Redirección al Dashboard tras éxito. Manejo de error si credenciales inválidas. |
| HU-02 | Usuario | Ver mis tareas               | Saber qué tengo pendiente     | Lista cargada desde Supabase. Solo veo MIS tareas (RLS verificado). Mensaje "Vacío" si no hay tareas.                       |
| HU-03 | Usuario | Agregar una tarea            | No olvidar mis pendientes     | Input texto validado (no vacío). Enter/Click guarda. Feedback visual inmediato. Limpieza del input.                         |
| HU-04 | Usuario | Marcar tarea como completada | Seguir mi progreso            | Checkbox actualiza `is_completed`. Estilo visual (tachado/gris). Persistencia en DB.                                        |
| HU-05 | Usuario | Editar texto de tarea        | Corregir errores              | Doble click activa modo edición. Input reemplaza texto. Enter guarda cambios. Esc cancela.                                  |
| HU-06 | Usuario | Eliminar tarea               | Limpiar mi lista              | Botón eliminar visible en item. Acción borra de UI y DB.                                                                    |
| HU-07 | Usuario | Cerrar sesión                | Proteger mi cuenta            | Botón logout accesible. Elimina sesión local. Redirige a Login.                                                             |

## Fuera del Alcance (V1)
- Categorías o etiquetas personalizables.
- Fechas de vencimiento / Recordatorios.
- Compartir tareas con otros usuarios.
- Modo oscuro (Next steps).
- Subtareas o archivos adjuntos.

## Riesgos y Mitigación
| Riesgo                | Impacto                              | Estrategia de Mitigación                                                                                |
| --------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| **Fallo en RLS**      | Crítico: Exposición de datos ajenos. | Tests manuales cruzados con 2 usuarios. Revisión estricta de policies.                                  |
| **Latencia Supabase** | Medio: UX lenta.                     | Implementar Optimistic UI (actualizar UI antes de respuesta servidor). Loading states claros.           |
| **Límite Free Tier**  | Bajo (MVP).                          | Monitorear uso. Arquitectura simple para no abusar de requests.                                         |
| **Pérdida de sesión** | Medio: Usuario deslogueado.          | Persistencia automática de Supabase Client. Manejo gracioso de expíración de token (redirigir a login). |

## Métricas de Éxito
- **Time to First Task**: < 60 segundos desde el inicio del registro.
- **Tasa de Errores**: 0 errores críticos en flujo principal (Sign up -> Create Task).
- **Performance**: LCP < 2.5s en Dashboard (Lighthouse).
