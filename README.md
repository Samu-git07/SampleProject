# SuiteCRM Login Automation Starter

Starter framework using JavaScript, Playwright, Cucumber/Gherkin, Page Object Model (POM), and ExcelJS.

## 1. Requirements
- Node.js (LTS)
- npm
- Visual Studio Code

## 2. Setup
Open this folder in VS Code, then run:

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` and enter your own authorized demo credentials. Do not commit `.env` to Git.

## 3. Run
```bash
npm test
```

Or run only the login feature:
```bash
npm run test:login
```

## 4. Excel test data
The starter includes `test-data/TestData.xlsx`. `utils/ExcelUtils.js` reads a worksheet by name.
The example login scenario currently uses credentials from `.env`; Excel-driven execution will be wired into the scenario after the login page's actual fields and behavior are inspected.

## 5. Important
The SuiteCRM demo's live selectors and login behavior have not been verified by this starter. Inspect the page in your browser and update `pages/LoginPage.js` selectors before relying on the tests. Use only credentials you are authorized to use.

# SampleProject