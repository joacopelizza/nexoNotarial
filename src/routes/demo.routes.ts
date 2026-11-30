import { randomUUID } from 'node:crypto';
import { Router, Request, Response } from 'express';

type DemoRow = Record<string, unknown> & { id: string };
const csrfToken = 'nexo-demo-csrf-token';
const legajos: DemoRow[] = [
  { id: 'legajo-2026-001', numero: '2026-001', documentos: [] },
  { id: 'legajo-2026-002', numero: '2026-002', documentos: [] },
];
const personas: DemoRow[] = [
  {
    id: 'persona-1',
    nombre: 'María Elena Fernández',
    identificacion: 'DNI 28.456.123',
    domicilio: 'Bahía Blanca, Buenos Aires',
    telefono: '291 455-5555',
    email: 'maria.fernandez@example.test',
    observaciones: 'Cliente de ejemplo.',
  },
  {
    id: 'persona-2',
    nombre: 'Juan Pablo Gómez',
    identificacion: 'DNI 31.220.456',
    domicilio: 'Carmen de Patagones, Buenos Aires',
    telefono: '2920 44-1234',
    email: 'juan.gomez@example.test',
    observaciones: '',
  },
];
const categorias: DemoRow[] = [
  { id: 'categoria-1', nombre: 'Poderes', parentId: null },
  { id: 'categoria-2', nombre: 'Escrituras', parentId: null },
];
const prioridades: DemoRow[] = ['Urgente', 'Alta', 'Media', 'Baja', 'Sin prioridad'].map(
  (nombre, index) => ({ id: `prioridad-${index + 1}`, nombre, orden: index + 1 }),
);
const estados = [
  'Pendiente',
  'En preparación',
  'En revisión',
  'Aprobado',
  'Finalizado',
  'Archivado',
  'Anulado',
];
const documentos: DemoRow[] = [
  {
    id: 'documento-1',
    titulo: 'Poder general de administración',
    numero: 'PG-2026-014',
    tipo: 'Poder',
    fechaEmision: '2026-10-12',
    fechaIncorporacion: '2026-10-14T12:00:00.000Z',
    descripcion: 'Poder general de ejemplo para la demostración.',
    legajoId: legajos[0]!.id,
    legajo: { id: legajos[0]!.id, numero: legajos[0]!.numero },
    prioridadId: prioridades[2]!.id,
    prioridad: prioridades[2]!,
    estado: 'En revisión',
    personas: [personas[0]!],
    categorias: [categorias[0]!],
    etiquetas: [],
    archivos: [],
  },
  {
    id: 'documento-2',
    titulo: 'Compraventa de inmueble',
    numero: 'CV-2026-008',
    tipo: 'Escritura',
    fechaEmision: '2026-09-02',
    fechaIncorporacion: '2026-09-03T12:00:00.000Z',
    descripcion: 'Registro de muestra para navegar el prototipo.',
    legajoId: legajos[1]!.id,
    legajo: { id: legajos[1]!.id, numero: legajos[1]!.numero },
    prioridadId: prioridades[1]!.id,
    prioridad: prioridades[1]!,
    estado: 'Finalizado',
    personas: [personas[1]!],
    categorias: [categorias[1]!],
    etiquetas: [],
    archivos: [],
  },
];
const etiquetas: DemoRow[] = [{ id: 'etiqueta-1', nombre: 'Demostración' }];
const router = Router();

router.use((_req, res, next) => {
  const sendJson = res.json.bind(res);
  res.json = ((body: unknown) => {
    if (res.statusCode >= 400) {
      const error =
        typeof body === 'object' && body !== null && 'error' in body
          ? String(body.error)
          : 'Ocurrió un error en el prototipo.';
      return sendJson({ msg: error, code: res.statusCode, data: null, error });
    }
    if (typeof body === 'object' && body !== null && 'code' in body && 'data' in body)
      return sendJson(body);
    return sendJson({ msg: 'Ok', code: res.statusCode, data: body });
  }) as typeof res.json;
  next();
});

function sendList(res: Response, req: Request, source: DemoRow[], searchable: string[]) {
  const query = String(req.query.q ?? '')
    .trim()
    .toLocaleLowerCase();
  let found = query
    ? source.filter((row) =>
        searchable.some((key) =>
          String(row[key] ?? '')
            .toLocaleLowerCase()
            .includes(query),
        ),
      )
    : [...source];
  const sortBy = searchable.includes(String(req.query.sortBy))
    ? String(req.query.sortBy)
    : (searchable[0] ?? 'id');
  const direction = String(req.query.order).toLowerCase() === 'desc' ? -1 : 1;
  found = found.sort(
    (a, b) => String(a[sortBy] ?? '').localeCompare(String(b[sortBy] ?? ''), 'es') * direction,
  );
  const pageValue = req.query.page ?? req.query['$page'];
  if (pageValue === undefined && req.query.limit === undefined) return res.json(found);
  const page = Math.max(1, Number(pageValue) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
  const rows = found.slice((page - 1) * limit, page * limit);
  return res.json({
    rows,
    total: found.length,
    page,
    limit,
    pageSize: limit,
    totalPages: Math.ceil(found.length / limit),
  });
}

function create(source: DemoRow[], req: Request, res: Response) {
  const row = { ...req.body, id: randomUUID() } as DemoRow;
  source.push(row);
  return res.status(201).json(row);
}

function update(
  source: DemoRow[],
  id: string,
  body: Record<string, unknown>,
  res: Response,
  label: string,
) {
  const index = source.findIndex((row) => row.id === id);
  if (index < 0) return res.status(404).json({ error: `${label} no encontrado.` });
  source[index] = { ...source[index], ...body, id };
  return res.json(source[index]);
}

function remove(source: DemoRow[], id: string, res: Response, label: string) {
  const index = source.findIndex((row) => row.id === id);
  if (index < 0) return res.status(404).json({ error: `${label} no encontrado.` });
  source.splice(index, 1);
  return res.status(204).end();
}

router.use((req, res, next) => {
  if (
    ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) &&
    !['/auth/login', '/auth/register', '/auth/recuperacion', '/auth/restablecer'].includes(
      req.path,
    ) &&
    req.get('X-CSRF-Token') !== csrfToken
  )
    return res.status(403).json({ error: 'Token CSRF inválido.' });
  return next();
});

router.post('/auth/login', (req, res) => {
  if (!req.body?.identifier || !req.body?.password)
    return res.status(400).json({ error: 'Completá usuario y contraseña para simular el acceso.' });
  (req.session as unknown as { demoUser?: DemoRow }).demoUser = {
    id: 'demo-user',
    username: String(req.body.identifier),
    email: 'demo@example.test',
  };
  res.json({ token: csrfToken });
});
router.post('/auth/register', (req, res) => {
  if (!req.body?.username || !req.body?.email || !req.body?.password)
    return res.status(400).json({ error: 'Completá nombre, correo y contraseña.' });
  res.status(201).json({
    msg: 'Registro simulado correctamente.',
    code: 201,
    data: { username: req.body.username, email: req.body.email },
  });
});
router.get('/auth/me', (req, res) => {
  const user = (req.session as unknown as { demoUser?: DemoRow }).demoUser;
  return user ? res.json(user) : res.status(401).json({ error: 'Iniciá sesión para continuar.' });
});
router.get('/auth/profile', (req, res) =>
  res.json((req.session as unknown as { demoUser?: DemoRow }).demoUser ?? {}),
);
router.put('/auth/profile', (req, res) => {
  const session = req.session as unknown as { demoUser?: DemoRow };
  if (!session.demoUser) return res.status(401).json({ error: 'Iniciá sesión para continuar.' });
  session.demoUser = {
    ...session.demoUser,
    username: String(req.body?.username ?? session.demoUser.username),
    email: String(req.body?.email ?? session.demoUser.email),
  };
  return res.json(session.demoUser);
});
router.get('/auth/csrf', (_req, res) => res.json({ token: csrfToken }));
router.post('/auth/logout', (req, res) => req.session.destroy(() => res.status(204).end()));
router.post('/auth/recuperacion', (_req, res) =>
  res.json({ msg: 'Solicitud simulada.', code: 200, data: null }),
);
router.post('/auth/restablecer', (_req, res) =>
  res.json({ msg: 'Restablecimiento simulado.', code: 200, data: null }),
);

router.get('/estados', (_req, res) => res.json(estados));
router.get('/legajos', (req, res) => sendList(res, req, legajos, ['numero']));
router.post('/legajos', (req, res) => create(legajos, req, res));
router.get('/legajos/:id', (req, res) => {
  const row = legajos.find((item) => item.id === req.params.id);
  return row
    ? res.json({ ...row, documentos: documentos.filter((item) => item.legajoId === row.id) })
    : res.status(404).json({ error: 'Legajo no encontrado.' });
});
router.put('/legajos/:id', (req, res) => update(legajos, req.params.id, req.body, res, 'Legajo'));
router.delete('/legajos/:id', (req, res) => remove(legajos, req.params.id, res, 'Legajo'));

router.get('/personas', (req, res) =>
  sendList(res, req, personas, ['nombre', 'identificacion', 'email', 'telefono']),
);
router.post('/personas', (req, res) => create(personas, req, res));
router.get('/personas/:id', (req, res) => {
  const row = personas.find((item) => item.id === req.params.id);
  return row ? res.json(row) : res.status(404).json({ error: 'Persona no encontrada.' });
});
router.put('/personas/:id', (req, res) =>
  update(personas, req.params.id, req.body, res, 'Persona'),
);
router.delete('/personas/:id', (req, res) => remove(personas, req.params.id, res, 'Persona'));

router.get('/categorias', (_req, res) => res.json(categorias));
router.post('/categorias', (req, res) => create(categorias, req, res));
router.put('/categorias/:id', (req, res) =>
  update(categorias, req.params.id, req.body, res, 'Categoría'),
);
router.delete('/categorias/:id', (req, res) => remove(categorias, req.params.id, res, 'Categoría'));
router.get('/etiquetas', (_req, res) => res.json(etiquetas));
router.post('/etiquetas', (req, res) => create(etiquetas, req, res));
router.put('/etiquetas/:id', (req, res) =>
  update(etiquetas, req.params.id, req.body, res, 'Etiqueta'),
);
router.delete('/etiquetas/:id', (req, res) => remove(etiquetas, req.params.id, res, 'Etiqueta'));
router.get('/prioridades', (_req, res) => res.json(prioridades));
router.put('/prioridades', (req, res) => {
  const updates = req.body as DemoRow[];
  for (const item of updates) {
    const current = prioridades.find((row) => row.id === item.id);
    if (current) Object.assign(current, { nombre: item.nombre, orden: item.orden });
  }
  return res.json(prioridades);
});

router.get('/documentos', (req, res) => {
  let found = documentos;
  const query = String(req.query.q ?? '').toLocaleLowerCase();
  if (query)
    found = found.filter((row) =>
      `${row.titulo} ${row.numero} ${row.tipo}`.toLocaleLowerCase().includes(query),
    );
  if (req.query.estado) found = found.filter((row) => row.estado === req.query.estado);
  if (req.query.legajoId) found = found.filter((row) => row.legajoId === req.query.legajoId);
  if (req.query.prioridadId)
    found = found.filter((row) => row.prioridadId === req.query.prioridadId);
  if (req.query.categoriaId)
    found = found.filter(
      (row) =>
        Array.isArray(row.categorias) &&
        row.categorias.some((item) => (item as DemoRow).id === req.query.categoriaId),
    );
  if (req.query.etiquetaId)
    found = found.filter(
      (row) =>
        Array.isArray(row.etiquetas) &&
        row.etiquetas.some((item) => (item as DemoRow).id === req.query.etiquetaId),
    );
  if (req.query.fechaDesde || req.query.fechaHasta) {
    const field =
      req.query.fechaCampo === 'fechaIncorporacion' ? 'fechaIncorporacion' : 'fechaEmision';
    found = found.filter((row) => {
      const value = String(row[field] ?? '').slice(0, 10);
      return (
        Boolean(value) &&
        (!req.query.fechaDesde || value >= String(req.query.fechaDesde)) &&
        (!req.query.fechaHasta || value <= String(req.query.fechaHasta))
      );
    });
  }
  const page = Math.max(1, Number(req.query.page ?? req.query['$page']) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(req.query.pageSize) || 25));
  const requestedSort = String(req.query.sortBy ?? req.query.sort ?? 'fechaIncorporacion');
  const sortBy = [
    'titulo',
    'numero',
    'tipo',
    'estado',
    'fechaEmision',
    'fechaIncorporacion',
  ].includes(requestedSort)
    ? requestedSort
    : 'fechaIncorporacion';
  const direction = String(req.query.order ?? req.query.direction).toLowerCase() === 'asc' ? 1 : -1;
  found = [...found].sort(
    (a, b) => String(a[sortBy] ?? '').localeCompare(String(b[sortBy] ?? ''), 'es') * direction,
  );
  res.json({
    rows: found.slice((page - 1) * pageSize, page * pageSize),
    total: found.length,
    page,
    pageSize,
  });
});
router.get('/documentos/posibles-duplicados', (req, res) =>
  res.json(
    documentos.filter((row) =>
      String(row.titulo)
        .toLocaleLowerCase()
        .includes(String(req.query.titulo ?? '').toLocaleLowerCase()),
    ),
  ),
);
router.post('/documentos', (req, res) => {
  const row = {
    ...req.body,
    id: randomUUID(),
    legajo: legajos.find((item) => item.id === req.body.legajoId) ?? null,
    prioridad: prioridades.find((item) => item.id === req.body.prioridadId) ?? prioridades[2],
    fechaIncorporacion: new Date().toISOString(),
    personas: personas.filter((item) =>
      req.body.personas?.some((person: { id: string }) => person.id === item.id),
    ),
    categorias: categorias.filter((item) => req.body.categorias?.includes(item.id)),
    etiquetas: etiquetas.filter((item) => req.body.etiquetas?.includes(item.id)),
    archivos: [],
  } as DemoRow;
  documentos.push(row);
  res.status(201).json({ documento: row, posiblesDuplicados: [] });
});
router.get('/documentos/:id', (req, res) => {
  const row = documentos.find((item) => item.id === req.params.id);
  return row ? res.json(row) : res.status(404).json({ error: 'Documento no encontrado.' });
});
router.put('/documentos/:id', (req, res) => {
  const prior = documentos.find((item) => item.id === req.params.id);
  if (!prior) return res.status(404).json({ error: 'Documento no encontrado.' });
  const body = { ...req.body } as Record<string, unknown>;
  if (Array.isArray(body.personas))
    body.personas = personas.filter((person) =>
      (body.personas as { id: string }[]).some((selection) => selection.id === person.id),
    );
  if (Array.isArray(body.categorias))
    body.categorias = categorias.filter((category) =>
      (body.categorias as string[]).includes(category.id),
    );
  if (Array.isArray(body.etiquetas))
    body.etiquetas = etiquetas.filter((tag) => (body.etiquetas as string[]).includes(tag.id));
  if (body.legajoId) body.legajo = legajos.find((item) => item.id === body.legajoId) ?? null;
  if (body.prioridadId)
    body.prioridad = prioridades.find((item) => item.id === body.prioridadId) ?? null;
  return update(documentos, req.params.id, body, res, 'Documento');
});
router.delete('/documentos/:id', (req, res) => remove(documentos, req.params.id, res, 'Documento'));

router.post('/archivos/documentos/:id/archivos', (_req, res) =>
  res.status(201).json({
    id: randomUUID(),
    originalName: 'archivo-demo.pdf',
    mimeType: 'application/pdf',
    size: 0,
  }),
);
router.delete('/archivos/:id', (_req, res) => res.status(204).end());
router.get('/archivos/:id/vista-previa', (_req, res) =>
  res.status(404).json({ error: 'No hay archivos de muestra adjuntos.' }),
);
router.use((_req, res) =>
  res.status(404).json({ error: 'Recurso no encontrado en el prototipo mock.' }),
);

export const demoRouter = router;
