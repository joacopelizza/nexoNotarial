# Tablero local de preparación de entrega

El trabajo de implementación está en la rama local `alumno/prototipo-requisitos`, commit `c0a67eb`. No se publicaron cambios en GitHub ni se modificó un tablero externo.

## Implementado localmente

| ID     | Requisito                                                                                                 | Evidencia                                                          |
| ------ | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| NEX-01 | Prototipo UI: acceso, registro, recuperar contraseña, navegación y perfil                                 | `web/src/App.tsx`                                                  |
| NEX-02 | API mock sin PostgreSQL, respuestas HTTP con contrato uniforme y CRUD en memoria                          | `src/routes/demo.routes.ts`, `src/server.ts`                       |
| NEX-03 | CRUD de documentos, legajos y personas con consulta, paginado, búsqueda, orden y reportes PDF imprimibles | `web/src/App.tsx`, `src/routes/api.routes.ts`                      |
| NEX-04 | Documentación, variables de ejemplo, Postman y diagrama ER                                                | `README.md`, `sample.env`, `postman/`, `docs/entidad-relacion.svg` |
| NEX-05 | Validación automática de tipos, lint y builds                                                             | `.github/workflows/quality.yml`                                    |
| NEX-06 | Preparación de despliegue Docker/Render                                                                   | `Dockerfile.api`, `render.yaml`, `docs/deploy.md`                  |

## Pendiente fuera del repositorio

| ID     | Tarea                                                                                  | Evidencia para cerrar                                                                                                              |
| ------ | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| EXT-01 | Actualizar perfil de GitHub con nombre y apellido reales                               | Captura del perfil del alumno                                                                                                      |
| EXT-02 | Publicar la rama individual y solicitar protección de `main`/validaciones obligatorias | Rama visible en el remoto y configuración de protección. Se requiere autorización para publicar; no se hizo.                       |
| EXT-03 | Crear servicio Render con el Blueprint                                                 | URL pública HTTPS y healthcheck confirmado. Requiere acceso del equipo a Render/GitHub; no se hizo.                                |
| EXT-04 | Adjuntar tablero de tickets del grupo                                                  | Confirmar URL y permisos del tablero Jira existente; el inventario local muestra una ventana de Jira, pero la URL no se pudo leer. |
| EXT-05 | Completar datos de entrega para el docente                                             | Enlaces del repo/deploy/tablero y rama/responsable en la matriz.                                                                   |

No se crearon tickets ni se enviaron mensajes al equipo desde este proyecto. Cuando el equipo cierre los pendientes externos, trasladar estas filas al tablero institucional.
