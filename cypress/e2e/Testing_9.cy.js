describe('Calendar Date Selection', () => {
  it('Navigates to calendar and selects a date', () => {
    cy.visit('https://qa-practice.netlify.app/');

    cy.get('#calendar').click();
    cy.url().should('include', '/calendar');
    cy.get('input[type="date"]').should('be.visible').type('2025-06-10');
    cy.get('input[type="date"]').should('have.value', '2025-06-10');
  });
});
