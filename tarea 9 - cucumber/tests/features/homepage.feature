Feature: Login del usuario
  Como usuario, quiero ingresar al sistema para acceder a la página de inicio.

  Scenario: El usuario se logea correctamente

    Given el usuario entra a la url "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"
    
    When el usuario pone de nombre "dumbridge" y de contraseña "tomriddle"
    
    Then estamos parados en la pagina de inicio "https://cs.uns.edu.ar/~mll/temp/testing/examen/inicio.html"

 Scenario: El usuario no puede logearse con contraseña incorrecta
    
    Given el usuario entra a la url de login "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"
    
    When el usuario pone de nombre "dumbridge" y de contraseña incorrecta "1234"
    
    Then seguimos en la misma url "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"

 Scenario: El usuario no puede logearse con contraseña vacía
    
    Given el usuario entra a la url de login a "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"
    
    When el usuario pone de nombre "dumbridge" y la contraseña vacía
    
    Then no pudimos acceder y seguimos en la misma url "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"


Scenario: El usuario no puede logearse con usuario incorrecto
    
    Given el usuario entra a la url del login "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"
    
    When el usuario pone de nombre incorrecto "Harry" y de contraseña "tomriddle"
    
    Then seguimos en la misma url de login "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"

Scenario: El usuario vacío no puede logearse
    
    Given el usuario entra a la url de login en "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"
    
    When el usuario no pone nombre y la contraseña "tomriddle"
    
    Then no pudimos acceder y seguimos en la misma url que antes "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"

Scenario: El usuario vacío con contraseña vacía no puede logearse
    
    Given el usuario entra a la url de login en la página "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"
    
    When el usuario no pone nombre y la contraseña vacía
    
    Then no pudimos acceder y seguimos en la misma url sin éxito "https://cs.uns.edu.ar/~mll/temp/testing/examen/login.html"