import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures"; // Importamos nuestro test con fixtures
import { expect } from "@playwright/test";

const { Given, When, Then } = createBdd(test);

Given("que estoy en la página de inicio de sesión", async ({ Home }) => {
  await Home.navigate();
});

When(
  "ingreso el correo {string} y la contraseña {string}",
  async ({ Home }, email, password) => {
    await Home.login(email, password);
  }
);

Then(
  "debería ver el resultado esperado {string}",
  async ({ Home, page }, resultado) => {
    if (resultado === "exitoso") {
      await expect(await Home.OfferText()).toBeVisible();
    } else if (resultado === "fallido") {
      // Aquí usamos el localizador de error que ya tienes en tu POM
      await expect(Home.errorMessage).toBeVisible();
      await expect(Home.errorMessage).toContainText("Invalid");
    } else {
      await expect(await Home.ValidateEnteredEmail()).toBeVisible();
    }
  }
);
