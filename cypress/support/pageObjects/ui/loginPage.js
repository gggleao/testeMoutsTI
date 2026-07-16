import BasePage from './basePage';

class LoginPage extends BasePage {

    validarUsuarioSenhaIncorreta() {
        cy.get('.alert')
            .contains('Email e/ou senha inválidos');
    }

    validarUsuarioEmBranco() {
        const mensagensValidas = [
            'Email não pode ficar em branco',
            'Email é obrigatório'
        ];

        cy.get('.alert')
            .invoke('text')
            .then((texto) => {
                const encontrou = mensagensValidas.some(mensagem =>
                    texto.includes(mensagem)
                );

                expect(encontrou).to.be.true;
            });
    }

    validarSenhaEmBranco() {
        cy.get('.alert')
            .contains('Password é obrigatório');
    }

    validarResultado(resultadoEsperado) {

        const validacoes = {
            sucesso: () => this.validarUsuarioLogado(),
            usuarioSenhaIncorreta: () => this.validarUsuarioSenhaIncorreta(),
            usuarioEmBranco: () => this.validarUsuarioEmBranco(),
            senhaEmBranco: () => this.validarSenhaEmBranco(),
        };

        validacoes[resultadoEsperado]();
    }

}

export default new LoginPage();