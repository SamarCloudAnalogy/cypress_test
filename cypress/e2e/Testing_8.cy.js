describe("Testing a web url", () => {
  it("Test a pagination", () => {
    cy.visit("https://qa-practice.netlify.app/");
    cy.get("#pagination").click()
    cy.get(".page-link").contains("1").click()
    cy.wait(5000)
    cy.get(".page-link").contains("Next").click()


  });
});