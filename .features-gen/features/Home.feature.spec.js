// Generated from: features\Home.feature
import { test } from "../../fixtures/fixtures.ts";

test.describe('Login de usuario', () => {

  test.describe('Intento de login con múltiples credenciales', () => {

    test('Example #1', { tag: ['@login_multidatos'] }, async ({ Given, When, Then, Home, page }) => { 
      await Given('que estoy en la página de inicio de sesión', null, { Home }); 
      await When('ingreso el correo "demo@demo.com" y la contraseña "demo"', null, { Home }); 
      await Then('debería ver el resultado esperado "exitoso"', null, { Home, page }); 
    });

    test('Example #2', { tag: ['@login_multidatos'] }, async ({ Given, When, Then, Home, page }) => { 
      await Given('que estoy en la página de inicio de sesión', null, { Home }); 
      await When('ingreso el correo "incorrecto@test.com" y la contraseña "demo"', null, { Home }); 
      await Then('debería ver el resultado esperado "fallido"', null, { Home, page }); 
    });

    test('Example #3', { tag: ['@login_multidatos'] }, async ({ Given, When, Then, Home, page }) => { 
      await Given('que estoy en la página de inicio de sesión', null, { Home }); 
      await When('ingreso el correo "demo@demo.com" y la contraseña "12345"', null, { Home }); 
      await Then('debería ver el resultado esperado "fallido"', null, { Home, page }); 
    });

    test('Example #4', { tag: ['@login_multidatos'] }, async ({ Given, When, Then, Home, page }) => { 
      await Given('que estoy en la página de inicio de sesión', null, { Home }); 
      await When('ingreso el correo "incorrecto@test.com" y la contraseña "12345777"', null, { Home }); 
      await Then('debería ver el resultado esperado "fallido"', null, { Home, page }); 
    });

    test('Example #5', { tag: ['@login_multidatos'] }, async ({ Given, When, Then, Home, page }) => { 
      await Given('que estoy en la página de inicio de sesión', null, { Home }); 
      await When('ingreso el correo "" y la contraseña ""', null, { Home }); 
      await Then('debería ver el resultado esperado "Invalido"', null, { Home, page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Home.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":8,"pickleLine":11,"tags":["@login_multidatos"],"steps":[{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When ingreso el correo \"demo@demo.com\" y la contraseña \"demo\"","stepMatchArguments":[{"group":{"start":18,"value":"\"demo@demo.com\"","children":[{"start":19,"value":"demo@demo.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":50,"value":"\"demo\"","children":[{"start":51,"value":"demo","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then debería ver el resultado esperado \"exitoso\"","stepMatchArguments":[{"group":{"start":34,"value":"\"exitoso\"","children":[{"start":35,"value":"exitoso","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":14,"pickleLine":12,"tags":["@login_multidatos"],"steps":[{"pwStepLine":15,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When ingreso el correo \"incorrecto@test.com\" y la contraseña \"demo\"","stepMatchArguments":[{"group":{"start":18,"value":"\"incorrecto@test.com\"","children":[{"start":19,"value":"incorrecto@test.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":56,"value":"\"demo\"","children":[{"start":57,"value":"demo","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then debería ver el resultado esperado \"fallido\"","stepMatchArguments":[{"group":{"start":34,"value":"\"fallido\"","children":[{"start":35,"value":"fallido","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":13,"tags":["@login_multidatos"],"steps":[{"pwStepLine":21,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When ingreso el correo \"demo@demo.com\" y la contraseña \"12345\"","stepMatchArguments":[{"group":{"start":18,"value":"\"demo@demo.com\"","children":[{"start":19,"value":"demo@demo.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":50,"value":"\"12345\"","children":[{"start":51,"value":"12345","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then debería ver el resultado esperado \"fallido\"","stepMatchArguments":[{"group":{"start":34,"value":"\"fallido\"","children":[{"start":35,"value":"fallido","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":26,"pickleLine":14,"tags":["@login_multidatos"],"steps":[{"pwStepLine":27,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When ingreso el correo \"incorrecto@test.com\" y la contraseña \"12345777\"","stepMatchArguments":[{"group":{"start":18,"value":"\"incorrecto@test.com\"","children":[{"start":19,"value":"incorrecto@test.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":56,"value":"\"12345777\"","children":[{"start":57,"value":"12345777","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then debería ver el resultado esperado \"fallido\"","stepMatchArguments":[{"group":{"start":34,"value":"\"fallido\"","children":[{"start":35,"value":"fallido","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":32,"pickleLine":15,"tags":["@login_multidatos"],"steps":[{"pwStepLine":33,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given que estoy en la página de inicio de sesión","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When ingreso el correo \"\" y la contraseña \"\"","stepMatchArguments":[{"group":{"start":18,"value":"\"\"","children":[{"start":19,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":37,"value":"\"\"","children":[{"start":38,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then debería ver el resultado esperado \"Invalido\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Invalido\"","children":[{"start":35,"value":"Invalido","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end