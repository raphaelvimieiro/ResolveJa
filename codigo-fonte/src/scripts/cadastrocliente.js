document.querySelectorAll('.senha').forEach((campoSenha) => {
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

const form = document.querySelector('.cadastro-form');
const tipoProfissional = form.querySelector('input[name="tipo-conta"][value="profissional"]');
const tipoCliente = form.querySelector('input[name="tipo-conta"][value="cliente"]');
const nome = form.querySelector('input[name="nome"]');
const sobrenome = form.querySelector('input[name="sobrenome"]');
const email = form.querySelector('input[name="email"]');
const ddd = form.querySelector('input[name="ddd"]');
const telefone = form.querySelector('input[name="telefone"]');
const cpf = form.querySelector('input[name="cpf"]');
const cnpj = form.querySelector('input[name="cnpj"]');
const documento = form.querySelector('input[name="documento"]');
const cep = form.querySelector('input[name="cep"]');
const endereco = form.querySelector('input[name="rua"]');
const bairro = form.querySelector('input[name="bairro"]');
const numero = form.querySelector('input[name="numero"]');
const senha = form.querySelector('input[name="senha"]');
const confirmarSenha = form.querySelector('input[name="confirmar-senha"]');
const botaoSubmit = form.querySelector('button[type="submit"]');

form.addEventListener('submit', (event) =>{
    event.preventDefault();
    const novoUsuario = new User(
        nome.value,
        sobrenome.value,
        email.value,
        telefone.value,
        cpf.value,
        '',
        cep.value,
        endereco.value,
        bairro.value,
        numero.value,
        senha.value,
        'cliente',
        '',
        ''
    );
    const fotoCadastro = window.obterFotoCadastro?.() || {};
    novoUsuario.fotoPerfil = fotoCadastro.fotoPerfil || "";
    novoUsuario.fotoPosicao = fotoCadastro.fotoPosicao || "50% 50%";
    const resultado = novoUsuario.add();

    if (!resultado.sucesso) {
        alert(resultado.erros.join('\n'));
        return;
    }

    localStorage.setItem('usuarioLogado', novoUsuario.email);
    window.location.href = 'pagina-cliente.html';
})
