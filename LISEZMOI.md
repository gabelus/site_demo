# Site vitrine TBF — Peintre en bâtiment à Rambouillet

Site statique (HTML, CSS, JavaScript, sans outil de compilation), construit d’après la maquette Claude Design « TBF – Site premium ».

## Fichiers

```
index.html      la page
css/style.css   la mise en forme et les animations
js/main.js      apparitions au défilement, cartes services → formulaire, envoi du formulaire
images/         la photo d’accueil et l’icône d’onglet (favicon.svg)
fonts/          la police Instrument Sans, hébergée avec le site (licence libre OFL, voir OFL.txt)
```

Pour le voir : double-cliquez sur `index.html`. Pour le mettre en ligne : envoyez tout le dossier chez un hébergeur de sites statiques (Netlify, GitHub Pages, OVH, o2switch…).

## Animations

Toutes discrètes, sur la même courbe de mouvement, et désactivées si le visiteur a demandé à réduire les animations sur son appareil.

- **À l’arrivée** : la photo se pose doucement, le titre monte ligne par ligne, puis le texte, les boutons et la carte d’avis apparaissent ; la bande verte du bas se « peint » de gauche à droite, comme un coup de pinceau.
- **Au défilement** : chaque bloc monte en fondu, les cartes l’une après l’autre ; dans la méthode, le filet de chaque étape se trace.
- **Au survol** (seulement sur ce qui est cliquable) : la flèche des boutons avance, les liens du menu se soulignent, les cartes de services se soulèvent. Un clic sur une carte de service ouvre le formulaire avec le type de travaux déjà choisi.

## Photo

`images/hero-rouleau.jpg` (rouleau de peinture sur un mur blanc) est une photo d’illustration Unsplash, d’Andrew Itaga (unsplash.com/photos/rMVjOX8nm2U). Remplacez-la par une photo de l’entreprise en gardant le même nom de fichier.

## Formulaire de devis

- **Sur Netlify** : il marche tel quel (Netlify Forms). Les demandes arrivent dans le tableau de bord Netlify, qui peut les renvoyer par e-mail.
- **Ailleurs** (GitHub Pages par exemple) : créez un formulaire gratuit sur formspree.io, puis ajoutez son adresse sur la balise `<form>` : `action="https://formspree.io/f/xxxxxxx"`.
- Tant que rien n’est branché, un message invite le visiteur à appeler le 01 30 46 35 46.

## À compléter

- Jours et horaires d’ouverture (la fiche Google indique seulement « ferme à 18 h »).
- Page « Mentions légales » (obligatoire : raison sociale, SIREN, hébergeur…). La mention est affichée en pied de page mais la page n’existe pas encore.
- Adresse définitive du site, à ajouter dans les balises `og:` une fois le nom de domaine choisi.
