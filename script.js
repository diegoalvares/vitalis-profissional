// VITALIS PERSONAL | JAVASCRIPT

document.addEventListener("DOMContentLoaded", () => {

    // MENU MOBILE
    const botaoMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector("#menu-principal");

    if (botaoMenu && menu) {

        const fecharMenu = () => {
            menu.classList.remove("ativo");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.setAttribute("aria-label", "Abrir menu");
        };

        botaoMenu.addEventListener("click", () => {
            const menuAberto = menu.classList.toggle("ativo");

            botaoMenu.setAttribute("aria-expanded", String(menuAberto));
            botaoMenu.setAttribute(
                "aria-label",
                menuAberto ? "Fechar menu" : "Abrir menu"
            );
        });

        // Fecha o menu quando uma opção é selecionada.
        menu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", fecharMenu);
        });

        // Fecha o menu ao pressionar Escape.
        document.addEventListener("keydown", (evento) => {
            if (evento.key === "Escape") {
                fecharMenu();
            }
        });

        // Se a tela voltar ao tamanho desktop, garante o estado fechado.
        window.addEventListener("resize", () => {
            if (window.innerWidth > 760) {
                fecharMenu();
            }
        });
    }

    // ANO AUTOMÁTICO NO RODAPÉ
    const ano = document.querySelector("#ano");

    if (ano) {
        ano.textContent = new Date().getFullYear();
    }

    // ANIMAÇÕES DE ENTRADA
    const elementos = document.querySelectorAll(
        ".section-heading, .sobre-imagem, .sobre-texto, .plano-card, .diferencial-card, .depoimento-card, .contato-conteudo"
    );

    elementos.forEach((elemento) => {
        elemento.classList.add("revelar");
    });

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver((entradas, observer) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    observer.unobserve(entrada.target);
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

});
