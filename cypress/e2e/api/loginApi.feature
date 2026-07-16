Feature: Login API

    Scenario: Login com sucesso

        Given que possuo um usuário com email "fulano@qa.com" e senha "teste"
        When realizo o login
        Then o login deve ser realizado com sucesso