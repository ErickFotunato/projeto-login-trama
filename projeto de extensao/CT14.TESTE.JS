
describe("CT14 - Cadastro incompleto", () => {

    test("Deve impedir cadastro quando faltar informação", () => {

        const usuario = {
            email: "aluno@macyp.com",
            senha: "",
            matricula: "20260001"
        };

        const cadastroValido =
            usuario.email !== "" &&
            usuario.senha !== "" &&
            usuario.matricula !== "";

        expect(cadastroValido).toBe(false);

    });

});
