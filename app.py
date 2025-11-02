from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

from flask import Flask, jsonify, render_template, request, send_from_directory


BASE_DIR = Path(__file__).resolve().parent
TEMPLATES_DIR = BASE_DIR / "templates"
STATIC_DIR = BASE_DIR / "static"
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)


def create_app() -> Flask:
    app = Flask(__name__, template_folder=str(TEMPLATES_DIR), static_folder=str(STATIC_DIR))
    app.config["TEMPLATES_AUTO_RELOAD"] = True

    @app.get("/")
    def index():
        return render_template("index.html")

    @app.post("/api/orders")
    def create_order():
        try:
            payload = request.get_json(force=True)
        except Exception:
            return jsonify({"ok": False, "error": "Invalid JSON"}), 400

        required_fields = ["name", "email", "phone", "qty", "item", "address"]
        missing = [f for f in required_fields if not payload.get(f)]
        if missing:
            return jsonify({"ok": False, "error": f"Missing fields: {', '.join(missing)}"}), 400

        order = {
            "id": datetime.utcnow().strftime("%Y%m%d%H%M%S%f"),
            "createdAt": datetime.utcnow().isoformat() + "Z",
            **{k: payload.get(k) for k in required_fields},
        }

        orders_file = DATA_DIR / "orders.json"
        if orders_file.exists():
            try:
                existing = json.loads(orders_file.read_text(encoding="utf-8"))
            except Exception:
                existing = []
        else:
            existing = []

        existing.append(order)
        orders_file.write_text(json.dumps(existing, indent=2), encoding="utf-8")

        return jsonify({"ok": True, "orderId": order["id"]})

    @app.get("/favicon.ico")
    def favicon():
        favicon_path = STATIC_DIR / "favicon.ico"
        if favicon_path.exists():
            return send_from_directory(str(STATIC_DIR), "favicon.ico", max_age=86400)
        return "", 204  # No content

    @app.get("/healthz")
    def healthz():
        return {"ok": True}

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(host="127.0.0.1", port=5000, debug=True)


