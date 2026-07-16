class ProdutoApi {

    cadastrarProduto(token, nome, preco, descricao, quantidade) {

        return cy.request({
            method: "POST",
            url: "https://serverest.dev/produtos",
            headers: {
                Authorization: token
            },
            body: {
                nome,
                preco,
                descricao,
                quantidade
            }
        });

    }

    buscarProduto(id) {

        return cy.request({
            method: "GET",
            url: `https://serverest.dev/produtos/${id}`
        });

    }

}

export default new ProdutoApi();