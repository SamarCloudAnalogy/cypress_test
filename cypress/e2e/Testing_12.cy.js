describe("Testing a web application",()=>{
    it("Dropdown menu",()=>{
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        cy.get("#dropdown-class-example").select("Option1")
    })
    it("Test a radio button",()=>{
          cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
          cy.contains("Radio1").click()
        
    })
    it("Dynamic dropdown",()=>{
          cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
            const country = "India";
           cy.get("#autocomplete").type(country.substring(0, 3));
          cy.get(".ui-menu-item").each((el) => {
    if (el.text() === country) {
      cy.wrap(el).click()
    }
  })
    })
})