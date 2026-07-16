import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import loginApi from "../../../support/pageObjects/api/loginApi";

let response;

Given(
    "que possuo um usuário com email {string} e senha {string}",
    (userEmail, userPassword) => {
        email = userEmail;
        password = userPassword;
    }
);

When("realizo o login", () => {
    response = loginApi.login(email, password);
});

Then("o login deve ser realizado com sucesso", () => {

    response.then((res) => {

        expect(res.status).to.equal(200);
        expect(res.body.message).to.equal("Login realizado com sucesso");
        expect(res.body.authorization).to.not.be.empty;

    });

});