Feature: Login de usuario

  @login_multidatos
  Scenario Outline: Intento de login con múltiples credenciales
    Given que estoy en la página de inicio de sesión
    When ingreso el correo "<email>" y la contraseña "<password>"
    Then debería ver el resultado esperado "<resultado>"

    Examples:
      | email             | password | resultado |
      | demo@demo.com     | demo     | exitoso   |
      | incorrecto@test.com| demo    | fallido   |
      | demo@demo.com| 12345    | fallido   |
      | incorrecto@test.com| 12345777    | fallido   |
      |      |          | Invalido  |