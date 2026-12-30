
const form = document.querySelector('.cadastro-form');

// Campos do formulário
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
const especialidade = form.querySelector('input[name="especialidade"]');
const raioAtendimento = form.querySelector('input[name="raio-atendimento"]');
const senha = form.querySelector('input[name="senha"]');
const confirmarSenha = form.querySelector('input[name="confirmar-senha"]');
const botaoSubmit = form.querySelector('button[type="submit"]');


// Campo de raio de atendimento
const controleRaio = document.getElementById('raio-atendimento-controle');
const valorRaio = document.getElementById('raio-atendimento-valor');
const valorSelecionadoRaio = document.getElementById('raio-atendimento-selecionado');
const marcadoresRaio = document.querySelectorAll('.raio-atendimento__legendas span');

const atualizarRaio = () => {
    const indiceSelecionado = Number(controleRaio.value);
    const marcadorSelecionado = marcadoresRaio[indiceSelecionado];

    valorRaio.value = marcadorSelecionado.dataset.raio;
    valorSelecionadoRaio.value = `${marcadorSelecionado.dataset.raio} km`;
    controleRaio.setAttribute('aria-valuetext', `${marcadorSelecionado.dataset.raio} quilômetros`);

    marcadoresRaio.forEach((marcador, indice) => {
        const selecionado = indice === indiceSelecionado;
        marcador.classList.toggle('is-selecionado', selecionado);
    });
};

controleRaio.addEventListener('input', atualizarRaio);

atualizarRaio();


// Campo de senha com botão de mostrar/esconder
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


// Cadastro do profissional
form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Validação do documento
    if (!cpf.value && !cnpj.value) {
        Swal.fire({
            icon: 'error',
            title: 'Campo não preenchido',
            text: 'Informe seu CPF ou CNPJ.',
            confirmButtonText: 'Entendi',
            confirmButtonColor: '#2563eb',
            customClass: {
                popup: 'alerta-personalizado',
                title: 'alerta-titulo',
                confirmButton: 'alerta-botao'
            }
        }).then(() => {
            cpf.focus();
        });
        return;
    }

    // Validação da especialidade
    if (!especialidade.value.trim()) {
        Swal.fire({
            icon: 'error',
            title: 'Campo não preenchido',
            text: 'Informe sua especialidade',
            confirmButtonText: 'Entendi',
            confirmButtonColor: '#2563eb',
            customClass: {
                popup: 'alerta-personalizado',
                title: 'alerta-titulo',
                confirmButton: 'alerta-botao'
            }
        }).then(() => {
            especialidade.focus();
        });
        return;
    }

    try {
        const documentoBase64 = await converterArquivo(documento.files[0]);

        const novoUsuario = new User(
            nome.value,
            sobrenome.value,
            email.value,
            ddd.value + telefone.value,
            cnpj.value || cpf.value,
            documentoBase64,
            cep.value,
            endereco.value,
            bairro.value,
            numero.value,
            senha.value,
            'profissional',
            especialidade.value,
            20,
            '',
            ''
        );
        const fotoCadastro = window.obterFotoCadastro?.() || {};
        novoUsuario.fotoPerfil = fotoCadastro.fotoPerfil || "";
        novoUsuario.fotoPosicao = fotoCadastro.fotoPosicao || "50% 50%";

        const resultado = novoUsuario.add();

        if (!resultado.sucesso) {
            if (!resultado.sucesso) {
                Swal.fire({
                    icon: 'error',
                    title: 'Ops! Algo deu errado.',
                    html: resultado.erros.map(erro => `<p>${erro}</p>`).join(''),
                    confirmButtonText: 'Entendi',
                    confirmButtonColor: '#2563eb',
                    customClass: {
                        popup: 'alerta-personalizado',
                        title: 'alerta-titulo',
                        confirmButton: 'alerta-botao'
                    }
                });

                return;
            }
        }

        localStorage.setItem('usuarioLogado', novoUsuario.email);

        window.location.href = 'criarPortfolio.html';

    } catch (erro) {
        console.error('Erro ao realizar cadastro:', erro);
        alert('Não foi possível realizar o cadastro. Tente novamente.');
    }
});
