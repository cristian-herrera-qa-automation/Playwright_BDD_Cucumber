// Generated from: features\TotalCountProducts.feature
import { test } from "../../fixtures/fixtures.ts";

test.describe('Verificación de Inventario', () => {

  test.beforeEach('Background', async ({ Given, And, Home }, testInfo) => { if (testInfo.error) return;
    await Given('que estoy en la página de inicio de sesión', null, { Home }); 
    await And('ingreso mis credenciales válidas', null, { Home }); 
  });
  
  test('Verificación total de productos en la sección Men', { tag: ['@inventory', '@regression'] }, async ({ When, Then, Home, Product }) => { 
    await When('navego a la sección de "Men"', null, { Home }); 
    await Then('debería ver un total de 20 productos listados', null, { Product }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\TotalCountProducts.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":8,"tags":["@inventory","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And ingreso mis credenciales válidas","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When navego a la sección de \"Men\"","stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 20 productos listados","stepMatchArguments":[{"group":{"start":24,"value":"20","children":[]},"parameterTypeName":"int"}]}]},
]; // bdd-data-end