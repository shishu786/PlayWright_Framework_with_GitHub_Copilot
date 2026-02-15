// src/utils/authHelper.ts
import fs from 'fs';
import path from 'path';
import { BrowserContext, Page } from 'playwright';

const STORAGE_DIR = path.join(process.cwd(), 'auth');

if (!fs.existsSync(STORAGE_DIR)) {
  fs.mkdirSync(STORAGE_DIR);
}

export function getStoragePath(env: string, browserName: string): string {
  return path.join(STORAGE_DIR, `${env}_${browserName}_storage.json`);
}

export async function saveSession(context: BrowserContext, storagePath: string) {
  try {
    await context.storageState({ path: storagePath });
    console.log(`💾 Session successfully saved at: ${storagePath}`);
  } catch (error) {
    console.error("❌ Failed to save session:", error);
  }
}

export async function isSessionValid(page: Page): Promise<boolean> {
  try {
    return await page.locator("//p[text()='Shishupal']").isVisible();
  } catch {
    return false;
  }
}
