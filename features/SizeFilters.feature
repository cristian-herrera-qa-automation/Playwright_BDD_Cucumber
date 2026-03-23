Feature: Filtros de Tamaño en la Sección Men

  Background:
    Given Inicio sesion con credenciales validas.
    And navego a la sección de "Men"

  @inventory @regression @prices
  Scenario Outline: Verificar cantidad de productos para el tamaño
    When aplico el filtro de Tamaño "<rango>"
    Then debería ver un total de <cantidad> productos filtrados por su tamaño

    Examples:
      | rango       | cantidad |
      | Small   | 4        |
      | Medium  | 4        |
      | Large   | 4        |
      | Extra Large   | 4        |
      | Double Extra Large   | 4        |