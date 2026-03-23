Feature: Flujo Completo de Compra (End-to-End)

  Background:
    Given Inicio sesion con credenciales validas.
    And navego a la sección de "Men"

  @e2e @regression
  Scenario: Comprar exitosamente 3 productos de la sección Men
    When agrego los productos básicos de temporada al carrito
    And procedo al carrito de compras
    Then el carrito debe mostrar el resumen correcto y un total de "$850"
    
    When inicio el proceso de pago (Checkout)
    And completo el formulario de envío con mis datos
    Then el total en el checkout debe ser "$850"
    
    When confirmo mis datos y realizo el pedido
    Then debería ver el mensaje de éxito y poder volver a la tienda
    And la URL final debe ser "https://shop.qaautomationlabs.com/shop.php"