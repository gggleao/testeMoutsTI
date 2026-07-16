import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import usuarioApi from "../../../support/pageObjects/api/usuarioApi";

let response;

let usuario = {};

Given("que possuo os seguintes dados para cadastro", (table) => {

    usuario = table.hashes()[0];

    usuario.email = `${usuario.email}${Date.now()}@mail.com`;

});

When("envio a requisição de cadastro", () => {

    response = usuarioApi.cadastrarUsuario(
        usuario.nome,
        usuario.email,
        usuario.senha,
        usuario.administrador
    );

});

Then("o usuário deve ser cadastrado com sucesso", () => {

    response.then((res) => {

        expect(res.status).to.equal(201);
        expect(res.body.message).to.equal("Cadastro realizado com sucesso");
        expect(res.body._id).to.not.be.empty;

    });

});