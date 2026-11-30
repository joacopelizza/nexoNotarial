# Nexo Notarial

Prototipo navegable para organizar documentos de una escribanía. La interfaz usa React/Vite; la API usa Express/TypeScript. Para la cursada el modo de entrega es una API mock con datos en memoria: login, registro, recuperación y CRUD se simulan y no escriben en PostgreSQL.

La [matriz de requisitos](docs/requisitos-prototipo.md) detalla el estado de cada punto. El [diagrama entidad-relación](docs/entidad-relacion.svg), la [documentación de API](docs/api.md), el [backlog](docs/backlog.md) y la colección Postman están en el repositorio.

## Iniciar el prototipo local

Requisitos: Node.js 20.19+ y npm 11+. No se necesita iniciar PostgreSQL para el prototipo.

1. Copiá `sample.env` a `.env` (o `.env.example` en sistemas que prefieran ese nombre). No subas `.env` al repositorio.
2. Conservá `DEMO_MODE=true` en `.env`.
3. Instalá dependencias: `npm ci`.
4. En una terminal ejecutá `npm run dev` para iniciar la API.
5. En otra terminal ejecutá `npm run dev:web` para iniciar Vite.
6. Abrí <http://localhost:5173>.

En el login, cualquier usuario y contraseña no vacíos sirven para simular el acceso. El registro también se simula. Los registros de muestra se pueden crear, editar y borrar durante la sesión de la API; vuelven a sus valores iniciales al reiniciar el servidor. La recuperación no envía correos.

## Iniciar con Docker

Copiá `sample.env` a `.env` y ejecutá:

```sh
docker compose up --build
```

Abrí <http://localhost:8080>. `DEMO_MODE=true` evita conectar o migrar PostgreSQL. La base se encuentra en un perfil separado para mantener el recorrido de evaluación sin escrituras.

## Entidades y navegación

- **Documentos:** búsqueda, filtros, ordenamiento, paginado, detalle, relaciones con legajo/personas/categorías/etiquetas, edición y eliminación.
- **Legajos:** búsqueda, paginado, detalle con documentos relacionados y edición.
- **Personas:** búsqueda por nombre/identificación/contacto, paginado, detalle y edición de todos los campos.
- Las tres entidades principales ofrecen reporte imprimible que el navegador puede guardar como PDF.
- Inicio incluye accesos rápidos; el menú lateral permite navegar por documentos, legajos, personas y catálogos.

## API

La API se puede consultar en `/api` y `/api/v1`. Rutas principales: `/salud`, `/auth/*`, `/documentos`, `/legajos`, `/personas`, `/categorias`, `/etiquetas`, `/prioridades` y `/archivos`.

Ejemplos de listados ordenados y paginados:

```http
GET /api/v1/personas?q=fernandez&page=1&limit=10&sortBy=nombre&order=asc
GET /api/v1/legajos?$page=1&limit=10&sortBy=numero&order=desc
GET /api/v1/documentos?q=poder&page=1&pageSize=10&sortBy=titulo&order=asc
```

En modo mock, los cambios CRUD solo actualizan el estado temporal en memoria. Para detalles de respuesta, filtros, códigos HTTP y ejemplos, consultá [`docs/api.md`](docs/api.md). La colección exportada de Postman y el ambiente local están en `postman/`.

## Variables de entorno y modo persistente

`.env` está ignorado por Git. `sample.env` y `.env.example` contienen valores de demostración, nunca secretos de producción. `DEMO_MODE=true` es el valor recomendado para evaluación. El modo con PostgreSQL está disponible para desarrollo funcional: configurá `DEMO_MODE=false`, `DATABASE_URL`, `DB_PASSWORD` y una contraseña inicial segura; luego ejecutá `docker compose --profile postgres -f docker-compose.yml -f docker-compose.postgres.yml up --build`. Ese modo sí persiste los cambios y no se debe usar para demostrar el requisito mock.

## Validaciones y comandos

| Comando                           | Uso                                      |
| --------------------------------- | ---------------------------------------- |
| `npm run typecheck`               | Verificación de tipos                    |
| `npm run lint`                    | ESLint                                   |
| `npm run format:check`            | Comprobar formato con Prettier           |
| `npm run build`                   | Compilar API                             |
| `npm run build:web`               | Compilar frontend                        |
| `npm test`                        | Suite Vitest existente                   |
| `npx playwright install chromium` | Instalar navegador para E2E              |
| `npm run test:e2e`                | Pruebas E2E de navegador contra API mock |

Las pruebas E2E inician la API y el frontend con variables aisladas y `DEMO_MODE=true`; no necesitan PostgreSQL. GitHub Actions instala Chromium y ejecuta formato, typecheck, lint, pruebas unitarias, builds y E2E en pushes y pull requests a `main` y `dev`.

## Ramas y entregables

- `main`: producción; `dev`: desarrollo; rama individual: `alumno/<nombre-o-legajo>` o identificador de ticket.
- Configurá el nombre real en tu perfil de GitHub y en la autoría de commits.
- Activá protección de `main` y requerí el workflow **Validaciones / quality**.
- Diagrama ER: `docs/entidad-relacion.svg`.
- Colección Postman: `postman/Nexo-Notarial.postman_collection.json`.
- Ejemplo de entorno: `sample.env`.
- Tablero: agregar URL y permisos del Trello/Jira del equipo a la matriz de requisitos.

## Deploy

`render.yaml` configura un servicio Docker con frontend y API mock en el mismo origen. Para publicar, conectá el repositorio en Render y usá **New → Blueprint** sobre este archivo; Render crea el servicio y la URL pública. Después de publicar, registrar las URLs de frontend/API en [`docs/deploy.md`](docs/deploy.md) y la matriz de requisitos. No se guardan credenciales de proveedor en Git.
