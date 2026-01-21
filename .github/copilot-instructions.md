# AI Coding Agent Instructions for This Codebase

Welcome to the `ai_agents_playwright` project! This document provides essential guidance for AI coding agents to be productive in this codebase. It covers the architecture, workflows, conventions, and integration points specific to this project.

## Project Overview
This project is a Playwright-based end-to-end testing framework. It includes:
- **Tests**: Located in the `tests/` directory, each file represents a test suite for a specific application or feature.
- **Configuration**: The `playwright.config.js` file defines global settings for Playwright, such as timeouts, browsers, and base URLs.
- **Reports**: Test results and reports are stored in the `test-results/` and `playwright-report/` directories.
- **Data Files**: `sebi_data.csv` contains test data used in specific test cases.

## Key Files and Directories
- `tests/`: Contains test suites. Examples include:
  - `example.spec.js`: A sample test suite.
  - `saucedemo.spec.js`: Tests for the SauceDemo application.
  - `sebiscrapper.spec.js`: Tests involving data scraping.
- `playwright.config.js`: Central configuration for Playwright.
- `sebi_data.csv`: Test data file.

## Developer Workflows
### Running Tests
To execute all tests, use:
```bash
npx playwright test
```
To run a specific test file:
```bash
npx playwright test tests/<test-file>.spec.js
```

### Viewing Test Reports
After running tests, view the HTML report:
```bash
npx playwright show-report
```
This opens the `playwright-report/index.html` file in your default browser.

### Debugging Tests
Run tests in debug mode to pause at breakpoints:
```bash
npx playwright test --debug
```

### Updating Test Snapshots
If snapshots are used and need updating:
```bash
npx playwright test --update-snapshots
```

## Project-Specific Conventions
- **Test Structure**: Each test file should:
  - Import `test` and `expect` from Playwright.
  - Use descriptive test names.
  - Group related tests using `test.describe`.
- **Data-Driven Tests**: Use `sebi_data.csv` for parameterized tests.
- **Error Handling**: Ensure meaningful error messages for failed assertions.

## Integration Points
- **Playwright**: The core dependency for browser automation and testing.
- **CSV Parsing**: Tests may read from `sebi_data.csv` for dynamic data.
- **HTML Reports**: Generated after test runs for result visualization.

## Examples
### Basic Test Structure
```javascript
const { test, expect } = require('@playwright/test');

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  const title = await page.title();
  expect(title).toBe('Example Domain');
});
```

### Data-Driven Test
```javascript
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const csv = require('csv-parser');

test.describe('Data-driven tests', () => {
  const data = [];
  fs.createReadStream('sebi_data.csv')
    .pipe(csv())
    .on('data', (row) => data.push(row))
    .on('end', () => {
      data.forEach(({ input, expected }) => {
        test(`test with input ${input}`, async ({ page }) => {
          await page.goto(`https://example.com?query=${input}`);
          const result = await page.textContent('#result');
          expect(result).toBe(expected);
        });
      });
    });
});
```

---

Feel free to update this document as the project evolves. If any section is unclear or incomplete, let me know to iterate further!