describe("Explore supports pay web app",()=>{
    it("Test web app",()=>{
        cy.visit("https://development.supportpay.com/auth/login")
        cy.get('#email').type("samarthakur373@gmail.com")
        cy.get('#password').type("Test@123")
        cy.get('button[type="submit"]').click()
        cy.get('#samar').click()
        cy.get('button[type="button"]').click()
    })
})