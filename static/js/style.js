/* =========================================================
   PARTUM - JAVASCRIPT GERAL
========================================================= */


/* =========================================================
   CONTADORES
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contadores = document.querySelectorAll(".contador");

    contadores.forEach(contador => {

        const alvo = Number(contador.dataset.target);

        let atual = 0;

        const incremento = Math.max(1, Math.ceil(alvo / 80));

        const atualizar = () => {

            atual += incremento;

            if (atual >= alvo) {
                contador.textContent = alvo.toLocaleString("pt-BR");
                return;
            }

            contador.textContent = atual.toLocaleString("pt-BR");

            requestAnimationFrame(atualizar);
        };

        atualizar();

    });

});


/* =========================================================
   SCROLL PARA DIREITOS
========================================================= */

function scrollDireitos() {

    const secao = document.getElementById("direitos");

    if (!secao) {
        return;
    }

    secao.scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================================================
   INICIALIZAÇÃO DO LUCIDE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

});