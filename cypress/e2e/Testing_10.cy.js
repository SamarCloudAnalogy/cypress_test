describe("Test a web application",()=>{
    it("Add to cart product and verify",()=>{
        cy.visit("https://qa-practice.netlify.app/")
        cy.get("#auth-shop").click()
        cy.get("#email").type("admin@admin.com")
         cy.get("#password").type("admin123")
         cy.get("#submitLoginBtn").click()
         const product="Apple iPhone 12, 128GB, Black"
         cy.get(".shop-item-title").contains(product)
         .parents('.shop-item')
         .find('.btn.btn-primary.shop-item-button')
         .click()
         cy.get(".cart-item-title").should('contain','Apple iPhone 12, 128GB, Black')
    })
})