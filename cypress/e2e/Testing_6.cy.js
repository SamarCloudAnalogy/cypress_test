describe("Testing a web url",()=>{
    it("Test a dropdown menu",()=>{
        cy.visit("https://qa-practice.netlify.app/")
        cy.get("#dropdowns").click()
        cy.get("#dropdown-menu").select("India")
    })
})