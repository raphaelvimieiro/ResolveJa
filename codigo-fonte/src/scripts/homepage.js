const passoAPassoCliente = document.getElementById("passoAPassoCliente");
const passoAPassoProfissional = document.getElementById("passoAPassoProfissional");
const toggleCliente = document.getElementById("cliente");
const toggleProfissional = document.getElementById("profissional");

function alterarConteudo() {
    if(toggleCliente.checked) {
        passoAPassoProfissional.style.display = "none";
        passoAPassoCliente.style.display = "";
    } else if(toggleProfissional.checked) {
        passoAPassoCliente.style.display = "none";
        passoAPassoProfissional.style.display = "";
    }
}

toggleCliente.addEventListener("change", alterarConteudo);
toggleProfissional.addEventListener("change", alterarConteudo);

alterarConteudo();

const indicadores = document.querySelectorAll(".indicadorPassoCliente");

const observador = new IntersectionObserver((elementos) => {

    elementos.forEach((elemento) => {

        if (elemento.isIntersecting) {
            elemento.target.classList.add("ativo");
        } else {
            elemento.target.classList.remove("ativo");
        }

    });

}, {
    root: null,
    rootMargin: "-45% 0px -45% 0px",
    threshold: 0
});

// observar indicadores cliente
indicadores.forEach((indicador) => {
    observador.observe(indicador);
});

const indicadoresP = document.querySelectorAll(".indicadorPassoProfissional");

const observadorP = new IntersectionObserver((elementos) => {

    elementos.forEach((elemento) => {

        if (elemento.isIntersecting) {
            elemento.target.classList.add("ativo");
        } else {
            elemento.target.classList.remove("ativo");
        }

    });

}, {
    root: null,
    rootMargin: "-45% 0px -45% 0px",
    threshold: 0
});

// observar indicadores profissional
indicadoresP.forEach((indicador) => {
    observadorP.observe(indicador);
});