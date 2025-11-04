const container = document.querySelector("#article-container");
const showMoreBtn = document.createElement("button");
showMoreBtn.id = "show-more-btn";
showMoreBtn.textContent = "Afficher les autres articles";

let allArticles = [];
let showingAll = false;

// 🌙 Gestion du thème clair/sombre
const themeToggleBtn = document.querySelector("#theme-toggle");

// Appliquer le thème mémorisé au chargement
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggleBtn.textContent = "☀ Mode clair";
}

// Gérer le clic sur le bouton thème
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggleBtn.textContent = isDark ? "☀️ Mode clair" : "🌙 Mode sombre";
});

// Charger les articles JSON
fetch("article.json")
  .then(res => res.json())
  .then(data => {
    allArticles = data;
    renderArticles(4); // Affiche les 4 premiers
    container.after(showMoreBtn); // Insère le bouton après <main>
  });

// Fonction pour afficher les articles (4 ou tous)
function renderArticles(count) {
  container.innerHTML = ""; // Vide le contenu
  const toDisplay = showingAll ? allArticles : allArticles.slice(0, count);

  toDisplay.forEach(article => {
    const articleContainer = document.createElement("div");
    articleContainer.classList.add("article");

    articleContainer.innerHTML = `
      <h2>${article.title}</h2>
      <div class="meta">Par ${article.author} - ${article.date}</div>
      <div class="content-preview">
        ${article.content.map(p => `<p>${p}</p>`).join("")}
      </div>
      <button class="toggle-article-btn">Voir plus</button>
    `;

    container.appendChild(articleContainer);
  });
}

// Gère les clics sur les boutons
document.addEventListener("click", function (e) {
  // Voir plus / Voir moins par article
  if (e.target.classList.contains("toggle-article-btn")) {
    const articleEl = e.target.closest(".article");
    articleEl.classList.toggle("expanded");
    e.target.textContent = articleEl.classList.contains("expanded")
      ? "Voir moins"
      : "Voir plus";
  }

  // Afficher plus / moins d'articles
  if (e.target.id === "show-more-btn") {
    showingAll = !showingAll;
    renderArticles(4);
    showMoreBtn.textContent = showingAll
      ? "Afficher moins d'articles"
      : "Afficher les autres articles";
  }
});
