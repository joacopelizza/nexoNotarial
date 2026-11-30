import { expect, test } from '@playwright/test';

async function signIn(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByLabel('Usuario o correo').fill('alumno-e2e');
  await page.getByLabel('Contraseña').fill('clave-de-demostracion');
  await page.getByRole('button', { name: 'Iniciar sesión' }).click();
  await expect(page.getByRole('heading', { name: 'Inicio' })).toBeVisible();
}

async function removeGeneratedPeople(page: import('@playwright/test').Page, prefixes: string[]) {
  await page.evaluate(async (generatedPrefixes) => {
    const token = sessionStorage.getItem('csrf') ?? '';
    const response = await fetch('/api/personas?page=1&limit=100', { credentials: 'include' });
    const payload = (await response.json()) as {
      data: { rows: { id: string; nombre: string }[] };
    };
    const generated = payload.data.rows.filter((person) =>
      generatedPrefixes.some((prefix) => person.nombre.startsWith(prefix)),
    );
    for (const person of generated) {
      await fetch(`/api/personas/${person.id}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: { 'X-CSRF-Token': token },
      });
    }
  }, prefixes);
}

test('permite iniciar sesión y recorrer las secciones principales', async ({ page }) => {
  await signIn(page);

  await expect(page.getByRole('heading', { name: /Todo lo importante/ })).toBeVisible();
  await page.getByRole('button', { name: 'Ver documentos', exact: false }).click();
  await expect(page.locator('.topbar h1')).toHaveText('Documentos');
  await page
    .locator('aside nav')
    .getByRole('button', { name: /Legajos/ })
    .click();
  await expect(page.locator('.topbar h1')).toHaveText('Legajos');
  await page
    .locator('aside nav')
    .getByRole('button', { name: /Personas/ })
    .click();
  await expect(page.locator('.topbar h1')).toHaveText('Personas');
});

test('busca, abre, crea, edita y elimina personas desde la interfaz', async ({ page }) => {
  await signIn(page);
  await page
    .locator('aside nav')
    .getByRole('button', { name: /Personas/ })
    .click();
  await removeGeneratedPeople(page, ['Persona E2E ']);

  const search = page.getByRole('textbox', { name: 'Buscar personas' });
  await search.fill('María Elena');
  const samplePerson = page.getByRole('cell', { name: 'María Elena Fernández' });
  await expect(samplePerson).toBeVisible();
  await samplePerson.click();
  const detail = page.getByRole('dialog');
  await expect(
    detail.getByRole('heading', { name: 'Detalle de María Elena Fernández' }),
  ).toBeVisible();
  await expect(detail.getByLabel('Identificación')).toHaveValue('DNI 28.456.123');
  await detail.getByLabel('Cerrar').click();

  const createdName = `Persona E2E ${Date.now()}`;
  await search.fill('');
  await page.getByPlaceholder('Nombre y apellido o razón social').fill(createdName);
  await page.getByRole('button', { name: 'Agregar persona' }).click();
  await search.fill(createdName);
  const createdCell = page.getByRole('cell', { name: createdName });
  await expect(createdCell).toBeVisible();
  await createdCell.click();

  const createdDetail = page.getByRole('dialog');
  await createdDetail.getByLabel('Nombre').fill(`${createdName} editada`);
  await createdDetail.getByRole('button', { name: 'Guardar cambios' }).click();
  await search.fill(`${createdName} editada`);
  const editedCell = page.getByRole('cell', { name: `${createdName} editada` });
  await expect(editedCell).toBeVisible();

  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Eliminar persona' }).click();
  await expect(editedCell).toHaveCount(0);
});

test('pagina los resultados y filtra el listado por texto', async ({ page }) => {
  await signIn(page);
  await removeGeneratedPeople(page, ['Persona E2E ', 'Registro paginado ']);

  // Completa el conjunto de datos en memoria para recorrer la segunda página.
  await page.evaluate(async () => {
    const token = sessionStorage.getItem('csrf');
    for (let index = 0; index < 11; index += 1) {
      const response = await fetch('/api/personas', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token ?? '' },
        body: JSON.stringify({ nombre: `Registro paginado ${index + 1}` }),
      });
      if (!response.ok)
        throw new Error(`No se pudo crear el registro de prueba: ${response.status}`);
    }
  });

  await page
    .locator('aside nav')
    .getByRole('button', { name: /Personas/ })
    .click();
  await expect(page.getByText('1–10 de 13 personas')).toBeVisible();
  await page.getByRole('button', { name: 'Siguiente' }).click();
  await expect(page.getByText('11–13 de 13 personas')).toBeVisible();
  await expect(page.getByRole('cell', { name: /Registro paginado/ })).toHaveCount(3);

  await page.getByRole('textbox', { name: 'Buscar personas' }).fill('Juan Pablo');
  await expect(page.getByRole('cell', { name: 'Juan Pablo Gómez' })).toBeVisible();
  await expect(page.getByText('1–1 de 1 personas')).toBeVisible();

  await removeGeneratedPeople(page, ['Registro paginado ']);
});
