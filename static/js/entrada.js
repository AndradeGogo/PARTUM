/* =========================================================
   PARTUM - ENTRADA / MODAIS
========================================================= */


/* =========================================================
   ABRIR MODAL
========================================================= */

function abrirModal(idModal) {

    const modal = document.getElementById(idModal);

    if (!modal) {
        console.error(`Modal "${idModal}" não encontrado.`);
        return;
    }

    modal.classList.add("ativo");

    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

}


/* =========================================================
   FECHAR MODAL
========================================================= */

function fecharModal(idModal) {

    const modal = document.getElementById(idModal);

    if (!modal) {
        return;
    }

    modal.classList.remove("ativo");

    modal.setAttribute("aria-hidden", "true");

    const algumModalAberto = document.querySelector(".modal.ativo");

    if (!algumModalAberto) {
        document.body.classList.remove("modal-open");
    }

}


/* =========================================================
   TROCAR MODAL
========================================================= */

function trocarModal(modalAtual, novoModal) {

    fecharModal(modalAtual);

    setTimeout(() => {
        abrirModal(novoModal);
    }, 150);

}


/* =========================================================
   FECHAR CLICANDO FORA
========================================================= */

document.addEventListener("click", (event) => {

    if (event.target.classList.contains("modal")) {

        event.target.classList.remove("ativo");

        event.target.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

    }

});


/* =========================================================
   TECLA ESC
========================================================= */

document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") {
        return;
    }

    const modalAberto = document.querySelector(".modal.ativo");

    if (modalAberto) {
        fecharModal(modalAberto.id);
    }

});