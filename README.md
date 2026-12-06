# QA Automation Assessment - Saucedemo & Restful-Booker

This repository contains a Playwright + TypeScript automation framework built for the QA Automation Engineer take-home assignment. It covers UI automation, API testing, legacy test debugging, and exploratory testing.

## 🚀 Project Overview

The framework is designed using the **Page Object Model (POM)** for UI tests and a **Modular API Helper** pattern for API tests. 

### Key Features:
- **UI Testing:** Automated scenarios for [Saucedemo](https://www.saucedemo.com).
- **API Testing:** CRUD operations for [Restful-Booker](https://restful-booker.herokuapp.com).
- **Authentication:** Efficient session handling using Playwright's `storageState`.
- **Parallel Execution:** Configured for optimal performance.
- **Reporting:** HTML reports with trace and screenshot capture on failure.

---

## 🛠️ Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Kamlesh-lohar/kamlesh-lohar-assessment
   cd kamlesh-lohar-assessment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   The project uses environment variables. Ensure a `.env` file exists in the root.
   Example:
   BASE_URL= https://www.saucedemo.com
   API_URL=https://restful-booker.herokuapp.com
   STANDARD_USER=standard_user
   LOCKED_OUT_USER=locked_out_user
   PROBLEM_USER=problem_user
   PERFORMANCE_GLITCH_USER=performance_glitch_user
   PASSWORD=secret_sauce

---

## 🧪 Running Tests

### UI Tests
```bash
# Run all UI tests
npx playwright test --project=chromium --grep @ui

# Run UI tests in headed mode
npx playwright test --project=chromium --grep @ui --headed
```

### API Tests
```bash
# Run all API tests
npx playwright test --grep @api
```

### Legacy & Debugging
```bash
# Run the fixed legacy tests
npx playwright test tests/legacy --repeat-each 10
```

### Parallel Execution
Tests are configured to run in parallel by default. To adjust workers:
```bash
npx playwright test --workers 4
```

---

## 🏗️ Framework Design Decisions

1. **Page Object Model (POM):** Decoupled locators and actions from the test scripts to ensure high maintainability.
2. **Global Setup (Auth):** Used `auth.setup.ts` to log in once for the `standard_user` and save the storage state. This reduces test execution time by avoiding redundant login steps.
3. **Custom Fixtures:** Extended Playwright's base test to inject Page Objects directly into tests, making them cleaner.
4. **Tagging Strategy:** Used tags like `@ui`, `@api`, `@smoke`, and `@regression` for selective test execution.

---

## 🔍 Known Gaps & Assumptions

- **Assumptions:**
  - The API environment is stable and does not have rate limiting that would interfere with parallel test execution.
  - The browser window size is set to maximized for UI tests to ensure element visibility.
- **Gaps:**
  - Visual regression testing is not implemented in this scope.
  - Performance testing is limited to the exploratory "performance_glitch_user" scenario.

---

## 📂 Folder Structure
```text
├── api/                # API helpers and client layer
├── data/               # Test data and JSON payloads
├── pageObjects/        # UI Page Objects
├── tests/
│   ├── auth/          # Authentication setup
│   ├── ui/            # UI test suites
│   ├── api/           # API test suites
│   ├── legacy/        # Fixed legacy tests
│   └── exploratory/   # Exploratory test findings
├── playwright.config.ts # Playwright configuration
└── .env               # Environment variables
```
