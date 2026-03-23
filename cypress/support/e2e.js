// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// cypress/support/e2e.js

import './commands';

Cypress.on('uncaught:exception', (err) => {
  // Error de React hydration
  if (err.message.includes('Minified React error #418')) {
    return false;
  }
  // Error de script de terceros (tracking/analytics)
  if (err.message.includes('obApi is not defined')) {
    return false;
  }
  // OJO! usar para desarrollar pero no dejar habilitada - Opción más amplia — ignorar todos los errores de terceros
  // if (err.message.includes('is not defined')) {
  //   return false;
  // }
});