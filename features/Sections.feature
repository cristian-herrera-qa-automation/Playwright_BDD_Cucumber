Feature: Verificación de Navegación del Catálogo

  Background:
    Given que estoy en la página de inicio de sesión
    And ingreso mis credenciales válidas

  @regression @catalog
  Scenario Outline: Navegación exitosa a la sección "<seccion>"
    When navego hacia la sección de "<seccion>"
    Then la URL debe terminar en "<path_esperado>"

    Examples:
      | seccion     | path_esperado      |
      | Men         | mens-wear.php      |
      | Women       | womens-wear.php    |
      | Kids        | kids-wear.php      |
      | Electronics | electronics.php    |