# Deploy del prototipo

## Arquitectura publicada

`render.yaml` define un único servicio web en Render. El Dockerfile compila la API Express y el frontend React; Express sirve `web-dist` y responde `/api` y `/api/v1` en el mismo origen. En este modo `DEMO_MODE=true`, los registros viven en memoria y no se configura una base de datos.

## Publicación inicial

1. Subir este repositorio a GitHub con el Dockerfile, `render.yaml` y workflow de calidad incluidos.
2. En Render, elegir **New → Blueprint**, conectar el repositorio y confirmar el servicio `nexo-notarial-prototipo`.
3. Esperar que termine el build y que `GET /api/salud` responda `{ "estado": "ok" }`.
4. Abrir la URL HTTPS que Render asignó y probar login simulado, navegación, búsqueda, paginado, detalle y operaciones CRUD de muestra.
5. Registrar la URL publicada en la matriz de requisitos y entregar acceso al docente.

Render genera `SESSION_SECRET` automáticamente. El resto de valores del Blueprint habilita el modo demo; no hay secretos de proveedor en Git.

## Estado

La configuración de despliegue está preparada en el repositorio. La instancia pública todavía debe crearse desde una cuenta Render con acceso al repositorio; por eso no se inventa una URL pública. Al publicarla, reemplazar esta nota con la URL real y la fecha de comprobación.

## Despliegue alternativo

En un proveedor Docker compatible, construir `Dockerfile.api`, establecer `NODE_ENV=production`, `DEMO_MODE=true`, `PORT` (el puerto entregado por el proveedor), `DATABASE_URL` (valor de relleno requerido por el esquema de configuración), `SESSION_SECRET` aleatorio de 32+ caracteres, `INITIAL_USERNAME`, `INITIAL_EMAIL`, `INITIAL_PASSWORD` de 12+ caracteres, `FRONTEND_ORIGIN` y `UPLOAD_DIR`. El healthcheck es `/api/salud`. No hace falta adjuntar una base PostgreSQL para el modo mock.

El modo persistente (`DEMO_MODE=false`) es un flujo separado. Requiere PostgreSQL, almacenamiento persistente de adjuntos, HTTPS, CORS alineado, SMTP si se habilita recuperación y variables privadas del proveedor.
