import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { loginActions } from "../actions/loginActions.js";
import { globalActions } from "../actions/globalActions.js";
import paths from "../dataProviders/paths.json";

Given("Usuario esta en la Home", () => {
  loginActions.visitarHome();
  loginActions.aterrizajeHome();
});

When("Usuario visita pagina de login", () => {
  loginActions.clickEnIconoLogin();
  globalActions.navegadorEn(paths.login);
});

When("Usuario hace login correctamente", () => {
  loginActions.loginUsuarioCorrecto();
});

When("Usuario no valido hace login", () => {
  loginActions.loginUsuarioNoValido();
});

Then("Usuario pasa correctamente login", () => {
  loginActions.checkUsuarioCorrecto();
});

Then("Se muestra error en el login", () => {
  loginActions.checkErrorEnLogin();
});