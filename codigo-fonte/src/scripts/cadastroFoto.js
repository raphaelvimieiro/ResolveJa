(function configurarFotoCadastro() {
    const entrada = document.querySelector('input[name="foto"]');
    const editor = document.querySelector(".foto-editor");
    const preview = document.getElementById("foto-preview");
    const mensagem = document.querySelector(".foto-upload__mensagem");
    let fotoPerfil = "";
    let fotoPosicao = "50% 50%";
    let arrastando = false;
    let inicioArraste;
    let posicaoInicial;

    if (!entrada || !editor || !preview) return;

    entrada.addEventListener("change", function () {
        const arquivo = entrada.files[0];
        if (!arquivo) return;

        if (!["image/png", "image/jpeg", "image/webp"].includes(arquivo.type)) {
            mostrarMensagem("Selecione uma imagem PNG, JPG ou WEBP.");
            entrada.value = "";
            return;
        }

        if (arquivo.size > 2 * 1024 * 1024) {
            mostrarMensagem("A foto deve ter no máximo 2 MB.");
            entrada.value = "";
            return;
        }

        const leitor = new FileReader();
        leitor.addEventListener("load", function () {
            fotoPerfil = leitor.result;
            fotoPosicao = "50% 50%";
            preview.src = fotoPerfil;
            preview.style.objectPosition = fotoPosicao;
            editor.classList.add("com-foto");
            mostrarMensagem("Arraste a foto para enquadrá-la.");
        });
        leitor.readAsDataURL(arquivo);
    });

    editor.addEventListener("pointerdown", function (evento) {
        if (!fotoPerfil) return;

        evento.preventDefault();
        arrastando = true;
        inicioArraste = { x: evento.clientX, y: evento.clientY };
        posicaoInicial = converterPosicao(fotoPosicao);
        editor.setPointerCapture(evento.pointerId);
        editor.classList.add("arrastando");
    });

    editor.addEventListener("pointermove", function (evento) {
        if (!arrastando) return;

        const deslocamentoX = ((evento.clientX - inicioArraste.x) / editor.clientWidth) * 100;
        const deslocamentoY = ((evento.clientY - inicioArraste.y) / editor.clientHeight) * 100;
        const x = limitar(posicaoInicial.x - deslocamentoX);
        const y = limitar(posicaoInicial.y - deslocamentoY);

        fotoPosicao = `${x}% ${y}%`;
        preview.style.objectPosition = fotoPosicao;
    });

    editor.addEventListener("pointerup", finalizarArraste);
    editor.addEventListener("pointercancel", finalizarArraste);

    window.obterFotoCadastro = function () {
        return { fotoPerfil, fotoPosicao };
    };

    function finalizarArraste(evento) {
        if (!arrastando) return;

        arrastando = false;
        editor.releasePointerCapture(evento.pointerId);
        editor.classList.remove("arrastando");
    }

    function mostrarMensagem(texto) {
        if (mensagem) mensagem.textContent = texto;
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
