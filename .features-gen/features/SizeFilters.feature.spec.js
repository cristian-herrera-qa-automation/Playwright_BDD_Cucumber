// Generated from: features\SizeFilters.feature
import { test } from "../../fixtures/fixtures.ts";

test.describe('Filtros de Tamaño en la Sección Men', () => {

  test.beforeEach('Background', async ({ Given, And, Home }, testInfo) => { if (testInfo.error) return;
    await Given('Inicio sesion con credenciales validas.', null, { Home }); 
    await And('navego a la sección de "Men"', null, { Home }); 
  });
  
  test.describe('Verificar cantidad de productos para el tamaño', () => {

    test('Example #1', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Tamaño "Small"', null, { page, Product }); 
      await Then('debería ver un total de 4 productos filtrados por su tamaño', null, { Product }); 
    });

    test('Example #2', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Tamaño "Medium"', null, { page, Product }); 
      await Then('debería ver un total de 4 productos filtrados por su tamaño', null, { Product }); 
    });

    test('Example #3', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Tamaño "Large"', null, { page, Product }); 
      await Then('debería ver un total de 4 productos filtrados por su tamaño', null, { Product }); 
    });

    test('Example #4', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Tamaño "Extra Large"', null, { page, Product }); 
      await Then('debería ver un total de 4 productos filtrados por su tamaño', null, { Product }); 
    });

    test('Example #5', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Tamaño "Double Extra Large"', null, { page, Product }); 
      await Then('debería ver un total de 4 productos filtrados por su tamaño', null, { Product }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\SizeFilters.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":13,"pickleLine":14,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Tamaño \"Small\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Small\"","children":[{"start":28,"value":"Small","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 4 productos filtrados por su tamaño","stepMatchArguments":[{"group":{"start":24,"value":"4","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":18,"pickleLine":15,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Tamaño \"Medium\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Medium\"","children":[{"start":28,"value":"Medium","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 4 productos filtrados por su tamaño","stepMatchArguments":[{"group":{"start":24,"value":"4","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":23,"pickleLine":16,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Tamaño \"Large\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Large\"","children":[{"start":28,"value":"Large","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 4 productos filtrados por su tamaño","stepMatchArguments":[{"group":{"start":24,"value":"4","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":28,"pickleLine":17,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Tamaño \"Extra Large\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Extra Large\"","children":[{"start":28,"value":"Extra Large","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 4 productos filtrados por su tamaño","stepMatchArguments":[{"group":{"start":24,"value":"4","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":33,"pickleLine":18,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Tamaño \"Double Extra Large\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Double Extra Large\"","children":[{"start":28,"value":"Double Extra Large","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 4 productos filtrados por su tamaño","stepMatchArguments":[{"group":{"start":24,"value":"4","children":[]},"parameterTypeName":"int"}]}]},
]; // bdd-data-end