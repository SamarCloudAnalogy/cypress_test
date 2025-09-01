import 'cypress-file-upload';

describe("Testing a web url", () => {
  it("Upload file", () => {
    cy.visit("https://qa-practice.netlify.app/");

   // cy.get('#file_upload').click();

    cy.get('input[type="file"]').attachFile({
      filePath: 'example.png',
      fileName: 'example.png',
      mimeType: 'image/png'
    });
    cy.get('form > button').click()
    cy.contains('example.png').should('be.visible');
  });
});
