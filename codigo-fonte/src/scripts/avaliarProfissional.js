(function () {
    const emailCliente = normalizar(localStorage.getItem("usuarioLogado"));
    const usuarios = lerJson("users", {});
    const conversas = Object.values(lerJson("conversas", {}))
        .filter((conversa) => conversa.cliente === emailCliente);
    const lista = document.getElementById("lista-avaliacoes");

    if (!emailCliente || !lista) return;

    const emailsProfissionais = [...new Set(
        conversas.map((conversa) => conversa.profissional)
    )];
    const profissionais = emailsProfissionais
        .map((email) => ({ email, usuario: usuarios[email] }))
        .filter((item) => item.usuario?.tipo === "profissional");

    if (profissionais.length === 0) {
        lista.appendChild(criarMensagem("Você ainda não conversou com nenhum profissional."));
        return;
    }

    profissionais.forEach(({ email, usuario }) => {
        lista.appendChild(criarCard(email, usuario));
    });

    function criarCard(email, usuario) {
        const card = document.createElement("article");
        card.className = "card-avaliacao";

        const nome = document.createElement("h2");
        nome.textContent = `${usuario.nome || ""} ${usuario.sobrenome || ""}`.trim();

        const especialidade = document.createElement("p");
        especialidade.className = "especialidade";
        especialidade.textContent = usuario.especialidade || "Especialidade não informada";

        const formulario = document.createElement("form");
        formulario.className = "formulario-avaliacao";

        const estrelas = document.createElement("div");
        estrelas.className = "selecao-estrelas";
        estrelas.setAttribute("aria-label", "Selecione uma nota de 1 a 5");

        for (let nota = 1; nota <= 5; nota += 1) {
            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `nota-${email}`;
            radio.value = nota;
            radio.id = `nota-${nota}-${email}`;
            radio.required = true;

            const label = document.createElement("label");
            label.htmlFor = radio.id;
            label.textContent = "★";
            label.title = `${nota} estrela${nota > 1 ? "s" : ""}`;
            estrelas.append(radio, label);
        }

        const comentario = document.createElement("textarea");
        comentario.placeholder = "Escreva um comentário (opcional)";
        comentario.maxLength = 500;

        const enviar = document.createElement("button");
        enviar.type = "submit";
        enviar.textContent = "Enviar avaliação";

        const status = document.createElement("p");
        status.className = "status-avaliacao";
        status.setAttribute("aria-live", "polite");

        formulario.append(estrelas, comentario, enviar, status);
        card.append(nome, especialidade, formulario);

        formulario.addEventListener("submit", (event) => {
            event.preventDefault();
            const nota = Number(formulario.querySelector("input:checked")?.value);
            salvarAvaliacao(email, usuario, nota, comentario.value, status);
        });

        return card;
    }

    function salvarAvaliacao(emailProfissional, profissional, nota, texto, status) {
        const avaliacoes = Array.isArray(profissional.avaliacoes)
            ? profissional.avaliacoes
            : [];
        const avaliacao = {
            clienteEmail: emailCliente,
            nomeCliente: obterNomeCliente(),
            nota,
            comentario: texto.trim(),
            data: new Date().toISOString()
        };
        const indiceExistente = avaliacoes.findIndex(
            (item) => item.clienteEmail === emailCliente
        );

        if (indiceExistente >= 0) {
            avaliacoes[indiceExistente] = avaliacao;
        } else {
            avaliacoes.push(avaliacao);
        }

        profissional.avaliacoes = avaliacoes;
        usuarios[emailProfissional] = profissional;
        localStorage.setItem("users", JSON.stringify(usuarios));
        status.textContent = "Avaliação salva com sucesso!";
        status.classList.add("sucesso");
    }

    function obterNomeCliente() {
        const cliente = usuarios[emailCliente] || {};
        return `${cliente.nome || "Cliente"} ${cliente.sobrenome || ""}`.trim();
    }

    function criarMensagem(texto) {
        const mensagem = document.createElement("p");
        mensagem.className = "mensagem-vazia";
        mensagem.textContent = texto;
        return mensagem;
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

    window.addEventListener("storage", function (evento) {
        if (["users", "conversas", "usuarioLogado"].includes(evento.key)) {
            window.location.reload();
        }
    });
})();
