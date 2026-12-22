document.addEventListener("DOMContentLoaded", () => {
  const moodButtons = [...document.querySelectorAll(".mood-button")];
  const playlistTitle = document.querySelector("#playlist-title");
  const playlistDescription = document.querySelector("#playlist-description");
  const playlistCount = document.querySelector("#playlist-count");
  const playlistTracks = document.querySelector("#playlist-tracks");
  const catalog = document.querySelector("#music-catalog");
  const status = document.querySelector("#playlist-status");
  const favoritesToggle = document.querySelector("#favorites-toggle");
  if (!playlistTracks || !catalog || !status) return;

  const favorites = new Set();
  let allTracks = [];
  let activeMood = "";
  let showingFavorites = false;

  const moods = {
    sad: {
      title: "Playlist sad / nostalgique",
      description: "Pour les moments doux-amers."
    },
    soiree: {
      title: "Playlist soirée",
      description: "Des titres pour faire monter l'ambiance."
    },
    energie: {
      title: "Playlist énergie",
      description: "Des morceaux pour passer à l'action."
    },
    confiance: {
      title: "Playlist confiance",
      description: "Pour prendre toute la place."
    },
    chill: {
      title: "Playlist chill",
      description: "Pour ralentir le tempo."
    },
    amour: {
      title: "Playlist amour",
      description: "Pour les papillons dans le ventre."
    }
  };

  const trackKey = (track) => track.lien || `${track.titre}::${track.artistes}::${track.album}`;

  const updateFavoriteButton = (button, track) => {
    const isFavorite = favorites.has(trackKey(track));
    button.classList.toggle("is-favorite", isFavorite);
    button.setAttribute("aria-pressed", String(isFavorite));
    button.setAttribute("aria-label", isFavorite
      ? `Retirer ${track.titre} des favoris`
      : `Ajouter ${track.titre} aux favoris`);
    button.textContent = isFavorite ? "★" : "☆";
  };

  const updateFavoriteButtons = (key) => {
    document.querySelectorAll(".track-favorite").forEach((button) => {
      if (button.dataset.trackKey === key) {
        const track = allTracks.find((item) => trackKey(item) === key);
        if (track) updateFavoriteButton(button, track);
      }
    });
    if (favoritesToggle) favoritesToggle.textContent = `Mes favoris (${favorites.size})`;
  };

  const createFavoriteButton = (track) => {
    const button = document.createElement("button");
    button.className = "track-favorite";
    button.type = "button";
    button.dataset.trackKey = trackKey(track);
    updateFavoriteButton(button, track);
    button.addEventListener("click", () => {
      const key = trackKey(track);
      if (favorites.has(key)) {
        favorites.delete(key);
      } else {
        favorites.add(key);
      }
      updateFavoriteButtons(key);
      if (showingFavorites) renderPlaylist();
    });
    return button;
  };

  const createPlatformLinks = (track) => {
    const searchTerm = encodeURIComponent(`${track.titre} ${track.artistes}`);
    const platforms = [
      { name: "Apple Music", href: track.lien || `https://music.apple.com/search?term=${searchTerm}` },
      { name: "Deezer", href: `https://www.deezer.com/search/${searchTerm}` },
      { name: "Spotify", href: `https://open.spotify.com/search/${searchTerm}` }
    ];
    const links = document.createElement("div");
    links.className = "track-platform-options";
    platforms.forEach((platform) => {
      const link = document.createElement("a");
      link.className = "track-platform-link";
      link.href = platform.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = platform.name;
      link.setAttribute("aria-label", `Rechercher ${track.titre} sur ${platform.name}`);
      links.append(link);
    });
    return links;
  };

  const createTrackCard = (track, index, className) => {
    const item = document.createElement(className === "track-row" ? "li" : "article");
    item.className = className;

    const number = document.createElement("span");
    number.className = "track-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const cover = track.image
      ? document.createElement("img")
      : document.createElement("span");
    cover.className = track.image ? "track-cover" : "track-cover-placeholder";
    if (track.image) {
      cover.src = track.image;
      cover.alt = "";
      cover.loading = "lazy";
    } else {
      cover.textContent = "Image à fournir";
      cover.setAttribute("aria-label", "Image à fournir");
    }

    const details = document.createElement("div");
    details.className = "track-details";
    const title = document.createElement("span");
    title.className = "track-title";
    title.textContent = track.titre;
    const metadata = document.createElement("span");
    metadata.className = "track-metadata";
    metadata.textContent = `${track.artistes} · ${track.album}`;
    details.append(title, metadata);

    item.append(number, cover, details, createPlatformLinks(track), createFavoriteButton(track));
    return item;
  };

  const renderPlaylist = () => {
    const moodInfo = moods[activeMood];
    if (!moodInfo) return;

    const selectedTracks = showingFavorites
      ? allTracks.filter((track) => favorites.has(trackKey(track)))
      : allTracks.filter((track) => track.moods.includes(activeMood));
    playlistTitle.textContent = showingFavorites ? "Mes favoris" : moodInfo.title;
    playlistDescription.textContent = showingFavorites
      ? "Les titres que tu as ajoutés à tes favoris."
      : moodInfo.description;
    playlistCount.textContent = `${selectedTracks.length} ${selectedTracks.length === 1 ? "titre" : "titres"}`;
    if (selectedTracks.length === 0 && showingFavorites) {
      const emptyState = document.createElement("li");
      emptyState.className = "favorites-empty";
      emptyState.textContent = "Aucun favori pour le moment. Ajoute des titres avec l’étoile.";
      playlistTracks.replaceChildren(emptyState);
    } else {
      playlistTracks.replaceChildren(...selectedTracks.map((track, index) => createTrackCard(track, index, "track-row")));
    }

    moodButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(!showingFavorites && button.dataset.mood === activeMood));
    });
    if (favoritesToggle) favoritesToggle.setAttribute("aria-pressed", String(showingFavorites));
  };

  const loadMusic = async () => {
    try {
      const response = await fetch("data.json");
      if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data.musiques)) throw new Error("Format du catalogue invalide");
      allTracks = data.musiques;

      catalog.replaceChildren(...allTracks.map((track, index) => createTrackCard(track, index, "track-card")));
      catalog.setAttribute("aria-busy", "false");
      const initialMood = moodButtons.find((button) => button.getAttribute("aria-pressed") === "true")?.dataset.mood;
      if (!initialMood) throw new Error("Aucune ambiance sélectionnée");
      activeMood = initialMood;
      moodButtons.forEach((button) => {
        button.disabled = false;
        button.addEventListener("click", () => {
          activeMood = button.dataset.mood;
          showingFavorites = false;
          renderPlaylist();
        });
      });
      if (favoritesToggle) {
        favoritesToggle.addEventListener("click", () => {
          showingFavorites = !showingFavorites;
          renderPlaylist();
        });
        favoritesToggle.textContent = `Mes favoris (${favorites.size})`;
      }
      renderPlaylist();
      status.hidden = true;
    } catch (error) {
      console.error("Impossible de charger le catalogue musical :", error);
      status.textContent = "Les titres ne peuvent pas être chargés. Vérifie que data.json est publié à côté de cette page, puis réessaie.";
      status.setAttribute("role", "alert");
      catalog.setAttribute("aria-busy", "false");
    }
  };

  loadMusic();
});
