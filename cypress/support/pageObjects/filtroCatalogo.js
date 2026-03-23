const filtroCatalogo = {

  btnMarca: () => cy.contains('[class*="FilterShortcutButton_filter__button"]', 'Marca'),
  btnCambio: () => cy.contains('[class*="FilterShortcutButton_filter__button"]', 'Cambio'),
  opcionMarca: (marca) => cy.contains('[class*="BrandFilterShortcut_button"]', marca),
  opcionCambio: (tipo) => cy.contains('[class*="TransmissionFilterShortcut_modal__button"]', tipo),
  zonaNoInteractiva: () => cy.get('[class="CarSubscription_why-revel__title__j8SwX"]'),
  mensajeNoResultados: () => cy.get('[class*="CarCard_card__notFound"]'),
  barraDeFiltros: () => cy.get('[class*="ShortcutsFilterBar_filters"]'),
  
};

export default filtroCatalogo;