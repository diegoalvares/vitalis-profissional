
// MENU MOBILE

const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if (botaoMenu && menu) {

    botaoMenu.addEventListener("click", () => {

        const menuAberto = menu.classList.toggle("ativo");

        botaoMenu.setAttribute("aria-expanded", String(menuAberto));

        botaoMenu.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );

    });

    // FECHAR MENU AO CLICAR EM UM LINK

    const linksMenu = document.querySelectorAll(".menu a");

    linksMenu.forEach((link) => {

        link.addEventListener("click", () => {

            menu.classList.remove("ativo");

            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.setAttribute("aria-label", "Abrir menu");

        });

    });

}


// ANO AUTOMÁTICO NO RODAPÉ

const ano = document.querySelector("#ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}


// ANIMAÇÃO DE ENTRADA DAS SEÇÕES

const elementos = document.querySelectorAll(
    ".section-heading, .sobre-imagem, .sobre-texto, .plano-card, .diferencial-card, .depoimento-card, .contato-conteudo"
);

elementos.forEach((elemento) => {
    elemento.classList.add("revelar");
});

if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visivel");

                observador.unobserve(entrada.target);

            }

        });

    }, {
        threshold: 0.15
    });

    elementos.forEach((elemento) => {
        observador.observe(elemento);
    });

} else {

    elementos.forEach((elemento) => {
        elemento.classList.add("visivel");
    });

}
