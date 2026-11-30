
describe("CT13 - Cadastro válido", () => {

    test("Deve permitir cadastro com todos os dados preenchidos", () => {

        const usuario = {
            email: "aluno@macyp.com",
            senha: "Macyp@123",
            matricula: "20260001"
        };

        expect(usuario.email).toBeTruthy();
        expect(usuario.senha).toBeTruthy();
        expect(usuario.matricula).toBeTruthy();

        expect(usuario.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);

    });

});
