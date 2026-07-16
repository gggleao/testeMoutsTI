Feature: Autenticacao de usuarios

  Scenario Outline: Validar tela de login
    Given O usuario acessa a url de login "https://front.serverest.dev/login"
    When Digita o usuario "<username>" e a senha "<password>"
    And Clica no botao "entrar"
    Then O resultado esperado deve ser "<expected result>"

    Examples:
      | username             | password  | expected result       |
      | teste10@email.com    | teste1234 | sucesso               |
      | moutsTeste@email.com | passError | usuarioSenhaIncorreta |
      |                      | Mouts1234 | usuarioEmBranco       |
      | testeMouts@email.com |           | senhaEmBranco         |
