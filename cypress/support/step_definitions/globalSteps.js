import { Given, Then } from '@badeball/cypress-cucumber-preprocessor';
import { globalActions } from '../actions/globalActions';
import { bannerCookiesActions } from '../actions/BannerCookiesActions';
import paths from "../dataProviders/paths.json";

Given('que estoy en la página de coches', () => {
  globalActions.visitarPagina(paths.coches);
  globalActions.navegadorEn(paths.coches);
});

Given('que estoy en la página {string}', (pagina) => {
  globalActions.visitarPagina(pagina);
});

Given('Acepto la politica de cookies', () => {
  bannerCookiesActions.confirmaryAceptarCookies();
});

Then('la URL debe contener {string}', (url) => {
  globalActions.navegadorEn(url);
});
