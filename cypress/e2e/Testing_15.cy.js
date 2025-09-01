describe("Testing a sample url",()=>{
    it("Register user",()=>{
        cy.visit("https://www.automationexercise.com/test_cases")
        cy.url().should('eq', 'https://www.automationexercise.com/test_cases')
        cy.contains(" Signup / Login").click()
        cy.contains("h2","New User Signup!").should('be.visible')
        cy.get("input[type='text']").type("samar")
        cy.get("input[data-qa='signup-email']").type("samarthakrur68@gmail.com")
        cy.get('button[data-qa="signup-button"]').click()
        cy.contains("Enter Account Information").should('be.visible')
        cy.get("#id_gender1").check()
        cy.get("#password").type("samar123")
        cy.get("#days").select("2")
         cy.get("#months").select("January")
         cy.get('#years').select('2021').then((select) => {
  expect(select.val()).to.equal('2021');
});
        cy.get("#first_name").type("Samar")
        cy.get("#last_name").type("Thakur")
        cy.get("#company").type("cloud analogy")
        cy.get("#address1").type("Greater noida")
         cy.get("#address2").type("Noida")
          cy.get("#state").type("Uttare pradesh")
           cy.get("#city").type("Greater noida")
            cy.get("#zipcode").type("201310")
             cy.get("#mobile_number").type("12345678")
             cy.contains("Create Account").click()
              cy.contains("h2","Account Created!").should('be.visible')
              cy.contains("Continue").click()
              cy.contains(" Delete Account").click()
               cy.contains("h2","Account Deleted!").should('be.visible')

    })
    it("login user",()=>{
        cy.visit("https://www.automationexercise.com/test_cases")
         cy.url().should('eq', 'https://www.automationexercise.com/test_cases')
        cy.contains(" Signup / Login").click()
        cy.get('input[data-qa="login-email"]').type("samarthakur373@gmail.com")
        cy.get('input[data-qa="login-password"]').type("samar123")
         cy.get('button[data-qa="login-button"]').click()
         cy.contains("samar").should('be.visible')
    })
     it("login user with invalid credential",()=>{
        cy.visit("https://www.automationexercise.com/test_cases")
         cy.url().should('eq', 'https://www.automationexercise.com/test_cases')
           cy.contains(" Signup / Login").click()
        cy.get('input[data-qa="login-email"]').type("samar@gmail.com")
        cy.get('input[data-qa="login-password"]').type("samar123")
         cy.get('button[data-qa="login-button"]').click()
         cy.contains("Your email or password is incorrect!").should('be.visible')
     })
      it("logout user and verify login page",()=>{
        cy.visit("https://www.automationexercise.com/test_cases")
         cy.url().should('eq', 'https://www.automationexercise.com/test_cases')
        cy.contains(" Signup / Login").click()
        cy.get('input[data-qa="login-email"]').type("samarthakur373@gmail.com")
        cy.get('input[data-qa="login-password"]').type("samar123")
         cy.get('button[data-qa="login-button"]').click()
         cy.contains("samar").should('be.visible')
         cy.contains(" Logout").click()
          cy.url().should('eq', 'https://www.automationexercise.com/login')
      })
      it("Register user with existing mail",()=>{
        cy.visit("https://www.automationexercise.com/test_cases")
        cy.url().should('eq', 'https://www.automationexercise.com/test_cases')
        cy.contains(" Signup / Login").click()
        cy.contains("h2","New User Signup!").should('be.visible')
        cy.get("input[type='text']").type("samar")
        cy.get("input[data-qa='signup-email']").type("samarthakur373@gmail.com")
        cy.get('button[data-qa="signup-button"]').click()
        cy.contains("Email Address already exist!").should('be.visible')
      })

it("Contact us", () => {
  cy.visit("https://www.automationexercise.com/test_cases");
  cy.url().should('eq', 'https://www.automationexercise.com/test_cases');

  cy.contains("Contact us").click();

  cy.get('input[data-qa="name"]').type("samar");
  cy.get('input[data-qa="email"]').type("samarthakur@gmail.com");
  cy.get('textarea[data-qa="message"]').type("Hello world...");

  cy.fixture("example.png").then((fileContent) => {
    cy.get('input[name="upload_file"]').attachFile({
      fileContent,
      fileName: "example.png",
      mimeType: "image/png",
    });
  });
  cy.get("input[data-qa='submit-button']").click()
  cy.contains("Success! Your details have been submitted successfully.").should('be.visible')
  cy.contains(" Home").click()
  cy.url().should('eq','https://www.automationexercise.com/')
});
it("Verify test cases page", () => {
  cy.visit("https://www.automationexercise.com/test_cases");
  cy.url().should('eq', 'https://www.automationexercise.com/test_cases');
  cy.contains(" Test Cases").click()
  cy.url().should('eq','https://www.automationexercise.com/test_cases')
})
it("Verify product page and details", () => {
  cy.visit("https://www.automationexercise.com/test_cases");
  cy.url().should('eq', 'https://www.automationexercise.com/test_cases');
  cy.contains(" Products").click()
  cy.url().should('eq','https://www.automationexercise.com/products')
  cy.get(".features_items").should('be.visible')
  cy.get('a[href="/product_details/1"]').click()
  cy.url().should('eq','https://www.automationexercise.com/product_details/1')
})
it("search and verify product", () => {
  cy.visit("https://www.automationexercise.com/test_cases");
  cy.url().should('eq', 'https://www.automationexercise.com/test_cases');
  cy.contains(" Products").click()
   cy.url().should('eq','https://www.automationexercise.com/products')
  cy.get(".features_items").should('be.visible')
  cy.get("#search_product").type("winter top")
  cy.get("#submit_search").click()
  cy.get(".single-products").should('be.visible')

})
it("verify subscription", () => {
  cy.visit("https://www.automationexercise.com/test_cases");
  cy.url().should('eq', 'https://www.automationexercise.com/test_cases');
 cy.scrollTo('bottom')
 cy.contains("Subscription").should('be.visible')
 cy.get("#susbscribe_email").type("samarthakur373@gmail.com")
 cy.get("#subscribe").click()
  cy.get("#success-subscribe")
    .contains("You have been successfully subscribed!")
    .should('be.visible');
})
it("In cart verify subscription", () => {
  cy.visit("https://www.automationexercise.com/test_cases");
  cy.url().should('eq', 'https://www.automationexercise.com/test_cases');
  cy.contains(" Cart").click()
 cy.scrollTo('bottom')
 cy.contains("Subscription").should('be.visible')
 cy.get("#susbscribe_email").type("samarthakur373@gmail.com")
 cy.get("#subscribe").click()
  cy.get("#success-subscribe")
    .contains("You have been successfully subscribed!")
    .should('be.visible');
})
it("add to cart and verify", () => {
  cy.visit("https://www.automationexercise.com/test_cases");
  cy.url().should('eq', 'https://www.automationexercise.com/test_cases');
  cy.contains(" Products").click()
  cy.url().should('eq','https://www.automationexercise.com/products')
  cy.get(".features_items").should('be.visible')
  cy.get('a[href="/product_details/1"]').click()
  cy.contains(" Add to cart ").click()
  cy.contains("Continue Shopping").click()
  cy.contains(" Cart").click()
  cy.get("#cart_items").should('be.visible')
})
    })