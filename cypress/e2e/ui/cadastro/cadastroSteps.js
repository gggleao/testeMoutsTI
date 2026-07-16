import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import CadastroPage from '../../../support/pageObjects/ui/cadastroPage'

Given('O usuario acessa a url de cadastro {string}', (url) => {
    CadastroPage.acessarUrl(url);
});

Given('Ele preenche o campo {string} com {string}', (nomeCampo, texto) => {
    CadastroPage.preencherCampoCadastro(nomeCampo, texto);
});

When('O usuario clicar no botao {string}', (textoBotao) => {
    CadastroPage.clicarBotao(textoBotao);
});

Then('O cadastro é feito com sucesso', () => {
    CadastroPage.validarMensagemAlerta('Cadastro realizado com sucesso')

});

Then('O usuario é redirecionado para a homepage', () => {
    CadastroPage.validarUsuarioLogado()
});

