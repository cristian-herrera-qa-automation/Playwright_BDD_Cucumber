// Generated from: features\End2End.feature
import { test } from "../../fixtures/fixtures.ts";

test.describe('Flujo Completo de Compra (End-to-End)', () => {

  test.beforeEach('Background', async ({ Given, And, Home }, testInfo) => { if (testInfo.error) return;
    await Given('Inicio sesion con credenciales validas.', null, { Home }); 
    await And('navego a la sección de "Men"', null, { Home }); 
  });
  
  test('Comprar exitosamente 3 productos de la sección Men', { tag: ['@e2e', '@regression'] }, async ({ When, Then, And, Cart, Checkout, page, Product }) => { 
    await When('agrego los productos básicos de temporada al carrito', null, { Product }); 
    await And('procedo al carrito de compras', null, { Product }); 
    await Then('el carrito debe mostrar el resumen correcto y un total de "$850"', null, { Cart }); 
    await When('inicio el proceso de pago (Checkout)', null, { Cart }); 
    await And('completo el formulario de envío con mis datos', null, { Checkout }); 
    await Then('el total en el checkout debe ser "$850"', null, { Checkout }); 
    await When('confirmo mis datos y realizo el pedido', null, { Checkout }); 
    await Then('debería ver el mensaje de éxito y poder volver a la tienda', null, { Checkout }); 
    await And('la URL final debe ser "https://shop.qaautomationlabs.com/shop.php"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\End2End.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":8,"tags":["@e2e","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When agrego los productos básicos de temporada al carrito","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And procedo al carrito de compras","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then el carrito debe mostrar el resumen correcto y un total de \"$850\"","stepMatchArguments":[{"group":{"start":58,"value":"\"$850\"","children":[{"start":59,"value":"$850","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When inicio el proceso de pago (Checkout)","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And completo el formulario de envío con mis datos","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then el total en el checkout debe ser \"$850\"","stepMatchArguments":[{"group":{"start":33,"value":"\"$850\"","children":[{"start":34,"value":"$850","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When confirmo mis datos y realizo el pedido","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then debería ver el mensaje de éxito y poder volver a la tienda","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"And la URL final debe ser \"https://shop.qaautomationlabs.com/shop.php\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://shop.qaautomationlabs.com/shop.php\"","children":[{"start":23,"value":"https://shop.qaautomationlabs.com/shop.php","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end