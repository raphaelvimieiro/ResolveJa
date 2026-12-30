(function atualizarPerfilProfissionalLogado() {
    const emailLogado = (localStorage.getItem("usuarioLogado") || "").trim().toLowerCase();
    const usuario = lerUsuarios()[emailLogado];

    if (!usuario || usuario.tipo !== "profissional") return;

    const foto = document.querySelector(".user-box img");
    const nome = document.querySelector(".nome-user");
    const especialidade = document.querySelector(".tipo-user");

    if (foto && usuario.fotoPerfil) {
        foto.src = usuario.fotoPerfil;
        foto.style.objectPosition = usuario.fotoPosicao || "50% 50%";
    }

    if (nome) {
        nome.textContent = `${usuario.nome || ""} ${usuario.sobrenome || ""}`.trim() || "Profissional";
    }

    if (especialidade) {
        especialidade.textContent = usuario.especialidade || "Especialidade não informada";
    }

    function lerUsuarios() {
        try {
            return JSON.parse(localStorage.getItem("users") || "{}");
        } catch (erro) {
            console.error("Não foi possível carregar o perfil profissional.", erro);
            return {};
        }
    }
})();
