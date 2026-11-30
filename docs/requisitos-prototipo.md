# Matriz de requisitos del prototipo

Referencia de cumplimiento y convenciones del proyecto según la consigna de la materia.

## Resultado por requisito

| Requisito                                                          | Estado                               | Evidencia                                                                                                                                                                                   |
| ------------------------------------------------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sistema navegable, login/registro simulado y recuperación          | Cubierto                             | Inicio, documentos, legajos, personas, categorías y prioridades; flujos de acceso y recuperación simulados en `web/src/App.tsx`.                                                            |
| API mock sin escrituras a base                                     | Cubierto en modo de cursada          | `sample.env` y `.env.example` activan `DEMO_MODE=true`. La API usa datos en memoria, permite simular CRUD y no conecta ni migra PostgreSQL. Los datos se reinician al reiniciar el proceso. |
| Ramas `main` producción y `dev` desarrollo                         | Cubierto en local                    | Ambas ramas existen en el repositorio local.                                                                                                                                                |
| Rama por alumno y trazabilidad individual                          | Parcial                              | Rama local `alumno/prototipo-requisitos`. Falta asociar la rama/perfil al nombre real en GitHub y publicarla.                                                                               |
| Validaciones en Git                                                | Preparado en código                  | `.github/workflows/quality.yml` ejecuta formato, typecheck, lint, pruebas unitarias, builds y E2E en push/PR a `main` y `dev`. La protección de ramas se activa en GitHub.                  |
| Header, footer, menú, perfil, login/registro, recuperar contraseña | Cubierto en el prototipo             | Encabezado, pie, menú lateral, perfil editable, acceso/registro y recuperación simulados.                                                                                                   |
| Home, accesos rápidos y dashboard                                  | Cubierto                             | Panel inicial con accesos rápidos y documentos recientes.                                                                                                                                   |
| Frontend: listados, búsqueda, paginado y contador                  | Cubierto en entidades principales    | Documentos, legajos y personas muestran resultados, búsqueda, contador y paginación.                                                                                                        |
| Frontend: detalle completo y edición                               | Cubierto en entidades principales    | Documentos incluyen atributos y asociaciones; legajos exponen documentos relacionados; personas muestran todos sus campos. Los tres registros se pueden editar desde la interfaz.           |
| Reporte exportable PDF/XLSX                                        | Cubierto en entidades principales    | Documentos, legajos y personas generan un informe imprimible de todos los resultados del filtro; se puede guardar como PDF desde el navegador.                                              |
| Backend Express, CORS, entorno, rutas y errores                    | Cubierto                             | Servidor Express, CORS, variables de entorno, middleware y respuestas HTTP unificadas (`2xx`, `4xx`, `5xx`).                                                                                |
| API CRUD, detalle, filtro, orden y paginado                        | Cubierto en entidades principales    | Mock `/api/v1/documentos`, `/api/v1/legajos` y `/api/v1/personas`, además de sus alias `/api`. Las listas aceptan búsqueda, paginado y orden; hay GET por id y operaciones POST/PUT/DELETE. |
| Documentación de API y repositorio                                 | Cubierto en monorepo                 | `README.md` con pasos de frontend/backend; `docs/api.md` con endpoints; colección y ambiente local de Postman en JSON.                                                                      |
| Linter, formato y pruebas automatizadas                            | Cubierto                             | ESLint, Prettier, Vitest (`tests/*.test.ts`) y Playwright E2E (`e2e/*.spec.ts`), integrados en GitHub Actions.                                                                              |
| Deploy conectado frontend/backend                                  | Configurado; falta publicar          | `render.yaml` despliega un servicio Docker que sirve frontend y API mock desde el mismo origen. Para obtener URL pública hay que conectar el repositorio en Render.                         |
| `.env` ignorado y archivo de ejemplo                               | Cubierto                             | `.env` está ignorado por Git; se entregan `sample.env` y `.env.example`.                                                                                                                    |
| Diagrama ER                                                        | Cubierto                             | [`entidad-relacion.svg`](entidad-relacion.svg).                                                                                                                                             |
| Tablero de tickets                                                 | Requiere acceso al tablero del grupo | Falta registrar la URL y habilitar los permisos de acceso al tablero del equipo (Jira/Trello).                                                                                              |

## Convenciones de ramas y Git

- `main`: producción.
- `dev`: desarrollo e integración.
- Rama individual: `alumno/<nombre-o-legajo>` o identificador del ticket acordado.
- Configurar nombre y apellido reales en el perfil de GitHub y conservar autoría identificable en cada commit.
- En GitHub, proteger `main` y requerir la validación **Validaciones / quality**.

## Evidencia externa para la entrega

- URL del repositorio en GitHub y captura del perfil con nombre real.
- URLs públicas activas de frontend y backend desplegados (ver [`deploy.md`](deploy.md)).
- Enlace y acceso habilitado al tablero de tickets del equipo (Jira/Trello).
