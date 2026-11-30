
describe("CT10 - Vagas esgotadas", () => {

    test("Deve impedir inscrição quando não houver vagas disponíveis", () => {

        const vaga = {
            titulo: "Desenvolvedor Front-end",
            totalVagas: 10,
            vagasOcupadas: 10
        };

        const vagasDisponiveis =
            vaga.totalVagas - vaga.vagasOcupadas;

        const inscricaoPermitida = vagasDisponiveis > 0;

        expect(vagasDisponiveis).toBe(0);
        expect(inscricaoPermitida).toBe(false);

    });

});
