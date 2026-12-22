# Tests du site Théodora

## 1. Plan de test

| # | Action | Résultat attendu | État |
|---|---|---|---|
| 1 | Ouvrir Actualités et Playlist avec le site servi par HTTP. | `data.json` est chargé et les cartes d’actualités et de musique apparaissent. | À exécuter |
| 2 | Modifier le titre d’une fiche dans une copie de `data.json`, puis recharger la page correspondante. | La carte affiche le titre modifié. | À exécuter |
| 3 | Choisir une ambiance, puis vérifier son icône, les plateformes et le bouton étoile d’un morceau. | L’icône correspond à l’ambiance; Apple Music, Deezer et Spotify sont visibles sans ouvrir de menu. L’étoile se remplit, le compteur change et le titre apparaît dans Mes favoris. | À exécuter |
| 4 | Chercher une expression qui ne correspond à aucune fiche. | Un message indique qu’aucun résultat n’a été trouvé. | À exécuter |
| 5 | Envoyer le formulaire avec un titre trop court, puis sans catégorie. | Les deux erreurs sont indiquées dans `#erreurs`, sans fenêtre `alert`. | À exécuter |
| 6 | Envoyer le formulaire avec un titre d’au moins deux caractères et une catégorie valide. | La fiche proposée apparaît et le formulaire est réinitialisé. | À exécuter |

## 2. Test croisé reçu en semaine 16

- Testeur·euse :
- Date :
- Problème ou remarque reçue :
- Résultat attendu :

À compléter avec le vrai retour du test croisé.

## 3. Corrections effectuées

Aucune correction issue d’un test croisé n’est consignée ici pour le moment. Ajouter chaque problème corrigé avec le lien vers le commit correspondant.

| Problème reçu | Correction effectuée | Commit |
|---|---|---|
| À compléter | À compléter | À compléter |

## 4. Nouveau test de la semaine 17

- Date :
- Test rejoué après correction :
- Résultat observé :

À compléter après avoir effectué le nouveau test.
