import BasePage from './basePage';

class HomePage extends BasePage {

    buscarProduto(nomeProduto) {
        cy.get('[data-testid="pesquisar"]').type(nomeProduto);
    }

    validarPaginaListaDeCompras() {
        cy.get('h1')
            .should('have.text', 'Lista de Compras');
    }

    validarProdutoNaLista(nomeProduto) {
        cy.get('[data-testid="shopping-cart-product-name"]')
            .should('contain.text', nomeProduto);
    }

    clicarBotaoAdicionarProduto(nomeProduto) {

        cy.get('.card').each(($card) => {

            cy.wrap($card)
                .find('h5.card-title')
                .invoke('text')
                .then((texto) => {

                    if (texto.trim() === nomeProduto) {
                        cy.wrap($card)
                            .find('[data-testid="adicionarNaLista"]')
                            .click();

                        return false;
                    }

                });

        });

    }
}

export default new HomePage();