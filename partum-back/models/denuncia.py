from datetime import datetime

from models import db


class Denuncia(db.Model):

    __tablename__ = "denuncia"

    id_denuncia = db.Column(
        db.Integer,
        primary_key=True
    )

    assunto = db.Column(
        db.String(150),
        nullable=False
    )

    descricao = db.Column(
        db.Text,
        nullable=False
    )

    data_ocorrido = db.Column(
        db.Date,
        nullable=False
    )

    data_denuncia = db.Column(
        db.DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    status = db.Column(
        db.String(30),
        default="Recebida",
        nullable=False
    )

    nome_medico = db.Column(
        db.String(120),
        nullable=True
    )

    crm_medico = db.Column(
        db.String(20),
        nullable=True
    )

    id_usuario = db.Column(
        db.Integer,
        db.ForeignKey("usuario.id_usuario"),
        nullable=False
    )

    id_hospital = db.Column(
        db.Integer,
        db.ForeignKey("hospital.id_hospital"),
        nullable=False
    )

    evidencias = db.relationship(
        "Evidencia",
        backref="denuncia",
        lazy=True,
        cascade="all, delete-orphan"
    )