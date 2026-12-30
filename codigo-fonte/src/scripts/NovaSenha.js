(function () {
    // Função para alternar a visibilidade da senha
    document.querySelectorAll('.campo-senha').forEach((campoSenha) => {
        const entradaSenha = campoSenha.querySelector('input');
        const botaoSenha = campoSenha.querySelector('.senha__icone');
        const iconeSenha = botaoSenha.querySelector('img');

        botaoSenha.addEventListener('click', () => {
            const senhaVisivel = entradaSenha.type === 'text';
            entradaSenha.type = senhaVisivel ? 'password' : 'text';
            botaoSenha.setAttribute('aria-label', senhaVisivel ? 'Mostrar senha' : 'Esconder senha');
            botaoSenha.setAttribute('aria-pressed', String(!senhaVisivel));
            iconeSenha.src = senhaVisivel
                ? 'assets/images/olho aberto.png'
                : 'assets/images/olho fechado.png';
        });
    });

    const recuperacao = JSON.parse(sessionStorage.getItem('recuperacao') || 'null');

    if (!recuperacao || !recuperacao.codigoValidado) {
        window.location.href = 'recuperarsenha.html';
        return;
    }

    const formulario = document.querySelector('form');
    const campoNovaSenha = document.getElementById('nova-senha');

    formulario.addEventListener('submit', (evento) => {
        if (evento.defaultPrevented) return;

        evento.preventDefault();

        const resultado = User.alterarSenha(recuperacao.email, campoNovaSenha.value);

        if (!resultado.sucesso) {
            alert(resultado.erros.join('\n'));
            return;
        }

        sessionStorage.removeItem('recuperacao');
        alert('Senha alterada com sucesso. Faça login com a nova senha.');
        window.location.href = 'login.html';
    });
})();
