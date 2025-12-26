const { Given, When, Then } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const assert = require('assert');

let browser, page;

//ACLARACIÓN: me guié por los casos de la tarea de cypress ya que me pareció que el profe dijo que teníamos que hacer menos de 9 casos y además 
//no me daba el tiempo para más ya que debo terminar con otras tareas, espero que la idea esté bien y que me sume el punto
//fallan dos tests que son los que se espera que fallen

Given('el usuario entra a la url {string}', async function (url) {
    try {
      browser = await chromium.launch({ headless: false });
      const context = await browser.newContext();
      page = await context.newPage();
      await page.goto(url, { timeout: 10000 });
    } catch (error) {
      console.error('Error al cargar la página:', error);
      if (browser) await browser.close(); // Cierra el navegador si se abrió
      throw new Error(`No se pudo acceder a la URL: ${url}`);
    }
  });    

  When('el usuario pone de nombre {string} y de contraseña {string}', async function (username, password) {
    try {
      // Llenar el campo de nombre de usuario
      await page.waitForSelector('#username', { timeout: 10000, state: 'visible' });
      await page.fill('#username', username);
  
      // Llenar el campo de contraseña
      await page.waitForSelector('#password', { timeout: 10000, state: 'visible' });
      await page.fill('#password', password);
  
      // Buscar el botón con onclick="ingresar()" y hacer clic
      await page.waitForSelector('button[onclick="ingresar()"]', { timeout: 10000, state: 'visible' });
      await page.click('button[onclick="ingresar()"]');
    } catch (error) {
      console.error('[ERROR] No se pudo completar el formulario:', error.message);
      throw error;
    }
  });
  

Then('estamos parados en la pagina de inicio {string}', async function (expectedUrl) {
  const currentUrl = page.url();
  assert.strictEqual(currentUrl, expectedUrl, `Expected to be at ${expectedUrl} but found ${currentUrl}`);
  await browser.close();
});

//segundo caso

Given('el usuario entra a la url de login {string}', async function (url) {
  try {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
    await page.goto(url, { timeout: 10000 });
  } catch (error) {
    console.error('Error al cargar la página:', error);
    if (browser) await browser.close(); // Cierra el navegador si se abrió
    throw new Error(`No se pudo acceder a la URL: ${url}`);
  }
});    

When('el usuario pone de nombre {string} y de contraseña incorrecta {string}', async function (username, password) {
  try {
    // Llenar el campo de nombre de usuario
    await page.waitForSelector('#username', { timeout: 10000, state: 'visible' });
    await page.fill('#username', username);

    // Llenar el campo de contraseña
    await page.waitForSelector('#password', { timeout: 10000, state: 'visible' });
    await page.fill('#password', password);

    // Buscar el botón con onclick="ingresar()" y hacer clic
    await page.waitForSelector('button[onclick="ingresar()"]', { timeout: 10000, state: 'visible' });
    await page.click('button[onclick="ingresar()"]');
  } catch (error) {
    console.error('[ERROR] No se pudo completar el formulario:', error.message);
    throw error;
  }
});


Then('seguimos en la misma url {string}', async function (expectedUrl) {

  try{
    const currentUrl = page.url();
    assert.strictEqual(currentUrl, expectedUrl, `Expected to be at ${expectedUrl} but found ${currentUrl}`);
    await browser.close();
  }catch (error) {
    console.error('[ERROR] Hubo un problema en el test:', error.message);
    throw error;  // Aseguramos que se lance el error para que el test falle
  } finally {
    if (browser) {
      await browser.close();
    }
  }
});

//tercer caso 

Given('el usuario entra a la url de login a {string}', async function (url) {
  try {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
    await page.goto(url, { timeout: 10000 });
  } catch (error) {
    console.error('Error al cargar la página:', error);
    if (browser) await browser.close(); // Cierra el navegador si se abrió
    throw new Error(`No se pudo acceder a la URL: ${url}`);
  }
});    

When('el usuario pone de nombre {string} y la contraseña vacía', async function (username) {
  try {
    // Llenar el campo de nombre de usuario
    await page.waitForSelector('#username', { timeout: 10000, state: 'visible' });
    await page.fill('#username', username);

    // Buscar el botón con onclick="ingresar()" y hacer clic
    await page.waitForSelector('button[onclick="ingresar()"]', { timeout: 10000, state: 'visible' });
    await page.click('button[onclick="ingresar()"]');
  } catch (error) {
    console.error('[ERROR] No se pudo completar el formulario:', error.message);
    throw error;
  }
});


Then('no pudimos acceder y seguimos en la misma url {string}', async function (expectedUrl) {
  try {
    // Verificar que la URL sea la misma
    const currentUrl = page.url();
    assert.strictEqual(currentUrl, expectedUrl, `Expected to be at ${expectedUrl} but found ${currentUrl}`);
    
    // Verificar que el elemento <span id="estado"> tenga el texto esperado
    const estadoElement = await page.$('#estado'); 
    const estadoText = await estadoElement.innerText(); 
    
    // Compara el texto del <span> con el esperado
    assert.strictEqual(estadoText, 'Atención: El password no puede estar vacío', `Expected text 'Atención: El password no puede estar vacío' but found '${estadoText}'`);
  } catch (error) {
    console.error('[ERROR] Hubo un problema en el test:', error.message);
    throw error;  // Aseguramos que se lance el error para que el test falle
  } finally {
    if (browser) {
      await browser.close();
    }
  }
});

//cuarto caso 

Given('el usuario entra a la url del login {string}', async function (url) {
  try {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
    await page.goto(url, { timeout: 10000 });
  } catch (error) {
    console.error('Error al cargar la página:', error);
    if (browser) await browser.close(); // Cierra el navegador si se abrió
    throw new Error(`No se pudo acceder a la URL: ${url}`);
  }
});    

When('el usuario pone de nombre incorrecto {string} y de contraseña {string}', async function (username, password) {
  try {
    // Llenar el campo de nombre de usuario
    await page.waitForSelector('#username', { timeout: 10000, state: 'visible' });
    await page.fill('#username', username);

    // Llenar el campo de contraseña
    await page.waitForSelector('#password', { timeout: 10000, state: 'visible' });
    await page.fill('#password', password);

    // Buscar el botón con onclick="ingresar()" y hacer clic
    await page.waitForSelector('button[onclick="ingresar()"]', { timeout: 10000, state: 'visible' });
    await page.click('button[onclick="ingresar()"]');
  } catch (error) {
    console.error('[ERROR] No se pudo completar el formulario:', error.message);
    throw error;
  }
});


Then('seguimos en la misma url de login {string}', async function (expectedUrl) {
  try {
    // Verificar que la URL sea la misma
    const currentUrl = page.url();
    assert.strictEqual(currentUrl, expectedUrl, `Expected to be at ${expectedUrl} but found ${currentUrl}`);
    
    // Verificar que el elemento <span id="estado"> tenga el texto esperado
    const estadoElement = await page.$('#estado'); 
    const estadoText = await estadoElement.innerText(); 
    
    assert.strictEqual(estadoText, 'Atención: El usuario ingresado no existe', `Expected text 'Atención: El usuario ingresado no existe' but found '${estadoText}'`);

  } catch (error) {
    console.error('[ERROR] Hubo un problema en el test:', error.message);
    throw error;  
  } finally {
    // Asegura que el navegador se cierre al final del proceso
    if (browser) {
      await browser.close();
    }
  }
});

//quinto caso 

Given('el usuario entra a la url de login en {string}', async function (url) {
  try {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
    await page.goto(url, { timeout: 10000 });
  } catch (error) {
    console.error('Error al cargar la página:', error);
    if (browser) await browser.close(); // Cierra el navegador si se abrió
    throw new Error(`No se pudo acceder a la URL: ${url}`);
  }
});    

When('el usuario no pone nombre y la contraseña {string}', async function (password) {
  try {
    // Llenar el campo de contraseña
    await page.waitForSelector('#password', { timeout: 10000, state: 'visible' });
    await page.fill('#password', password);

    // Buscar el botón con onclick="ingresar()" y hacer clic
    await page.waitForSelector('button[onclick="ingresar()"]', { timeout: 10000, state: 'visible' });
    await page.click('button[onclick="ingresar()"]');
  } catch (error) {
    console.error('[ERROR] No se pudo completar el formulario:', error.message);
    throw error;
  }
});


Then('no pudimos acceder y seguimos en la misma url que antes {string}', async function (expectedUrl) {
  try {
    // Verificar que la URL sea la misma
    const currentUrl = page.url();
    assert.strictEqual(currentUrl, expectedUrl, `Expected to be at ${expectedUrl} but found ${currentUrl}`);
    
    // Verificar que el elemento <span id="estado"> tenga el texto esperado
    const estadoElement = await page.$('#estado'); 
    const estadoText = await estadoElement.innerText(); 
    
    // Compara el texto del <span> con el esperado
    assert.strictEqual(estadoText, 'Atención: Debe ingresar un nombre de usuario', `Expected text 'Atención: Debe ingresar un nombre de usuario' but found '${estadoText}'`);
  } catch (error) {
    console.error('[ERROR] Hubo un problema en el test:', error.message);
    throw error;  // Aseguramos que se lance el error para que el test falle
  } finally {
    if (browser) {
      await browser.close();
    }
  }
});

//sexto caso

Given('el usuario entra a la url de login en la página {string}', async function (url) {
  try {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
    await page.goto(url, { timeout: 10000 });
  } catch (error) {
    console.error('Error al cargar la página:', error);
    if (browser) await browser.close(); // Cierra el navegador si se abrió
    throw new Error(`No se pudo acceder a la URL: ${url}`);
  }
});  

When('el usuario no pone nombre y la contraseña vacía', async function () {
  try {
    await page.waitForSelector('button[onclick="ingresar()"]', { timeout: 10000, state: 'visible' });
    await page.click('button[onclick="ingresar()"]');
  } catch (error) {
    console.error('[ERROR] No se pudo completar el formulario:', error.message);
    throw error;
  }
});


Then('no pudimos acceder y seguimos en la misma url sin éxito {string}', async function (expectedUrl) {
  try {
    // Verificar que la URL sea la misma
    const currentUrl = page.url();
    assert.strictEqual(currentUrl, expectedUrl, `Expected to be at ${expectedUrl} but found ${currentUrl}`);
    
    // Verificar que el elemento <span id="estado"> tenga el texto esperado
    const estadoElement = await page.$('#estado');
    if (estadoElement) {
      const estadoText = await estadoElement.innerText();
      // Compara el texto del <span> con el esperado
      assert.strictEqual(estadoText, 'Atención: Debe ingresar un nombre de usuario', `Expected text 'Atención: Debe ingresar un nombre de usuario' but found '${estadoText}'`);
    } else {
      throw new Error('El elemento con id "estado" no se encuentra en la página');
    }
  } catch (error) {
    console.error('[ERROR] Hubo un problema en el test:', error.message);
    throw error;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
});
