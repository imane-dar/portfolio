# Portfolio – Imane Darchi

## Arborescence
```
index.html  projets.html  apropos.html  contact.html
css/style.css        ← généré depuis scss/main.scss
scss/                ← _variables, _base, _boutons, _entete, _accueil, _projets, _galerie, _contact, _pied, main
js/main.js           ← seulement l'écho de rond des boutons
images/
  curseur-pixel.png  (32x32 max)   logo-rond.png   portrait.jpg   avatar.png
  projets/<id>/couverture.jpg, visuel-1.jpg, visuel-2.jpg, visuel-3.jpg   (+ video.mp4 pour motion-design)
  galerie/photo-1.jpg … photo-9.jpg
```
ids : elsass-viande, eveil-des-sens, averroes, the-spot, glow-and-logic, motion-design

## Compiler le SCSS
- VS Code : extension « Live Sass Compiler », sortie réglée sur `css/` (fichier `scss/main.scss` → `css/style.css`)
- ou en terminal : `npx sass scss/main.scss css/style.css --watch`

## Publier
Pousse tout le dossier (y compris `css/style.css`) sur GitHub, puis Settings → Pages → branche `main`, dossier `/root`.
