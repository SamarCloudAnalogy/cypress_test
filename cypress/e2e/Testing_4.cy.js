describe("DemoQA Practice Form Test", () => {
  it("Fills out and submits the form", () => {
    Cypress.on("uncaught:exception", (err, runnable) => {
      return false;
    });

    cy.visit("https://demoqa.com/");
    cy.contains("Forms").click();
    cy.contains("Practice Form").click();
    cy.get("#firstName").type("Samar");
    cy.get("#lastName").type("Thakur");
    cy.get("#userEmail").type("samar123@.com");
    cy.get('label[for="gender-radio-1"]').click();
    cy.get("#userNumber").type("987654");

    cy.get("#dateOfBirthInput").click();
    cy.get(".react-datepicker__month-select").select("May");
    cy.get(".react-datepicker__year-select").select("1995");
    cy.get(".react-datepicker__day--015").click();

    cy.get("#subjectsInput").type("Maths");

    cy.get(".subjects-auto-complete__menu").contains("Maths").click();

    cy.xpath("//label[text()='Sports']").click();
    cy.xpath('//label[@for="hobbies-checkbox-2"]').click();

    cy.fixture("example.png").then((pic) => {
      cy.get("#uploadPicture").attachFile({
        pic,
        fileName: "example.png",
        mimeType: "image/png",
      });
    });

    cy.get("#currentAddress").type("Delta 1 Greater Noida");

    cy.xpath("//div[text()='Select State']").click();
    cy.get(".css-26l3qy-menu").contains("NCR").click();
    cy.get("#city").click().contains("Noida").click();
    cy.get("#submit").click();
    
  });
})

