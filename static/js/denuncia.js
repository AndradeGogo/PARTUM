/* =========================================================
   PARTUM - DENÚNCIA
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("formDenuncia");

    if (!formulario) {
        return;
    }


    formulario.addEventListener("submit", async (event) => {

        event.preventDefault();


        const cidade =
            document.getElementById("cidade").value.trim();

        const dataOcorrido =
            document.getElementById("dataOcorrido").value;

        const anestesia =
            document.getElementById("anestesia").value;

        const descricao =
            document.getElementById("descricao").value.trim();


        if (!cidade || !descricao) {

            mostrarMensagemDenuncia(
                "Preencha os campos obrigatórios.",
                "erro"
            );

            return;
        }


        const dados = {

            cidade: cidade,

            data_ocorrido: dataOcorrido,

            anestesia: anestesia,

            descricao: descricao

        };


        try {

            const resposta = await fetch("/denuncias", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(dados)

            });


            const resultado = await resposta.json();


            if (!resposta.ok) {

                mostrarMensagemDenuncia(
                    resultado.mensagem ||
                    "Não foi possível enviar o relato.",
                    "erro"
                );

                return;
            }


            mostrarMensagemDenuncia(
                resultado.mensagem ||
                "Relato enviado com sucesso!",
                "sucesso"
            );


            formulario.reset();


            setTimeout(() => {

                fecharModal("modalDenuncia");

            }, 1500);


        } catch (erro) {

            console.error("Erro ao enviar denúncia:", erro);

            mostrarMensagemDenuncia(
                "Não foi possível conectar ao servidor.",
                "erro"
            );

        }

    });

});


/* =========================================================
   MENSAGEM
========================================================= */

function mostrarMensagemDenuncia(texto, tipo) {

    const mensagem =
        document.getElementById("denunciaMensagem");

    if (!mensagem) {
        return;
    }

    mensagem.textContent = texto;

    mensagem.className = `form-mensagem ${tipo}`;

}