Feature: Filtros de Color en la Sección Men

  Background:
    Given Inicio sesion con credenciales validas.
    And navego a la sección de "Men"

  @inventory @regression @prices
  Scenario Outline: Verificar cantidad de productos para su color
    When aplico el filtro de Color "<color>"
    Then debería ver un total de <cantidad> productos filtrados por su color correspondiente

    Examples:
      | color       | cantidad |
      | Black   | 8        |
      | White   | 6        |
      | Red   | 1        |
      | Blue   | 2        |
      | Green   | 3        |