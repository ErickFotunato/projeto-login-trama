const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmarSenha = document.getElementById("confirmarSenha");
const botaoPrincipal = document.getElementById("botaoPrincipal");
const botaoCadastro = document.getElementById("botaoCadastro");
const botaoVoltar = document.getElementById("botaoVoltar");
const textoCadastro = document.getElementById("textoCadastro");
const botaoEsqueciSenha = document.getElementById("textoEsqueciSenha");
const confirmarSenhaBox = document.getElementById("confirmarSenhaBox");
const tituloLogin = document.getElementById("tituloLogin");
const mensagem = document.getElementById("mensagem");
const usuarios = JSON.parse(window.localStorage.getItem("usuarios")) || [];
const tentativas = JSON.parse(window.localStorage.getItem("tentativas")) || {};
const limiteTentativas = 5;
const tempoBloqueio = 15 * 60 * 1000;
const recuperacoes = JSON.parse(window.localStorage.getItem("recuperacoes")) || {};
const temporecuperacao = 30 * 60 * 1000;
const editarContaBox = document.getElementById("editarContaBox");
const senhaAtual = document.getElementById("senhaAtual");
const novoEmail = document.getElementById("novoEmail");
const botaoSalvarEdicao = document.getElementById("botaoSalvarEdicao");
const iconeUsuario = document.querySelector(".user-icon");
let usuarioLogado = null;
const botaoCancelarEdicao = document.getElementById("botaoCancelarEdicao");

confirmarSenha.required = false;



botaoCadastro.addEventListener("click", function () {

    botaoPrincipal.disabled = false;
    console.log("cliquei no cadastro");

    confirmarSenhaBox.style.display = "block";

    botaoPrincipal.textContent = "Cadastrar";
    tituloLogin.textContent = "Cadastro";

    botaoCadastro.style.display = "none";
    botaoVoltar.style.display = "block";
    confirmarSenha.required = true;
    textoCadastro.style.display = "none";
    textoEsqueciSenha.style.display = "none";
});

botaoEsqueciSenha.addEventListener("click", async function () {
    console.log("cliquei no esqueci senha");

    const emailRecuperacao = prompt("Digite seu e-mail para recuperação de senha:");

    if (!emailRecuperacao) {
        return;
    }

    let usuarioEncontrado = usuarios.find(usuario => usuario.email === emailRecuperacao);

    if (!usuarioEncontrado) {
        mensagem.textContent = "E-mail não cadastrado!";
        return;
    }

    const token = crypto.randomUUID();
    const tempoAtual = Date.now();

    recuperacoes[emailRecuperacao] = {
        token: token,
        tempoRecuperacao: tempoAtual
    };

    localStorage.setItem("recuperacoes", JSON.stringify(recuperacoes));

    mensagem.textContent = "Token de recuperação gerado. Use o token para redefinir sua senha.";

    if (confirm("Deseja redefinir sua senha agora?")) {
        const tokenInput = prompt("Token gerado: " + token + "\nDigite o token para validar:", token);
        console.log("Token digitado:", JSON.stringify(tokenInput));
        console.log("Token armazenado:", JSON.stringify(recuperacoes[emailRecuperacao].token));

        if (tokenInput !== recuperacoes[emailRecuperacao].token) {
            console.log("Token digitado:", JSON.stringify(tokenInput));console.log("Token armazenado:", JSON.stringify(recuperacoes[emailRecuperacao].token));
            mensagem.textContent = "Token inválido!";
            return;
        }

        const diferenca = Date.now() - recuperacoes[emailRecuperacao].tempoRecuperacao;

        if (diferenca > temporecuperacao) {
            mensagem.textContent = "Token expirado!";
            delete recuperacoes[emailRecuperacao];
            localStorage.setItem("recuperacoes", JSON.stringify(recuperacoes));
            return;
        }

        mensagem.textContent = "Token válido! Você pode redefinir sua senha.";
        alert("Cheguei na etapa de redefinição!");

        const novaSenha = prompt("Digite sua nova senha (mínimo 8 caracteres):");

        if (!novaSenha || novaSenha.length < 8) {
            mensagem.textContent = "Senha inválida!";
            return;
        }

        const confirmarNovaSenha = prompt("Confirme sua nova senha:");

        if (novaSenha !== confirmarNovaSenha) {
            mensagem.textContent = "As senhas não coincidem!";
            return;
        }

        const dados = emailRecuperacao + novaSenha;
const encoder = new TextEncoder();
const junto = encoder.encode(dados);

const hash = await crypto.subtle.digest("SHA-256", junto);
const bytes = new Uint8Array(hash);

const hashHex = Array.from(bytes)
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");

// Atualiza a senha do usuário
usuarioEncontrado.senha = hashHex;

localStorage.setItem("usuarios", JSON.stringify(usuarios));

// Invalida o token utilizado
delete recuperacoes[emailRecuperacao];
localStorage.setItem("recuperacoes", JSON.stringify(recuperacoes));

mensagem.textContent = "Senha redefinida com sucesso!";
    }
    
});

botaoPrincipal.addEventListener("click", async function (event) {
    event.preventDefault();

    if (tituloLogin.textContent === "Login") {
        console.log("Login");

        const usuarioEncontrado = usuarios.find(usuario => usuario.email === email.value);

        if (!usuarioEncontrado) {
            mensagem.textContent = "E-mail não cadastrado!";
            return;
        }

        let dadosTentativa = tentativas[email.value];

        if (dadosTentativa && dadosTentativa.tentativas >= limiteTentativas) {
            const tempoAtual = Date.now();
            const tempoRestante = (dadosTentativa.tempoBloqueio + tempoBloqueio) - tempoAtual;

            if (tempoRestante > 0) {
                mensagem.textContent = "Conta bloqueada. Aguarde 15 minutos.";
                return;
            }

            delete tentativas[email.value];
            localStorage.setItem("tentativas", JSON.stringify(tentativas));
        }

        const dados = email.value + password.value;
        const encoder = new TextEncoder();
        const junto = encoder.encode(dados);
        const hash = await crypto.subtle.digest("SHA-256", junto);
        const bytes = new Uint8Array(hash);

        const hashHex = Array.from(bytes)
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        if (hashHex === usuarioEncontrado.senha) {
            usuarioLogado = usuarioEncontrado;
            localStorage.setItem("usuarioLogado", JSON.stringify(usuarioLogado));
            delete tentativas[email.value];
            localStorage.setItem("tentativas", JSON.stringify(tentativas));
            mensagem.textContent = "Login realizado com sucesso!";
        } else {
            if (!tentativas[email.value]) {
                tentativas[email.value] = { tentativas: 0, tempoBloqueio: null };
            }

            dadosTentativa = tentativas[email.value];
            dadosTentativa.tentativas = (dadosTentativa.tentativas || 0) + 1;

            if (dadosTentativa.tentativas >= limiteTentativas) {
                dadosTentativa.tempoBloqueio = Date.now();
                mensagem.textContent = "Conta bloqueada. Aguarde 15 minutos.";
            } else {
                mensagem.textContent = "Senha incorreta!";
            }

            localStorage.setItem("tentativas", JSON.stringify(tentativas));
        }

    } else {
        console.log("não login");

        if (!validarEmail()) {
            email.style.border = "2px solid red";
            mensagem.textContent = "Digite um e-mail válido";
            return;
        }

        if (password.value.length < 8) {
            password.style.border = "2px solid red";
            mensagem.textContent = "A senha deve ter pelo menos 8 caracteres";
            return;
        }

        if (confirmarSenha.value === "") {
            confirmarSenha.style.border = "2px solid red";
            mensagem.textContent = "Digite a senha novamente no campo abaixo";
            return;
        }

        if (password.value !== confirmarSenha.value) {
            mensagem.textContent = "As senhas não coincidem";
            password.value = "";
            confirmarSenha.value = "";
            password.focus();
            return;
        }

        const emailExiste = usuarios.some(usuario => usuario.email === email.value);

        if (emailExiste) {
            mensagem.textContent = "Este e-mail já está cadastrado.";
            return;
        }

        const dados = email.value + password.value;
        const encoder = new TextEncoder();
        const junto = encoder.encode(dados);
        const hash = await crypto.subtle.digest("SHA-256", junto);
        const bytes = new Uint8Array(hash);

        const hashHex = Array.from(bytes)
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        const novoUsuario = {
            email: email.value,
            senha: hashHex
        };

        usuarios.push(novoUsuario);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        mensagem.textContent = "Cadastro realizado com sucesso!";
        voltarLogin();
    }
});

password.addEventListener("input", function () {
    if (tituloLogin.textContent === "Cadastro") {
        botaoPrincipal.disabled = false;
    }
});

email.addEventListener("blur", function () {
    if (validarEmail()) {
        email.style.border = "";
        mensagem.textContent = "";
    } else {
        email.style.border = "2px solid red";
        mensagem.textContent = "Digite um e-mail válido";
    }
});

function voltarLogin() {
    textoCadastro.style.display = "block";
    confirmarSenha.required = false;
    confirmarSenhaBox.style.display = "none";
    textoEsqueciSenha.style.display = "block";
    botaoCadastro.style.display = "block";
    botaoVoltar.style.display = "none";

    botaoPrincipal.textContent = "Entrar";
    tituloLogin.textContent = "Login";

     // limpeza
    email.value = "";
    password.value = "";
    confirmarSenha.value = "";
    email.style.border = "";
    password.style.border = "";
    confirmarSenha.style.border = "";
    mensagem.textContent = "";
    botaoPrincipal.disabled = true;
}

botaoVoltar.addEventListener("click", function () {
    console.log("cliquei no voltar");
    voltarLogin();
});

function validarEmail() {
    const valorEmail = email.value;

    if (valorEmail.includes("@")) {
    } else {
        console.log("Inclua um @ no endereço de email");
    }

    const posicaoArroba = valorEmail.indexOf("@");
    if (posicaoArroba > 0) {
    } else {
        return false;
    }

    if (posicaoArroba === valorEmail.length - 1) {
        return false;
    } else {
    }

    const posicaoPonto = valorEmail.indexOf(".", posicaoArroba + 1);
    if (posicaoPonto > posicaoArroba) {
    } else {
        return false;
    }

    if (valorEmail.length - posicaoPonto - 1 < 2) {
        return false;
    } return true;
};

function validarEmailNovo(valorEmail) {

    const posicaoArroba = valorEmail.indexOf("@");

    if (posicaoArroba <= 0) {
        return false;
    }

    const posicaoPonto = valorEmail.indexOf(".", posicaoArroba + 1);

    if (posicaoPonto <= posicaoArroba) {
        return false;
    }

    if (valorEmail.length - posicaoPonto - 1 < 2) {
        return false;
    }

    return true;
}

botaoSalvarEdicao.addEventListener("click", async function () {

    const emailAtual = email.value;
    const usuarioEncontrado = usuarioLogado;

    if (!usuarioEncontrado) {
        mensagem.textContent = "Usuário não encontrado!";
        return;
    }

    const dados = usuarioEncontrado.email + senhaAtual.value;
    const encoder = new TextEncoder();
    const junto = encoder.encode(dados);

    const hash = await crypto.subtle.digest("SHA-256", junto);
    const bytes = new Uint8Array(hash);

    const hashHex = Array.from(bytes)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    if (hashHex !== usuarioEncontrado.senha) {
        mensagem.textContent = "Senha atual incorreta!";
        return;
    }

    if (!validarEmailNovo(novoEmail.value)) {
        mensagem.textContent = "Digite um novo e-mail válido!";
        return;
    }

    const emailExiste = usuarios.some(usuario => usuario.email === novoEmail.value);

    if (emailExiste) {
        mensagem.textContent = "Este e-mail já está cadastrado!";
        return;
    }

    usuarioEncontrado.email = novoEmail.value;
    email.value = novoEmail.value;

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mensagem.textContent = "E-mail atualizado com sucesso!";
});

iconeUsuario.addEventListener("click", function () {

    if (!usuarioLogado) {
        mensagem.textContent = "Faça login primeiro!";
        return;
    }

    editarContaBox.style.display = "block";
    senhaAtual.value = "";
    novoEmail.value = "";
    mensagem.textContent = "";

});

botaoCancelarEdicao.addEventListener("click", function () {

    editarContaBox.style.display = "none";

    senhaAtual.value = "";
    novoEmail.value = "";
    mensagem.textContent = "";

});










