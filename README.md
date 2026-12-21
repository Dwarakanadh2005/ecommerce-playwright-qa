# E-commerce QA Automation — Playwright + TypeScript

A beginner-friendly end-to-end browser testing project for the public SauceDemo practice store: https://www.saucedemo.com.

> Use only the public demo and its documented test account. Do not use real customer information or test production systems without written permission.

## Features
- Playwright Test with TypeScript
- Page Object Model (Login, Inventory, Cart, Checkout)
- Reusable fixtures and demo credentials
- Login positive/negative validation
- Cart add/remove checks
- Checkout completion journey
- Product price sorting check
- Product details navigation check
- HTML report, screenshots, traces and video on failure
- GitHub Actions CI workflow
- Single-worker default to suit laptops with 8 GB RAM

## Requirements
- Windows 10/11, macOS or Linux
- Node.js LTS (npm is included)
- Internet connection for the first dependency/browser installation

Check installation:
```bash
node -v
npm -v
```

## Install
Open this folder in VS Code, then open Terminal → New Terminal:
```bash
npm install
npx playwright install chromium
```

## Run and inspect
```bash
npm test                  # all tests (one worker)
npm run test:headed       # watch the browser execute tests
npm run test:smoke         # login and cart tests
npm run test:ui            # interactive Playwright runner
npm run typecheck          # TypeScript static check
npm run report             # open HTML report after a run
```

If a command fails, copy the full terminal error. Do not report tests as passed unless the terminal shows a successful run.

## Project layout
```text
ecommerce-playwright-qa/
├── .github/workflows/playwright.yml
├── pages/                  # Page Object Model classes
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── fixtures/test.ts
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── sorting.spec.ts
│   └── navigation.spec.ts
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Test scenarios
| Area | Scenario | Expected outcome |
|---|---|---|
| Login | Valid credentials | Products page opens |
| Login | Wrong password | Login error is shown |
| Login | Empty credentials | Required username error is shown |
| Cart | Add product | Cart badge and cart item appear |
| Cart | Remove product | Cart becomes empty |
| Checkout | Complete checkout | Order confirmation appears |
| Catalogue | Sort price low-to-high | Prices are ascending |
| Navigation | Open product details and return | Inventory page is restored |

Demo account used by this project: `standard_user` / `secret_sauce` (public SauceDemo test credentials).

## Troubleshooting
- `node is not recognized`: install Node.js LTS and reopen VS Code.
- Browser executable missing: run `npx playwright install chromium`.
- Tests time out: check internet, then retry with `npm test`.
- Inspect failures: open `playwright-report/index.html` using `npm run report`; trace and screenshots are stored in `test-results/`.

## GitHub upload
Create a new public repository, then run from this project folder:
```bash
git init
git add .
git commit -m "Add E-commerce Playwright QA automation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ecommerce-playwright-qa.git
git push -u origin main
```

## Resume description
**E-commerce QA Automation | Playwright, TypeScript, Node.js**
- Built a browser-based end-to-end testing framework for an e-commerce demo application.
- Automated login, cart, checkout, sorting and navigation scenarios.
- Used Page Object Model and reusable Playwright fixtures to organize test code.
- Configured HTML reports and failure diagnostics, plus a GitHub Actions workflow.

Only add actual test pass counts to your resume after running the suite and saving the report.
