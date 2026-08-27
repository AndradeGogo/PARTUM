import os

class Config:
    SECRET_KEY = os.environ.get(
        "SECRET_KEY",
        "chave-temporaria-partum"
    )

    SQLALCHEMY_DATABASE_URI = os.environ.get(
        "DATABASE_URL",
        "mysql+pymysql://root:SUA_SENHA@localhost/partum"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    MAX_CONTENT_LENGTH = 16 * 1024 * 1024

    UPLOAD_FOLDER = os.path.join(
        os.path.dirname(os.path.abspath(__file__)),
        "static",
        "uploads",
        "evidencias"
    )