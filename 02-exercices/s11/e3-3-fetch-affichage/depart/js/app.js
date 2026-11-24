// Les quatre états de l'interface : chargement, succès, vide et erreur.
let tousLesLieux = [];

async function chargerLieux() {
  const conteneur = document.getElementById("liste-cartes");
  if (!conteneur) return;

  conteneur.setAttribute("aria-busy", "true");
  conteneur.innerHTML = "<p class='etat-chargement'>Chargement des données en cours...</p>";

  try {
    const reponse = await fetch("./data.json");
    if (!reponse.ok) throw new Error("Erreur réseau : code HTTP " + reponse.status);
    const donnees = await reponse.json();

    if (!Array.isArray(donnees) || donnees.length === 0) {
      conteneur.innerHTML = "<p class='etat-vide'>Aucun lieu enregistré pour le moment.</p>";
      return;
    }

    tousLesLieux = donnees;
    afficherLieux(tousLesLieux);
  } catch (erreur) {
    console.error("Détail technique :", erreur);
    conteneur.innerHTML = "<p class='etat-erreur' role='alert'>Impossible de charger les données. Vérifiez votre connexion puis réessayez.</p>";
  } finally {
    conteneur.setAttribute("aria-busy", "false");
  }
}

function afficherLieux(lieux) {
  const conteneur = document.getElementById("liste-cartes");
  if (!conteneur) return;

  if (lieux.length === 0) {
    conteneur.innerHTML = "<p class='etat-vide'>Aucun lieu ne correspond à votre recherche.</p>";
    return;
  }

  conteneur.innerHTML = lieux.map(function (item) {
    const ouvert = item.estOuvert
      ? "<span class='badge ouvert'>Ouvert</span>"
      : "<span class='badge ferme'>Fermé</span>";
    const prix = Number(item.prixMoyen);
    return `
      <article class="carte">
        <div class="carte-haut"><span class="point" aria-hidden="true"></span>${ouvert}</div>
        <h3>${echapper(item.titre)}</h3>
        <p class="commune">${echapper(item.commune)}</p>
        <p class="description">${echapper(item.description)}</p>
        <div class="meta"><span class="libelle-prix">Prix moyen</span><span class="prix">${Number.isFinite(prix) ? prix.toFixed(2) : "—"} CHF</span></div>
      </article>`;
  }).join("");
}

function echapper(valeur) {
  return String(valeur ?? "").replace(/[&<>"']/g, function (caractere) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[caractere];
  });
}

const champRecherche = document.getElementById("recherche");
champRecherche.addEventListener("input", function () {
  const motCle = champRecherche.value.toLowerCase().trim();
  const resultats = tousLesLieux.filter(function (lieu) {
    return lieu.titre.toLowerCase().includes(motCle) ||
      lieu.commune.toLowerCase().includes(motCle);
  });
  afficherLieux(resultats);
});

const formulaire = document.getElementById("form-contact");
formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.getElementById("champ-nom").value.trim();
  const message = document.getElementById("champ-message").value.trim();
  if (nom.length === 0 || message.length === 0) {
    return;
  }

  document.getElementById("confirmation").hidden = false;
});

chargerLieux();
