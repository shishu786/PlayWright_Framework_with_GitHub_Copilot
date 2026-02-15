# Playwright BDD Cucumber Framework for www.hosstart.com

## Overview
This project uses Playwright, Cucumber, and TypeScript for BDD testing of the OTT platform web application www.hosstart.com.

## Project Structure
- `features/` — Gherkin feature files
- `step-definitions/` — Step definition files (TypeScript)
- `hooks/` — Cucumber hooks for browser and environment setup

## Setup
```powershell
npm install
```

## Running Tests
You can select the browser and environment at runtime:

```powershell
# Run tests in Chromium (default) and stage environment
npx cucumber-js --require-module ts-node/register --require hooks/hooks.ts --require step-definitions/*.ts

# Run tests in Firefox and prod environment
$env:BROWSER='firefox'; $env:ENV='prod'; npx cucumber-js --require-module ts-node/register --require hooks/hooks.ts --require step-definitions/*.ts
```

## Customization
- Update feature files in `features/`
- Add/modify step definitions in `step-definitions/`
- Update hooks logic in `hooks/hooks.ts`

## Notes
- Supported browsers: chromium, firefox, webkit
- Supported environments: stage, prod (customize as needed)

---
For more details, see Playwright and Cucumber documentation.