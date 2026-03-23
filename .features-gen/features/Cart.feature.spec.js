// Generated from: features\Cart.feature
import { test } from "../../fixtures/fixtures.ts";

test.describe('Gestión del Carrito de Compras', () => {

  test.beforeEach('Background', async ({ Given, And, Home }, testInfo) => { if (testInfo.error) return;
    await Given('Inicio sesion con credenciales validas.', null, { Home }); 
    await And('navego a la sección de "Men"', null, { Home }); 
  });
  
  test('Agregar múltiples productos y verificar el contador del carrito', { tag: ['@cart', '@regression'] }, async ({ When, Then, Product }) => { 
    await When('agrego una "Black T-shirt" al carrito', null, { Product }); 
    await Then('el contador del carrito debe mostrar "1"', null, { Product }); 
    await When('agrego una "White T-shirt" al carrito', null, { Product }); 
    await Then('el contador del carrito debe mostrar "2"', null, { Product }); 
    await When('agrego una "Green Shirt" al carrito', null, { Product }); 
    await Then('el contador del carrito debe mostrar "3"', null, { Product }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Cart.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":8,"tags":["@cart","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When agrego una \"Black T-shirt\" al carrito","stepMatchArguments":[{"group":{"start":11,"value":"\"Black T-shirt\"","children":[{"start":12,"value":"Black T-shirt","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then el contador del carrito debe mostrar \"1\"","stepMatchArguments":[{"group":{"start":37,"value":"\"1\"","children":[{"start":38,"value":"1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When agrego una \"White T-shirt\" al carrito","stepMatchArguments":[{"group":{"start":11,"value":"\"White T-shirt\"","children":[{"start":12,"value":"White T-shirt","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then el contador del carrito debe mostrar \"2\"","stepMatchArguments":[{"group":{"start":37,"value":"\"2\"","children":[{"start":38,"value":"2","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When agrego una \"Green Shirt\" al carrito","stepMatchArguments":[{"group":{"start":11,"value":"\"Green Shirt\"","children":[{"start":12,"value":"Green Shirt","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then el contador del carrito debe mostrar \"3\"","stepMatchArguments":[{"group":{"start":37,"value":"\"3\"","children":[{"start":38,"value":"3","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end