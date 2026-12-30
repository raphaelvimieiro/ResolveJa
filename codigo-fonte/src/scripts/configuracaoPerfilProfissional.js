(function () {
    const emailAtual = (localStorage.getItem("usuarioLogado") || "").trim().toLowerCase();
    const usuarios = lerUsuarios();
    const profissional = usuarios[emailAtual];
    const tipoUsuario = document.body.dataset.tipoUsuario || "profissional";
    const paginaInicial = tipoUsuario === "cliente"
        ? "pagina-cliente.html"
        : "profissionalLogadoDashboard.html";
    const formulario = document.getElementById("form-configuracao");
    const nomeCompleto = document.getElementById("nome-completo");
    const cep = document.getElementById("cep");
    const endereco = document.getElementById("endereco");
    const numero = document.getElementById("numero");
    const bairro = document.getElementById("bairro");
    const telefone = document.getElementById("telefone");
    const controleRaio = document.getElementById("raio-atendimento-controle");
    const valorRaio = document.getElementById("raio-atendimento-valor");
    const valorSelecionadoRaio = document.getElementById("raio-atendimento-selecionado");
    const marcadoresRaio = document.querySelectorAll(".raio-atendimento__legendas span");
    const email = document.getElementById("email");
    const senhaAtual = document.getElementById("senha-atual");
    const novaSenha = document.getElementById("nova-senha");
    const confirmarSenha = document.getElementById("confirmar-senha");
    const uploadFoto = document.getElementById("upload-foto");
    const fotoPerfil = document.getElementById("foto-perfil");
    const editorFoto = document.getElementById("editor-foto");
    const mensagem = document.getElementById("mensagem");
    let fotoSelecionada = profissional?.fotoPerfil || "";
    let fotoPosicao = profissional?.fotoPosicao || "50% 50%";
    let arrastandoFoto = false;
    let inicioArraste;
    let posicaoInicial;

    if (!profissional || profissional.tipo !== tipoUsuario) {
        window.location.href = "login.html";
        return;
    }

    nomeCompleto.value = `${profissional.nome || ""} ${profissional.sobrenome || ""}`.trim();
    cep.value = profissional.cep || "";
    endereco.value = profissional.endereco || "";
    numero.value = profissional.numero || "";
    bairro.value = profissional.bairro || "";
    telefone.value = profissional.telefone || "";
    email.value = profissional.email;
    inicializarRaioAtendimento();
    atualizarObrigatoriedadeSenhaAtual();
    fotoPerfil.style.objectPosition = fotoPosicao;
    if (fotoSelecionada) {
        fotoPerfil.src = fotoSelecionada;
        editorFoto.classList.add("com-foto");
    }

    document.querySelectorAll(".senha__icone").forEach(function (botao) {
        botao.addEventListener("click", function () {
            const campo = botao.parentElement.querySelector("input");
            const mostrar = campo.type === "password";
            campo.type = mostrar ? "text" : "password";
            botao.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
            botao.setAttribute("aria-pressed", String(mostrar));
            botao.querySelector(".material-symbols-rounded").textContent =
                mostrar ? "visibility_off" : "visibility";
        });
    });

    uploadFoto.addEventListener("change", function () {
        const arquivo = uploadFoto.files[0];
        if (!arquivo) return;

        if (arquivo.size > 2 * 1024 * 1024) {
            mostrarMensagem("A foto deve ter no máximo 2 MB.", true);
            uploadFoto.value = "";
            return;
        }

        const leitor = new FileReader();
        leitor.addEventListener("load", function () {
            fotoSelecionada = leitor.result;
            fotoPerfil.src = fotoSelecionada;
            fotoPosicao = "50% 50%";
            fotoPerfil.style.objectPosition = fotoPosicao;
            editorFoto.classList.add("com-foto");
        });
        leitor.readAsDataURL(arquivo);
    });

    editorFoto.addEventListener("pointerdown", function (evento) {
        if (!fotoSelecionada) return;

        arrastandoFoto = true;
        inicioArraste = { x: evento.clientX, y: evento.clientY };
        posicaoInicial = converterPosicao(fotoPosicao);
        editorFoto.setPointerCapture(evento.pointerId);
        editorFoto.classList.add("arrastando");
    });

    editorFoto.addEventListener("pointermove", function (evento) {
        if (!arrastandoFoto) return;

        const largura = editorFoto.clientWidth;
        const altura = editorFoto.clientHeight;
        const deslocamentoX = ((evento.clientX - inicioArraste.x) / largura) * 100;
        const deslocamentoY = ((evento.clientY - inicioArraste.y) / altura) * 100;
        const x = limitar(posicaoInicial.x - deslocamentoX);
        const y = limitar(posicaoInicial.y - deslocamentoY);

        fotoPosicao = `${x}% ${y}%`;
        fotoPerfil.style.objectPosition = fotoPosicao;
    });

    editorFoto.addEventListener("pointerup", finalizarArraste);
    editorFoto.addEventListener("pointercancel", finalizarArraste);
    email.addEventListener("input", atualizarObrigatoriedadeSenhaAtual);
    novaSenha.addEventListener("input", atualizarObrigatoriedadeSenhaAtual);
    senhaAtual.addEventListener("input", function () {
        senhaAtual.setCustomValidity("");
        removerInvalido(senhaAtual);
    });
    senhaAtual.addEventListener("invalid", function () {
        if (senhaAtual.validity.valueMissing) {
            senhaAtual.setCustomValidity(
                "Para alterar o e-mail ou a senha, informe sua senha atual."
            );
            marcarInvalido(senhaAtual);
        }
    });
    email.addEventListener("input", () => removerInvalido(email));
    novaSenha.addEventListener("input", () => removerInvalido(novaSenha));
    confirmarSenha.addEventListener("input", () => removerInvalido(confirmarSenha));

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const novoEmail = email.value.trim().toLowerCase();
        const alterandoCredenciais = novoEmail !== emailAtual || novaSenha.value.length > 0;
        senhaAtual.required = alterandoCredenciais;

        if (novaSenha.value !== confirmarSenha.value) {
            mostrarMensagem(
                "A nova senha e a confirmação devem ser idênticas. Verifique os campos e tente novamente.",
                true
            );
            novaSenha.setAttribute("aria-invalid", "true");
            confirmarSenha.setAttribute("aria-invalid", "true");
            marcarInvalido(novaSenha);
            marcarInvalido(confirmarSenha);
            return;
        }

        novaSenha.removeAttribute("aria-invalid");
        confirmarSenha.removeAttribute("aria-invalid");
        removerInvalido(novaSenha);
        removerInvalido(confirmarSenha);

        if (alterandoCredenciais && senhaAtual.value !== profissional.senha) {
            mostrarMensagem(
                "A senha atual informada não confere. Verifique-a e tente novamente.",
                true
            );
            marcarInvalido(senhaAtual);
            return;
        }

        if (novaSenha.value && novaSenha.value.length < 6) {
            mostrarMensagem("A nova senha deve ter pelo menos 6 caracteres.", true);
            marcarInvalido(novaSenha);
            return;
        }

        if (!novoEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(novoEmail)) {
            mostrarMensagem("Informe um e-mail válido.", true);
            marcarInvalido(email);
            return;
        }

        const partesNome = nomeCompleto.value.trim().split(/\s+/);
        if (partesNome.length < 2) {
            mostrarMensagem("Informe nome e sobrenome.", true);
            marcarInvalido(nomeCompleto);
            return;
        }

        if (usuarios[novoEmail] && novoEmail !== emailAtual) {
            mostrarMensagem("Já existe um usuário com esse e-mail.", true);
            return;
        }

        const atualizado = {
            ...profissional,
            nome: partesNome.shift(),
            sobrenome: partesNome.join(" "),
            cep: cep.value.trim(),
            endereco: endereco.value.trim(),
            numero: numero.value.trim(),
            bairro: bairro.value.trim(),
            telefone: telefone.value.trim(),
            ...(controleRaio && {
                raioAtendimento: Number(valorRaio.value)
            }),
            email: novoEmail,
            senha: novaSenha.value || profissional.senha,
            fotoPerfil: fotoSelecionada,
            fotoPosicao
        };

        delete usuarios[emailAtual];
        usuarios[novoEmail] = atualizado;

        try {
            localStorage.setItem("users", JSON.stringify(usuarios));
            localStorage.setItem("usuarioLogado", novoEmail);
            mostrarMensagem("Perfil atualizado com sucesso.", false);
            setTimeout(() => {
                window.location.href = paginaInicial;
            }, 700);
        } catch (erro) {
            console.error("Não foi possível salvar as configurações do perfil.", erro);
            mostrarMensagem("Não foi possível salvar as alterações.", true);
        }
    });

    function lerUsuarios() {
        try {
            return JSON.parse(localStorage.getItem("users") || "{}");
        } catch (erro) {
            console.error("Não foi possível ler os usuários.", erro);
            return {};
        }
    }

    function mostrarMensagem(texto, erro) {
        mensagem.textContent = texto;
        mensagem.className = erro ? "mensagem-erro" : "mensagem-sucesso";
    }

    function marcarInvalido(campo) {
        campo.classList.remove("campo-invalido");
        void campo.offsetWidth;
        campo.classList.add("campo-invalido");
    }

    function removerInvalido(campo) {
        campo.classList.remove("campo-invalido");
        campo.removeAttribute("aria-invalid");
    }

    function atualizarObrigatoriedadeSenhaAtual() {
        const novoEmail = email.value.trim().toLowerCase();
        senhaAtual.required = novoEmail !== emailAtual || novaSenha.value.length > 0;
    }

    function inicializarRaioAtendimento() {
        if (!controleRaio || !valorRaio || !valorSelecionadoRaio || !marcadoresRaio.length) {
            return;
        }

        const indiceAtual = [5, 10, 20, 50, 100].indexOf(
            Number(profissional.raioAtendimento)
        );
        controleRaio.value = String(indiceAtual >= 0 ? indiceAtual : 4);
        atualizarRaioAtendimento();
        controleRaio.addEventListener("input", atualizarRaioAtendimento);
    }

    function atualizarRaioAtendimento() {
        const indiceSelecionado = Number(controleRaio.value);
        const marcadorSelecionado = marcadoresRaio[indiceSelecionado];

        if (!marcadorSelecionado) return;

        valorRaio.value = marcadorSelecionado.dataset.raio;
        valorSelecionadoRaio.value = `${marcadorSelecionado.dataset.raio} km`;
        controleRaio.setAttribute(
            "aria-valuetext",
            `${marcadorSelecionado.dataset.raio} quilômetros`
        );

        marcadoresRaio.forEach((marcador, indice) => {
            marcador.classList.toggle("is-selecionado", indice === indiceSelecionado);
        });
    }

    function finalizarArraste(evento) {
        if (!arrastandoFoto) return;

        arrastandoFoto = false;
        editorFoto.releasePointerCapture(evento.pointerId);
        editorFoto.classList.remove("arrastando");
    }

    function converterPosicao(posicao) {
        const valores = String(posicao).replace(/%/g, "").split(" ");
        return {
            x: Number(valores[0]) || 50,
            y: Number(valores[1]) || 50
        };
    }

    function limitar(valor) {
        return Math.max(0, Math.min(100, valor));
    }
})();
