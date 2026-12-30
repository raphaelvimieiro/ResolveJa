(function () {
const CODIGO_RECUPERACAO = '123456';

const formulario = document.querySelector('form');
const campoEmail = document.getElementById('email');

formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const usuario = User.find(campoEmail.value);
 
        if (!usuario) {
            alert('E-mail não cadastrado.');
            return;
        }

        sessionStorage.setItem('recuperacao', JSON.stringify({
            email: usuario.email,
            codigo: CODIGO_RECUPERACAO,
            codigoValidado: false
        }));
 
        alert(`Seu código de recuperação é ${CODIGO_RECUPERACAO}.`);
 
        window.location.href = 'recuperarsenhacodigo.html';
    });
})();



