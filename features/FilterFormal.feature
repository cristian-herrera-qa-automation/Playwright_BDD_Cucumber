Feature: Filtro de Productos Formales y Footwear

  Background:
    Given Inicio sesion con credenciales validas.

  @inventory @regression
  Scenario: Verificación total de productos del Filtro Formal y Footwear
    When filtro por productos "<filtros>"
    Then debería ver un total de "<cantidad>" productos filtrados

    Examples:
      | filtros     | cantidad |
      | Formal      | 10       |
      | Footwear    | 10     |
