import { Given, When, Then, And } from "@badeball/cypress-cucumber-preprocessor";

import loginApi from "../../../support/pageObjects/api/loginApi";
import produtoApi from "../../../support/pageObjects/api/produtoApi";

let email;
let password;
let token;
let produto;
let produtoId;
let response;

Given(
    "que possuo um usuário com email {string} e senha {string}",
    (userEmail, userPassword) => {

        email = userEmail;
        password = userPassword;

    }
);

Given("possuo os dados do produto", (table) => {

    produto = table.hashes()[0];
    produto.nome = `${produto.nome} ${Date.now()}`;

});

When("realizo o login", () => {

    loginApi.login(email, password).then((res) => {
        token = res.body.authorization;
    });

});

When("cadastro o produto", () => {

    produtoApi.cadastrarProduto(
        token,
        produto.nome,
        Number(produto.preco),
        produto.descricao,
        Number(produto.quantidade)
    ).then((res) => {

        expect(res.status).to.eq(201);

        produtoId = res.body._id;

    });

});

When("busco o produto cadastrado", () => {

    produtoApi.buscarProduto(produtoId).then((res) => {

        response = res;

    });

});

Then("o produto deve ser encontrado", () => {

    expect(response.status).to.eq(200);

    expect(response.body.nome).to.eq(produto.nome);
    expect(response.body.preco).to.eq(Number(produto.preco));
    expect(response.body.descricao).to.eq(produto.descricao);
    expect(response.body.quantidade).to.eq(Number(produto.quantidade));

});