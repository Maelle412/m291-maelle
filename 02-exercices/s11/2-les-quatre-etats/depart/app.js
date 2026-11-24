const zone = document.querySelector("#resultat");
const boutons = document.querySelectorAll("[data-test]");

function chargement() {
  zone.setAttribute("aria-busy", "true");
  zone.innerHTML = '<p class="loading">Chargement des lieux…</p>';
}
function afficherListe(lieux) {
  zone.setAttribute("aria-busy", "false");
  zone.innerHTML = lieux.length ? `<div class="liste">${lieux.map(lieu => `<article><span class="badge ${lieu.ouvert ? "open" : "closed"}">${lieu.ouvert ? "Ouvert" : "Fermé"}</span><h3>${lieu.nom}</h3><p>${lieu.quartier} · ${lieu.resume}</p><small>${lieu.horaire}</small></article>`).join("")}</div>` : '<p class="empty">Aucun lieu à afficher.</p>';
}
function afficherErreur(message) {
  zone.setAttribute("aria-busy", "false");
  zone.innerHTML = `<p class="error">${message}</p>`;
}
async function lireSansControle(url) {
  const reponse = await fetch(url);
  return reponse.json();
}
async function lancer(type) {
  chargement();
  if (type === "slow") {
    await new Promise(resolve => setTimeout(resolve, 1800));
    try { afficherListe(await lireSansControle("data.json")); }
    catch (erreur) { console.error(erreur); afficherErreur("Impossible de charger les lieux."); }
    return;
  }
  if (type === "nocatch") {
    // Erreur volontairement non interceptée : le chargement reste visible.
    lireSansControle("data-absent.json").then(afficherListe);
    return;
  }
  if (type === "catch") {
    try { afficherListe(await lireSansControle("data-absent.json")); }
    catch (erreur) { console.error(erreur); afficherErreur("Une erreur est survenue pendant le chargement."); }
    return;
  }
  if (type === "ok") {
    try {
      const reponse = await fetch("data-absent.json");
      if (!reponse.ok) throw new Error(`La requête a échoué : HTTP ${reponse.status}`);
      afficherListe(await reponse.json());
    } catch (erreur) { console.error(erreur); afficherErreur(erreur.message); }
    return;
  }
  if (type === "broken") {
    try { afficherListe(await lireSansControle("casse.json")); }
    catch (erreur) { console.error(erreur); afficherErreur("Le fichier reçu ne contient pas un JSON valide."); }
    return;
  }
  if (type === "empty") {
    try { afficherListe(await lireSansControle("vide.json")); }
    catch (erreur) { console.error(erreur); afficherErreur("Impossible de lire les données."); }
  }
}

boutons.forEach(bouton => bouton.addEventListener("click", () => lancer(bouton.dataset.test)));
