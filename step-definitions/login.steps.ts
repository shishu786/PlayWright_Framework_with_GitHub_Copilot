import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { TestContext } from './testContext';

let testContext: TestContext;

Given('I open the application', async function () {
  testContext = new TestContext(this);

  // ⭐ Open HOME PAGE, not LOGIN PAGE
  await testContext.loginPage.gotoHome(this.baseURL);

  // ⭐ Check if already logged in
  this.isLoggedIn = await testContext.loginPage.isLoggedIn();

  if (this.isLoggedIn) {
    console.log("✅ Auto-login active — No OTP required.");
  } else {
    console.log("🔁 No valid session — login needed.");
  }
});

When('I login if required with mobile {string}', async function (mobile: string) {
  if (this.isLoggedIn) return;  // ⭐ Skip login entirely

  // NOW go to login page ONLY when needed
  await testContext.loginPage.gotoLogin(this.baseURL);

  await testContext.loginPage.waitForMobileInput();
  await testContext.loginPage.enterMobile(mobile);
  await testContext.loginPage.clickLogin();

  console.log("➡ Enter OTP in browser and press Enter here...");
  await new Promise(resolve => process.stdin.once('data', () => resolve(undefined)));

  await testContext.loginPage.clickConnectCTA();
});

When('I click avatar if available', async function () {
  const clicked = await testContext.loginPage.clickUserAvatar();
  if (!clicked) console.log("ℹ️ Avatar not found — skipping click.");
});

// Then('I should see my dashboard', async function () {
//   const seen = await testContext.loginPage.isLoggedIn();
//   expect(seen).toBeTruthy();
// });
