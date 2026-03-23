// Generated from: features\FilterFormal.feature
import { test } from "../../fixtures/fixtures.ts";

test.describe('Filtro de Productos Formales y Footwear', () => {

  test.beforeEach('Background', async ({ Given, Home }, testInfo) => { if (testInfo.error) return;
    await Given('Inicio sesion con credenciales validas.', null, { Home }); 
  });
  
  test.describe('Verificación total de productos del Filtro Formal y Footwear', () => {

    test('Example #1', { tag: ['@inventory', '@regression'] }, async ({ When, Then, Home, page, Product }) => { 
      await When('filtro por productos "Formal"', null, { Home, page, Product }); 
      await Then('debería ver un total de "10" productos filtrados', null, { Product }); 
    });

    test('Example #2', { tag: ['@inventory', '@regression'] }, async ({ When, Then, Home, page, Product }) => { 
      await When('filtro por productos "Footwear"', null, { Home, page, Product }); 
      await Then('debería ver un total de "10" productos filtrados', null, { Product }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\FilterFormal.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":13,"tags":["@inventory","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When filtro por productos \"Formal\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Formal\"","children":[{"start":22,"value":"Formal","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de \"10\" productos filtrados","stepMatchArguments":[{"group":{"start":24,"value":"\"10\"","children":[{"start":25,"value":"10","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":17,"pickleLine":14,"tags":["@inventory","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When filtro por productos \"Footwear\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Footwear\"","children":[{"start":22,"value":"Footwear","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de \"10\" productos filtrados","stepMatchArguments":[{"group":{"start":24,"value":"\"10\"","children":[{"start":25,"value":"10","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end