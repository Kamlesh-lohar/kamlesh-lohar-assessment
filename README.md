# QA Automation Assessment - Saucedemo & Restful-Booker

## 🚀 Project Overview
This repository contains a Playwright + TypeScript automation framework built for the QA Automation Engineer assessment. It covers UI automation, API testing, legacy test debugging, and exploratory testing.

### Key Features
- **UI Testing:** Automated scenarios for [Saucedemo](https://www.saucedemo.com) using POM and Fixtures.
- **API Testing:** CRUD operations for [Restful-Booker](https://restful-booker.herokuapp.com).
- **Session Management:** Using `storageState` for efficient authentication.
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

## 🔍 Exploratory Testing Findings
| Bug                       | User Type        | Description |
| **Broken Product Images** | `problem_user` | Product images on inventory page are missing/replaced by a dog image. |
| **Performance Latency** | `performance_glitch_user` | Inventory page takes >5s to load, causing significant UX degradation. |

---

## 🛠️ Setup
1. **Clone the repository.** : ([Via this link:](https://github.com/Kamlesh-lohar/kamlesh-lohar-assessment))
2. **Install:** `npm install`
3. **Environment:** Create `.env` file with the following variables:
   - `BASE_URL=https://www.saucedemo.com`
   - `API_URL=https://restful-booker.herokuapp.com`
   - `STANDARD_USER=standard_user`, `PASSWORD=secret_sauce`
