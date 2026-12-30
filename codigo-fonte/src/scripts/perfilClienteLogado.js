(function atualizarPerfilClienteLogado() {
    function lerUsuarios() {
        try {
            return JSON.parse(localStorage.getItem("users") || "{}");
        } catch (erro) {
            console.error("Não foi possível carregar o perfil do cliente.", erro);
            return {};
        }
    }

    function atualizar() {
        const emailLogado = (localStorage.getItem("usuarioLogado") || "")
            .trim()
            .toLowerCase();
        const usuario = lerUsuarios()[emailLogado];

        if (!usuario || usuario.tipo !== "cliente") return;

        const foto = document.querySelector(".user-box img");
        const nome = document.querySelector(".nome-user");
        const tipo = document.querySelector(".tipo-user");

        if (foto) {
            foto.src = usuario.fotoPerfil || "assets/images/profile-pic.png";
            foto.alt = `Foto de ${usuario.nome || "cliente"}`;
            foto.style.objectPosition = usuario.fotoPosicao || "50% 50%";
        }

        if (nome) {
            const nomeCompleto = [usuario.nome, usuario.sobrenome]
                .filter((parte) => parte?.trim())
                .join(" ");
            nome.textContent = nomeCompleto;
        }

        if (tipo) {
            tipo.textContent = "Cliente";
        }

        document.querySelectorAll(".menu-link").forEach(function (link) {
            if (link.textContent.trim().toLowerCase().includes("configurações")) {
                link.remove();
            }
        });

        const blocoUsuario = document.querySelector(".user-box");
        if (blocoUsuario) {
            blocoUsuario.href = "configuracaoPerfilCliente.html";
        }
    }

    atualizar();
    window.addEventListener("storage", function (evento) {
        if (evento.key === "users" || evento.key === "usuarioLogado") {
            atualizar();
        }
    });
})();
