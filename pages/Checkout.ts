import { Page, Locator, expect } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly numberPhone: Locator;
  readonly address: Locator;
  readonly state: Locator;
  readonly city: Locator;
  readonly pinCode: Locator;
  readonly idTotalPrice: Locator;
  readonly btnContinue: Locator;
  readonly confirmDetails: Locator;
  readonly placeOrder: Locator;
  readonly messageSuccess: Locator;
  readonly btnShopAgain: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator("#firstname");
    this.lastName = page.locator("#lastname");
    this.email = page.locator("#email");
    this.numberPhone = page.locator("#phone");
    this.address = page.locator("#address");
    this.state = page.locator("#states");
    this.city = page.locator("#city");
    this.pinCode = page.locator("#pincode");
    this.idTotalPrice = page.locator("#totalPrice");
    this.btnContinue = page.locator("#continue");
    this.confirmDetails = page.locator("#userInfo");
    this.placeOrder = page.getByText("Place Order", { exact: true });
    this.messageSuccess = page.getByText("🎉 Thank You for Your Order!");
    this.btnShopAgain = page.getByText("Shop Again");
  }

  async navigate() {
    await this.page.goto("https://shop.qaautomationlabs.com/index.php");
  }

  async completeForm() {
    await this.firstName.fill("test");
    await this.lastName.fill("gonzalez");
    await this.email.fill("testing@qa.com");
    await this.numberPhone.fill("8967501369");
    await this.address.fill("test calle 123");
    await this.state.fill("ambiente qa");
    await this.city.fill("Buenos aires");
    await this.pinCode.fill("1234");
  }

  async verifyTotalPriceCheckout() {
    await expect(this.idTotalPrice).toHaveText("$850");
  }

  async goContinue() {
    await this.btnContinue.click();
  }

  async verifyConfirmDetails() {
    await expect(this.confirmDetails).toContainText("test");
    await expect(this.confirmDetails).toContainText("gonzalez");
    await expect(this.confirmDetails).toContainText("testing@qa.com");
    await expect(this.confirmDetails).toContainText("8967501369");
    await expect(this.confirmDetails).toContainText("test calle 123");
    await expect(this.confirmDetails).toContainText("ambiente qa");
    await expect(this.confirmDetails).toContainText("Buenos aires");
    await expect(this.confirmDetails).toContainText("1234");
  }

  async goPlaceOrder() {
    await this.placeOrder.click();
  }

  async messageSuccessAndShopAgain() {
    await expect(this.messageSuccess).toBeVisible();
    await this.btnShopAgain.click();
  }
}
