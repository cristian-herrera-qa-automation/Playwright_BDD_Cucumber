import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures";
const { When, Then } = createBdd(test);

When(
  "filtro por productos {string}",
  async ({ Home, Product, page }, filtro) => {
    await Home.menFashionOffer();

    await page.waitForTimeout(3000);
    if (filtro === "Formal") {
      await Product.filterFormalOffer();
      await page.screenshot({
        path: "screenshots/filtroFormal.png",
        fullPage: true,
      });
    } else {
      await Product.filterFootwearOffer();
      await page.screenshot({
        path: "screenshots/filtroFootwear.png",
        fullPage: true,
      });
    }
  }
);

Then(
  "debería ver un total de {string} productos filtrados",
  async ({ Product }, filtro) => {
    if (filtro === "Formal") {
      await Product.verifyProductFormal();
    } else {
      await Product.verifyProductFootwear();
    }
  }
);
