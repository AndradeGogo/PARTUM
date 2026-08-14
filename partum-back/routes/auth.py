from flask import (
    Blueprint,
    request,
    redirect,
    url_for,
    flash
)

from flask_login import (
    login_user,
    logout_user
)

from models import db
from models.usuario import Usuario


auth = Blueprint(
    "auth",
    __name__
)


@auth.route("/cadastro", methods=["POST"])
def cadastro():

    nome = request.form.get("nome")
    email = request.form.get("email")
    senha = request.form.get("senha")

    if not nome or not email or not senha:
        flash(
            "Preencha todos os campos.",
            "erro"
        )

        return redirect(url_for("main.index"))

    usuario_existente = Usuario.query.filter_by(
        email=email
    ).first()

    if usuario_existente:

        flash(
            "Este e-mail já está cadastrado.",
            "erro"
        )

        return redirect(url_for("main.index"))

    novo_usuario = Usuario(
        nome_completo=nome,
        email=email
    )

    novo_usuario.set_senha(senha)

    db.session.add(novo_usuario)
    db.session.commit()

    flash(
        "Cadastro realizado com sucesso!",
        "sucesso"
    )

    return redirect(url_for("main.index"))


@auth.route("/login", methods=["POST"])
def login():

    email = request.form.get("email")
    senha = request.form.get("senha")

    usuario = Usuario.query.filter_by(
        email=email
    ).first()

    if usuario and usuario.verificar_senha(senha):

        login_user(usuario)

        flash(
            "Login realizado com sucesso!",
            "sucesso"
        )

        return redirect(url_for("main.index"))

    flash(
        "E-mail ou senha inválidos.",
        "erro"
    )

    return redirect(url_for("main.index"))


@auth.route("/logout")
def logout():

    logout_user()

    flash(
        "Você saiu da sua conta.",
        "sucesso"
    )

    return redirect(url_for("main.index"))