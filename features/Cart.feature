Feature: Gestión del Carrito de Compras

  Background:
    Given Inicio sesion con credenciales validas.
    And navego a la sección de "Men"

  @cart @regression
  Scenario: Agregar múltiples productos y verificar el contador del carrito
    When agrego una "Black T-shirt" al carrito
    Then el contador del carrito debe mostrar "1"
    When agrego una "White T-shirt" al carrito
    Then el contador del carrito debe mostrar "2"
    When agrego una "Green Shirt" al carrito
    Then el contador del carrito debe mostrar "3"