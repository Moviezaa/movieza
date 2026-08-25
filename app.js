const movies = [
  {
    title: "Movieza Original",
    year: "2026",
    type: "Movie",
    icon: "🎬"
  },
  {
    title: "The New Story",
    year: "2026",
    type: "Movie",
    icon: "🍿"
  },
  {
    title: "Dream World",
    year: "2025",
    type: "Movie",
    icon: "🌌"
  },
  {
    title: "Hidden Journey",
    year: "2025",
    type: "Movie",
    icon: "🗺️"
  }
];

const dramas = [
  {
    title: "Love Story",
    year: "2026",
    type: "Drama",
    icon: "❤️"
  },
  {
    title: "The Kingdom",
    year: "2025",
    type: "Drama",
    icon: "👑"
  },
  {
    title: "New Beginning",
    year: "2025",
    type: "Drama",
    icon: "🌅"
  },
  {
    title: "Secret Life",
    year: "2024",
    type: "Drama",
    icon: "🔐"
  }
];

function createCard(item) {
  return `
    <div class="movie">
      <div class="poster">${item.icon}</div>
      <div class="movie-info">
        <h3>${item.title}</h3>
        <p>${item.year} • ${item.type}</p>

        <div class="card-buttons">
          <button onclick="watch('${item.title}')">▶ Watch</button>
          <button onclick="addWatchlist('${item.title}')">♡</button>
        </div>
      </div>
    </div>
  `;
}

function render() {
  document.getElementById("movieGrid").innerHTML =
    movies.map(createCard).join("");

  document.getElementById("dramaGrid").innerHTML =
    dramas.map(createCard).join("");
}

function searchMovies() {
  const query = document
    .getElementById("searchInput")
    .value
    .trim();

  if (!query) {
    alert("Please enter a movie or drama name.");
    return;
  }

  alert(
    `Movieza Search:\n\n"${query}"\n\nReal movie/drama sources will be connected in the next version.`
  );
}

function aiSearch() {
  const query = prompt(
    "🤖 AI Search\n\nExample: Korean romantic Hindi dubbed drama"
  );

  if (!query) return;

  alert(
    `AI understood your request:\n\n${query}\n\nAuthorized content sources will be connected in the next version.`
  );
}

function watch(title) {
  alert(
    `${title}\n\nWatch functionality will be connected to authorized streaming sources.`
  );
}

function addWatchlist(title) {
  let list = JSON.parse(
    localStorage.getItem("movieza_watchlist") || "[]"
  );

  if (!list.includes(title)) {
    list.push(title);
    localStorage.setItem(
      "movieza_watchlist",
      JSON.stringify(list)
    );

    alert(`${title} added to your watchlist ❤️`);
    renderWatchlist();
  } else {
    alert("Already in your watchlist.");
  }
}

function renderWatchlist() {
  const box = document.getElementById("watchlistGrid");
  const list = JSON.parse(
    localStorage.getItem("movieza_watchlist") || "[]"
  );

  if (!list.length) {
    box.innerHTML =
      '<p class="empty">Your watchlist is empty.</p>';
    return;
  }

  box.innerHTML = list.map(title => `
    <div class="movie">
      <div class="poster">🎬</div>
      <div class="movie-info">
        <h3>${title}</h3>
        <div class="card-buttons">
          <button onclick="watch('${title}')">▶ Watch</button>
        </div>
      </div>
    </div>
  `).join("");
}

function createPlaylist() {
  const name = prompt("Enter playlist name:");

  if (!name) return;

  document.getElementById("playlistBox").innerHTML = `
    <h3>📋 ${name}</h3>
    <p style="margin-top:10px;">
      Your playlist has been created.
    </p>
  `;
}

function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

window.onclick = function(event) {
  const modal = document.getElementById("loginModal");

  if (event.target === modal) {
    closeLogin();
  }
};

render();
renderWatchlist();
