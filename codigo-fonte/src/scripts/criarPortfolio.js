const TOTAL_FOTOS = 10;
const grade = document.getElementsByClassName('grade-fotos')[0];


for (let i = 0; i < TOTAL_FOTOS; i++) {
    grade.innerHTML += 
        `<label class="slot-foto">
            <input type="file" name="fotos" accept="image/png, image/jpeg">
            <img src="assets/images/icone-adicionar-foto.svg" alt="Adicionar foto">
        </label>`;
}

const formularioPortfolio = document.querySelector('form');

formularioPortfolio.addEventListener('submit', async (event) => {
    event.preventDefault();

    const emailLogado = localStorage.getItem('usuarioLogado')?.trim().toLowerCase();
    const usuarios = JSON.parse(localStorage.getItem('users') || '{}');
    const usuario = usuarios[emailLogado];

    if (!usuario) {
        alert('Não foi possível identificar o profissional logado.');
        return;
    }

    const arquivos = Array.from(formularioPortfolio.querySelectorAll('input[name="fotos"]'))
        .map((input) => input.files[0])
        .filter(Boolean);

    try {
        const fotos = await Promise.all(arquivos.map(converterArquivo));
        const descricao = document.getElementById('descricao').value.trim();

        usuario.descricao = descricao;
        usuario.portfolio = { descricao, fotos };
        usuarios[emailLogado] = usuario;
        localStorage.setItem('users', JSON.stringify(usuarios));
        window.location.href = 'profissionalLogadoDashboard.html';
    } catch (erro) {
        console.error('Erro ao salvar o portfólio:', erro);
        alert('Não foi possível salvar o portfólio. Tente novamente.');
    }
});

function converterArquivo(arquivo) {
    return new Promise((resolve, reject) => {
        const leitor = new FileReader();
        leitor.onload = () => resolve(leitor.result);
        leitor.onerror = () => reject(leitor.error);
        leitor.readAsDataURL(arquivo);
    });
}