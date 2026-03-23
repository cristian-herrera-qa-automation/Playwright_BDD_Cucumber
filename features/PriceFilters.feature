Feature: Filtros de Precio en la Sección Men

  Background:
    Given Inicio sesion con credenciales validas.
    And navego a la sección de "Men"

  @inventory @regression @prices
  Scenario Outline: Verificar cantidad de productos para el rango de precio "<rango>"
    When aplico el filtro de precio "<rango>"
    Then debería ver un total de <cantidad> productos filtrados

    Examples:
      | rango       | cantidad |
      | $0 - $100   | 2        |
      | $101 - $200 | 3        |
      | $201 - $300 | 4        |
      | $301 - $400 | 5        |
      | $401 - $500 | 6        |