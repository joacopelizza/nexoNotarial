# Matriz de requisitos del prototipo

Auditoría del repositorio y su modo de entrega. La cursada se evalúa individualmente; la evidencia del repositorio no reemplaza la validación del equipo docente.

## Resultado por requisito

| Requisito                                                          | Estado                               | Evidencia                                                                                                                                                                                              |
| ------------------------------------------------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Sistema navegable, login/registro simulado y recuperación          | Cubierto                             | Inicio, documentos, legajos, personas, categorías y prioridades; flujos de acceso y recuperación en `web/src/App.tsx`.                                                                                 |
| API mock sin escrituras a base                                     | Cubierto en modo de cursada          | `.env.example` activa `DEMO_MODE=true`. La API usa datos en memoria, permite simular CRUD y no inicia conexión ni migraciones de PostgreSQL. Los datos de prueba se reinician al reiniciar el proceso. |
| Ramas `main` producción y `dev` desarrollo                         | Cubierto en local                    | Ambas ramas existen en el checkout.                                                                                                                                                                    |
| Rama por alumno y trazabilidad individual                          | Parcial                              | Rama local `alumno/prototipo-requisitos` y commit `c0a67eb`. Falta asociar el ticket/rama al nombre o legajo real y reflejarlo en el perfil de GitHub.                                                 |
| Validaciones en Git                                                | Preparado en código                  | `.github/workflows/quality.yml` ejecuta typecheck, lint y builds en push/PR a `main` y `dev`. La protección de ramas se activa en GitHub.                                                              |
| Header, footer, menú, perfil, login/registro, recuperar contraseña | Cubierto en el prototipo             | Encabezado, pie, menú lateral, perfil editable, acceso/registro y recuperación simulados.                                                                                                              |
| Home, accesos rápidos y dashboard                                  | Cubierto                             | Panel inicial con accesos rápidos y documentos recientes.                                                                                                                                              |
| Frontend: listados, búsqueda, paginado y contador                  | Cubierto en entidades principales    | Documentos, legajos y personas muestran resultados, búsqueda y paginación.                                                                                                                             |
| Frontend: detalle completo y edición                               | Cubierto en entidades principales    | Documentos incluyen atributos y asociaciones; legajos exponen documentos relacionados; personas muestran todos sus campos. Los tres registros se pueden editar desde la interfaz.                      |
| Reporte exportable PDF/XLSX                                        | Cubierto en entidades principales    | Documentos, legajos y personas generan un informe imprimible de todos los resultados del filtro; se puede guardar como PDF desde el navegador.                                                         |
| Backend Express, CORS, entorno, rutas y errores                    | Cubierto                             | Servidor Express, CORS, variables de entorno, middleware y códigos HTTP estándar.                                                                                                                      |
| API CRUD, detalle, filtro, orden y paginado                        | Cubierto en entidades principales    | Mock `/api/v1/documentos`, `/api/v1/legajos` y `/api/v1/personas`, además de sus alias `/api`. Las listas aceptan búsqueda, paginado y orden; hay GET por id y operaciones POST/PUT/DELETE.            |
| Documentación de API y repositorio                                 | Cubierto en monorepo                 | README raíz con pasos de frontend/backend; `docs/api.md` con endpoints; colección y ambiente local de Postman en JSON.                                                                                 |
| Linter y formato                                                   | Cubierto                             | ESLint y Prettier en scripts npm; validación automática configurada en GitHub Actions.                                                                                                                 |
| Deploy conectado frontend/backend                                  | Configurado; falta publicar          | `render.yaml` despliega un servicio Docker que sirve frontend y API mock desde el mismo origen. Para obtener URL pública hay que conectar este repo a una cuenta Render.                               |
| `.env` ignorado y archivo de ejemplo                               | Cubierto                             | `.env` está ignorado por Git; se entregan `sample.env` y `.env.example`.                                                                                                                               |
| Diagrama ER                                                        | Cubierto                             | [`entidad-relacion.svg`](entidad-relacion.svg).                                                                                                                                                        |
| Tablero de tickets                                                 | Requiere acceso al tablero del grupo | El backlog local está en `docs/backlog.md`; falta la URL/permisos del tablero del equipo.                                                                                                              |

## Ramas y flujo de trabajo

- `main`: producción.
- `dev`: desarrollo e integración.
- Rama individual: `alumno/<nombre-o-legajo>` o identificador del ticket acordado.
- Configurar nombre real en el perfil de GitHub y conservar autoría identificable en cada commit.
- En la configuración del repositorio, proteger `main` y requerir la validación **Validaciones / quality**.

## Evidencia externa que debe adjuntarse al entregar

Agregar las URLs activas de frontend, backend, repositorio y tablero, el nombre/legajo asociado a la rama individual y una captura del perfil de GitHub con el nombre real. No incluir secretos.
