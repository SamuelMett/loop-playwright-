# Loop Technical Evaluation

This project contains a data-driven Playwright test suite written in TypeScript.

## Objective
Automate the provided test cases using Playwright while minimizing code duplication through a reusable, scalable structure driven by test data.

## Tech Stack
- Playwright
- TypeScript
- Node.js

## Project Structure
- `tests/testData.ts` → stores all test scenarios
- `tests/loop.spec.ts` → reusable Playwright test logic

## How It Works
The test suite uses a shared array of test case objects to drive all scenarios.

Each test case includes:
- test name
- board name
- task name
- expected column
- expected tags

The main test file loops through this data and performs:

1. Login to the application
2. Navigate to the correct board
3. Verify the task exists
4. Verify the task is in the correct column
5. Verify the associated tags

## How to Run

Install dependencies:
```bash
npm install

Run tests in Chromium:

npx playwright test tests/loop.spec.ts --project=chromium --workers=1 --headed

Run tests in all browsers:

npx playwright test tests/loop.spec.ts --headed --workers=1


## Notes
- Built using a data-driven approach to reduce duplication and improve scalability
- TypeScript was used as required by the assessment
- Cross-browser testing was validated using Playwright (Chromium, Firefox, WebKit)
- A demo mode toggle is included in the test file to visualize test execution during recording