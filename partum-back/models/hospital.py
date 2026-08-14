from models import db


class Hospital(db.Model):

    __tablename__ = "hospital"

    id_hospital = db.Column(
        db.Integer,
        primary_key=True
    )

    nome = db.Column(
        db.String(150),
        nullable=False
    )

    cep = db.Column(
        db.String(9),
        nullable=False
    )

    tipo = db.Column(
        db.String(50),
        nullable=False
    )

    denuncias = db.relationship(
        "Denuncia",
        backref="hospital",
        lazy=True
    )