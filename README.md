# Kiyan Rahmati — 3D Digital Card

Pure HTML / CSS / JS (no build step). Works on GitHub Pages as-is.

## Deploy
Repo -> Settings -> Pages -> Deploy from branch `main` / root.
Local test: `python -m http.server` then open http://localhost:8000
(double-clicking index.html will not work - the card loads JSON through AJAX.)

## Profiles
- `/` -> Kiyan Rahmati (`data/kiyan.json`)
- `/?p=name` -> `data/name.json` (copy `kiyan.json` to add a person)

## Edit
Profile text, phone, links, tech chips, "also works with", projects -> `data/*.json`
UI texts -> `lang/*.json` | Animated background -> `js/bg.js`

## Photo
Put `assets/img/kiyan.jpg` (square, 600x600+). A placeholder shows until then.
Empty link `"url":""` in `links` = icon hidden.
# kiyan-cart
# kiyan-cart
# kiyan-cart
# kiyan-cart
# kiyan-cart
