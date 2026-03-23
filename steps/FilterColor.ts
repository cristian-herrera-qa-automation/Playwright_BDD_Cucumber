import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures";

const { When, Then } = createBdd(test);

When(
  "aplico el filtro de Color {string}",
  async ({ Product, page }, color: string) => {
    await page.waitForTimeout(5000);
    await Product.verifyFilterPrice2(color);
  }
);

Then(
  "debería ver un total de {int} productos filtrados por su color correspondiente",
  async ({ Product }, cantidad: number) => {
    await Product.verifyProductCount2(cantidad);
  }
);
