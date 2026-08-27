/* =========================================================
   PARTUM - LOGIN
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("formLogin");

    if (!formulario) {
        return;
    }


    formulario.addEventListener("submit", async (event) => {

        event.preventDefault();


        const email = document.getElementById("loginEmail").value.trim();

        const senha = document.getElementById("loginSenha").value;


        const mensagem = document.getElementById("loginMensagem");


        mensagem.className = "form-mensagem";

        mensagem.textContent = "";


        if (!email || !senha) {

            mostrarMensagemLogin(
                "Preencha todos os campos.",
                "erro"
            );

            return;
        }


        try {

            const resposta = await fetch("/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    senha: senha
                })

            });


            const dados = await resposta.json();


            if (!resposta.ok) {

                mostrarMensagemLogin(
                    dados.mensagem || "E-mail ou senha inválidos.",
                    "erro"
                );

                return;
            }


            mostrarMensagemLogin(
                dados.mensagem || "Login realizado com sucesso!",
                "sucesso"
            );


            setTimeout(() => {

                window.location.href = dados.redirect || "/";

            }, 800);


        } catch (erro) {

            console.error("Erro no login:", erro);

            mostrarMensagemLogin(
                "Não foi possível conectar ao servidor.",
                "erro"
            );

        }

    });

});


/* =========================================================
   MENSAGEM
========================================================= */

function mostrarMensagemLogin(texto, tipo) {

    const mensagem = document.getElementById("loginMensagem");

    if (!mensagem) {
        return;
    }

    mensagem.textContent = texto;

    mensagem.className = `form-mensagem ${tipo}`;

}