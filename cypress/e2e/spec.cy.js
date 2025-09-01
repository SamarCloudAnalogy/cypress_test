describe("OrangeHRM using xpath",()=>{
    it("login with valid credential",()=>{
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
         cy.xpath("//input[@name='username']").type("Admin")
         cy .xpath("//input[@name='password']").type("admin123")
         cy.xpath("//button[@type='submit']").click()
         cy.xpath("//span[text()='Admin']").click()
         cy.xpath("//button[.//i[contains(@class,'bi-trash')]]").first().click()
       

    })
    
})
