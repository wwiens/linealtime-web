# Lineal Time website

Marketing site for Lineal Time, the 8.8-inch day clock. Flask + Jinja, no build step.

## Run it

```sh
uv venv && uv pip install -r requirements.txt   # or: python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
.venv/bin/flask --app app run --debug
```

Open http://127.0.0.1:5000.

## Layout

- `app.py`: Flask app and routes.
- `content.py`: all page copy and data (faces, specs, gestures, privacy). Edit text here.
- `templates/`: `base.html` (head, nav, footer) and `index.html` (the page).
- `static/css/site.css`: styles; colour tokens match the clock UI.
- `static/js/site.js`: hero cross-fade/swipe, live "now" line and CTA bars. Optional; the page renders without it.
- `static/img/screens/`: 1920 × 480 renders from the clock (copied from `website-screens/`).

## Still to decide

Set this in `content.SITE` once known:

- `cta_text`: kit, finished clock or open-source build; price and availability.
- `repo_url`: the clock's code repository; shown as "View on GitHub" in the CTA and in the footer.

Source material: `clockline-website-brief.md` and the design mock `Lineal Time website - Lineal Time · Home.html`.
