import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import HomePage from '../../../support/pageObjects/ui/homePage'

Given('O usuario acessa a url de login {string}', (url) => {
    HomePage.acessarUrl(url);
});

Given('Digita o usuario {string} e a senha {string}', (username, password) => {
    HomePage.informarCredenciais(username, password);
});

When('Clica no botao {string}', (textoBotao) => {
    HomePage.clicarBotao(textoBotao);
});

When('O usuario busca pelo produto {string}', (produto) => {
    HomePage.buscarProduto(produto);
});

Then("Adiciono o produto {string} a lista", (nomeProduto) => {
    HomePage.clicarBotaoAdicionarProduto(nomeProduto);
});

Then('O produto {string} é adicionado a lista de compras', (produto) => {
    HomePage.validarPaginaListaDeCompras();
    HomePage.validarProdutoNaLista(produto);
});
