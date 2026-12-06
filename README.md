# QA Automation Assessment - Saucedemo & Restful-Booker

## 🚀 Project Overview
This repository contains a Playwright + TypeScript automation framework built for the QA Automation Engineer assessment. It covers UI automation, API testing, legacy test debugging, and exploratory testing.

### Key Features
- **UI Testing:** Automated scenarios for [Saucedemo](https://www.saucedemo.com) using POM and Fixtures.
- **API Testing:** CRUD operations for [Restful-Booker](https://restful-booker.herokuapp.com).
- **Session Management:** Using `storageState` for efficient authentication.
- **Reporting:** HTML reports with trace and screenshot capture on failure.
- **Parallel Execution:** Configured for optimized performance.

---

## 🧪 Commands
- **Run All Tests:** `npm test`
- **UI Tests:** `npm run test:ui`
- **API Tests:** `npm run test:api`
- **Legacy Suite (Debugged):** `npm run test:legacy`
- **Generate/View Report:** `npm run test:report`

---

## 📂 Project Structure & Created Files
- **`api/helpers/BookingHelper.ts`**: API client layer for Restful-Booker.
- **`pageObjects/ui/`**: 
    - `LoginPage.ts`, `ProductsPage.ts`, `CartPage.ts`, `CheckoutPage.ts`
- **`tests/`**:
    - `ui/saucedemo.spec.ts`: Main UI test suite.
    - `ui/ui.fixtures.ts`: Custom Page Object fixtures.
    - `api/booking.spec.ts`: API test suite.
    - `auth/auth.setup.ts`: Global authentication setup.
    - `legacy/legacy.spec.ts`: Debugged and fixed legacy test suite.
- **`utils/Logger.ts`**: Step-based logging utility.
- **`playwright.config.ts`**: Global configuration (Maximized windows, headless options, CI settings).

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
