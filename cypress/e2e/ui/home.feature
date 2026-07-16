Feature: Busca de produtos

  Scenario Outline: Buscar um produto e adicionar a lista
    Given O usuario acessa a url de login "https://front.serverest.dev/login"
    And Digita o usuario "<username>" e a senha "<password>"
    And Clica no botao "entrar"
    When O usuario busca pelo produto "<produto>"
    And Clica no botao "botaoPesquisar"
    And Adiciono o produto "<produto>" a lista
    Then O produto "<produto>" é adicionado a lista de compras

    Examples:
      | username          | password  | produto              |
      | teste10@email.com | teste1234 | Logitech MX Vertical |
