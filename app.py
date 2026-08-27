from flask import Flask
from flask_login import LoginManager

from config import Config
from models import db

from models.usuario import Usuario

from routes.main import main
from routes.auth import auth
from routes.denuncia import denuncia


app = Flask(__name__)

# Carrega as configurações
app.config.from_object(Config)

# Inicializa o banco
db.init_app(app)


# -----------------------------------
# LOGIN
# -----------------------------------

login_manager = LoginManager()

login_manager.init_app(app)

login_manager.login_view = "main.index"


@login_manager.user_loader
def carregar_usuario(id_usuario):

    return Usuario.query.get(
        int(id_usuario)
    )


# -----------------------------------
# ROTAS
# -----------------------------------

app.register_blueprint(main)

app.register_blueprint(auth)

app.register_blueprint(denuncia)


# -----------------------------------
# EXECUÇÃO
# -----------------------------------

if __name__ == "__main__":

    with app.app_context():

        db.create_all()

    app.run(
        debug=True
    )