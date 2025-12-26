describe('Login exitoso', () => {
  it('passes', () => {
    cy.visit('/login.html')
    cy.fixture('example').then((data) => {
      cy.get("h2").contains('OSTH')
      cy.get("h2").contains('Obra Social de los Trabajadores de Hogwarts')
      cy.get("h3").contains('Ingreso al Sistema')
      cy.get("#username").type(data.correctusername)
      cy.get("#password").type(data.correctpassword)
      cy.contains('Ingresar').click()
      cy.get("h3").contains("Bienvenido a OSTH On-Line")
    })
  })
})

describe('Login contraseña incorrecta', () => {
  it('passes', () => {
    cy.visit('/login.html')
    cy.fixture('example').then((data) => {
      cy.get("h2").contains('OSTH')
      cy.get("h2").contains('Obra Social de los Trabajadores de Hogwarts')
      cy.get("h3").contains('Ingreso al Sistema')
      cy.get("#username").type(data.correctusername)
      cy.get("#password").type(data.incorrectpassword)
      cy.contains('Ingresar').click()
      cy.get("#estado").should('contain.text', 'Atención, la contraseña es inválida')
    })
  })
})

describe('Login con contraseña vacía', () => {
  it('passes', () => {
    cy.visit('/login.html')
    cy.fixture('example').then((data) => {
      cy.get("h2").contains('OSTH')
      cy.get("h2").contains('Obra Social de los Trabajadores de Hogwarts')
      cy.get("h3").contains('Ingreso al Sistema')
      cy.get("#username").type(data.correctusername)
      cy.contains('Ingresar').click()
      cy.get("#estado").should('contain.text', 'Atención, el password no puede estar vacío')
    })
  })
})

describe('Login con usuario incorrecto', () => { 
  it('passes', () => {
    cy.visit('/login.html')
    cy.fixture('example').then((data) => {
      cy.get("h2").contains('OSTH')
      cy.get("h2").contains('Obra Social de los Trabajadores de Hogwarts')
      cy.get("h3").contains('Ingreso al Sistema')
      cy.get("#username").type(data.incorrectusername)
      cy.get("#password").type(data.correctpassword)
      cy.contains('Ingresar').click()
      cy.get("#estado").should('contain.text', 'Atención: El usuario ingresado no existe')
    })
  })
})

describe('Login con usuario vacío pero algo escrito en la contraseña', () => { 
  it('passes', () => {
    cy.visit('/login.html')
    cy.fixture('example').then((data) => {
      cy.get("h2").contains('OSTH')
      cy.get("h2").contains('Obra Social de los Trabajadores de Hogwarts')
      cy.get("h3").contains('Ingreso al Sistema')
      cy.get("#password").type(data.correctpassword)
      cy.contains('Ingresar').click()
      cy.get("#estado").should('contain.text', 'Atención: Debe ingresar un nombre de usuario')
    })
  })
})

describe('Login con usuario y contraseña vacíos', () => { 
  it('passes', () => {
    cy.visit('/login.html')
    cy.fixture('example').then((data) => {
      cy.get("h2").contains('OSTH')
      cy.get("h2").contains('Obra Social de los Trabajadores de Hogwarts')
      cy.get("h3").contains('Ingreso al Sistema')
      cy.contains('Ingresar').click()
      cy.get("#estado").should('contain.text', 'Atención: Debe ingresar un nombre de usuario')
    })
  })
})