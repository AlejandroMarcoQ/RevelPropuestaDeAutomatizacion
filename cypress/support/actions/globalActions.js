export class Actions {

  visitarPagina(rawUrl) {
    cy.visit(rawUrl);
  }

  navegadorEn(url) {
    cy.url().should('contain', url);
  }

}

export const globalActions = new Actions();