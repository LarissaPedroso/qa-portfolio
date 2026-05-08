# Playwright Test Automation

## About the Project

This project contains automated end-to-end (E2E) tests built with Playwright using the Page Object Model (POM) design pattern.

The tests are focused on validating core functionalities of the SauceDemo website, including authentication and cart interactions.

---

## Technologies Used

- Playwright
- JavaScript
- Node.js
- JSDoc

---

## Project Structure

```bash
tests/
pages/
playwright.config.js
```

- `tests/` → automated test scenarios
- `pages/` → Page Object classes and reusable methods
- `playwright.config.js` → Playwright configuration

---

## Tested Scenarios

### Authentication

- Successful login
- Invalid password login

### Cart Functionality

- Add product to cart
- Remove product from cart
- Cart badge validation

---

## Concepts Practiced

- End-to-end testing (E2E)
- Page Object Model (POM)
- Assertions and validations
- Locator strategies
- Reusable test methods
- JavaScript type checking with JSDoc

---

## How to Run the Project

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/cart.spec.js
```

Run tests in UI mode:

```bash
npx playwright test --ui
```

---

## Status

In progress — this project is continuously updated as I improve my Playwright and QA Automation skills.
