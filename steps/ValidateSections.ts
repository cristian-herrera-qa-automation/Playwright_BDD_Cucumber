import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures"; // Importamos nuestro test con fixtures
import { expect } from "@playwright/test";
const { Given, When, Then } = createBdd(test);

Given("ingreso mis credenciales válidas", async ({ Home }) => {
  await Home.navigate();
  await Home.login("demo@demo.com", "demo");
});

When("navego hacia la sección de {string}", async ({ Home }, seccion) => {
  await Home.navigateToSection(seccion);
});

Then("la URL debe terminar en {string}", async ({ page }, path) => {
  // Usamos una expresión regular para verificar que la URL termine con el path
  await expect(page).toHaveURL(new RegExp(`${path}$`));
});
