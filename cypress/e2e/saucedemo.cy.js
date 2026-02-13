// Import page objects
const LoginPage = require('../support/pageObjects/LoginPage');
const InventoryPage = require('../support/pageObjects/InventoryPage');

describe('Saucedemo E2E Test', () => {
  let credentials;

  // Load credentials from fixture before tests run
  before(() => {
    cy.fixture('credentials').then((creds) => {
      credentials = creds;
    });
  });

  it('should login, add item to cart, and verify cart count', () => {
    // Navigate to login page
    LoginPage.visit();
    // Login with credentials from fixture
    LoginPage.login(credentials.username, credentials.password);
    // Add first item to cart
    InventoryPage.addFirstItemToCart();
    // Verify cart badge shows 1 item
    InventoryPage.assertCartCount(1);
  });
});
