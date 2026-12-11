"""Lineal Time website.

Run locally:
    .venv/bin/flask --app app run --debug

In production (Railway) gunicorn serves it; see railway.json.
"""

import os

from flask import Flask, render_template

import content

app = Flask(__name__)


@app.context_processor
def inject_site():
    return {"site": content.SITE, "nav": content.NAV}


@app.route("/")
def home():
    return render_template(
        "index.html",
        faces=content.FACES,
        hero_faces=content.FACES[: content.HERO_FACE_COUNT],
        calendar_steps=content.CALENDAR_STEPS,
        gestures=content.GESTURES,
        privacy=content.PRIVACY,
        specs=content.SPECS,
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=False)
