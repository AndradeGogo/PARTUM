/* =========================================================
   PARTUM - CADASTRO
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("formCadastro");

    if (!formulario) {
        return;
    }


    formulario.addEventListener("submit", async (event) => {

        event.preventDefault();


        const email =
            document.getElementById("cadastroEmail").value.trim();

        const senha =
            document.getElementById("cadastroSenha").value;

        const confirmarSenha =
            document.getElementById("cadastroConfirmarSenha").value;


        limparValidacao();


        if (!email || !senha || !confirmarSenha) {

            mostrarMensagemCadastro(
                "Preencha todos os campos.",
                "erro"
            );

            return;
        }


        if (senha.length < 8) {

            marcarErro("cadastroSenha");

            mostrarMensagemCadastro(
                "A senha deve possuir pelo menos 8 caracteres.",
                "erro"
            );

            return;
        }


        if (senha !== confirmarSenha) {

            marcarErro("cadastroSenha");
            marcarErro("cadastroConfirmarSenha");

            mostrarMensagemCadastro(
                "As senhas não coincidem.",
                "erro"
            );

            return;
        }


        try {

            const resposta = await fetch("/cadastro", {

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

                mostrarMensagemCadastro(
                    dados.mensagem || "Não foi possível criar a conta.",
                    "erro"
                );

                return;
            }


            mostrarMensagemCadastro(
                dados.mensagem || "Conta criada com sucesso!",
                "sucesso"
            );


            formulario.reset();


            setTimeout(() => {

                trocarModal("modalCadastro", "modalLogin");

            }, 1200);


        } catch (erro) {

            console.error("Erro no cadastro:", erro);

            mostrarMensagemCadastro(
                "Não foi possível conectar ao servidor.",
                "erro"
            );

        }

    });

});


/* =========================================================
   MENSAGEM
========================================================= */

function mostrarMensagemCadastro(texto, tipo) {

    const mensagem =
        document.getElementById("cadastroMensagem");

    if (!mensagem) {
        return;
    }

    mensagem.textContent = texto;

    mensagem.className = `form-mensagem ${tipo}`;

}


/* =========================================================
   VALIDAÇÃO VISUAL
========================================================= */

function marcarErro(id) {

    const campo = document.getElementById(id);

    if (campo) {
        campo.classList.add("input-erro");
    }

}


function limparValidacao() {

    document
        .querySelectorAll("#formCadastro input")
        .forEach(campo => {

            campo.classList.remove("input-erro");
            campo.classList.remove("input-sucesso");

        });

}