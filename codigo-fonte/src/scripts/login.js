// Cria usuário padrão para facilitar testes
const usuarioPadrao = new User(
    'Marcos',
    'Pontes',
    'marcos@resolveja.com',
    '31999999999',
    '12345678900',
    '',
    '30130000',
    'Avenida Afonso Pena',
    'Centro',
    '1000',
    '123456',
    'profissional',
    'Eletricista',
    '20',
    '',
    ''
);


if(!User.find('marcos@resolveja.com')){
    const resultado = usuarioPadrao.add();
    console.log(resultado);
}


//Função para mostrar e esconder a senha no campo de login
const entradaSenha = document.getElementById('senha-login');
const botaoSenha = document.querySelector('.senha__icone');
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

