import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixtures";
import { expect } from "@playwright/test";
const { When, Then } = createBdd(test);

When(
  "agrego los productos básicos de temporada al carrito",
  async ({ Product }) => {
    await Product.verifyQuantityAddToCart();
  }
);

When("procedo al carrito de compras", async ({ Product }) => {
  await Product.goToCart();
});

Then(
  "el carrito debe mostrar el resumen correcto y un total de {string}",
  async ({ Cart }, total: string) => {
    await Cart.verifyTotalPrice();
    await Cart.verifyCartSummary();
  }
);

When("inicio el proceso de pago \\(Checkout)", async ({ Cart }) => {
  await Cart.goToCheckout();
});

When("completo el formulario de envío con mis datos", async ({ Checkout }) => {
  await Checkout.completeForm();
});

Then(
  "el total en el checkout debe ser {string}",
  async ({ Checkout }, arg: string) => {
    await Checkout.verifyTotalPriceCheckout();
  }
);

When("confirmo mis datos y realizo el pedido", async ({ Checkout }) => {
  await Checkout.goContinue();
  await Checkout.verifyConfirmDetails();
  await Checkout.goPlaceOrder();
});

Then(
  "debería ver el mensaje de éxito y poder volver a la tienda",
  async ({ Checkout }) => {
    await Checkout.messageSuccessAndShopAgain();
  }
);

Then(
  "la URL final debe ser {string}",
  async ({ page }, URL_esperada: string) => {
    await expect(page).toHaveURL(URL_esperada);
  }
);
