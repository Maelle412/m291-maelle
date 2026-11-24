const input = document.getElementById("recherche-input");
const listbox = document.getElementById("suggestions-list");
const villes = [
  "Aigle",
  "Bulle",
  "Château-d'Œx",
  "Fribourg",
  "Genève",
  "Grandson",
  "La Chaux-de-Fonds",
  "Lausanne",
  "Montreux",
  "Morges",
  "Neuchâtel",
  "Nyon",
  "Payerne",
  "Sion",
  "Vevey",
  "Yverdon-les-Bains"
];
let activeIndex = -1;

function debounce(fonction, delai) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fonction.apply(this, args), delai);
  };
}

function fermerSuggestions() {
  listbox.hidden = true;
  input.setAttribute("aria-expanded", "false");
  input.removeAttribute("aria-activedescendant");
  activeIndex = -1;
  listbox.replaceChildren();
}

function majFocusOption(options) {
  options.forEach((option, index) => {
    option.setAttribute("aria-selected", String(index === activeIndex));
  });

  const activeOption = options[activeIndex];
  if (activeOption) {
    input.setAttribute("aria-activedescendant", activeOption.id);
    activeOption.scrollIntoView({ block: "nearest" });
  } else {
    input.removeAttribute("aria-activedescendant");
  }
}

function afficherSuggestions(recherche) {
  const terme = recherche.trim().toLocaleLowerCase("fr-CH");
  if (!terme) {
    fermerSuggestions();
    return;
  }

  const resultats = villes.filter((ville) =>
    ville.toLocaleLowerCase("fr-CH").includes(terme)
  );
  listbox.replaceChildren();
  activeIndex = -1;
  input.removeAttribute("aria-activedescendant");

  resultats.forEach((ville, index) => {
    const option = document.createElement("li");
    option.id = `suggestion-${index}`;
    option.className = "suggestion-item";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "false");
    option.textContent = ville;
    option.addEventListener("mousedown", (event) => event.preventDefault());
    option.addEventListener("click", () => selectionnerOption(option));
    listbox.append(option);
  });

  listbox.hidden = resultats.length === 0;
  input.setAttribute("aria-expanded", String(resultats.length > 0));
}

function selectionnerOption(option) {
  input.value = option.textContent;
  fermerSuggestions();
  input.focus();
}

const rechercherAvecDebounce = debounce((recherche) => {
  afficherSuggestions(recherche);
}, 200);

input.addEventListener("input", () => {
  rechercherAvecDebounce(input.value);
});

input.addEventListener("keydown", (event) => {
  const options = listbox.querySelectorAll('[role="option"]');
  if (event.key === "Escape") {
    fermerSuggestions();
    return;
  }
  if (options.length === 0 || listbox.hidden) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeIndex = (activeIndex + 1) % options.length;
    majFocusOption(options);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    activeIndex = (activeIndex - 1 + options.length) % options.length;
    majFocusOption(options);
  } else if (event.key === "Enter" && activeIndex >= 0) {
    event.preventDefault();
    selectionnerOption(options[activeIndex]);
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest("#recherche-combobox")) {
    fermerSuggestions();
  }
});
