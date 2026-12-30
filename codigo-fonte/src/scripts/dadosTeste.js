(function carregarDadosFalsos() {
    const chave = "resolveja_usuarios_teste";
    const emailClienteTeste = "ferndatesteresolveja@email.com";
    const usuariosExistentes = JSON.parse(
        localStorage.getItem("users") || "{}"
    );

    if (localStorage.getItem(chave) && usuariosExistentes[emailClienteTeste]) {
        return;
    }

    const usuarios = {
        [emailClienteTeste]: {
            nome: "Fernanda",
            sobrenome: "Teste",
            email: emailClienteTeste,
            telefone: "31999999999",
            cpfCnpj: "77777777777",
            documento: null,
            cep: "30160000",
            endereco: "Rua de Teste",
            bairro: "Centro",
            numero: "123",
            senha: "12345",
            tipo: "cliente",
            especialidade: null,
            raioAtendimento: null,
            portfolio: null,
            avaliacoes: []
        },

        "cliente@teste.com": {
            nome: "Maria",
            sobrenome: "Silva",
            email: "cliente@teste.com",
            telefone: "31999999999",
            cpfCnpj: "11111111111",
            documento: null,
            cep: "30100000",
            endereco: "Rua Principal",
            bairro: "Centro",
            numero: "100",
            senha: "123456",
            tipo: "cliente",
            especialidade: null,
            raioAtendimento: null,
            portfolio: null,
            avaliacoes: []
        },

        "joao@teste.com": {
            nome: "João",
            sobrenome: "Santos",
            email: "joao@teste.com",
            telefone: "31977777777",
            cpfCnpj: "33333333333",
            documento: null,
            cep: "30120000",
            endereco: "Rua das Flores",
            bairro: "Savassi",
            numero: "150",
            senha: "123456",
            tipo: "cliente",
            especialidade: null,
            raioAtendimento: null,
            portfolio: null,
            avaliacoes: []
        },

        "pedro@teste.com": {
            nome: "Pedro",
            sobrenome: "Almeida",
            email: "pedro@teste.com",
            telefone: "31966666666",
            cpfCnpj: "44444444444",
            documento: null,
            cep: "30130000",
            endereco: "Rua Goiás",
            bairro: "Funcionários",
            numero: "110",
            senha: "123456",
            tipo: "profissional",
            especialidade: "Encanador",
            raioAtendimento: 10,
            portfolio: null,
            avaliacoes: []
        },

        "ana@teste.com": {
            nome: "Ana",
            sobrenome: "Costa",
            email: "ana@teste.com",
            telefone: "31955555555",
            cpfCnpj: "55555555555",
            documento: null,
            cep: "30140000",
            endereco: "Avenida Amazonas",
            bairro: "Centro",
            numero: "300",
            senha: "123456",
            tipo: "profissional",
            especialidade: "Pintora",
            raioAtendimento: 20,
            portfolio: null,
            avaliacoes: []
        },

        "lucas@teste.com": {
            nome: "Lucas",
            sobrenome: "Ferreira",
            email: "lucas@teste.com",
            telefone: "31944444444",
            cpfCnpj: "66666666666",
            documento: null,
            cep: "30150000",
            endereco: "Rua dos Ipês",
            bairro: "Lourdes",
            numero: "80",
            senha: "123456",
            tipo: "profissional",
            especialidade: "Jardineiro",
            raioAtendimento: 50,
            portfolio: null,
            avaliacoes: []
        },

        "profissional@teste.com": {
            nome: "Carlos",
            sobrenome: "Oliveira",
            email: "profissional@teste.com",
            telefone: "31988888888",
            cpfCnpj: "22222222222",
            documento: null,
            cep: "30110000",
            endereco: "Avenida Brasil",
            bairro: "Funcionários",
            numero: "200",
            senha: "123456",
            tipo: "profissional",
            especialidade: "Eletricista",
            raioAtendimento: 20,
            portfolio: null,
            avaliacoes: []
        }
    };

    localStorage.setItem(
        "users",
        JSON.stringify({
            ...usuariosExistentes,
            ...usuarios
        })
    );

    localStorage.setItem(chave, "true");

})();
