import bannerCookies from "../pageObjects/bannerCookies";

export class Actions {

    aceptarCookies() {
        cy.get(bannerCookies.btnAceptarCookies)
            .click({force:true} )
    }

    verificarCookiesOcultas() {
        cy.get(bannerCookies.ventanaCookies).should('have.css', 'display', 'none')
    }

    confirmaryAceptarCookies() {
        this.aceptarCookies()
        this.verificarCookiesOcultas();
    }

}
export const bannerCookiesActions = new Actions();