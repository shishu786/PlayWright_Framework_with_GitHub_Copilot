import { Before, After, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser, BrowserContext, Page } from 'playwright';
import { loadConfig } from '../config/configLoader';
import { getStoragePath, saveSession, isSessionValid } from '../src/utils/authHelper';
import fs from 'fs';

setDefaultTimeout(60 * 1000);

Before(async function () {
  const env = process.env.ENV || 'prod';
  const browserName = process.env.BROWSER || 'chromium';
  const config = loadConfig(env);

  const storagePath = getStoragePath(env, browserName);

  let instance: Browser;
  switch (browserName) {
    case 'firefox': instance = await firefox.launch({ headless: false }); break;
    case 'webkit': instance = await webkit.launch({ headless: false }); break;
    default: instance = await chromium.launch({ headless: false });
  }

  const context = fs.existsSync(storagePath)
    ? await instance.newContext({ storageState: storagePath })
    : await instance.newContext();

  const page = await context.newPage();

  this.browser = instance;
  this.context = context;
  this.page = page;
  this.baseURL = config.baseURL;
  this._storagePath = storagePath;

  // ⭐ Check session BEFORE navigation
  this.isLoggedIn = await isSessionValid(page);
});

After(async function (scenario) {
  // ⭐ ALWAYS save session if test passed
  if (scenario.result?.status === Status.PASSED) {
    await saveSession(this.context, this._storagePath);
  }

  await this.context.close();
  await this.browser.close();
});
