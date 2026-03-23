import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { filtroCatalogoActions } from '../actions/filtroCatalogoActions';

When('selecciono el filtro {string} con la opción {string}', (filtro, opcion) => {
  switch (filtro) {
    case 'Marca':
      filtroCatalogoActions.clickMarca(opcion);
      break;
    case 'Cambio':
      filtroCatalogoActions.clickCambio(opcion);
      break;
  }
});

Then('se muestra el mensaje de no hay resultados', () => {
  filtroCatalogoActions.verificarNoResultados();
});