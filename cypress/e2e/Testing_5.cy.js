describe("Testing a web url",()=>{
    it("Testing a alert popup",()=>{
        cy.visit("https://qa-practice.netlify.app/")
        cy.get("#alerts").click()
        cy.get("#alert-btn").click()
        cy.on("window:alert",(alertText)=>{
            expect(alertText).to.equal("Hello! I am an alert box!!")
            expect(alertText).should("have.value","Hello! I am an alert box!!")
        })
        cy.get("#confirm-btn").click()
    })
})