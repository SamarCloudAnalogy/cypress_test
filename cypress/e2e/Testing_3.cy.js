describe("Test the web url", () => {
  it("Add Samsung Galaxy S6 to cart", () => {
    const items = ["Samsung galaxy s6", "Nokia lumia 1520", "Sony xperia z5"];
    for (let i = 0; i < items.length; i++) {
      cy.visit("https://www.demoblaze.com/index.html");
      cy.get("#tbodyid .card-title .hrefch").contains(items[i]).click();
      cy.contains("Add to cart").click();
    }
    cy.contains("Cart").click();
    cy.get("tr.success").should("have.length", 3);
    cy.log("congratulation your item is added to cart successfully");
    const actualItems = [];

    cy.get("tr.success td:nth-child(2)").then((type) => {
      for (let i = 0; i<type.length; i++) {
        actualItems.push(type[i].innerText.trim());
      }

      expect(actualItems).to.have.members(items);
    });

    cy.contains("Place Order").click();
    cy.get("input[id='name']").type("Samar");
    cy.get("input[id='country']").type("INDIA");
    cy.get("input[id='city']").type("Greater Noida");
    cy.get("input[id='card']").type("12345678");
    cy.get("input[id='month']").type("June");
    cy.get("input[id='year']").type("1999");
    cy.contains("Purchase").click();
    cy.contains("h2", "Thank you for your purchase!").should("be.visible");
    cy.contains("OK").click();
  });
});
