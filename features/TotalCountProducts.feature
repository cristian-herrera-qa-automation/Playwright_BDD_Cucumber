Feature: Verificación de Inventario

  Background:
    Given que estoy en la página de inicio de sesión
    And ingreso mis credenciales válidas

  @inventory @regression
  Scenario: Verificación total de productos en la sección Men
    When navego a la sección de "Men"
    Then debería ver un total de 20 productos listados
