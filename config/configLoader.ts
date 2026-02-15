import fs from 'fs';
import path from 'path';

export function loadConfig(env: string) {
  const configPath = path.resolve(__dirname, `env.${env}.json`);
  if (!fs.existsSync(configPath)) {
    throw new Error(`Config file not found for environment: ${env}`);
  }
  const raw = fs.readFileSync(configPath, 'utf-8');
  return JSON.parse(raw);
}
