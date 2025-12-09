/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, password: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('login', (email: string, password: string) => {
    cy.visit('/movies')
    cy.get('#mat-input-0').click();
    cy.get('#mat-input-0').type(email);
    cy.get('mat-form-field.mat-form-field-hide-placeholder div.mat-mdc-form-field-infix').click();
    cy.get('#mat-input-1').type(password);
    cy.get('button').click();
});

export {};

