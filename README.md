# allbirds_automation
# 🧠 Allbirds E-Commerce Automation (Playwright + POM)

This project automates the **Allbirds e-commerce website flow** using **Playwright** with the **Page Object Model (POM)** design pattern.
It handles complete functional testing — from selecting products to checkout.

---

## 📁 Project Structure

```
ALLBIRDS_AUTOMATION/
│
├── .github/                     # GitHub Actions or CI/CD config (optional)
├── features/                    # Contains test data in JSON format
│   └── testData.json
│
├── pages/                       # Page Object Model (POM) classes
│   └── completeFlow.js          # Defines all page locators and actions
│
├── tests/                       # Test scripts using POM methods
│   └── completePage.spec.js     # Test flow combining all actions
│
├── test-results/                # Stores Playwright reports, traces, screenshots
│
├── playwright.config.js         # Global Playwright test configuration
├── package.json                 # Node.js dependencies and scripts
├── package-lock.json            # Dependency lock file
├── README.md                    # Project documentation
└── .gitignore                   # Git ignored files
```

---

## ⚙️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
npm ci
npm init playwright@latest
```

### 2. Run Tests

```bash
npx playwright test
```

### 3. View Reports

```bash
npx playwright show-report
```

---

## 🧩 Page Object Model (POM)

* Each **page** in the application is represented as a **class** inside the `pages/` directory.
* Each class contains:

  * **Locators** (defined using Playwright’s `locator`, `getByRole`, `getByText`, etc.)
  * **Action Methods** (like `clickAddToCartButton()`, `updateMenQuantity()`, etc.)

### Example — `completeFlow.js`

```js
class CompleteFlow {
    constructor(page) {
        this.page = page;
        this.addToCart = page.getByRole('button', { name: 'Add to Cart' });
    }

    async clickAddToCartButton() {
        await this.addToCart.click();
        console.log("Added To Cart Successfully");
    }
}
```

---

## 🧪 Test Flow Overview

The main test (`completePage.spec.js`) performs the following steps:

1. Launches the browser and visits the homepage.
2. Selects product categories (Men, Women, Sale, etc.).
3. Selects size, color, and adds products to the cart.
4. Adds socks and updates quantities.
5. Proceeds to checkout.
6. Fills out shipping and payment details using data from `testData.json`.
7. Completes the purchase flow.

---

## 🧠 Test Data

Located in `features/testData.json`, this file stores all dynamic values like:

```json
{
  "user": {
    "firstName": "Usman",
    "lastName": "Malik",
    "email": "usmanmalik2316@gmail.com",
    "phone": "+11234567890"
  },
  "address": {
    "country": "United States",
    "city": "New York",
    "zip": "10001"
  },
  "payment": {
    "cardNumber": "4242424242424242",
    "expiryMonth": "03",
    "expiryYear": "2030",
    "cvc": "123",
    "cardHolder": "Usman Malik"
  }
}
```

These values are imported dynamically into the POM:

```js
import testData from '../features/testData.json';
```

---

## 🧰 Key Features

✅ Uses **Playwright Test Runner**
✅ Implements **Page Object Model** for better maintainability
✅ Includes **explicit waits** for element stability
✅ Captures **screenshots and videos** on failures
✅ Structured logs in console output

---
