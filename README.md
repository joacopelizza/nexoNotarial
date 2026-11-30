# Nexo Notarial

Prototipo navegable para la gestión documental de una escribanía. El modo de entrega usa una API mock en memoria (`DEMO_MODE=true`): login, registro, recuperación de contraseña, perfil y operaciones CRUD se simulan sin escribir en PostgreSQL.

## Documentación y entregables

- [Matriz de requisitos y convenciones](docs/requisitos-prototipo.md)
- [Documentación de la API](docs/api.md)
- [Guía de despliegue](docs/deploy.md)
- [Diagrama entidad-relación](docs/entidad-relacion.svg)
- Colección y ambiente Postman: [`postman/Nexo-Notarial.postman_collection.json`](postman/Nexo-Notarial.postman_collection.json) y [`postman/Nexo-Notarial.local.postman_environment.json`](postman/Nexo-Notarial.local.postman_environment.json)
- Variables de entorno de ejemplo: [`sample.env`](sample.env) y [`.env.example`](.env.example)

## Tecnologías

- **Frontend:** React 18, TypeScript, Vite.
- **Backend:** Node.js 20.19+, Express, TypeScript, Zod, Helmet, CORS, Express Session, Multer, Nodemailer, Sequelize + PostgreSQL (modo persistente opcional).
- **Testing y calidad:** Vitest, Supertest, Playwright (E2E en Chromium), ESLint, Prettier, GitHub Actions.
- **Infraestructura y herramientas:** Docker, Docker Compose, Nginx, Render Blueprint (`render.yaml`), Postman.

## Estructura del proyecto

```text
├── .github/workflows/   # CI con validaciones automáticas (quality.yml)
├── db/migrations/       # Migraciones SQL para el modo persistente
├── docker/              # Configuración de Nginx para el contenedor web
├── docs/                # API, despliegue, matriz de requisitos y diagrama ER
├── e2e/                 # Pruebas end-to-end en navegador (Playwright, *.spec.ts)
├── postman/             # Colección y ambiente local exportados en JSON
├── scripts/             # Utilidades locales (dev-up.ps1)
├── src/                 # Backend Express/TypeScript (config, domain, middleware, models, routes)
├── tests/               # Pruebas unitarias y de rutas HTTP (Vitest, *.test.ts)
└── web/                 # Frontend React + Vite + TypeScript
```

Por convención, las pruebas E2E (`e2e/*.spec.ts` con Playwright) viven separadas de las pruebas unitarias y de API (`tests/*.test.ts` con Vitest), cada una con su propia configuración (`playwright.config.ts` y `vitest.config.ts`).

## Cómo levantar localmente

Requisitos: Node.js 20.19+ y npm 11+. No se necesita PostgreSQL en modo prototipo.

1. Copiá `sample.env` a `.env` (`.env` está ignorado en Git).
2. Verificá `DEMO_MODE=true` en `.env`.
3. Instalá dependencias: `npm ci`.
4. Iniciá la API en una terminal: `npm run dev` (`http://localhost:3000`).
5. Iniciá el frontend en otra terminal: `npm run dev:web` (`http://localhost:5173`).

Con Docker (`http://localhost:8080`):

```sh
docker compose up --build
```

> El modo con base de datos (`DEMO_MODE=false`) está disponible de forma opcional con `docker compose --profile postgres -f docker-compose.yml -f docker-compose.postgres.yml up --build` usando credenciales privadas en `.env`.

## Alcance funcional del prototipo

- **Autenticación simulada:** login (cualquier usuario y contraseña no vacíos), registro, recuperación de contraseña y edición de perfil.
- **Navegación global:** header, menú lateral, footer, panel inicial con accesos rápidos y listados recientes.
- **Entidades principales:** **Documentos**, **Legajos** y **Personas**, con listados paginados, búsqueda, ordenamiento, vista de detalle en formulario editable, CRUD mock en memoria y reporte imprimible/exportable a PDF.
- **API (`/api` y `/api/v1`):** endpoints CRUD, filtros, orden y paginado para entidades y catálogos (`/categorias`, `/etiquetas`, `/prioridades`, `/estados`), con formato unificado `{ msg, code, data }`.

## Validaciones y comandos

| Comando                           | Uso                                         |
| --------------------------------- | ------------------------------------------- |
| `npm run format:check`            | Comprobar formato con Prettier              |
| `npm run typecheck`               | Verificación de tipos TypeScript            |
| `npm run lint`                    | Linter ESLint                               |
| `npm test`                        | Pruebas unitarias y de rutas API (Vitest)   |
| `npm run build`                   | Compilar backend (`dist/`)                  |
| `npm run build:web`               | Compilar frontend (`web-dist/`)             |
| `npx playwright install chromium` | Instalar navegador para E2E (una sola vez)  |
| `npm run test:e2e`                | Pruebas E2E en navegador contra la API mock |

El workflow [`.github/workflows/quality.yml`](.github/workflows/quality.yml) ejecuta formato, typecheck, lint, pruebas unitarias, builds y E2E en cada push o pull request hacia `main` y `dev`.

## Convenciones de Git y deploy

- **Ramas:** `main` (producción), `dev` (desarrollo) y rama individual por alumno/ticket (`alumno/<nombre-o-legajo>`).
- **Identificación:** perfil de GitHub y autoría de commits con nombre y apellido reales; protección en `main` requiriendo el check **Validaciones / quality**.
- **Deploy:** [`render.yaml`](render.yaml) define el despliegue conectado de frontend y API mock en Render. Ver [`docs/deploy.md`](docs/deploy.md).
