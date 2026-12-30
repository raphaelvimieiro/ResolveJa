const sidebarMobile = document.querySelector("#sidebar-mobile");
const sidebar = document.querySelector("#sidebar");
const zona = 30;

// abre o menu quando chega perto
document.addEventListener("mousemove", function (e) {
    if (e.clientX < zona || e.clientX == zona) {
        sidebar.classList.add("active");
    }
    else {
        if (!sidebar.matches(":hover")) {
            sidebar.classList.remove("active");
        }
    }
});

sidebarMobile.addEventListener("click", function (e) {
    e.stopPropagation();
    if (sidebar.classList.contains("active-mobile")) {
        sidebar.classList.remove("active-mobile");
    } else {
        sidebar.classList.add("active-mobile");
    }
});

document.addEventListener("click", function (e) {
    if (sidebar.classList.contains("active-mobile") && !sidebar.contains(e.target) && !sidebarMobile.contains(e.target)) {
        sidebar.classList.remove("active-mobile");
    }
});

// Avaliações

document.addEventListener("DOMContentLoaded", () => {

    // 1. Identifica o profissional logado
    const emailLogado = localStorage.getItem("usuarioLogado");

    if (!emailLogado) {
        console.error("Nenhum profissional está logado.");
        return;
    }

    // 2. Recupera os usuários cadastrados
    const users = JSON.parse(localStorage.getItem("users") || "{}");

    const profissional = users[emailLogado.trim().toLowerCase()];

    if (!profissional || profissional.tipo !== "profissional") {
        console.error("Profissional não encontrado.");
        return;
    }

    // 3. Recupera as avaliações
    const avaliacoes = profissional.avaliacoes || [];

    // 4. Atualiza os dados da página
    exibirResumo(avaliacoes);
    exibirDistribuicao(avaliacoes);
    exibirListaAvaliacoes(avaliacoes);

});


// Calcula e exibe a média e a quantidade de avaliações
function exibirResumo(avaliacoes) {

    const mediaElemento = document.getElementById("mediaAvaliacoes");
    const totalElemento = document.getElementById("totalAvaliacoes");

    const quantidade = avaliacoes.length;

    const soma = avaliacoes.reduce((total, avaliacao) => {
        return total + Number(avaliacao.nota);
    }, 0);

    const media = quantidade > 0
        ? (soma / quantidade).toFixed(1)
        : "0.0";

    mediaElemento.textContent = media;

    totalElemento.textContent =
        `Avaliação média (${quantidade} avaliações)`;
}


// Calcula a distribuição das notas
function exibirDistribuicao(avaliacoes) {

    for (let nota = 1; nota <= 5; nota++) {

        const quantidade = avaliacoes.filter(avaliacao => {
            return Number(avaliacao.nota) === nota;
        }).length;

        const porcentagem = avaliacoes.length > 0
            ? (quantidade / avaliacoes.length) * 100
            : 0;

        const barra = document.getElementById(`barra${nota}`);

        if (barra) {
            barra.style.width = `${porcentagem}%`;
        }
    }
}


// Cria e exibe a lista de avaliações
function exibirListaAvaliacoes(avaliacoes) {

    const lista = document.getElementById("listaAvaliacoes");

    lista.replaceChildren();

    if (avaliacoes.length === 0) {

        const mensagem = document.createElement("p");

        mensagem.textContent = "Você ainda não recebeu avaliações.";

        lista.appendChild(mensagem);

        return;
    }

    // Mostra as avaliações mais recentes primeiro
    const recentes = [...avaliacoes].reverse();

    recentes.forEach(avaliacao => {

        const card = document.createElement("div");
        card.className = "avaliacao";

        const topo = document.createElement("div");
        topo.className = "avaliacao-topo";

        const nome = document.createElement("p");
        nome.className = "nome-avaliacao";
        nome.textContent = avaliacao.nomeCliente || "Cliente";

        const estrelas = document.createElement("span");
        estrelas.className = "estrelas";

        const nota = Number(avaliacao.nota);

        for (let i = 1; i <= 5; i++) {

            const estrela = document.createElement("span");

            estrela.className = "material-symbols-rounded";
            estrela.textContent = "star";

            estrela.style.color = i <= nota ? "#FFC107" : "#CCCCCC";

            estrela.style.fontVariationSettings = `
        'FILL' ${i <= nota ? 1 : 0},
        'wght' 400,
        'GRAD' 0,
        'opsz' 24
    `;

            estrelas.appendChild(estrela);
        }

        topo.append(nome, estrelas);

        const comentario = document.createElement("p");
        comentario.className = "texto-avaliacao";
        comentario.textContent = avaliacao.comentario || "Sem comentário.";

        const data = document.createElement("small");

        data.className = "data-avaliacao";

        if (avaliacao.data) {
            const dataFormatada = new Date(avaliacao.data);

            data.textContent = !isNaN(dataFormatada.getTime())
                ? dataFormatada.toLocaleDateString("pt-BR")
                : avaliacao.data;
        }

        card.append(topo, comentario, data);

        lista.appendChild(card);

    });

}




document.addEventListener("DOMContentLoaded", () => {

    // Recupera o usuário logado
    const usuarioLogado = JSON.parse(
        localStorage.getItem("usuarioLogado")
    );

    if (!usuarioLogado) {
        console.log("Nenhum usuário está logado.");
        return;
    }

    const email = usuarioLogado.email;

    // Recupera as avaliações
    const avaliacoes = User.obterAvaliacoes(email);

    // Calcula a média e a quantidade
    const media = User.calcularMediaAvaliacoes(email);
    const total = User.contarAvaliacoes(email);

    // Atualiza os números na tela
    document.getElementById("mediaAvaliacoes").textContent = media.toFixed(1);

    document.getElementById("totalAvaliacoes").textContent =
        `Avaliação média (${total} avaliações)`;

    // Exibe as avaliações
    const lista = document.getElementById("listaAvaliacoes");

    lista.innerHTML = "";

    avaliacoes.forEach(avaliacao => {

        const card = document.createElement("div");

        card.classList.add("avaliacao");

        const data = new Date(avaliacao.data)
            .toLocaleDateString("pt-BR");

        card.innerHTML = `
            <h4>${avaliacao.cliente}</h4>
            <p>Nota: ${avaliacao.nota}/5</p>
            <p>${avaliacao.comentario}</p>
            <small>${data}</small>
        `;

        lista.appendChild(card);
    });

});