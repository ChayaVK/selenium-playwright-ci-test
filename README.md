# Selenium to Playwright Switch Guide: code

QAMadeEasy · every example from the guide, in Selenium Java and in Playwright TypeScript.

## Folders

| Folder | What it is |
|---|---|
| qamadeeasy-shop | The practice website. Start it with `npm start` (http://localhost:3000) |
| selenium-java | Selenium 4 + TestNG examples (Maven project) |
| playwright-ts | Playwright Test examples (TypeScript) |
| ts-basics | Small TypeScript programs (TypeScript chapter) |
| java-basics | The same programs in Java |
| files | Sample file used by the upload examples |
| ci | GitHub Actions workflow that runs both suites |

Keep these folders side by side.

## You need

- Java 17 or newer and Maven
- Node.js 22 or newer (LTS). The shop alone runs on Node.js 18+, but use 22 for everything
- Google Chrome (for the Selenium tests)

## Run

1. Start the shop: open a terminal in `qamadeeasy-shop` and run `npm start`. Leave it running.
2. Selenium: open a second terminal in `selenium-java` and run `mvn test` (add `-Dheadless=true` to hide the browser).
3. Playwright: in `playwright-ts`, run `npm install`, then `npx playwright install chromium`, then `npx playwright test`.
   Type check: `npm run check`.
   Open the report with `npx playwright show-report`.
4. TypeScript basics: in `ts-basics`, run `npm install`, then `npx tsx src/basics.ts`.
5. Java basics: in `java-basics`, run `java JavaBasics.java`.

On Windows PowerShell, if `npm` says "running scripts is disabled", use Command Prompt, or run
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.
