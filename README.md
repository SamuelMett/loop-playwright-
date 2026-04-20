# Loop Technical Evaluation

This project contains a data-driven Playwright test suite written in TypeScript.

## Objective
Automate the provided test cases using Playwright while minimizing code duplication through a reusable and scalable data-driven structure.

## Tech Stack
- Playwright
- TypeScript
- Node.js

## Project Structure
- tests/testData.ts → stores all test scenarios as structured data
- tests/loop.spec.ts → reusable Playwright test logic

## Approach
This solution follows a data-driven testing approach, where all test scenarios are defined separately from the test logic.

Instead of writing separate test cases, a single reusable test iterates over structured test data. This improves:
- Scalability (easy to add new test cases)
- Maintainability (no duplicated logic)
- Readability (clear separation of data and behavior)

### Example Test Data
{
  name: "Verify task is in correct column",
  board: "QA Board",
  task: "Fix login bug",
  expectedColumn: "In Progress",
  expectedTags: ["bug", "high-priority"]
}

## How It Works
Each test case includes:
- test name
- board name
- task name
- expected column
- expected tags

The main test file loops through this data and performs:

1. Logs into the application  
2. Navigates to the specified board  
3. Verifies the task exists  
4. Validates the task's column  
5. Confirms the associated tags  

This approach separates test data from test logic, making the suite more scalable, maintainable, and easy to extend.

## How to Run

Install dependencies:
npm install

Run tests in Chromium:
npx playwright test tests/loop.spec.ts --project=chromium --workers=1 --headed

Run tests in all browsers:
npx playwright test tests/loop.spec.ts --headed --workers=1

## Notes
- Built using a data-driven approach to reduce duplication and improve scalability  
- Test logic is reusable and independent from test data  
- TypeScript was used as required by the assessment  
- Cross-browser testing was validated using Playwright (Chromium, Firefox, WebKit)  
- A demo mode toggle is included to visually highlight elements during test execution  