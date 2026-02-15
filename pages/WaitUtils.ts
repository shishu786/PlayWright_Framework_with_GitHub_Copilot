import { Page } from 'playwright';

export class WaitUtils {
  constructor(private page: Page) {}

  async waitForSelector(selector: string, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  async waitForTimeout(timeout: number) {
    await this.page.waitForTimeout(timeout);
  }

  async waitForText(selector: string, text: string, timeout = 5000) {
    await this.page.locator(selector).filter({ hasText: text }).waitFor({ timeout });
  }
}
