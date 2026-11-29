
const usuarioLogado = JSON.parse(
    localStorage.getItem("usuarioLogado")
);

const botoesConcluir = document.querySelectorAll(".botaoConcluir");

const progressoPreenchido = document.getElementById("progressoPreenchido");
const textoProgresso = document.getElementById("textoProgresso");

if (!usuarioLogado) {
    alert("Faça login para acessar seu progresso.");
    window.location.href = "index.html";
}

const chaveProgresso = "unidadesConcluidas_" + usuarioLogado.email;

let unidadesConcluidas = JSON.parse(
    localStorage.getItem(chaveProgresso)
) || [];

function atualizarProgresso() {

    const totalUnidades = botoesConcluir.length;

    const porcentagem = Math.round(
        (unidadesConcluidas.length / totalUnidades) * 100
    );

    progressoPreenchido.style.width = porcentagem + "%";
    textoProgresso.textContent = porcentagem + "% concluído";

    botoesConcluir.forEach(botao => {

        const numeroUnidade = Number(botao.dataset.unidade);

        if (unidadesConcluidas.includes(numeroUnidade)) {
            botao.textContent = "Concluída";
            botao.disabled = true;
        } else {
            botao.textContent = "Concluir";
            botao.disabled = false;
        }

    });

}

botoesConcluir.forEach(botao => {

    botao.addEventListener("click", function () {

        const numeroUnidade = Number(this.dataset.unidade);

        if (!unidadesConcluidas.includes(numeroUnidade)) {

            unidadesConcluidas.push(numeroUnidade);

            localStorage.setItem(
                chaveProgresso,
                JSON.stringify(unidadesConcluidas)
            );

            atualizarProgresso();

        }

    });

});

if (usuarioLogado) {
    atualizarProgresso();
}
