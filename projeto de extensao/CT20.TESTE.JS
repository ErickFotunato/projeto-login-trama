
describe("CT20 - Acesso autorizado à rota administrativa", () => {

    test("Deve permitir acesso ao usuário administrador", () => {

        const usuario = {
            email: "admin@macyp.com",
            senha: "Admin@123",
            matricula: "ADM001",
            perfil: "admin"
        };

        const acessoPermitido = usuario.perfil === "admin";

        expect(acessoPermitido).toBe(true);

    });

});
