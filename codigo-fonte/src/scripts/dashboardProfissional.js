(function () {
    const emailLogado = normalizar(localStorage.getItem("usuarioLogado"));
    const usuarios = lerJson("users", {});
    const profissional = usuarios[emailLogado];

    if (!profissional || profissional.tipo !== "profissional") {
        return;
    }

    const conversas = Object.values(lerJson("conversas", {}))
        .filter((conversa) => conversa.profissional === emailLogado);
    const avaliacoes = Array.isArray(profissional.avaliacoes)
        ? profissional.avaliacoes
        : [];

    atualizarIdentificacao(profissional);
    atualizarMetricas(profissional, conversas, avaliacoes);
    atualizarSolicitacoes(conversas, usuarios);
    atualizarForcaPerfil(profissional);
    atualizarPortfolio(profissional);
    atualizarAvaliacoes(avaliacoes);

    window.addEventListener("storage", () => window.location.reload());

    function atualizarIdentificacao(usuario) {
        const nomeCompleto = `${usuario.nome || ""} ${usuario.sobrenome || ""}`.trim();
        const nome = nomeCompleto || "Profissional";

        document.querySelector(".nome-user").textContent = nome;
        document.querySelector(".tipo-user").textContent =
            usuario.especialidade || "Especialidade não informada";
        document.querySelector(".topo h1").textContent = `Olá, ${usuario.nome || "profissional"}`;
        const fotoPerfil = document.querySelector(".user-box img");
        if (usuario.fotoPerfil) {
            fotoPerfil.src = usuario.fotoPerfil;
            fotoPerfil.style.objectPosition = usuario.fotoPosicao || "50% 50%";
        }
    }

    function atualizarMetricas(usuario, listaConversas, listaAvaliacoes) {
        const caixas = document.querySelectorAll(".caixa-numero");
        const media = calcularMediaAvaliacoes(listaAvaliacoes);
        const visualizacoes = Number(usuario.visualizacoesPerfil || 0);

        caixas[0].querySelector("h3").textContent = media || "0.0";
        caixas[0].querySelector("p:last-child").textContent =
            `Avaliação média (${listaAvaliacoes.length} avaliações)`;

        caixas[1].querySelector("h3").textContent = visualizacoes;
        caixas[1].querySelector("p:last-child").textContent =
            "Visualizações do perfil este mês";

        caixas[2].querySelector("h3").textContent = listaConversas.length;
        caixas[2].querySelector("p:last-child").textContent =
            "Conversas com clientes";
    }

    function atualizarSolicitacoes(listaConversas, todosUsuarios) {
        const card = document.querySelector(".conteudo .card");
        const pedidos = card.querySelectorAll(".pedido");

        pedidos.forEach((pedido) => pedido.remove());

        if (listaConversas.length === 0) {
            card.appendChild(criarEstadoVazio("Nenhuma solicitação recebida ainda."));
            return;
        }

        listaConversas.slice(0, 3).forEach((conversa) => {
            const cliente = todosUsuarios[conversa.cliente] || {};
            const nomeCliente = `${cliente.nome || "Cliente"} ${cliente.sobrenome || ""}`.trim();
            const ultimaMensagem = conversa.mensagens?.[conversa.mensagens.length - 1];
            const pedido = document.createElement("div");
            pedido.className = "pedido";

            const imagem = document.createElement("img");
            imagem.src = profissional.fotoPerfil || "assets/images/profile-pic.png";
            imagem.style.objectPosition = profissional.fotoPosicao || "50% 50%";
            imagem.alt = `Foto de ${nomeCliente}`;

            const informacoes = document.createElement("div");
            informacoes.className = "pedido-info";

            const topo = document.createElement("div");
            topo.className = "pedido-topo";

            const nome = document.createElement("p");
            nome.className = "cliente";
            nome.textContent = nomeCliente;

            const horario = document.createElement("span");
            horario.className = "horario";
            horario.textContent = formatarData(ultimaMensagem?.data || conversa.criadaEm);

            const descricao = document.createElement("p");
            descricao.className = "descricao-pedido";
            descricao.textContent = ultimaMensagem?.texto || "Nova conversa iniciada.";

            topo.append(nome, horario);
            informacoes.append(topo, descricao);
            pedido.append(imagem, informacoes);
            card.appendChild(pedido);
        });
    }

    function atualizarForcaPerfil(usuario) {
        const itens = document.querySelectorAll(".lista-check li");
        const camposPreenchidos = [
            Boolean(usuario.nome && usuario.sobrenome),
            Boolean(usuario.especialidade),
            Boolean(usuario.portfolio),
            Boolean(usuario.descricao)
        ];
        const percentual = Math.round(
            (camposPreenchidos.filter(Boolean).length / camposPreenchidos.length) * 100
        );

        document.querySelector(".texto-progresso").textContent = `${percentual}%`;
        document.querySelector(".barra-dentro").style.width = `${percentual}%`;
        itens[0].innerHTML = `${camposPreenchidos[0] ? "✓" : "+"} Dados pessoais preenchidos`;
        itens[1].innerHTML = `${camposPreenchidos[1] ? "✓" : "+"} Especialidade informada`;
        itens[2].innerHTML = `${camposPreenchidos[2] ? "✓" : "+"} Portfólio adicionado`;
        itens[3].innerHTML = `${camposPreenchidos[3] ? "✓" : "+"} Descrição de serviço preenchida`;
    }

    function atualizarPortfolio(usuario) {
        const galeria = document.querySelector(".fotos");
        const fotos = Array.isArray(usuario.portfolio?.fotos)
            ? usuario.portfolio.fotos
            : [];

        galeria.innerHTML = "";

        if (fotos.length === 0) {
            galeria.appendChild(criarEstadoVazio("Nenhuma foto adicionada ao portfólio."));
            return;
        }

        fotos.slice(0, 6).forEach((foto, indice) => {
            const imagem = document.createElement("img");
            imagem.src = foto;
            imagem.alt = `Foto do portfólio ${indice + 1}`;
            galeria.appendChild(imagem);
        });
    }

    function atualizarAvaliacoes(listaAvaliacoes) {
        const card = document.querySelectorAll(".conteudo .card")[3];
        const avaliacoesAtuais = card.querySelectorAll(".avaliacao");

        avaliacoesAtuais.forEach((avaliacao) => avaliacao.remove());

        if (listaAvaliacoes.length === 0) {
            card.appendChild(criarEstadoVazio("Você ainda não recebeu avaliações."));
            return;
        }

        listaAvaliacoes.slice(-3).reverse().forEach((avaliacao) => {
            const item = document.createElement("div");
            item.className = "avaliacao";

            const topo = document.createElement("div");
            topo.className = "avaliacao-topo";

            const nome = document.createElement("p");
            nome.className = "nome-avaliacao";
            nome.textContent = avaliacao.nomeCliente || "Cliente";

            const estrelas = document.createElement("span");
            estrelas.className = "estrelas";
            estrelas.textContent = "★".repeat(Math.max(0, Math.min(5, Number(avaliacao.nota) || 0)));

            const texto = document.createElement("p");
            texto.className = "texto-avaliacao";
            texto.textContent = avaliacao.comentario || "Avaliação sem comentário.";

            topo.append(nome, estrelas);
            item.append(topo, texto);
            card.appendChild(item);
        });
    }

    function criarEstadoVazio(texto) {
        const estado = document.createElement("p");
        estado.className = "estado-vazio";
        estado.textContent = texto;
        return estado;
    }

    function calcularMediaAvaliacoes(lista) {
        if (lista.length === 0) return "0.0";

        const soma = lista.reduce((total, avaliacao) => {
            return total + (Number(avaliacao.nota) || 0);
        }, 0);

        return (soma / lista.length).toFixed(1);
    }

    function formatarData(data) {
        if (!data) return "";

        const diferenca = Date.now() - new Date(data).getTime();
        const horas = Math.max(0, Math.floor(diferenca / 3600000));

        if (horas < 1) return "agora";
        if (horas < 24) return `há ${horas} hora${horas === 1 ? "" : "s"}`;

        const dias = Math.floor(horas / 24);
        return `há ${dias} dia${dias === 1 ? "" : "s"}`;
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
})();
