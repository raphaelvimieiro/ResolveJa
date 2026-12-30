const botaoSair = document.getElementById("botao-sair");

if (botaoSair) {
    botaoSair.addEventListener("click", event => {
        event.preventDefault();

        localStorage.removeItem("usuarioLogado");
        window.location.href = "login.html";
    });
}