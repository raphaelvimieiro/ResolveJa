
class User {
    constructor(
        nome,
        sobrenome,
        email,
        telefone,
        cpfCnpj = null,
        documento = null,
        cep,
        endereco,
        bairro,
        numero,
        senha,
        tipo = "cliente",
        especialidade = null,
        raioAtendimento = null,
        portfolio = null,
        avaliacoes = null
    ) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email?.trim().toLowerCase();
        this.telefone = telefone;
        this.cpfCnpj = cpfCnpj;
        this.documento = documento;

        this.cep = cep;
        this.endereco = endereco;
        this.bairro = bairro;
        this.numero = numero;

        this.senha = senha;
        this.tipo = tipo;

        this.avaliacoes = avaliacoes ?? [];

        this.especialidade = tipo === "profissional"
            ? especialidade
            : null;

        this.raioAtendimento = tipo === "profissional"
            ? raioAtendimento
            : null;

        this.portfolio = tipo === "profissional"
            ? portfolio
            : null;
    }

    eCliente() {
        return this.tipo === "cliente";
    }

    eProfissional() {
        return this.tipo === "profissional";
    }

    valid() {
        const erros = [];

        if (!this.nome?.trim())
            erros.push("O nome é obrigatório.");

        if (!this.sobrenome?.trim())
            erros.push("O sobrenome é obrigatório.");

        if (!this.email?.trim())
            erros.push("O e-mail é obrigatório.");

        if (!this.telefone?.trim())
            erros.push("O telefone é obrigatório.");

        if (!this.cep?.trim())
            erros.push("O CEP é obrigatório.");

        if (!this.endereco?.trim())
            erros.push("O endereço é obrigatório.");

        if (!this.bairro?.trim())
            erros.push("O bairro é obrigatório.");

        if (!String(this.numero ?? "").trim())
            erros.push("O número do endereço é obrigatório.");

        if (!this.senha)
            erros.push("A senha é obrigatória.");

        if (!["cliente", "profissional"].includes(this.tipo))
            erros.push("Tipo de usuário inválido.");

        if (
            this.tipo === "profissional" &&
            !this.especialidade?.trim()
        )
            erros.push("A especialidade é obrigatória.");

        if (
            this.tipo === "profissional" &&
            ![5, 10, 20, 50, 100].includes(
                Number(this.raioAtendimento)
            )
        )
            erros.push("Raio de atendimento inválido.");

        return {
            valido: erros.length === 0,
            erros
        };
    }

    toJSON() {
        const { senha, ...dados } = this;
        return dados;
    }

    static getUsers() {
        return JSON.parse(
            localStorage.getItem("users") || "{}"
        );
    }

    static find(email) {
        if (!email) return null;

        const users = User.getUsers();

        return users[email.trim().toLowerCase()] || null;
    }

    static normalizeCpf(cpf) {
        return String(cpf ?? "").replace(/\D/g, "");
    }

    static findByCpf(cpf, emailToIgnore = null) {
        const cpfNormalizado = User.normalizeCpf(cpf);
        if (!cpfNormalizado) return null;

        const emailIgnorado = emailToIgnore?.trim().toLowerCase();
        const users = User.getUsers();

        return Object.entries(users).find(([email, user]) => {
            return email !== emailIgnorado &&
                User.normalizeCpf(user?.cpfCnpj) === cpfNormalizado;
        })?.[1] || null;
    }

    add() {
        const validacao = this.valid();

        if (!validacao.valido)
            return { sucesso: false, erros: validacao.erros };

        const users = User.getUsers();

        if (users[this.email]) {
            return {
                sucesso: false,
                erros: ["Já existe um usuário com esse e-mail."]
            };
        }

        if (User.findByCpf(this.cpfCnpj)) {
            return {
                sucesso: false,
                erros: ["Já existe um usuário com esse CPF."]
            };
        }

        users[this.email] = {
            ...this
        };

        try {
            localStorage.setItem("users", JSON.stringify(users));

            return {
                sucesso: true,
                mensagem: "Usuário cadastrado com sucesso."
            };
        } catch (erro) {
            return {
                sucesso: false,
                erros: ["Erro ao salvar usuário no localStorage."]
            };
        }
    }

    update() {
        const users = User.getUsers();

        if (!users[this.email]) {
            return {
                sucesso: false,
                erros: ["Usuário não encontrado."]
            };
        }

        const validacao = this.valid();

        if (!validacao.valido)
            return { sucesso: false, erros: validacao.erros };

        if (User.findByCpf(this.cpfCnpj, this.email)) {
            return {
                sucesso: false,
                erros: ["Já existe outro usuário com esse CPF."]
            };
        }

        users[this.email] = {
            ...this
        };

        try {
            localStorage.setItem("users", JSON.stringify(users));

            return {
                sucesso: true,
                mensagem: "Usuário atualizado com sucesso."
            };
        } catch (erro) {
            return {
                sucesso: false,
                erros: ["Erro ao atualizar usuário no localStorage."]
            };
        }
    }

    delete() {
        const users = User.getUsers();

        if (!users[this.email]) {
            return {
                sucesso: false,
                erros: ["Usuário não encontrado."]
            };
        }

        delete users[this.email];

        try {
            localStorage.setItem("users", JSON.stringify(users));

            return {
                sucesso: true,
                mensagem: "Usuário excluído com sucesso."
            };
        } catch (erro) {
            return {
                sucesso: false,
                erros: ["Erro ao excluir usuário do localStorage."]
            };
        }
    }

// Sistemas de Avaliações

    static adicionarAvaliacao(emailProfissional, avaliacao) {

        const email = emailProfissional?.trim().toLowerCase();

        const users = User.getUsers();

        const profissional = users[email];

        if (!profissional) {
            return {
                sucesso: false,
                erros: ["Profissional não encontrado."]
            };
        }

        if (profissional.tipo !== "profissional") {
            return {
                sucesso: false,
                erros: ["Este usuário não é um profissional."]
            };
        }

        const nota = Number(avaliacao?.nota);

        if (!Number.isInteger(nota) || nota < 1 || nota > 5) {
            return {
                sucesso: false,
                erros: ["A nota deve ser um número entre 1 e 5."]
            };
        }

        if (!avaliacao?.cliente?.trim()) {
            return {
                sucesso: false,
                erros: ["O nome do cliente é obrigatório."]
            };
        }

        const novaAvaliacao = {
            id: crypto.randomUUID(),
            cliente: avaliacao.cliente.trim(),
            nota: nota,
            comentario: avaliacao.comentario?.trim() || "",
            data: new Date().toISOString()
        };

        profissional.avaliacoes = profissional.avaliacoes || [];

        profissional.avaliacoes.push(novaAvaliacao);

        try {

            localStorage.setItem("users", JSON.stringify(users));

            return {
                sucesso: true,
                mensagem: "Avaliação cadastrada com sucesso."
            };

        } catch (erro) {

            return {
                sucesso: false,
                erros: ["Não foi possível salvar a avaliação."]
            };

        }
    }


    static obterAvaliacoes(emailProfissional) {

        const profissional = User.find(emailProfissional);

        if (!profissional || profissional.tipo !== "profissional") {
            return [];
        }

        return profissional.avaliacoes || [];
    }


    static calcularMediaAvaliacoes(emailProfissional) {

        const avaliacoes = User.obterAvaliacoes(emailProfissional);

        if (avaliacoes.length === 0) {
            return 0;
        }

        const soma = avaliacoes.reduce((total, avaliacao) => {
            return total + Number(avaliacao.nota);
        }, 0);

        return Number((soma / avaliacoes.length).toFixed(1));
    }

    static contarAvaliacoes(emailProfissional) {

        return User.obterAvaliacoes(emailProfissional).length;

    }

    static distribuicaoAvaliacoes(emailProfissional) {

        const avaliacoes = User.obterAvaliacoes(emailProfissional);

        const distribuicao = {
            1: 0,
            2: 0,
            3: 0,
            4: 0,
            5: 0
        };

        avaliacoes.forEach(avaliacao => {

            const nota = Number(avaliacao.nota);

            if (nota >= 1 && nota <= 5 && Number.isInteger(nota)) {
                distribuicao[nota]++;
            }

        });

        return distribuicao;
    }


    static alterarSenha(email, novaSenha) {
        const chave = email?.trim().toLowerCase();
        const users = User.getUsers();

        if (!chave || !users[chave]) {
            return {
                sucesso: false,
                erros: ["Usuário não encontrado."]
            };
        }

        if (!novaSenha) {
            return {
                sucesso: false,
                erros: ["A senha é obrigatória."]
            };
        }

        users[chave].senha = novaSenha;

        try {
            localStorage.setItem("users", JSON.stringify(users));

            return {
                sucesso: true,
                mensagem: "Senha alterada com sucesso."
            };
        } catch (erro) {
            return {
                sucesso: false,
                erros: ["Erro ao salvar a nova senha no localStorage."]
            };
        }
    }

}

function limparCadastroFernandoLuz() {
    let usuarios;

    try {
        usuarios = JSON.parse(localStorage.getItem("users") || "{}");
    } catch (erro) {
        console.error("Não foi possível ler os usuários para realizar a limpeza.", erro);
        return;
    }

    const emailsRemovidos = Object.entries(usuarios)
        .filter(([email, usuario]) => {
            const nome = `${usuario?.nome || ""}${usuario?.sobrenome || ""}`
                .toLowerCase()
                .replace(/\s/g, "");
            const identificador = email.toLowerCase().replace(/[^a-z0-9]/g, "");
            const telefone = String(usuario?.telefone || "").replace(/\D/g, "");

            return nome.includes("fernandoluz") ||
                identificador.includes("fernandoluz") ||
                telefone === "115454545";
        })
        .map(([email]) => email);

    if (emailsRemovidos.length === 0) return;

    emailsRemovidos.forEach((email) => delete usuarios[email]);

    let conversas;
    try {
        conversas = JSON.parse(localStorage.getItem("conversas") || "{}");
    } catch (erro) {
        console.error("Não foi possível ler as conversas para realizar a limpeza.", erro);
        conversas = {};
    }

    Object.keys(conversas).forEach((id) => {
        const conversa = conversas[id];
        if (emailsRemovidos.includes(conversa.cliente) ||
            emailsRemovidos.includes(conversa.profissional)) {
            delete conversas[id];
        }
    });

    localStorage.setItem("conversas", JSON.stringify(conversas));
    localStorage.setItem("users", JSON.stringify(usuarios));

    const usuarioLogado = (localStorage.getItem("usuarioLogado") || "").toLowerCase();
    if (emailsRemovidos.includes(usuarioLogado)) {
        localStorage.removeItem("usuarioLogado");
    }
}

const formularioNovaSenha = document.querySelector('form');
const campoNovaSenha = document.getElementById('nova-senha');
const campoRepetirSenha = document.getElementById('repetir-senha');

if (formularioNovaSenha && campoNovaSenha && campoRepetirSenha) {
    formularioNovaSenha.addEventListener('submit', (event) => {
        if (campoNovaSenha.value !== campoRepetirSenha.value) {
            event.preventDefault();
            alert('As senhas não conferem.');
        }
    });
}

document.querySelectorAll('.cadastro-form').forEach((formularioCadastro) => {
    const campoSenha = formularioCadastro.querySelector('input[name="senha"]');
    const campoConfirmacao = formularioCadastro.querySelector('input[name="confirmar-senha"]');

    if (!campoSenha || !campoConfirmacao) return;

    const campoConfirmacaoContainer = campoConfirmacao.closest('.senha');
    const mensagemSenha = document.createElement('p');
    mensagemSenha.className = 'mensagem-senha';
    mensagemSenha.textContent = 'A confirmação de senha deve ser igual à senha informada.';
    mensagemSenha.hidden = true;
    campoConfirmacaoContainer.insertAdjacentElement('afterend', mensagemSenha);

    const validarSenhas = () => {
        const senhasDiferentes =
            campoSenha.value.length > 0 &&
            campoConfirmacao.value.length > 0 &&
            campoSenha.value !== campoConfirmacao.value;

        mensagemSenha.hidden = !senhasDiferentes;
        return !senhasDiferentes;
    };

    campoSenha.addEventListener('input', validarSenhas);
    campoConfirmacao.addEventListener('input', validarSenhas);

    formularioCadastro.addEventListener('submit', (event) => {
        if (!validarSenhas()) {
            event.preventDefault();
            campoConfirmacao.focus();
        }
    });
});

// Converte arquivos para Base64
function converterArquivo(arquivo) {
    return new Promise((resolve, reject) => {
        if (!arquivo) {
            resolve('');
            return;
        }

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);

        reader.readAsDataURL(arquivo);
    });
}   