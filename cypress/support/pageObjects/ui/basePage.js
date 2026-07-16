export default class BasePage {

    acessarUrl(url) {
        cy.visit(url);
    }

    preencherUsuario(username) {
        if (username !== '') {
            cy.get('[data-testid="email"]').type(username);
        }
    }

    preencherSenha(password) {
        if (password !== '') {
            cy.get('[data-testid="senha"]').type(password);
        }
    }

    informarCredenciais(username, password) {
        this.preencherUsuario(username);
        this.preencherSenha(password);
    }

    clicarBotao(textoBotao) {
        cy.get(`[data-testid="${textoBotao}"]`).click();
    }

    validarMensagemAlerta(mensagem) {
        cy.get('.alert')
            .should('be.visible')
            .and('contain.text', mensagem);
    }

    validarUsuarioLogado() {
        cy.get('[data-testid="logout"]').should('exist');
    }
}
