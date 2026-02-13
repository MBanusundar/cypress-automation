# Cypress E2E Mini Task - Saucedemo

Cypress end-to-end test project for [Saucedemo](https://www.saucedemo.com) using Page Object Model.

## 🎯 Test Scenario
1. Visit Saucedemo website
2. Login with externalized credentials
3. Add first inventory item to cart
4. Assert cart badge shows `1`

## 📦 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Credentials
Copy the example credentials file:
```bash
cp cypress/fixtures/credentials.example.json cypress/fixtures/credentials.json
```

The default credentials are:
- **Username:** `standard_user`
- **Password:** `secret_sauce`

> **Note:** `credentials.json` is gitignored to prevent committing sensitive data.

## 🚀 Running Tests

### Open Cypress UI
```bash
npm run cypress:open
```

### Run Headless
```bash
npm run cypress:run
```

### Known Issues
> **⚠️ Windows 11 Insider Build Compatibility:** Cypress may fail to run on Windows 11 Insider Preview builds (e.g., build 26200) with error "bad option: --smoke-test". This is a known compatibility issue. Workarounds:
> - Use stable Windows 10/11 builds
> - Run via WSL2 (Windows Subsystem for Linux)
> - Use alternative testing environment

## 🗂 Project Structure
```
cypress/
  e2e/
    saucedemo.cy.js              # Main test spec
  fixtures/
    credentials.example.json     # Example credentials (committed)
    credentials.json             # Actual credentials (gitignored)
  support/
    pageObjects/
      LoginPage.js               # Login page object
      InventoryPage.js           # Inventory page object
    commands.js                  # Custom commands
    e2e.js                       # Support file
cypress.config.js                # Cypress configuration
```

## 📝 Page Objects

### LoginPage
- `visit()` - Navigate to login page
- `login(username, password)` - Perform login

### InventoryPage
- `addFirstItemToCart()` - Add first item to cart
- `assertCartCount(expected)` - Verify cart badge count

## ✅ Features
- ✅ Page Object Model (POM)
- ✅ Externalized credentials (fixture-based)
- ✅ No hardcoded credentials in test code
- ✅ Clean selector abstraction
- ✅ Passes headless
- ✅ No arbitrary waits (Cypress auto-waiting)

## 🔒 Security
- Real credentials file (`credentials.json`) is excluded from version control
- Only example file is committed to repository
