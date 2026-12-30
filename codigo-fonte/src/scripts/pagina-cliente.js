const buscarespecialidade = document.getElementById("buscarespecialidade");
const buscarregiao = document.getElementById("buscarregião");
const pesquisaGeral = document.getElementById("pesquisa-geral");
const botaoAvaliacoes = document.querySelector(".botaoestrela");
const listaEstrelas = document.getElementById("rankestrelas");
const opcoesAvaliacoes = document.querySelectorAll('input[name="quantidade"]');

let profissionais = [];

function carregarProfissionais() {
    limparCadastroFernandoLuz();
    const usuarios = lerUsuarios();
    const lista = document.querySelector(".lista-de-usuarios");
    lista.replaceChildren();

    Object.entries(usuarios).forEach(function([email, usuario]) {

        if (usuario.tipo !== "profissional") {
            return;
        }

        const card = document.createElement("li");
        card.dataset.local = usuario.bairro || "";
        card.dataset.email = email;

        const informacoes = document.createElement("div");
        informacoes.className = "infos-usuarios";
        const fotoPerfil = document.createElement("img");
        fotoPerfil.src = usuario.fotoPerfil || "assets/images/avatar2.svg";
        fotoPerfil.style.objectPosition = usuario.fotoPosicao || "50% 50%";
        fotoPerfil.alt = `Foto de ${usuario.nome || "profissional"}`;

        const dados = document.createElement("div");
        const nome = document.createElement("h3");
        nome.textContent = `${usuario.nome || ""} ${usuario.sobrenome || ""}`.trim();
        const especialidade = document.createElement("p");
        especialidade.textContent = usuario.especialidade || "Especialidade não informada";
        const telefone = document.createElement("p");
        telefone.textContent = usuario.telefone || "Telefone não informado";
        const avaliacao = document.createElement("p");
        const media = calcularMedia(usuario.avaliacoes);
        avaliacao.dataset.avaliacao = media;
        avaliacao.textContent = media > 0 ? formatarEstrelas(media) : "Sem avaliações";

        dados.append(nome, especialidade, telefone, avaliacao);
        informacoes.append(fotoPerfil, dados);

        const galeria = document.createElement("div");
        galeria.className = "galeria";
        const fotos = usuario.portfolio?.fotos || [];
        (fotos.length ? fotos.slice(0, 3) : ["assets/images/avatar2.svg"]).forEach((foto, indice) => {
            const imagem = document.createElement("img");
            imagem.src = foto;
            imagem.alt = `Foto ${indice + 1} de ${nome.textContent}`;
            galeria.appendChild(imagem);
        });

        const botao = document.createElement("button");
        botao.className = "setadireita";
        botao.type = "button";
        botao.setAttribute("aria-label", `Conversar com ${nome.textContent}`);
        const seta = document.createElement("img");
        seta.src = "assets/images/seta direita.png";
        seta.alt = "";
        botao.appendChild(seta);
        botao.addEventListener("click", () => iniciarConversa(email));

        card.append(informacoes, galeria, botao);
        lista.appendChild(card);
    });

    profissionais = document.querySelectorAll(".lista-de-usuarios > li");
    mostrarEstadoVazio(profissionais.length === 0);
}

botaoAvaliacoes.addEventListener("click", function() {
    listaEstrelas.classList.toggle("aberto");
});

function filtrarporprofissionais() {
    const especialidade = buscarespecialidade.value.trim().toLowerCase();
    const regiao = buscarregiao.value.trim().toLowerCase();
    const textoGeral = pesquisaGeral.value.trim().toLowerCase();

    let notaMinima = 0;

    opcoesAvaliacoes.forEach(function(opcao) {
        if (opcao.checked) {
            notaMinima = Number(opcao.value);
        }
    });

    profissionais.forEach(function(profissional) {
        const textos = profissional.innerText.toLowerCase();
        const correspondeEspecialidade = textos.includes(especialidade);
        const correspondeBuscaGeral = textos.includes(textoGeral);

        const local = (profissional.dataset.local || "").toLowerCase();
        const correspondeRegiao = local.includes(regiao);

        const elementoNota = profissional.querySelector("[data-avaliacao]");
        const nota = elementoNota
            ? Number(elementoNota.dataset.avaliacao)
            : 0;

        const correspondeNota = notaMinima === 0 || nota >= notaMinima;

        profissional.style.display =
            correspondeEspecialidade && correspondeRegiao &&
            correspondeBuscaGeral && correspondeNota
                ? ""
                : "none";
    });

    const nenhumResultado = Array.from(profissionais)
        .every((profissional) => profissional.style.display === "none");
    mostrarEstadoVazio(nenhumResultado);
}

buscarespecialidade.addEventListener("input", filtrarporprofissionais);
buscarregiao.addEventListener("input", filtrarporprofissionais);
pesquisaGeral.addEventListener("input", filtrarporprofissionais);

opcoesAvaliacoes.forEach(function(opcao) {
    opcao.addEventListener("change", filtrarporprofissionais);
});

carregarProfissionais();
window.addEventListener("storage", function (evento) {
    if (evento.key === "users") {
        carregarProfissionais();
        filtrarporprofissionais();
    }
});

function iniciarConversa(emailProfissional) {
    const emailCliente = normalizar(localStorage.getItem("usuarioLogado"));

    if (!emailCliente) {
        alert("Faça login para conversar com um profissional.");
        return;
    }

    const conversas = lerJson("conversas", {});
    const id = `${emailCliente}__${normalizar(emailProfissional)}`;

    if (!conversas[id]) {
        conversas[id] = {
            id,
            cliente: emailCliente,
            profissional: normalizar(emailProfissional),
            criadaEm: new Date().toISOString(),
            mensagens: []
        };
        localStorage.setItem("conversas", JSON.stringify(conversas));
    }

    window.location.href = "pageMensagemCliente.html";
}

function calcularMedia(avaliacoes) {
    if (!Array.isArray(avaliacoes) || avaliacoes.length === 0) return 0;

    const soma = avaliacoes.reduce((total, avaliacao) => {
        return total + (Number(avaliacao.nota) || 0);
    }, 0);

    return Number((soma / avaliacoes.length).toFixed(1));
}

function formatarEstrelas(nota) {
    const estrelasCheias = Math.round(nota);
    return "★".repeat(estrelasCheias) + "☆".repeat(5 - estrelasCheias);
}

function mostrarEstadoVazio(semResultados) {
    let estado = document.querySelector(".estado-lista");

    if (!semResultados) {
        estado?.remove();
        return;
    }

    if (!estado) {
        estado = document.createElement("p");
        estado.className = "estado-lista";
        document.querySelector(".lista-de-usuarios").after(estado);
    }

    estado.textContent = "Nenhum profissional encontrado.";
}

function lerUsuarios() {
    return lerJson("users", {});
}

function lerJson(chave, valorPadrao) {
    try {
        return JSON.parse(localStorage.getItem(chave) || JSON.stringify(valorPadrao));
    } catch (erro) {
        console.error(`Não foi possível ler ${chave} do localStorage.`, erro);
        return valorPadrao;
    }
}

function normalizar(valor) {
    return String(valor || "").trim().toLowerCase();
}