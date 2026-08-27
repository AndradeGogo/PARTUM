from flask_login import UserMixin
from werkzeug.security import generate_password_hash, check_password_hash

from models import db


class Usuario(UserMixin, db.Model):

    __tablename__ = "usuario"

    id_usuario = db.Column(
        db.Integer,
        primary_key=True
    )

    nome_completo = db.Column(
        db.String(150),
        nullable=False
    )

    email = db.Column(
        db.String(120),
        unique=True,
        nullable=False
    )

    senha_usuario = db.Column(
        db.String(255),
        nullable=False
    )

    # Futuramente será utilizado para diferenciar
    # usuárias comuns de administradores.
    tipo_usuario = db.Column(
        db.String(20),
        default="usuario",
        nullable=False
    )

    denuncias = db.relationship(
        "Denuncia",
        backref="usuario",
        lazy=True
    )

    def set_senha(self, senha):
        """
        Gera um hash seguro para a senha.
        A senha original nunca é armazenada no banco.
        """

        self.senha_usuario = generate_password_hash(senha)

    def verificar_senha(self, senha):
        """
        Verifica se a senha informada corresponde
        ao hash armazenado.
        """

        return check_password_hash(
            self.senha_usuario,
            senha
        )

    def get_id(self):
        return str(self.id_usuario)

    @property
    def is_admin(self):
        return self.tipo_usuario == "admin"