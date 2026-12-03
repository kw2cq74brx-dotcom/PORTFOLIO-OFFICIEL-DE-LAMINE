# Portfolio — Baye Lamine Gueye (BTS SIO SLAM)

Site multipage en HTML, CSS et JavaScript (fichiers séparés), construit avec Vite.
Animations : GSAP + ScrollTrigger, défilement fluide : Lenis, composants : Tailwind CSS + daisyUI.

## Lancer le projet

```bash
npm install
npm run dev       # serveur de développement → http://localhost:5173
npm run build     # version de production dans dist/
npm run preview   # tester la version de production
```

## Personnaliser

| Quoi | Où |
|---|---|
| Nom, e-mail, téléphone, WhatsApp, liens, années | `site.config.js` (valeurs injectées via `{{ cle }}`) |
| Photo de profil | `public/images/` puis `photo` dans `site.config.js` |
| CV | `public/docs/cv-baye-lamine-gueye.pdf` |
| Captures des projets | `public/images/projets/` (garder les mêmes noms ou modifier les `<img>`) |
| Textes des pages | les fichiers `.html` à la racine |
| En-tête / menu / pied de page | `partials/` (communs à toutes les pages) |
| Adresse du site, date de mise en ligne, image de partage, code Google Search Console | `site.config.js` (bloc « Référencement ») |

Les mentions « À COMPLÉTER » et « 20XX » signalent les informations à renseigner.

## Référencement (SEO)

Tout est automatique au build (`seo.plugin.js`) :

- **Chaque page** reçoit un lien canonique, les balises Open Graph / X (aperçu sur LinkedIn,
  WhatsApp…) construites à partir de son `<title>` et de sa meta description, et des données
  structurées JSON-LD (personne, site, page, fil d'Ariane) avec dates de création et de mise à jour.
- **`sitemap.xml`** liste les pages avec la date du dernier commit qui les modifie.
- **`robots.txt`** autorise tous les robots et indique le sitemap.
- **`404.html`** est servie par Vercel pour toute adresse inconnue (non indexée).
- **`vercel.json`** règle le cache navigateur (fichiers du build gardés un an, images une semaine).
- **Images** : chaque photo existe en AVIF (légère, redimensionnée) et en JPEG de secours,
  dans une balise `<picture>`. Pour remplacer une photo, remplacer les deux fichiers.
  ⚠️ L'AVIF doit avoir une largeur **et** une hauteur paires, sinon Chrome l'affiche vide :
  `sips -s format avif -s formatOptions 60 --resampleHeightWidth <h paire> <l paire> photo.jpg --out photo.avif`

Pour une nouvelle page : écrire un `<title>` et une meta description uniques, c'est tout.

Pour apparaître sur Google : dans [Google Search Console](https://search.google.com/search-console),
ajouter le site (préfixe d'URL), copier le code de la « balise HTML » dans `googleSiteVerification`,
déployer, valider, puis soumettre `sitemap.xml` dans le menu *Sitemaps*.

## Structure

```
*.html                  9 pages (accueil, à propos, formations, compétences,
                        expériences, projets, veille, synthèse, contact)
partials/               head, header (+ menu mobile), footer (+ bouton WhatsApp)
src/styles/             base · layout · components · pages
src/js/core/            défilement (Lenis), navigation, transition de page
src/js/components/      header, menu mobile, formulaire de contact
src/js/animations/      titres, images pixelisées, transitions en pixels,
                        boîtes flottantes, tableau de synthèse
```

## Crédits

Design et animations adaptés de [Atelier North](https://github.com/codrops/atelier-north)
de Kaisei Sadatoki pour Codrops — licence MIT.
Défilement en profondeur de la section Sources adapté de
[Atmospheric Depth Gallery](https://github.com/houmahani/codrops-depth-gallery)
de Houmahani Kane pour Codrops — licence MIT.
Carrousel de la section Mes lectures écrit d'après le principe de
[Infinite 3D Gradient Carousel](https://tympanus.net/codrops/2025/11/11/building-a-3d-infinite-carousel-with-reactive-background-gradients/)
de Clément Grellier pour Codrops.
Animations des textes au scroll adaptées de
[On-Scroll Typography Animations](https://github.com/codrops/OnScrollTypographyAnimations)
(Codrops) — licence MIT.
