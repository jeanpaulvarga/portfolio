const FALLBACK_DATA = {
  realisations: {
  "title": "Réalisations",
  "intro": "Une sélection simple de sites internet, d'outils d'automatisation et de projets IA conçus par Jean-Paul Varga, dont deux exemples de sites WordPress.",
  "items": [
    {
      "title": "Accompagnement des expatriés — Bruno Courtois (WordPress)",
      "category": "Site internet · WordPress",
      "summary": "Exemple de site WordPress éditorial consacré à l'accompagnement des expatriés et à la Gestalt-thérapie : structure claire, lecture apaisée et mise en valeur des parcours d'adaptation à l'étranger.",
      "image": "",
      "url": "https://bcourtois-gestalt-therapie.com/decouvrir-laccompagnement-des-expatries/"
    },
    {
      "title": "Gestalt-thérapie à Lille — Véronique Touzan (WordPress)",
      "category": "Site internet · WordPress",
      "summary": "Exemple de site WordPress sobre et lisible présentant la pratique de la Gestalt-thérapie, les articles thématiques et l'accès aux informations de consultation.",
      "image": "",
      "url": "https://gestalt-therapie-lille.fr/"
    },
    {
      "title": "Flux d'automatisation & tâches répétitives",
      "category": "Automatisation",
      "summary": "Conception d'outils d'automatisation simples et fiables pour fluidifier les échanges de données, réduire les saisies manuelles et gagner du temps au quotidien.",
      "image": "",
      "url": "#contact"
    },
    {
      "title": "Projets IA & assistants sur mesure",
      "category": "Intelligence artificielle",
      "summary": "Expérimentation et mise en place de solutions IA pratiques (assistants dédiés, recherche ou structuration d'informations, et prototypes de clone IA) au service de besoins concrets.",
      "image": "",
      "url": "#contact"
    }
  ]
},
  possibilites: {
  "title": "Possibilités",
  "intro": "Trois axes simples pour travailler ensemble autour du web, de l'automatisation et de l'intelligence artificielle.",
  "offers": [
    {
      "title": "Création & évolution de sites internet",
      "description": "Conception de sites clairs, rapides et faciles à faire vivre (dont des sites WordPress ou des sites statiques légers et maintenables).",
      "details": "Cadrage, structure, design sobre et autonomie d'édition"
    },
    {
      "title": "Outils d'automatisation",
      "description": "Mise en place de scripts et de workflows pour automatiser les tâches répétitives, synchroniser des informations et fiabiliser les processus.",
      "details": "Gain de temps, moins d'erreurs manuelles, intégration progressive"
    },
    {
      "title": "Projets IA & prototypes utiles",
      "description": "Accompagnement concret sur l'IA : assistants conversationnels, aides à la rédaction/organisation ou prototypes (comme un clone IA de présentation).",
      "details": "Approche pragmatique, transparente et adaptée à votre contexte"
    }
  ]
},
  bio: {
  "name": "Jean-Paul Varga",
  "role": "Sites internet · Automatisation · Projets IA",
  "intro": "Jean-Paul Varga conçoit des sites internet, des outils d'automatisation et des projets IA avec une approche claire, concrète et accessible.",
  "story": "Avec un parcours alliant architecture data, systèmes et projets numériques, Jean-Paul Varga aide les indépendants, professionnels et structures à bâtir des outils utiles : des sites internet lisibles (comme les exemples WordPress présentés ici), des automatisations qui allègent le quotidien et des projets IA pensés pour un usage réel.",
  "contact_email": "jeanpaul.varga@gmail.com",
  "location": "Métropole lilloise · À distance"
}
};

async function loadJson(path, fallback) {
  try {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) return fallback;
    return await response.json();
  } catch (_) {
    return fallback;
  }
}

function renderRealisations(data) {
  const titleEl = document.getElementById("realisations-title");
  const introEl = document.getElementById("realisations-intro");
  const listEl = document.getElementById("realisations-list");

  if (titleEl && data.title) titleEl.textContent = data.title;
  if (introEl && data.intro) introEl.textContent = data.intro;
  if (!listEl || !Array.isArray(data.items)) return;

  listEl.innerHTML = "";
  data.items.forEach((item) => {
    const article = document.createElement("article");
    article.className = "card";

    if (item.image) {
      const img = document.createElement("img");
      img.className = "card-image";
      img.src = item.image;
      img.alt = item.title || "Aperçu du projet";
      article.appendChild(img);
    }

    if (item.category) {
      const tag = document.createElement("span");
      tag.className = "card-tag";
      tag.textContent = item.category;
      article.appendChild(tag);
    }

    const h3 = document.createElement("h3");
    h3.textContent = item.title || "Projet";
    article.appendChild(h3);

    if (item.summary) {
      const p = document.createElement("p");
      p.textContent = item.summary;
      article.appendChild(p);
    }

    if (item.url) {
      const link = document.createElement("a");
      link.className = "card-link";
      link.href = item.url;
      if (item.url.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Voir le site →";
      } else {
        link.textContent = "En savoir plus →";
      }
      article.appendChild(link);
    }

    listEl.appendChild(article);
  });
}

function renderPossibilites(data) {
  const titleEl = document.getElementById("possibilites-title");
  const introEl = document.getElementById("possibilites-intro");
  const listEl = document.getElementById("possibilites-list");

  if (titleEl && data.title) titleEl.textContent = data.title;
  if (introEl && data.intro) introEl.textContent = data.intro;
  if (!listEl || !Array.isArray(data.offers)) return;

  listEl.innerHTML = "";
  data.offers.forEach((offer) => {
    const article = document.createElement("article");
    article.className = "card";

    const h3 = document.createElement("h3");
    h3.textContent = offer.title || "Offre";
    article.appendChild(h3);

    if (offer.description) {
      const p = document.createElement("p");
      p.textContent = offer.description;
      article.appendChild(p);
    }

    if (offer.details) {
      const meta = document.createElement("span");
      meta.className = "card-tag";
      meta.textContent = offer.details;
      article.appendChild(meta);
    }

    listEl.appendChild(article);
  });
}

function renderBio(data) {
  const titleEl = document.getElementById("bio-title");
  const introEl = document.getElementById("bio-intro");
  const storyEl = document.getElementById("bio-story");
  const locEl = document.getElementById("bio-location");
  const emailEl = document.getElementById("bio-email");

  if (titleEl && data.name) titleEl.textContent = `Bio — ${data.name}`;
  if (introEl && data.intro) introEl.textContent = data.intro;
  if (storyEl && data.story) storyEl.textContent = data.story;
  if (locEl && data.location) locEl.textContent = data.location;
  if (emailEl && data.contact_email) {
    emailEl.textContent = data.contact_email;
    emailEl.href = `mailto:${data.contact_email}`;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const [realisations, possibilites, bio] = await Promise.all([
    loadJson("content/realisations.json", FALLBACK_DATA.realisations),
    loadJson("content/possibilites.json", FALLBACK_DATA.possibilites),
    loadJson("content/bio.json", FALLBACK_DATA.bio)
  ]);

  renderRealisations(realisations);
  renderPossibilites(possibilites);
  renderBio(bio);
});
