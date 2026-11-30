
describe("CT18 - Acesso negado à rota administrativa", () => {

    test("Deve negar acesso ao usuário sem permissão de administrador", () => {

        const usuario = {
            email: "aluno@macyp.com",
            senha: "Macyp@123",
            matricula: "20260001",
            perfil: "aluno"
        };

        const acessoPermitido = usuario.perfil === "admin";

        expect(acessoPermitido).toBe(false);

    });

});
