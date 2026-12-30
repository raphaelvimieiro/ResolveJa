(function () {
    const recuperacao = JSON.parse(sessionStorage.getItem('recuperacao') || 'null');
 
    if (!recuperacao) {
        window.location.href = 'recuperarsenha.html';
        return;
    }
 
    const formulario = document.querySelector('form');
    const campoCodigo = document.getElementById('codigo');
 
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
 
        if (campoCodigo.value.trim() !== recuperacao.codigo) {
            alert('Código inválido.');
            return;
        }
 
        recuperacao.codigoValidado = true;
        sessionStorage.setItem('recuperacao', JSON.stringify(recuperacao));
 
        window.location.href = 'NovaSenha.html';
    });
})();