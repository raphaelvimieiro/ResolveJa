(function () { 
const form = document.querySelector('form');
const campoSenhaAtual = document.getElementById('senha-atual');
const campoNovaSenha = document.getElementById('nova-senha');
const campoConfirmarSenha = document.getElementById('confirmar-senha');

const emailLogado = localStorage.getItem('usuarioLogado');
const dados = User.find(emailLogado);

if (!dados) {
    alert('Nenhum usuário logado.');
    window.location.href = 'login.html';
} else {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

         if (campoSenhaAtual.value !== dados.senha) {
            alert('A senha atual está incorreta.');
            return;
        }

        if (campoNovaSenha.value !== campoConfirmarSenha.value) {
            alert('A nova senha e a confirmação não coincidem.');
            return;
        }

        if (campoNovaSenha.value === dados.senha) {
            alert('A nova senha deve ser diferente da atual.');
            return;
        }

        const atualizado = new User(
            dados.nome,
            dados.sobrenome,
            dados.email,
            dados.telefone,
            dados.cpfCnpj,
            dados.documento,
            dados.cep,
            dados.endereco,
            dados.bairro,
            dados.numero,
            campoNovaSenha.value,
            dados.tipo,
            dados.especialidade,
            dados.raioAtendimento
        );

        const resultado = atualizado.update();

        if (resultado.sucesso) {
            alert('Senha alterada com sucesso.');
            window.location.href = 'pagina-cliente.html';
        } else {
            alert(resultado.erros.join('\n'));
        }
    });
}
})();

