import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures";

const { When, Then } = createBdd(test);

When(
  "aplico el filtro de Tamaño {string}",
  async ({ page, Product }, tamaño: string) => {
    await page.waitForTimeout(5000);
    await Product.verifyFilterPrice2(tamaño);
  }
);

Then(
  "debería ver un total de {int} productos filtrados por su tamaño",
  async ({ Product }, cantidad: number) => {
    await Product.verifyProductCount2(cantidad);
  }
);
