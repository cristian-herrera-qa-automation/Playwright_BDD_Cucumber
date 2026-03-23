import { test as base } from "playwright-bdd";
import { HomePage } from "../pages/Home";
import { ProductPage } from "../pages/Product";
import { CartPage } from "../pages/Cart";
import { CheckoutPage } from "../pages/Checkout";

// Extendemos el objeto 'test' básico para incluir nuestras páginas
export const test = base.extend<{
  Home: HomePage;
  Product: ProductPage;
  Cart: CartPage;
  Checkout: CheckoutPage;
}>({
  Home: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  Product: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  Cart: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  Checkout: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});
