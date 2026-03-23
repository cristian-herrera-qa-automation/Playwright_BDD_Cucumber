import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly womenFashion: Locator;
  readonly kidsFashion: Locator;
  readonly menFashion: Locator;
  readonly electronicsCard: Locator;
  readonly showNowButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator("#email");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.locator("#loginBtn");
    this.errorMessage = page.locator("#errorMsg");
    this.womenFashion = page.getByText("Women Fashion", { exact: true });
    this.kidsFashion = page.getByText("Kids Fashion", { exact: true });
    this.menFashion = page.getByText("Men Fashion", { exact: true });
    this.electronicsCard = page.locator(".text-white.mb-3.txtshadow");
    this.showNowButton = page.locator(".btn.btn-primary");
  }

  async navigate() {
    await this.page.goto("https://shop.qaautomationlabs.com/index.php");
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async OfferText() {
    return this.page.getByText("Save 20% Men Fashion Shop Now");
  }

  // Para el Gherking.
  async navigateToSection(sectionName: string) {
    // Definimos explícitamente el objeto con su firma de índice
    const sectionIndex: Record<string, number> = {
      Men: 0,
      Women: 1,
      Kids: 2,
      Electronics: 3,
    };

    const index = sectionIndex[sectionName];

    if (index === undefined) {
      throw new Error(
        `La sección "${sectionName}" no es válida. Revisa el archivo .feature`
      );
    }

    await this.showNowButton.nth(index).click();
  }

  async ValidateEnteredEmail() {
    return this.page.getByText("Please enter your email.");
  }
  async verifyLogin() {
    if (await this.errorMessage.isVisible()) {
      return false;
    } else {
      return true;
    }
  }

  async validation() {
    return await this.errorMessage.isVisible();
  }

  async menFashionOffer() {
    await expect(this.menFashion).toBeVisible();
    await expect(this.menFashion).toHaveText("Men Fashion");
    await this.showNowButton.nth(0).click();
  }

  async womenFashionOffer() {
    await expect(this.womenFashion).toBeVisible();
    await expect(this.womenFashion).toHaveText("Women Fashion");
    await this.showNowButton.nth(1).click();
  }

  async kidsFashionOffer() {
    await expect(this.kidsFashion).toBeVisible();
    await expect(this.kidsFashion).toHaveText("Kids Fashion");
    await this.showNowButton.nth(2).click();
  }

  async electronicsOffer() {
    const electronics = this.electronicsCard.getByText("Electronics", {
      exact: true,
    });
    await expect(electronics).toBeVisible();
    await this.showNowButton.nth(3).click();
  }
}
