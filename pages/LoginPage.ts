import { Page } from 'playwright';
import { CommonPage } from './CommonPage';

export class LoginPage extends CommonPage {
  private mobileInput = "//input[@title='Mobile number']";
  private loginButton = "//button[@data-testid='signup-form-submit-button']";
  private connectCTA = "//button[@data-testid='otp-form-submit-button']";
  private userAvatar = "//p[contains(@class,'MuiTypography-root')]";

  constructor(page: Page) {
    super(page);
  }

  async gotoLogin(baseURL: string) {
    await this.page.goto(baseURL + "/login");
  }

  async gotoHome(baseURL: string) {
    await this.page.goto(baseURL + "/");
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.page.locator(this.userAvatar).first().isVisible().catch(() => false);
  }

  async waitForMobileInput() {
    await this.waitForElement(this.mobileInput);
  }

  async enterMobile(mobile: string) {
    await this.page.fill(this.mobileInput, mobile);
  }

  async clickLogin() {
    await this.page.click(this.loginButton);
  }

  async clickConnectCTA() {
    await this.page.click(this.connectCTA);
  }

  async clickUserAvatar() {
    const avatar = this.page.locator(this.userAvatar).first();
    if (await avatar.isVisible()) {
      await avatar.click();
      return true;
    }
    return false;
  }
}
