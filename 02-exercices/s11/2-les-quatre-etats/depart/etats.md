# Les quatre états de Phare

Ouvre `index.html` avec un serveur local (par exemple Live Server), puis lance chaque scénario. Pour le premier test, règle le réseau sur Fast 3G. Les messages de console exacts peuvent varier selon le navigateur.

| Test | Ce que montre la page | Ce que dit la console | Onglet Réseau : fichier et code |
| --- | --- | --- | --- |
| 1. `data.json`, réseau lent (3G) | Le chargement reste visible, puis les lieux apparaissent. | Aucune erreur attendue. | `data.json` — 200 |
| 2. `data-absent.json`, sans `.catch` | « Chargement des lieux… » reste affiché. | Rejet de promesse non intercepté; le détail dépend du navigateur (souvent erreur de parsing JSON après réponse 404). | `data-absent.json` — 404 |
| 3. `data-absent.json`, avec `.catch` | Un message d’erreur remplace le chargement. | Erreur interceptée et affichée par `console.error`. | `data-absent.json` — 404 |
| 4. `data-absent.json`, avec contrôle `reponse.ok` | Un message signale explicitement l’échec HTTP. | `Error: La requête a échoué : HTTP 404` (préfixe variable). | `data-absent.json` — 404 |
| 5. `casse.json` | Message indiquant que le JSON reçu est invalide. | `SyntaxError` de parsing JSON. | `casse.json` — 200 |
| 6. `vide.json`, avant le contrôle de la liste vide | La zone de résultats est vide après la fin du chargement. | Aucune erreur. | `vide.json` — 200 |

## Deux questions

1. **Dans quel test l’onglet Réseau dit-il `200` alors que la page échoue ? Pourquoi ?**

   Au test 5 : le serveur a bien transmis le fichier, donc la réponse HTTP vaut 200, mais son contenu n’est pas du JSON valide (virgule finale). `response.ok` ne vérifie que le statut HTTP; `response.json()` échoue au parsing.

2. **Au test 2, que devient le message « Chargement des lieux… » ? Qu’est-ce que la personne qui attend en conclut ?**

   Il reste affiché, car aucune gestion d’erreur ne remplace le contenu après le rejet de la promesse. La personne peut croire que le chargement continue ou que la page est bloquée.

> Les lignes ci-dessus décrivent le comportement attendu du laboratoire. Vérifie et ajuste le texte de la console selon le navigateur utilisé, comme demandé dans l’énoncé.
