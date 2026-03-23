import login from '../pageObjects/login';
import {globalActions} from "./globalActions";
import paths from "../dataProviders/paths.json";
import usuarios from "../../fixtures/usuarios";

export class Actions {

  visitarHome() {
    globalActions.visitarPagina(paths.homeRevel)
  }

  aterrizajeHome() {
    cy.url()
      .should('contain', paths.homeRevel)  
  }

  confirmInformationURL(url) {
    cy.url()
      .should('contain', url)  
  }

  clickEnIconoLogin() {
    cy.get(login.iconoLogin)
    .click() 
  }

  loginUsuarioCorrecto() {
    const user = Cypress.env("user").username
    const pass = Cypress.env("user").password

    cy.get(login.cajaTelefono)
      .type(user)       
    cy.get(login.btnContinuar)
      .click()

  }

  loginUsuarioNoValido() {
    const usuario = usuarios.usuarioNoValido.tlf

    cy.get(login.cajaTelefono)
      .type(usuario)       
    cy.get(login.btnContinuar)
      .click()
  } 

  checkUsuarioCorrecto() {
    cy.get(login.captcha)
    .should('exist').and('be.visible');
  } 

  checkErrorEnLogin() {
    cy.get(login.mensajeErrorLogin)
    .should('exist').and('be.visible');
  } 

}
export const loginActions = new Actions();
