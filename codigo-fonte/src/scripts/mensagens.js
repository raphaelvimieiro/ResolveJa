class Conversas {
    static CHAVE = "conversas";


    // Tira espaços e deixa em minúsculo
    static normalizar(email) {
        return String(email ?? "").trim().toLowerCase();
    }

    // Lê a chave e converte o texto em objeto
    static getTodas() {
        try {
            return JSON.parse(localStorage.getItem(Conversas.CHAVE) || "{}");
        } catch (erro) {
            return {};
        }
    }

    // Converte o objeto em texto e grava
    static salvarTodas(conversas) {
        try {
            localStorage.setItem(Conversas.CHAVE, JSON.stringify(conversas));
            return true;
        } catch (erro) {
            return false;
        }
    }

    // Monta o id 
    static gerarId(emailCliente, emailProfissional) {
        return `${Conversas.normalizar(emailCliente)}__${Conversas.normalizar(emailProfissional)}`;
    }

    // Devolve uma conversa específica
    static obter(id) {
        return Conversas.getTodas()[id] || null;
    }

    // Cria a conversa se ela ainda não existir e devolve a mesma
    // Se já existir, só devolve a conversa
    static iniciar(emailCliente, emailProfissional) {
        const cliente = Conversas.normalizar(emailCliente);
        const profissional = Conversas.normalizar(emailProfissional);

        if (!cliente || !profissional || cliente === profissional) return null;

        const conversas = Conversas.getTodas();
        const id = Conversas.gerarId(cliente, profissional);

        if (!conversas[id]) {
            conversas[id] = {
                id,
                cliente,
                profissional,
                criadaEm: new Date().toISOString(),
                mensagens: []
            };

            if (!Conversas.salvarTodas(conversas)) return null;
        }

        return conversas[id];
    }

    // Adiciona uma mensagem à conversa
    static enviar(id, remetente, texto) {
        const conteudo = String(texto ?? "").trim();

        if (!conteudo) {
            return { sucesso: false, erro: "A mensagem está vazia." };
        }

        const conversas = Conversas.getTodas();
        const conversa = conversas[id];

        if (!conversa) {
            return { sucesso: false, erro: "Conversa não encontrada." };
        }

        const de = Conversas.normalizar(remetente);

        if (de !== conversa.cliente && de !== conversa.profissional) {
            return { sucesso: false, erro: "Esse usuário não participa da conversa." };
        }

        conversa.mensagens.push({
            de,
            texto: conteudo,
            data: new Date().toISOString()
        });

        if (!Conversas.salvarTodas(conversas)) {
            return { sucesso: false, erro: "Erro ao salvar a mensagem no localStorage." };
        }

        return { sucesso: true };
    }

    // Devolve a data da última mensagem 
    static ultimaData(conversa) {
        const ultima = conversa.mensagens[conversa.mensagens.length - 1];
        return ultima ? ultima.data : conversa.criadaEm;
    }

    // Devolve as conversa de um usuário, de acordo com o tipo, cliente ou profissional
    static listarDoUsuario(email, tipo) {
        const campo = tipo === "profissional" ? "profissional" : "cliente";
        const meuEmail = Conversas.normalizar(email);

         return Object.values(Conversas.getTodas())
            .filter(conversa => conversa[campo] === meuEmail)
            .sort((a, b) => Conversas.ultimaData(b).localeCompare(Conversas.ultimaData(a)));
    }
}
