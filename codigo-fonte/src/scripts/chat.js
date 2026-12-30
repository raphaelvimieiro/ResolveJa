(function () {
    const AVATAR_PADRAO = 'assets/images/avatar2.svg';
    const tipoLogado = document.body.dataset.tipo;

    function obterEmailLogado() {
        return Conversas.normalizar(localStorage.getItem("usuarioLogado"));
    }

    const emailLogado = obterEmailLogado();
    const listaContatos = document.querySelector(".messages__contact-list");
    const cabecalhoImg = document.querySelector(".messages__header img");
    const cabecalhoNome = document.querySelector(".messages__header-info h2");
    const historico = document.querySelector(".messages__history");
    const campo = document.querySelector(".messages__input input");
    const botao = document.querySelector(".messages__input button");
    const campoBusca = document.getElementById("buscar-profissional");

    if (!listaContatos || !cabecalhoNome || !historico || !campo || !botao) {
        return;
    }

    let conversaAtual = null;

    // Cria um elemento HTML com a tag, classe e texto fornecidos
    function criar(tag, classe, texto) {
        const elemento = document.createElement(tag);
        if (classe) elemento.className = classe;

        if (texto !== undefined) elemento.textContent = texto;
        return elemento;
    }

    // Retorna o nome completo do usuário com base no email, 
    // ou o próprio email se o usuário não for encontrado
    function nomeDe(email) {
        const usuario = typeof User !== "undefined" ? User.find(email) : null;
        return usuario ? `${usuario.nome} ${usuario.sobrenome}`.trim() : email;
    }

    function especialidadeDe(email) {
        const usuario = typeof User !== "undefined" ? User.find(email) : null;
        return usuario && usuario.especialidade ? usuario.especialidade : "";
    }

    function usuarioDe(email) {
        return typeof User !== "undefined" ? User.find(email) : null;
    }

    function aplicarFoto(elemento, email) {
        const usuario = usuarioDe(email);
        elemento.src = usuario?.fotoPerfil || AVATAR_PADRAO;
        elemento.style.objectPosition = usuario?.fotoPosicao || "50% 50%";
    }

    // Retorna o outro participante da conversa, com base no tipo do usuário logado
    function outroParticipante(conversa) {
        return tipoLogado === "cliente" ? conversa.profissional : conversa.cliente;
    }

    // Cria um elemento de contato para a lista de contatos
    function criarContato(conversa) {
        const outro = outroParticipante(conversa);
        const ultima = conversa.mensagens[conversa.mensagens.length - 1];
        const item = criar("div", "messages__contact");

        if (conversa.id === conversaAtual) {
            item.classList.add("messages__contact--ativo");
        }

        const foto = criar("img");
        aplicarFoto(foto, outro);
        foto.alt = `Foto de ${nomeDe(outro)}`;

        const info = criar("div", "messages__contact-info");
        const especialidade = tipoLogado === "cliente" ? especialidadeDe(outro) : "";
        info.append(criar("h3", "", nomeDe(outro)));
        if (especialidade) info.append(criar("p", "", especialidade));   // NOVO
        info.append(criar("p", "", ultima ? ultima.texto : "Nenhuma mensagem ainda."));

        item.append(foto, info);
        item.addEventListener("click", () =>
            abrirConversa(conversa.id));

        return item;
    }

    // Cria um elemento de mensagem para o histórico de mensagens
    function criarMensagem(mensagem) {
        const enviada = mensagem.de === emailLogado;
        const caixa = criar("div", `message ${enviada ? "message--sent" : "message--received"}`);
        caixa.title = new Date(mensagem.data).toLocaleString("pt-BR");

        const info = criar("div", "message__info");
        const foto = criar("img");
        aplicarFoto(foto, mensagem.de);
        foto.alt = "";

        const bloco = criar("div");
        bloco.append(
            criar("h3", "", enviada ? "Eu" : nomeDe(mensagem.de)),
            criar("p", "", mensagem.texto)
        );

        info.append(foto, bloco);
        caixa.append(info);
        return caixa;
    }

    // Retorna o texto pesquisado pelo usuário, reunindo o nome e a especialidade
    function textoBusca(email) {
        const usuario = typeof User !== "undefined" ? User.find(email) : null;
        const especialidade = usuario && usuario.especialidade ? usuario.especialidade : "";
        return `${nomeDe(email)} ${especialidade}`.toLowerCase();
    }

    // Retorna os profissionais que correspondem ao termo pesquisado 
    function profissionaisParaIniciar(termo, jaConversam) {
        if (typeof User === "undefined") return [];

        return Object.values(User.getUsers()).filter(usuario =>
            usuario.tipo === "profissional" &&
            !jaConversam.has(usuario.email) &&
            textoBusca(usuario.email).includes(termo)
        );
    }

    // Inicia uma conversa com o profissional selecionado
    function iniciarConversaCom(emailProfissional) {
        const conversa = Conversas.iniciar(emailLogado, emailProfissional);

        if (!conversa) {
            alert("Não foi possível iniciar a conversa.");
            return;
        }

        campoBusca.value = "";
        abrirConversa(conversa.id);
        campo.focus();
    }

    // Monta o card do profissional encontrado para iniciar uma nova conversa.
    function criarResultadoProfissional(profissional) {
        const item = criar("div", "messages__contact");

        const foto = criar("img");
        aplicarFoto(foto, profissional.email);
        foto.alt = `Foto de ${nomeDe(profissional.email)}`;

        const info = criar("div", "messages__contact-info");
        info.append(
            criar("h3", "", nomeDe(profissional.email)),
            criar("p", "", profissional.especialidade || "Profissional")
        );

        item.append(foto, info);
        item.addEventListener("click", () => iniciarConversaCom(profissional.email));
        return item;
    }

    // Renderiza a lista de contatos
    function renderContatos() {
        if (!emailLogado) {
            listaContatos.replaceChildren();
            return;
        }

        const termo = campoBusca ? campoBusca.value.trim().toLowerCase() : "";
        const todas = Conversas.listarDoUsuario(emailLogado, tipoLogado);
        let conversas = todas;

        if (tipoLogado === "profissional") {
            conversas = conversas.filter(conversa => conversa.mensagens.length > 0);
        }

        if (termo) {
            conversas = conversas.filter(conversa =>
                textoBusca(outroParticipante(conversa)).includes(termo));
        }

        const itens = [];

        if (termo && conversas.length) {
            itens.push(criar("p", "messages__secao", "Conversas"));
        }
        itens.push(...conversas.map(criarContato));

        if (termo && tipoLogado === "cliente") {
            const jaConversam = new Set(todas.map(conversa => conversa.profissional));
            const novos = profissionaisParaIniciar(termo, jaConversam);

            if (novos.length) {
                itens.push(criar("p", "messages__secao", "Iniciar nova conversa"));
                itens.push(...novos.map(criarResultadoProfissional));
            }
        }

        if (termo && itens.length === 0) {
            itens.push(criar("p", "messages__secao", "Nenhum profissional encontrado."));
        }

        listaContatos.replaceChildren(...itens);
    }


    // Renderiza o chat da conversa atual
    function renderChat() {
        const conversa = conversaAtual ? Conversas.obter(conversaAtual) : null;
        if (!conversa) {
            cabecalhoNome.textContent = "Nenhuma conversa selecionada";
            if (cabecalhoImg) cabecalhoImg.hidden = true;
            const esp = document.querySelector(".messages__header-esp");
            if (esp) esp.textContent = "";
            historico.replaceChildren(
                criar("p", "", emailLogado
                    ? "Você ainda não tem conversas."
                    : "Faça login para ver suas mensagens.")
            );
            campo.disabled = true;
            botao.disabled = true;
            return;
        }

        const outro = outroParticipante(conversa);

        cabecalhoNome.textContent = nomeDe(outro);
        let linhaEsp = document.querySelector(".messages__header-esp");
        if (!linhaEsp) {
            linhaEsp = criar("p", "messages__header-esp");
            cabecalhoNome.after(linhaEsp);
        }
        linhaEsp.textContent = tipoLogado === "cliente" ? especialidadeDe(outro) : "";
        if (cabecalhoImg) {
            cabecalhoImg.hidden = false;
            aplicarFoto(cabecalhoImg, outro);
            cabecalhoImg.alt = `Foto de perfil de ${nomeDe(outro)}`;
        }

        campo.disabled = false;
        botao.disabled = false;

        historico.replaceChildren(...conversa.mensagens.map(criarMensagem));
        historico.scrollTop = historico.scrollHeight;
    }

    // Abre uma conversa específica
    function abrirConversa(id) {
        conversaAtual = id;
        renderContatos();
        renderChat();
    }

    window.addEventListener("storage", function (evento) {
        if (evento.key === "users") {
            renderContatos();
            renderChat();
        }
    });

    // Envia uma mensagem na conversa atual
    function enviarMensagem() {
        if (!conversaAtual) return;

        const resultado = Conversas.enviar(conversaAtual, emailLogado, campo.value);
        if (!resultado.sucesso) return;

        campo.value = "";
        renderContatos();
        renderChat();
        campo.focus();
    }

    botao.addEventListener("click", enviarMensagem);

    if (campoBusca) {
        campoBusca.addEventListener("input", renderContatos);
    }

    campo.addEventListener("keydown", function (e) {
        if (e.key === "Enter") enviarMensagem();
    });

    window.addEventListener("storage", function (e) {
        if (e.key === Conversas.CHAVE) {
            renderContatos();
            renderChat();
        }
    });

    // Inicializa a conversa com o usuário especificado na URL
    const emailAlvo = Conversas.normalizar(new URLSearchParams(location.search).get("com"));

    if (emailLogado && emailAlvo) {
        const [cliente, profissional] = tipoLogado === "cliente"
            ? [emailLogado, emailAlvo]
            : [emailAlvo, emailLogado];

        const conversa = Conversas.iniciar(cliente, profissional);
        if (conversa) conversaAtual = conversa.id;
    }

    if (!conversaAtual && emailLogado) {
        const maisRecente = Conversas.listarDoUsuario(emailLogado, tipoLogado)[0];
        conversaAtual = maisRecente ? maisRecente.id : null;
    }

    renderContatos();
    renderChat();

})();
