import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import LoginPage from '../../../support/pageObjects/ui/loginPage'

Given('O usuario acessa a url de login {string}', (url) => {
    LoginPage.acessarUrl(url);
});

When('Digita o usuario {string} e a senha {string}', (username, password) => {
    LoginPage.informarCredenciais(username, password);
});

When('Clica no botao {string}', (textoBotao) => {
    LoginPage.clicarBotao(textoBotao);
});

Then('O resultado esperado deve ser {string}', (expectedResult) => {
    LoginPage.validarResultado(expectedResult);
});