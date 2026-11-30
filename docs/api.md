# API del prototipo

Base en Docker: `http://localhost:8080/api/v1`; API local con Vite: `http://localhost:3000/api/v1`. El alias `/api` también está disponible. Con `DEMO_MODE=true` no se conecta a PostgreSQL. Los datos y mutaciones se simulan en memoria.

## Respuestas HTTP

Las respuestas JSON exitosas usan `{ "msg": "Ok", "code": 200, "data": ... }` (el código coincide con el estado HTTP). Los errores usan `{ "msg": "...", "code": 4xx/5xx, "data": null, "error": "..." }`. `204` no tiene cuerpo. El healthcheck devuelve `{ "estado": "ok" }`.

## Autenticación y registro simulados

```http
GET /api/v1/salud
POST /api/v1/auth/login
Content-Type: application/json

{"identifier":"alumno","password":"demo"}
```

En el modo mock, cualquier identificador y contraseña no vacíos permiten simular el acceso. La sesión se guarda en memoria. La respuesta de login incluye `data.token`; enviarlo en el encabezado `X-CSRF-Token` para mutaciones.

Registro simulado: `POST /api/v1/auth/register` con `{ "username": "alumno", "email": "alumno@example.test", "password": "demo-pass" }`. Recuperación/restablecimiento simulados: `POST /api/v1/auth/recuperacion` y `POST /api/v1/auth/restablecer`. No se envían correos ni se valida una contraseña real.

## Entidades principales

Los listados responden con `{ "rows": [], "total": 0, "page": 1, "limit"/"pageSize": 10 }`. Aceptan paginado y búsqueda. Legajos/personas aceptan `page` o `$page`, `limit`, `q`, `sortBy` y `order`. Documentos acepta `page`, `pageSize` (o `limit`), `q`, `sortBy`, `order`, `estado`, `legajoId`, `prioridadId`, `categoriaId`, `etiquetaId`, `fechaDesde` y `fechaHasta`.

| Entidad    | Listado                                                                     | Detalle                       | Alta / edición / baja                                                                      |
| ---------- | --------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------ |
| Documentos | `GET /api/v1/documentos?page=1&pageSize=10&q=poder&sortBy=titulo&order=asc` | `GET /api/v1/documentos/{id}` | `POST /api/v1/documentos`, `PUT /api/v1/documentos/{id}`, `DELETE /api/v1/documentos/{id}` |
| Legajos    | `GET /api/v1/legajos?$page=1&limit=10&sortBy=numero&order=desc`             | `GET /api/v1/legajos/{id}`    | `POST /api/v1/legajos`, `PUT /api/v1/legajos/{id}`, `DELETE /api/v1/legajos/{id}`          |
| Personas   | `GET /api/v1/personas?q=fernandez&page=1&limit=10&sortBy=nombre&order=asc`  | `GET /api/v1/personas/{id}`   | `POST /api/v1/personas`, `PUT /api/v1/personas/{id}`, `DELETE /api/v1/personas/{id}`       |

Los catálogos usados por el formulario son `/categorias`, `/etiquetas`, `/prioridades` y `/estados`. La preconsulta de duplicados está en `/documentos/posibles-duplicados`.

## Ejemplo de objeto y reporte

```json
{
  "msg": "Ok",
  "code": 200,
  "data": {
    "id": "documento-1",
    "titulo": "Poder general de administración",
    "numero": "PG-2026-014",
    "tipo": "Poder",
    "estado": "En revisión",
    "legajo": { "id": "legajo-2026-001", "numero": "2026-001" },
    "personas": [{ "id": "persona-1", "nombre": "María Elena Fernández" }]
  }
}
```

La colección exportada de Postman está en `postman/Nexo-Notarial.postman_collection.json`; el ambiente local está en `postman/Nexo-Notarial.local.postman_environment.json`.
