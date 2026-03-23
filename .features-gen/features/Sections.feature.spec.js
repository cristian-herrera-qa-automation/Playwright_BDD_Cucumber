// Generated from: features\Sections.feature
import { test } from "../../fixtures/fixtures.ts";

test.describe('Verificación de Navegación del Catálogo', () => {

  test.beforeEach('Background', async ({ Given, And, Home }, testInfo) => { if (testInfo.error) return;
    await Given('que estoy en la página de inicio de sesión', null, { Home }); 
    await And('ingreso mis credenciales válidas', null, { Home }); 
  });
  
  test.describe('Navegación exitosa a la sección "<seccion>"', () => {

    test('Navegación exitosa a la sección "Men"', { tag: ['@regression', '@catalog'] }, async ({ When, Then, Home, page }) => { 
      await When('navego hacia la sección de "Men"', null, { Home }); 
      await Then('la URL debe terminar en "mens-wear.php"', null, { page }); 
    });

    test('Navegación exitosa a la sección "Women"', { tag: ['@regression', '@catalog'] }, async ({ When, Then, Home, page }) => { 
      await When('navego hacia la sección de "Women"', null, { Home }); 
      await Then('la URL debe terminar en "womens-wear.php"', null, { page }); 
    });

    test('Navegación exitosa a la sección "Kids"', { tag: ['@regression', '@catalog'] }, async ({ When, Then, Home, page }) => { 
      await When('navego hacia la sección de "Kids"', null, { Home }); 
      await Then('la URL debe terminar en "kids-wear.php"', null, { page }); 
    });

    test('Navegación exitosa a la sección "Electronics"', { tag: ['@regression', '@catalog'] }, async ({ When, Then, Home, page }) => { 
      await When('navego hacia la sección de "Electronics"', null, { Home }); 
      await Then('la URL debe terminar en "electronics.php"', null, { page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Sections.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":13,"pickleLine":14,"tags":["@regression","@catalog"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And ingreso mis credenciales válidas","isBg":true,"stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When navego hacia la sección de \"Men\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Men\"","children":[{"start":28,"value":"Men","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then la URL debe terminar en \"mens-wear.php\"","stepMatchArguments":[{"group":{"start":24,"value":"\"mens-wear.php\"","children":[{"start":25,"value":"mens-wear.php","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":18,"pickleLine":15,"tags":["@regression","@catalog"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And ingreso mis credenciales válidas","isBg":true,"stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When navego hacia la sección de \"Women\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Women\"","children":[{"start":28,"value":"Women","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then la URL debe terminar en \"womens-wear.php\"","stepMatchArguments":[{"group":{"start":24,"value":"\"womens-wear.php\"","children":[{"start":25,"value":"womens-wear.php","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":23,"pickleLine":16,"tags":["@regression","@catalog"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And ingreso mis credenciales válidas","isBg":true,"stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When navego hacia la sección de \"Kids\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Kids\"","children":[{"start":28,"value":"Kids","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then la URL debe terminar en \"kids-wear.php\"","stepMatchArguments":[{"group":{"start":24,"value":"\"kids-wear.php\"","children":[{"start":25,"value":"kids-wear.php","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":28,"pickleLine":17,"tags":["@regression","@catalog"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And ingreso mis credenciales válidas","isBg":true,"stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When navego hacia la sección de \"Electronics\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Electronics\"","children":[{"start":28,"value":"Electronics","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then la URL debe terminar en \"electronics.php\"","stepMatchArguments":[{"group":{"start":24,"value":"\"electronics.php\"","children":[{"start":25,"value":"electronics.php","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end