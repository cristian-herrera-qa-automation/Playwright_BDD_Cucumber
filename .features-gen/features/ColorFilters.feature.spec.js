// Generated from: features\ColorFilters.feature
import { test } from "../../fixtures/fixtures.ts";

test.describe('Filtros de Color en la Sección Men', () => {

  test.beforeEach('Background', async ({ Given, And, Home }, testInfo) => { if (testInfo.error) return;
    await Given('Inicio sesion con credenciales validas.', null, { Home }); 
    await And('navego a la sección de "Men"', null, { Home }); 
  });
  
  test.describe('Verificar cantidad de productos para su color', () => {

    test('Example #1', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Color "Black"', null, { page, Product }); 
      await Then('debería ver un total de 8 productos filtrados por su color correspondiente', null, { Product }); 
    });

    test('Example #2', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Color "White"', null, { page, Product }); 
      await Then('debería ver un total de 6 productos filtrados por su color correspondiente', null, { Product }); 
    });

    test('Example #3', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Color "Red"', null, { page, Product }); 
      await Then('debería ver un total de 1 productos filtrados por su color correspondiente', null, { Product }); 
    });

    test('Example #4', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Color "Blue"', null, { page, Product }); 
      await Then('debería ver un total de 2 productos filtrados por su color correspondiente', null, { Product }); 
    });

    test('Example #5', { tag: ['@inventory', '@regression', '@prices'] }, async ({ When, Then, page, Product }) => { 
      await When('aplico el filtro de Color "Green"', null, { page, Product }); 
      await Then('debería ver un total de 3 productos filtrados por su color correspondiente', null, { Product }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\ColorFilters.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":13,"pickleLine":14,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Color \"Black\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Black\"","children":[{"start":27,"value":"Black","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 8 productos filtrados por su color correspondiente","stepMatchArguments":[{"group":{"start":24,"value":"8","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":18,"pickleLine":15,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Color \"White\"","stepMatchArguments":[{"group":{"start":26,"value":"\"White\"","children":[{"start":27,"value":"White","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 6 productos filtrados por su color correspondiente","stepMatchArguments":[{"group":{"start":24,"value":"6","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":23,"pickleLine":16,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Color \"Red\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Red\"","children":[{"start":27,"value":"Red","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 1 productos filtrados por su color correspondiente","stepMatchArguments":[{"group":{"start":24,"value":"1","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":28,"pickleLine":17,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Color \"Blue\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Blue\"","children":[{"start":27,"value":"Blue","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 2 productos filtrados por su color correspondiente","stepMatchArguments":[{"group":{"start":24,"value":"2","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":33,"pickleLine":18,"tags":["@inventory","@regression","@prices"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Inicio sesion con credenciales validas.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And navego a la sección de \"Men\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Men\"","children":[{"start":24,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When aplico el filtro de Color \"Green\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Green\"","children":[{"start":27,"value":"Green","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then debería ver un total de 3 productos filtrados por su color correspondiente","stepMatchArguments":[{"group":{"start":24,"value":"3","children":[]},"parameterTypeName":"int"}]}]},
]; // bdd-data-end