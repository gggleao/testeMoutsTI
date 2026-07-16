class UsuarioApi {

    cadastrarUsuario(nome, email, password, administrador) {

        return cy.request({
            method: 'POST',
            url: 'https://serverest.dev/usuarios',
            body: {
                nome,
                email,
                password,
                administrador
            }
        });

    }

}

export default new UsuarioApi();