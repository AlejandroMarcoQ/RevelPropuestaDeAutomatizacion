import filtroCatalogo from '../pageObjects/filtroCatalogo';

export class Actions {

  esperarBarraDeFiltros() {
    filtroCatalogo.barraDeFiltros().should('be.visible');
  }

  clickCerrarBarraDeFiltros() {
   filtroCatalogo.zonaNoInteractiva().should('be.visible').click();
  }

  clickMarca(marca) {
    this.esperarBarraDeFiltros();
    filtroCatalogo.btnMarca().should('be.visible').click(); 
    filtroCatalogo.opcionMarca(marca).should('be.visible').click();
    filtroCatalogo.btnMarca().should('be.visible').click();
    this.clickCerrarBarraDeFiltros();
  }

  clickCambio(tipo) {
    this.esperarBarraDeFiltros();
    filtroCatalogo.btnCambio().should('be.visible').click();
    filtroCatalogo.opcionCambio(tipo).should('be.visible').click();
    filtroCatalogo.btnCambio().should('be.visible').click();
    this.clickCerrarBarraDeFiltros();
  }

  verificarNoResultados() {
    filtroCatalogo.mensajeNoResultados().should('be.visible').and('contain', '¿No encuentras lo que buscas?');
  }

  verificarURLContiene(parametro) {
    cy.url().should('include', parametro);
  }

}

export const filtroCatalogoActions = new Actions();