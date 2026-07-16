Feature: Produto API

    Scenario: Cadastrar e buscar produto

        Given que possuo um usuário com email "testeMoutsTi@mail.com" e senha "teste"
        And possuo os dados do produto
            | nome        | preco | descricao  | quantidade |
            | Mouse Gamer | 500   | Multilaser | 20         |

        When realizo o login
        And cadastro o produto
        And busco o produto cadastrado
        Then o produto deve ser encontrado