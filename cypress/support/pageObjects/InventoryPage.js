class InventoryPage {
  addFirstItemToCart() {
    cy.get('.inventory_item').first().find('button').click();
  }

  assertCartCount(expected) {
    cy.get('.shopping_cart_badge').should('have.text', expected.toString());
  }
}

module.exports = new InventoryPage();
