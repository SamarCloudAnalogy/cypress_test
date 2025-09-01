describe("OrangeHRM using xpath", () => {
  it("delete a specific user", () => {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );
    cy.contains("Login").should("be.visible"); // Assert that el is visible
    cy.xpath("//input[@name='username']").type("Admin");
    cy.xpath("//input[@name='password']").type("admin123");
    cy.xpath("//button[@type='submit']").click();
    cy.contains("Dashboard").should("be.visible");
    cy.xpath("//span[text()='Admin']").click();
    cy.get(".oxd-table-body .oxd-table-row").each((item, index) => {
      const username = item.find("div:nth-child(2)").text().trim();
      cy.log("This is my data", username);
      if (username === "Admin") {
        cy.log("Found user: " + index);
        cy.get(".oxd-table-body .oxd-table-row")
          .eq(index)
          .find(".bi-trash")
          .click();
        cy.contains("button", "Yes, Delete").click();
        cy.contains("Successfully Deleted").should("exist");
      }
    });
  });
});
