from flask import Flask
from flask_cors import CORS
from .routes.extractor import extractor_bp


def create_app():
    app = Flask(__name__)
    app.config["MAX_CONTENT_LENGTH"] = 20 * 1024 * 1024  # 20 MB

    CORS(app, origins=["http://localhost:3000"])

    app.register_blueprint(extractor_bp, url_prefix="/api")

    return app
