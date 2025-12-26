const { test, expect } = require('@playwright/test');

//test A-1
test('Login exitoso con el usuario válido', async ({ page }) => {
  // Navegar a la página de login
  await page.goto('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  // Completar los campos de usuario y contraseña
  await page.fill('#username', 'dumbridge');
  await page.fill('#password', 'tomriddle');

  // Hacer clic en el botón "Ingresar"
  await page.click('button:has-text("Ingresar")');

  // Esperar a que se redirija a la página de inicio
  await expect(page).toHaveURL('https://cs.uns.edu.ar/~mll/temp/testing/examen/inicio.html');

  // Verificar que el texto "Bienvenido a OSTH On-Line" esté presente en la página de inicio
  await expect(page.locator('text=Bienvenido a OSTH On-Line')).toBeVisible();
});

//test A-2
test('Login fallido con usuario válido y constraseña incorrecta', async ({ page }) => {
  // Navegar a la página de login
  await page.goto('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  // Completar los campos de usuario y contraseña
  await page.fill('#username', 'dumbridge');
  await page.fill('#password', '1234');

  // Hacer clic en el botón "Ingresar"
  await page.click('button:has-text("Ingresar")');

  // Esperar a que se redirija a la página de inicio
  await expect(page).toHaveURL('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await expect(page.locator('text=Usuario o contraseña incorrectos')).toBeVisible();
});

//test A-3
test('Login fallido con usuario válido y constraseña vacía', async ({ page }) => {

  await page.goto('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await page.fill('#username', 'dumbridge');

  await page.click('button:has-text("Ingresar")');

  await expect(page).toHaveURL('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await expect(page.locator('text=Atención: El password no puede estar vacío')).toBeVisible();
});

//test A-4
test('Login exitoso con el usuario inválido y una constraseña válida', async ({ page }) => {
  
  await page.goto('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  // Completar los campos de usuario y contraseña
  await page.fill('#username', 'Harry');
  await page.fill('#password', 'tomriddle');

  // Hacer clic en el botón "Ingresar"
  await page.click('button:has-text("Ingresar")');

  // Esperar a que se redirija a la página de inicio
  await expect(page).toHaveURL('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await expect(page.locator('text=Atención: El usuario ingresado no existe')).toBeVisible();
});

//test A-5
test('Login exitoso con el usuario inválido y una constraseña inválida', async ({ page }) => {
  // Navegar a la página de login
  await page.goto('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  // Completar los campos de usuario y contraseña
  await page.fill('#username', 'Harry');
  await page.fill('#password', '1234');

  // Hacer clic en el botón "Ingresar"
  await page.click('button:has-text("Ingresar")');

  // Esperar a que se redirija a la página de inicio
  await expect(page).toHaveURL('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await expect(page.locator('text=Atención: El usuario ingresado no existe')).toBeVisible();
});

//test A-6
test('Login exitoso con el usuario inválido y una constraseña vacía', async ({ page }) => {
  // Navegar a la página de login
  await page.goto('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  // Completar los campos de usuario y contraseña
  await page.fill('#username', 'Harry');

  // Hacer clic en el botón "Ingresar"
  await page.click('button:has-text("Ingresar")');

  // Esperar a que se redirija a la página de inicio
  await expect(page).toHaveURL('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await expect(page.locator('text=Atención: El password no puede estar vacío')).toBeVisible();
});

//test A-7
test('Login fallido con usuario vacío y una constraseña válida', async ({ page }) => {

  await page.goto('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await page.fill('#password', 'tomriddle');

  await page.click('button:has-text("Ingresar")');

  await expect(page).toHaveURL('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await expect(page.locator('text=Atención: Debe ingresar un nombre de usuario')).toBeVisible();
});

//test A-8
test('Login fallido con usuario vacío y una constraseña inválida', async ({ page }) => {

  await page.goto('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await page.fill('#password', '1234');

  await page.click('button:has-text("Ingresar")');

  await expect(page).toHaveURL('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await expect(page.locator('text=Atención: Debe ingresar un nombre de usuario')).toBeVisible();
});

//test A-9
test('Login fallido con usuario vacío y constraseña vacía', async ({ page }) => {

  await page.goto('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await page.click('button:has-text("Ingresar")');

  await expect(page).toHaveURL('https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html');

  await expect(page.locator('text=Atención: Debe ingresar un nombre de usuario')).toBeVisible();
});