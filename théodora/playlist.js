document.addEventListener("DOMContentLoaded", () => {
  const moodButtons = [...document.querySelectorAll(".mood-button")];
  const playlistTitle = document.querySelector("#playlist-title");
  const playlistDescription = document.querySelector("#playlist-description");
  const playlistCount = document.querySelector("#playlist-count");
  const playlistTracks = document.querySelector("#playlist-tracks");
  const catalog = document.querySelector("#music-catalog");
  const status = document.querySelector("#playlist-status");
  if (!playlistTracks || !catalog || !status) return;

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

    const searchTerm = encodeURIComponent(`${track.titre} ${track.artistes}`);
    const platformMenu = document.createElement("details");
    platformMenu.className = "track-platform-menu";

    const platformTrigger = document.createElement("summary");
    platformTrigger.className = "track-listen";
    platformTrigger.textContent = "Écouter sur";
    platformTrigger.setAttribute("aria-label", `Choisir une plateforme pour écouter ${track.titre}`);

    const platformOptions = document.createElement("div");
    platformOptions.className = "track-platform-options";
    const platforms = [
      { name: "Apple Music", href: track.lien },
      { name: "Deezer", href: `https://www.deezer.com/search/${searchTerm}` },
      { name: "Spotify", href: `https://open.spotify.com/search/${searchTerm}` }
    ];
    platforms.forEach((platform) => {
      const link = document.createElement("a");
      link.className = "track-platform-link";
      link.href = platform.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = platform.name;
      link.setAttribute("aria-label", `Rechercher ${track.titre} sur ${platform.name}`);
      platformOptions.append(link);
    });
    platformMenu.append(platformTrigger, platformOptions);
    details.append(platformMenu);

    item.append(number, cover, details);
    return item;
  };

  const renderPlaylist = (tracks, mood) => {
    const moodInfo = moods[mood];
    if (!moodInfo) return;

    playlistTitle.textContent = moodInfo.title;
    playlistDescription.textContent = moodInfo.description;
    playlistCount.textContent = `${tracks.length} titres`;
    playlistTracks.replaceChildren(...tracks.map((track, index) => createTrackCard(track, index, "track-row")));
    moodButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.mood === mood));
    });
  };

  const loadMusic = async () => {
    try {
      const response = await fetch("musiques.json");
      if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
      const tracks = await response.json();
      if (!Array.isArray(tracks)) throw new Error("Format du catalogue invalide");

      catalog.replaceChildren(...tracks.map((track, index) => createTrackCard(track, index, "track-card")));
      catalog.setAttribute("aria-busy", "false");
      moodButtons.forEach((button) => {
        button.disabled = false;
        button.addEventListener("click", () => {
          const moodTracks = tracks.filter((track) => track.moods.includes(button.dataset.mood));
          renderPlaylist(moodTracks, button.dataset.mood);
        });
      });

      const initialMood = moodButtons.find((button) => button.getAttribute("aria-pressed") === "true")?.dataset.mood;
      if (!initialMood) throw new Error("Aucune ambiance sélectionnée");
      renderPlaylist(tracks.filter((track) => track.moods.includes(initialMood)), initialMood);
      status.hidden = true;
    } catch (error) {
      console.error("Impossible de charger le catalogue musical :", error);
      status.textContent = "Les titres ne peuvent pas être chargés. Vérifie que musiques.json est publié à côté de cette page, puis réessaie.";
      status.setAttribute("role", "alert");
      catalog.setAttribute("aria-busy", "false");
    }
  };

  loadMusic();
});
