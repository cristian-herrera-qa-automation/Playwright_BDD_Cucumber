import { Page, Locator, expect } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly totalPrice: Locator;
  readonly cartSummary: Locator;
  readonly btnCheckout: Locator;

  constructor(page: Page) {
    this.page = page;
    this.totalPrice = page.locator("#totalPrice");
    this.cartSummary = page.locator("#cartTable > tbody");
    this.btnCheckout = page.locator("#checkoutBtn");
  }

  async verifyTotalPrice() {
    await expect(this.totalPrice).toBeVisible();
    await expect(this.totalPrice).toHaveText("Total: $850");
  }

  async verifyCartSummary() {
    // Verifico que contenga 3 filas
    await expect(this.cartSummary.locator("tr")).toHaveCount(3);

    // Verifico los datos del 1° producto agregado
    await expect(
      this.cartSummary.locator("tr:nth-child(1)").locator("td:nth-child(1)")
    ).toHaveText("Black T-Shirt");
    await expect(
      this.cartSummary.locator("tr:nth-child(1)").locator("td:nth-child(2)")
    ).toHaveText("$150");
    await expect(
      this.cartSummary
        .locator("tr:nth-child(1)")
        .locator("td:nth-child(3)")
        .locator("[value='1']")
    ).toBeVisible();

    // Verifico los datos del 2° producto agregado
    await expect(
      this.cartSummary.locator("tr:nth-child(2)").locator("td:nth-child(1)")
    ).toHaveText("White T-Shirt");
    await expect(
      this.cartSummary.locator("tr:nth-child(2)").locator("td:nth-child(2)")
    ).toHaveText("$500");
    await expect(
      this.cartSummary
        .locator("tr:nth-child(2)")
        .locator("td:nth-child(3)")
        .locator("[value='1']")
    ).toBeVisible();

    // Verifico los datos del 3° producto agregado
    await expect(
      this.cartSummary.locator("tr:nth-child(3)").locator("td:nth-child(1)")
    ).toHaveText("Green Shirt");
    await expect(
      this.cartSummary.locator("tr:nth-child(3)").locator("td:nth-child(2)")
    ).toHaveText("$200");
    await expect(
      this.cartSummary
        .locator("tr:nth-child(3)")
        .locator("td:nth-child(3)")
        .locator("[value='1']")
    ).toBeVisible();
  }

  async goToCheckout() {
    await this.btnCheckout.click();
  }
}
