import { Page, Locator, expect } from "@playwright/test";

export class ProductPage {
  readonly page: Page;
  readonly productListContainer: Locator;
  readonly productItems: Locator;
  readonly filterFormal: Locator;
  readonly filterFootwear: Locator;
  readonly blackTshirt: Locator;
  readonly whiteTshirt: Locator;
  readonly greenShirt: Locator;
  readonly cartCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productListContainer = page.locator("#product-list");
    this.productItems = this.productListContainer.locator(
      ".col-lg-4.col-md-4.col-sm-6.pb-1"
    );
    this.filterFormal = page.getByText("Formal", { exact: true });
    this.filterFootwear = page.getByText("Footwear", { exact: true });
    this.blackTshirt = page.locator("[data-id='21']");
    this.whiteTshirt = page.locator("[data-id='22']");
    this.greenShirt = page.locator("[data-id='23']");
    this.cartCount = page.locator("#cartCount");
  }

  async verifyProductCount(expectedCount: number) {
    await expect(this.productListContainer).toBeVisible();
    const count = await this.productItems.count();
    await expect(this.productItems).toHaveCount(expectedCount);

    console.log(`Verificación exitosa: Se encontraron ${count} productos.`);
  }

  async filterFormalOffer() {
    await this.filterFormal.click();
    await expect(this.filterFormal).toBeChecked();
  }

  async filterFootwearOffer() {
    await this.filterFootwear.click();
    await expect(this.filterFootwear).toBeChecked();
  }

  async verifyProductFormal() {
    await expect(this.productListContainer).toBeVisible();
    await expect(this.productItems).toHaveCount(10);
  }

  async verifyProductFootwear() {
    await expect(this.productListContainer).toBeVisible();
    await expect(this.productItems).toHaveCount(10);
  }

  async verifyFilterPrice(priceRange: string, expectedCount: number) {
    const priceFilter = this.page.getByText(priceRange, { exact: true });
    await priceFilter.click();
    await expect(priceFilter).toBeChecked();
    await expect(this.productItems).toHaveCount(expectedCount);
    await priceFilter.click();
  }

  // PARA GHERKIN //
  async verifyFilterPrice2(priceRange: string) {
    const priceFilter = this.page.getByText(priceRange, { exact: true });
    await priceFilter.click();
    await expect(priceFilter).toBeChecked();
  }

  // PARA GHERKIN //
  async verifyProductCount2(expectedCount: number) {
    await expect(this.productItems).toHaveCount(expectedCount);
  }
  async applyPriceFilter(priceRange: string) {
    const priceFilter = this.page.getByText(priceRange, { exact: true });
    await priceFilter.click();
    // Esta aserción sirve como "espera inteligente" en lugar del sleep de 5s
    await expect(priceFilter).toBeChecked();
    await priceFilter.click();
  }

  async verifyFilterSize(sizeRange: string, expectedCount: number) {
    const sizeFilter = this.page.getByText(sizeRange, { exact: true });
    await sizeFilter.click();
    await expect(sizeFilter).toBeChecked();
    await expect(this.productItems).toHaveCount(expectedCount);
    await sizeFilter.click();
  }

  async verifyFilterColor(colorRange: string, expectedCount: number) {
    const colorFilter = this.page.getByText(colorRange, { exact: true });
    await colorFilter.click();
    await expect(colorFilter).toBeChecked();
    await expect(this.productItems).toHaveCount(expectedCount);
    await colorFilter.click();
  }

  async verifyQuantityAddToCart() {
    await this.blackTshirt.click();
    await expect(this.cartCount).toHaveText("1");
    await this.whiteTshirt.click();
    await expect(this.cartCount).toHaveText("2");
    await this.greenShirt.click();
    await expect(this.cartCount).toHaveText("3");
  }

  async goToCart() {
    await this.cartCount.click();
  }
}
