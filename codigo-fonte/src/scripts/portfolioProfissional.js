(function () {
    const emailLogado = normalizar(localStorage.getItem("usuarioLogado"));
    const usuarios = lerUsuarios();
    const profissional = usuarios[emailLogado];

    if (!profissional || profissional.tipo !== "profissional") {
        return;
    }

    const portfolio = profissional.portfolio || {};
    const fotos = Array.isArray(portfolio.fotos) ? portfolio.fotos : [];

    atualizarIdentificacao(profissional);
    atualizarProgresso(fotos.length);
    atualizarServico(profissional, portfolio);
    atualizarGaleria(fotos);
    configurarAdicaoDeFotos();

    window.addEventListener("storage", () => window.location.reload());

    function atualizarIdentificacao(usuario) {
        const nome = `${usuario.nome || ""} ${usuario.sobrenome || ""}`.trim();

        document.querySelector(".nome-user").textContent = nome || "Profissional";
        document.querySelector(".tipo-user").textContent =
            usuario.especialidade || "Especialidade não informada";
    }

    function atualizarProgresso(totalFotos) {
        const percentual = Math.min(100, Math.round((totalFotos / 10) * 100));

        document.querySelector(".progresso-contador").textContent = `${totalFotos}/10`;
        document.querySelector(".progresso-barra-valor").style.width = `${percentual}%`;
    }

    function atualizarServico(usuario, dadosPortfolio) {
        const descricao = dadosPortfolio.descricao ||
            usuario.descricao ||
            "Você ainda não adicionou uma descrição para o seu serviço.";
        const especialidade = usuario.especialidade || "Especialidade não informada";

        document.querySelector(".caixa-descricao").textContent = descricao;
        document.querySelector(".especialidades-grid").replaceChildren(
            criarTag(especialidade)
        );
    }

    function atualizarGaleria(listaFotos) {
        const galeria = document.querySelector(".portfolio-fotos");
        galeria.replaceChildren();

        if (listaFotos.length === 0) {
            const vazio = document.createElement("p");
            vazio.className = "portfolio-vazio";
            vazio.textContent = "Nenhuma foto adicionada ao portfólio.";
            galeria.appendChild(vazio);
            return;
        }

        listaFotos.forEach((foto, indice) => {
            const imagem = document.createElement("img");
            imagem.src = foto;
            imagem.alt = `Foto do portfólio ${indice + 1}`;
            galeria.appendChild(imagem);
        });
    }

    function configurarAdicaoDeFotos() {
        const botao = document.querySelector(".btn-adicionar");
        const entrada = document.createElement("input");

        entrada.type = "file";
        entrada.accept = "image/png, image/jpeg, image/webp";
        entrada.multiple = true;
        entrada.hidden = true;
        document.body.appendChild(entrada);

        botao.addEventListener("click", () => entrada.click());
        entrada.addEventListener("change", async () => {
            const arquivos = Array.from(entrada.files).slice(0, 10 - fotos.length);

            if (arquivos.length === 0) {
                alert("O portfólio já possui 10 fotos.");
                return;
            }

            try {
                const novasFotos = await Promise.all(arquivos.map(converterArquivo));
                profissional.portfolio = {
                    ...portfolio,
                    fotos: [...fotos, ...novasFotos]
                };
                usuarios[emailLogado] = profissional;
                localStorage.setItem("users", JSON.stringify(usuarios));
                window.location.reload();
            } catch (erro) {
                console.error("Erro ao adicionar fotos ao portfólio:", erro);
                alert("Não foi possível adicionar as fotos. Tente novamente.");
            }
        });
    }

    function criarTag(texto) {
        const tag = document.createElement("div");
        tag.className = "especialidade-tag";
        tag.textContent = texto;
        return tag;
    }

    function converterArquivo(arquivo) {
        return new Promise((resolve, reject) => {
            const leitor = new FileReader();
            leitor.onload = () => resolve(leitor.result);
            leitor.onerror = () => reject(leitor.error);
            leitor.readAsDataURL(arquivo);
        });
    }

    function lerUsuarios() {
        try {
            return JSON.parse(localStorage.getItem("users") || "{}");
        } catch (erro) {
            console.error("Não foi possível ler os usuários salvos.", erro);
            return {};
        }
    }

    function normalizar(valor) {
        return String(valor || "").trim().toLowerCase();
    }
})();
