from models import db


class Evidencia(db.Model):

    __tablename__ = "evidencia"

    id_evidencia = db.Column(
        db.Integer,
        primary_key=True
    )

    arquivo = db.Column(
        db.String(255),
        nullable=False
    )

    descricao = db.Column(
        db.Text,
        nullable=True
    )

    id_denuncia = db.Column(
        db.Integer,
        db.ForeignKey("denuncia.id_denuncia"),
        nullable=False
    )