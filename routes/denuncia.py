from flask import (
    Blueprint,
    request,
    redirect,
    url_for,
    flash
)

from flask_login import (
    login_required,
    current_user
)

from models import db
from models.denuncia import Denuncia
from models.hospital import Hospital


denuncia = Blueprint(
    "denuncia",
    __name__
)


@denuncia.route(
    "/denuncia/criar",
    methods=["POST"]
)
@login_required
def criar_denuncia():

    assunto = request.form.get("assunto")
    descricao = request.form.get("descricao")
    data_ocorrido = request.form.get("data_ocorrido")
    id_hospital = request.form.get("id_hospital")

    if not assunto or not descricao or not data_ocorrido:
        flash(
            "Preencha os campos obrigatórios.",
            "erro"
        )

        return redirect(url_for("main.index"))

    hospital = Hospital.query.get(id_hospital)

    if not hospital:

        flash(
            "Hospital não encontrado.",
            "erro"
        )

        return redirect(url_for("main.index"))

    nova_denuncia = Denuncia(
        assunto=assunto,
        descricao=descricao,
        data_ocorrido=data_ocorrido,
        id_usuario=current_user.id_usuario,
        id_hospital=hospital.id_hospital
    )

    db.session.add(nova_denuncia)
    db.session.commit()

    flash(
        "Denúncia registrada com sucesso!",
        "sucesso"
    )

    return redirect(url_for("main.index"))