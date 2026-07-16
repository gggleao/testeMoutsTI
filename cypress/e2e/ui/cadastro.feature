Feature: Cadastro de novo usuario

  Scenario Outline: Cadastrar um novo usuário e fazer login
    Given O usuario acessa a url de cadastro "https://front.serverest.dev/cadastrarusuarios"
    And Ele preenche o campo "nome" com "<username>"
    And Ele preenche o campo "email" com "<email>"
    And Ele preenche o campo "password" com "<password>"
    When O usuario clicar no botao "cadastrar"
    Then O cadastro é feito com sucesso
    And O usuario é redirecionado para a homepage

    Examples:
      | username | email             | password  |
      | teste    | teste10@email.com | teste1234 |
