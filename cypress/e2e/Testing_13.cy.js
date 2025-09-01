describe("Test a e-commerce site",()=>{
    it("Add to cart a product",()=>{
        cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/")
        const items=["Tomato - 1 Kg","Brinjal - 1 Kg","Capsicum"]
        items.forEach(item=>{
       cy.get(".product-name")
      .contains(item)
      .parents(".product")
      .find("button")
      .click().click()
      cy.get(".cart-icon >img").click()
      cy.get(".cart-items").should('contain',item)
        })
        cy.contains("PROCEED TO CHECKOUT").click()
        cy.contains("Place Order").click()
        cy.get("Select").select("India").should('have.value','India')
        cy.get(".chkAgree").click()
        cy.contains("Proceed").click()
})
})