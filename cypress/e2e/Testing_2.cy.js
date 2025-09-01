describe("Test the web application 'DEMOQA'",()=>{
    it("Test and delet user from web elements",()=>{
        cy.visit("https://demoqa.com/")
        cy.xpath("//h5[text()='Elements']").click()
        cy.xpath("//span[text()='Web Tables']").click()
        cy.xpath("//div[@class='rt-tr -odd']//span[@id='delete-record-1']").click()
        cy.xpath("//div[@class='rt-tr -even']//span[@id='edit-record-2']").should('be.visible').click()
        cy.get("#firstName").clear().type("Samar");
        cy.xpath("//button[@id='submit']").click();
    })
})