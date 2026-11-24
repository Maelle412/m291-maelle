// Logique de recherche et formulaire réactif — ICT 291
// Ce script vient compléter app.js après la fonction de chargement initial.

let collectionLieux = [];

// Fonction appelée une fois les données reçues
function initialiserInteractions(lieux) {
  collectionLieux = lieux;

  const champRecherche = document.getElementById("recherche");
  const formulaire = document.getElementById("formulaire-ajout");
  const zoneVide = document.getElementById("recherche-vide");
  const zoneErreurs = document.getElementById("erreurs-formulaire");

  // 1. Recherche réactive en direct à la frappe (événement 'input')
  if (champRecherche) {
    champRecherche.addEventListener("input", function () {
      const motCle = champRecherche.value.toLowerCase().trim();
      const resultats = collectionLieux.filter(function (lieu) {
        return lieu.titre.toLowerCase().includes(motCle) ||
               lieu.commune.toLowerCase().includes(motCle);
      });

      afficherLieux(resultats);

      if (zoneVide) {
        zoneVide.hidden = resultats.length > 0;
      }
    });
  }

  // 2. Interception du formulaire avec preventDefault()
  if (formulaire) {
    formulaire.addEventListener("submit", function (event) {
      event.preventDefault();

      const nom = (document.getElementById("champ-nom")?.value || "").trim();
      const commune = (document.getElementById("champ-commune")?.value || "").trim();
      const erreurs = [];

      if (nom.length < 3) {
        erreurs.push("Le nom du lieu doit comporter au moins 3 caractères.");
      }
      if (commune.length < 2) {
        erreurs.push("Veuillez renseigner une commune valide en Suisse.");
      }

      if (erreurs.length > 0) {
        if (zoneErreurs) {
          zoneErreurs.textContent = erreurs.join(" ");
          zoneErreurs.hidden = false;
        }
        return;
      }

      // Ajout dynamique en mémoire vive
      const nouveauLieu = {
        id: collectionLieux.length + 1,
        titre: nom,
        commune: commune,
        description: "Lieu ajouté manuellement via le formulaire d'interface.",
        prixMoyen: 0,
        estOuvert: true,
        tags: ["récent"]
      };

      collectionLieux.unshift(nouveauLieu);
      afficherLieux(collectionLieux);

      formulaire.reset();
      if (zoneErreurs) zoneErreurs.hidden = true;
    });
  }
}
