Feature: Cadastro de Usuário API

    Scenario: Cadastrar usuário com sucesso

        Given que possuo os seguintes dados para cadastro
            | nome           | email        | senha | administrador |
            | Teste Mouts Ti | testeMoutsTi | teste | true          |
        When envio a requisição de cadastro
        Then o usuário deve ser cadastrado com sucesso