# Théodora — actualités et playlist

Site de découverte consacré aux actualités et à la musique de Théodora. Le projet utilise HTML, CSS et JavaScript.

## Adresse du site

[Ouvrir le site sur GitHub Pages](https://maelle412.github.io/m291-maelle/th%C3%A9odora/)

**État :** cette adresse renvoyait une erreur 404 lors de la dernière vérification. La publication GitHub Pages reste à activer ou à vérifier.

## Pages et données

- `index.html` : accueil.
- `actualites.html` et `article.html` : liste et détail des actualités.
- `playlist.html` : catalogue musical, six ambiances avec icônes SVG Lucide, liens de plateforme visibles et favoris avec étoile.
- `data.json` : données chargées par `fetch`. Il contient 4 fiches d’actualité et 63 titres musicaux, soit 67 éléments répartis dans les sections `actualites` et `musiques`.

Les cartes de la liste d’actualités et celles du catalogue musical sont créées depuis les données JSON. Les titres de la playlist restent des fiches musicales, pas des actualités. Les favoris sont gardés tant que la page reste ouverte; ils ne sont pas sauvegardés entre les visites.

## Écarts avec la maquette

- La page Actualités ajoute une recherche, des filtres par catégorie et un formulaire de proposition.
- La page Playlist ajoute le filtrage par ambiance et des liens vers des plateformes d’écoute.

## Micro-interactions

- Le bouton se déplace au survol et son ombre change. **Il dit :** « Cette action est interactive. »
- Les cartes se soulèvent au survol. **Il dit :** « Cette fiche peut être ouverte. »
- L’indicateur de chargement tourne pendant la récupération des données. **Il dit :** « Le contenu est en cours de chargement. »

## Responsive

La feuille de style prévoit des adaptations pour les petits écrans, dont une mise en page à une colonne sous 420 px. Le contrôle final à 390 px reste à effectuer.

## Icônes SVG

Les icônes des ambiances de la playlist sont des SVG Lucide intégrés dans `playlist.html` :

- [Cloud Rain](https://github.com/lucide-icons/lucide/blob/main/icons/cloud-rain.svg) — Sad / nostalgique
- [Party Popper](https://github.com/lucide-icons/lucide/blob/main/icons/party-popper.svg) — Soirée
- [Zap](https://github.com/lucide-icons/lucide/blob/main/icons/zap.svg) — Énergie
- [Crown](https://github.com/lucide-icons/lucide/blob/main/icons/crown.svg) — Confiance
- [Wind](https://github.com/lucide-icons/lucide/blob/main/icons/wind.svg) — Chill
- [Heart](https://github.com/lucide-icons/lucide/blob/main/icons/heart.svg) — Amour

Source : [Lucide Icons](https://lucide.dev/). Licence : [ISC](https://github.com/lucide-icons/lucide/blob/main/LICENSE).

Copyright (c) 2026 Lucide Icons and Contributors.

Permission to use, copy, modify, and/or distribute these icons for any purpose, with or without fee, is granted, provided that the copyright notice and this permission notice are included in copies. The icons are provided “AS IS”, without warranty.

L’étoile décorative de la page d’accueil est un SVG dessiné pour ce projet, sans source externe, sous licence **CC0 1.0**. Les icônes décoratives de la playlist portent `aria-hidden="true"`.

## Journal IA

1. **Prompt :** « tu peux faire un fichier jason pour deux page ou c'est impossible? »
   - **Correction manuelle / précision :** j’ai précisé qu’il fallait fusionner les deux fichiers JSON existants.
2. **Prompt :** « est ce que mon projet coresspond au attentes »
   - **Correction manuelle / précision :** j’ai fourni la grille d’évaluation à appliquer, avec le seuil de 30 fiches.
3. **Prompt :** « tu peux ajouter se qui manque ? »
   - **Correction manuelle / précision :** j’ai précisé de ne pas inventer d’actualités et que les titres de la playlist comptent comme fiches.

## À terminer

- Activer ou vérifier GitHub Pages et tester le site en navigation privée.
- Vérifier l’affichage réel à 390 px.
- Garder des messages de commit descriptifs pour les prochaines modifications ; l’historique passé ne peut pas être reconstitué honnêtement.
- Compléter `TESTS.md` et le dossier `release/` selon le cahier des charges du cours.
