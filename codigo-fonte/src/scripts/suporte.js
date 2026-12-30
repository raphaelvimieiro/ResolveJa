function obterTipoUsuarioLogado() {
    const emailUsuario = localStorage.getItem("usuarioLogado");

    if (!emailUsuario) {
        return null;
    }

    const usuario = User.find(emailUsuario);

    if (!usuario) {
        return null;
    }

    return usuario.tipo;
}

function obterUsuarioLogado() {
    const emailUsuario = localStorage.getItem("usuarioLogado");

    if (!emailUsuario) {
        return null;
    }

    return User.find(emailUsuario);
}

function configurarMenuSuporte() {
    const tipoUsuario = obterTipoUsuarioLogado();

    if (tipoUsuario === "profissional") {
        return;
    }

    if (tipoUsuario !== "cliente") {
        document.body.classList.add("menu-publico");
        return;
    }

    document.body.classList.add("menu-cliente");

    const painel = document.querySelector('[data-menu-item="dashboard"]');
    const mensagens = document.querySelector('[data-menu-item="messages"]');
    const avaliacoes = document.querySelector('[data-menu-item="reviews"]');
    const perfil = document.querySelector('[data-menu-item="user-profile"]');

    painel.href = "configuracaoPerfilCliente.html";
    painel.querySelector("p").textContent = "Perfil";

    document.querySelector('[data-menu-item="portfolio"]').remove();
    document.querySelector('[data-menu-item="settings"]')?.remove();

    mensagens.href = "pageMensagemCliente.html";
    avaliacoes.href = "avaliarProfissional.html";
    avaliacoes.querySelector("p").textContent = "Avaliar profissional";
    perfil.href = "configuracaoPerfilCliente.html";
}

configurarMenuSuporte();

function salvarHistoricoProfissional(solicitacao) {
    const historico = JSON.parse(
        localStorage.getItem("historicoProfissional") || "[]"
    );

    historico.push(solicitacao);

    localStorage.setItem(
        "historicoProfissional",
        JSON.stringify(historico)
    );
}

function salvarHistoricoCliente(solicitacao) {
    const historico = JSON.parse(
        localStorage.getItem("historicoCliente") || "[]"
    );

    historico.push(solicitacao);

    localStorage.setItem(
        "historicoCliente",
        JSON.stringify(historico)
    );
}

const pesquisa = document.getElementById("pesquisa-duvida");
const duvidas = document.querySelectorAll(".card-duvida");

pesquisa.addEventListener("input", () => {
    const texto = pesquisa.value.toLowerCase();

    duvidas.forEach((duvida) => {
        const pergunta = duvida.textContent.toLowerCase();

        if (pergunta.includes(texto)) {
            duvida.style.display = "flex";
        } else {
            duvida.style.display = "none";
        }
    });
});

const setaDuvidas = document.querySelector(".lista-cards .card:first-child .seta");
const secaoDuvidas = document.querySelector(".secao-duvidas");

setaDuvidas.addEventListener("click", function () {
    console.log("Seta clicada!");

    secaoDuvidas.scrollIntoView({
        behavior: "smooth"
    });
});

const setaSuporte = document.querySelector(".lista-cards .card:nth-child(2) .seta");

setaSuporte.addEventListener("click", function () {
    window.location.href = "mailto:resolvesuporteja@gmail.com";
});

const setaProblema = document.querySelector(".lista-cards .card:nth-child(3) .seta");

setaProblema.addEventListener("click", function () {
    const modal = document.createElement("div");

    modal.classList.add("modal-problema");

    modal.innerHTML = `
        <div class="conteudo-modal">
            <h2>Relatar um problema</h2>

            <p>Conte para nós o que aconteceu.</p>

            <input type="text" id="nome-problema" placeholder="Seu nome">

            <input type="email" id="email-problema" placeholder="Seu e-mail">

            <select id="categoria-problema">
                <option value="">Selecione o problema</option>
                <option value="Problema com cadastro">Problema com cadastro</option>
                <option value="Problema com profissional">Problema com profissional</option>
                <option value="Erro na plataforma">Erro na plataforma</option>
                <option value="Outro">Outro</option>
            </select>

            <textarea id="descricao-problema" placeholder="Descreva o ocorrido"></textarea>

            <button id="enviar-problema">Enviar</button>

            <button id="fechar-modal">Fechar</button>
        </div>
    `;

    document.body.appendChild(modal);

    const usuario = obterUsuarioLogado();
    const campoNome = modal.querySelector("#nome-problema");
    const campoEmail = modal.querySelector("#email-problema");

    if (usuario) {
        campoNome.value = `${usuario.nome || ""} ${usuario.sobrenome || ""}`.trim();
        campoEmail.value = usuario.email || "";
    }

    const fecharModal = modal.querySelector("#fechar-modal");

    fecharModal.addEventListener("click", function () {
        modal.remove();
    });

    const enviarProblema = modal.querySelector("#enviar-problema");

    enviarProblema.addEventListener("click", function () {
        console.log("Botão enviar foi clicado!");
        const nome = campoNome.value.trim();
        const email = campoEmail.value.trim();
        const categoria = modal.querySelector("#categoria-problema").value;
        const descricao = modal.querySelector("#descricao-problema").value;

        if (!nome || !email || !categoria || !descricao) {
            alert("Preencha todos os campos!");
            return;
        }

        const emailUsuario = localStorage.getItem("usuarioLogado");

        if (!emailUsuario) {
            alert("Você precisa estar logado para enviar uma solicitação.");
            return;
        }

        const tipoUsuario = obterTipoUsuarioLogado();

        const solicitacao = {
            nome: nome,
            email: emailUsuario,
            categoria: categoria,
            descricao: descricao,
            data: new Date().toLocaleDateString("pt-BR"),
            status: "Em análise"
        };

        if (tipoUsuario === "cliente") {
            salvarHistoricoCliente(solicitacao);
        } else if (tipoUsuario === "profissional") {
            salvarHistoricoProfissional(solicitacao);
        } else {
            alert("Não foi possível identificar seu perfil.");
            return;
        }

        carregarHistorico();

        alert("Solicitação registrada com sucesso!");

        const assunto = encodeURIComponent("Relato de problema - ResolveJá");

        const mensagem = encodeURIComponent(
            `Nome: ${nome}\nE-mail: ${email}\nCategoria: ${categoria}\nDescrição: ${descricao}`
        );

        window.location.href = `mailto:resolvesuporteja@gmail.com?subject=${assunto}&body=${mensagem}`;
    });
});

const respostas = [
    "Acesse a página de busca, escolha a especialidade desejada e encontre o profissional. Você poderá consultar o perfil, verificar as avaliações e entrar em contato para combinar o serviço.",

    "Após a realização do serviço, acesse o perfil do profissional e registre sua avaliação. Você poderá compartilhar sua experiência e atribuir uma nota.",

    "Para cancelar um serviço, entre em contato diretamente com o profissional e informe sobre o cancelamento. Caso tenha algum problema, procure nossa equipe de suporte.",

    "Entre em contato com o profissional para verificar o ocorrido. Se não conseguir resolver a situação, acesse a opção Falar com o Suporte para relatar o problema.",

    "Acesse seu perfil e procure a opção de editar informações. Por lá, você poderá atualizar seus dados cadastrais.",

    "As avaliações são feitas pelos clientes após a realização dos serviços. Elas ajudam outros usuários a conhecer a experiência de quem já contratou aquele profissional."
];

const cardsDuvidas = document.querySelectorAll(".card-duvida");

let cardAberto = null;

cardsDuvidas.forEach((card, index) => {
    card.querySelector(".seta").addEventListener("click", () => {
        const respostaExistente = card.querySelector(".resposta-duvida");

        if (respostaExistente) {
            respostaExistente.remove();
            cardAberto = null;
            return;
        }

        if (cardAberto) {
            cardAberto.querySelector(".resposta-duvida").remove();
        }

        const resposta = document.createElement("p");
        resposta.textContent = respostas[index];
        resposta.classList.add("resposta-duvida");

        card.appendChild(resposta);
        cardAberto = card;
    });
});

function carregarHistorico() {
    const lista = document.getElementById("lista-historico");

    if (!lista) {
        return;
    }

    const tipoUsuario = obterTipoUsuarioLogado();

    let chaveHistorico;

    if (tipoUsuario === "cliente") {
        chaveHistorico = "historicoCliente";
    } else if (tipoUsuario === "profissional") {
        chaveHistorico = "historicoProfissional";
    } else {
        lista.innerHTML = "<p>Não foi possível identificar seu perfil.</p>";
        return;
    }

    const historico = JSON.parse(
        localStorage.getItem(chaveHistorico) || "[]"
    );

    lista.innerHTML = "";

    if (historico.length === 0) {
        lista.innerHTML = "<p>Você ainda não possui solicitações.</p>";
        return;
    }

    historico.forEach((solicitacao) => {
        const card = document.createElement("div");

        card.classList.add("card-historico");

        card.innerHTML = `
            <div>
                <p>${solicitacao.categoria}</p>
                <span>${solicitacao.data}</span>
            </div>

            <span class="status-historico">
                ${solicitacao.status}
            </span>
        `;

        lista.appendChild(card);
    });
}

carregarHistorico();
const setaHistorico = document.getElementById("seta-historico");

setaHistorico.addEventListener("click", () => {
    document.getElementById("lista-historico").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});