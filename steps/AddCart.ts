import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures";
import { expect } from "@playwright/test";
const { When, Then } = createBdd(test);

When(
  "agrego una {string} al carrito",
  async ({ Product }, nombreProducto: string) => {
    switch (nombreProducto) {
      case "Black T-shirt":
        await Product.blackTshirt.click();
        break;
      case "White T-shirt":
        await Product.whiteTshirt.click();
        break;
      case "Green Shirt":
        await Product.greenShirt.click();
        break;
      default:
        throw new Error(`Producto ${nombreProducto} no definido en el POM`);
    }
  }
);

Then(
  "el contador del carrito debe mostrar {string}",
  async ({ Product }, cantidadEsperada: string) => {
    await expect(Product.cartCount).toHaveText(cantidadEsperada);
  }
);
