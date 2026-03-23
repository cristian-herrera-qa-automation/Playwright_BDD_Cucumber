import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures";

const { When, Then } = createBdd(test);

When(
  "aplico el filtro de precio {string}",
  async ({ Product, page }, rango: string) => {
    await page.waitForTimeout(5000);
    await Product.verifyFilterPrice2(rango);
  }
);

Then(
  "debería ver un total de {int} productos filtrados",
  async ({ Product }, cantidad) => {
    await Product.verifyProductCount2(cantidad);
  }
);
