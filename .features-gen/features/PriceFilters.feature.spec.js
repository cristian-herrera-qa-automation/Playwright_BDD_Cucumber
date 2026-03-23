// Generated from: features\PriceFilters.feature
import { test } from "../../fixtures/fixtures.ts";

test.describe('Filtros de Precio en la Sección Men', () => {

  test.beforeEach('Background', async ({ Given, And, Home }, testInfo) => { if (testInfo.error) return;
    await Given('Inicio sesion con credenciales validas.', null, { Home }); 
    await And('navego a la sección de "Men"', null, { Home }); 
  });
  
  test.describe('Verificar cantidad de productos para el rango de precio "<rango>"', () => {

    test('Verificar cantidad de productos para el rango de precio "$0 - $100"', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de precio "$0 - $100"', null, { page, Product }); 
      await Then('debería ver un total de 2 productos filtrados', null, { Product }); 
    });

    test('Verificar cantidad de productos para el rango de precio "$101 - $200"', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de precio "$101 - $200"', null, { page, Product }); 
      await Then('debería ver un total de 3 productos filtrados', null, { Product }); 
    });

    test('Verificar cantidad de productos para el rango de precio "$201 - $300"', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de precio "$201 - $300"', null, { page, Product }); 
      await Then('debería ver un total de 4 productos filtrados', null, { Product }); 
    });

    test('Verificar cantidad de productos para el rango de precio "$301 - $400"', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de precio "$301 - $400"', null, { page, Product }); 
      await Then('debería ver un total de 5 productos filtrados', null, { Product }); 
    });

    test('Verificar cantidad de productos para el rango de precio "$401 - $500"', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de precio "$401 - $500"', null, { page, Product }); 
      await Then('debería ver un total de 6 productos filtrados', null, { Product }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\PriceFilters.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":13,"pickleLine":14,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de precio \"$0 - $100\"","stepMatchArguments":[{"group":{"start":27,"value":"\"$0 - $100\"","children":[{"start":28,"value":"$0 - $100","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 2 productos filtrados","stepMatchArguments":[{"group":{"start":24,"value":"2","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":18,"pickleLine":15,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de precio \"$101 - $200\"","stepMatchArguments":[{"group":{"start":27,"value":"\"$101 - $200\"","children":[{"start":28,"value":"$101 - $200","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 3 productos filtrados","stepMatchArguments":[{"group":{"start":24,"value":"3","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":23,"pickleLine":16,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de precio \"$201 - $300\"","stepMatchArguments":[{"group":{"start":27,"value":"\"$201 - $300\"","children":[{"start":28,"value":"$201 - $300","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 4 productos filtrados","stepMatchArguments":[{"group":{"start":24,"value":"4","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":28,"pickleLine":17,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de precio \"$301 - $400\"","stepMatchArguments":[{"group":{"start":27,"value":"\"$301 - $400\"","children":[{"start":28,"value":"$301 - $400","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 5 productos filtrados","stepMatchArguments":[{"group":{"start":24,"value":"5","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":33,"pickleLine":18,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de precio \"$401 - $500\"","stepMatchArguments":[{"group":{"start":27,"value":"\"$401 - $500\"","children":[{"start":28,"value":"$401 - $500","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 6 productos filtrados","stepMatchArguments":[{"group":{"start":24,"value":"6","children":[]},"parameterTypeName":"int"}]}]},
]; // bdd-data-end