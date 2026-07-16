import BasePage from './basePage';

class CadastroPage extends BasePage {

    preencherCampoCadastro(nomeCampo, texto) {
        cy.get(`[data-testid="${nomeCampo}"]`).type(texto);
    }
}
export default new CadastroPage();