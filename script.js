const APILINK = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=00252c0c7d101302d4de6531fb76a0f2&page=1';
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280';
const SEARCHAPI = 'https://api.themoviedb.org/3/search/movie?&api_key=00252c0c7d101302d4de6531fb76a0f2&query=';
const GENRE_API = 'https://api.themoviedb.org/3/genre/movie/list?api_key=00252c0c7d101302d4de6531fb76a0f2&language=en-US';

const form = document.getElementById('form');
const search = document.getElementById('search');
const main = document.getElementById('section');

let genreMap = {};

fetch(GENRE_API)
  .then(res => res.json())
  .then(data => {
    data.genres.forEach(g => {
      genreMap[g.id] = g.name;
    });
    getMovies(APILINK);
  });

function getMovies(url) {
  fetch(url)
    .then(res => res.json())
    .then(function (data) {
      main.innerHTML = '';
      if (data.results && data.results.length > 0) {
        data.results.forEach(movie => {
          const div_card = document.createElement('div');
          const img = document.createElement('img');
          const title = document.createElement('h3');
          const genre = document.createElement('p');
          const year = document.createElement('p');
          div_card.setAttribute('class', 'movie-card');
          img.setAttribute('class', 'img');
          title.setAttribute('class', 'h3');
          genre.setAttribute('class', 'p');
          year.setAttribute('class', 'p');

        title.innerHTML = `${movie.title}`;
        // Map genre IDs to names
        const genreNames = movie.genre_ids.map(id => genreMap[id]).filter(Boolean).join(', ');
        genre.innerHTML = `Genre: ${genreNames || 'N/A'}`;
        year.innerHTML = `Release Date: ${movie.release_date || 'N/A'}`;
        img.src = movie.poster_path ? IMG_PATH + movie.poster_path : 'https://via.placeholder.com/220x280?text=No+Image';

          div_card.appendChild(img);
          div_card.appendChild(title);
          div_card.appendChild(genre);
          div_card.appendChild(year);
          main.appendChild(div_card);
        });
      } else {
        // If no movies found, show popup overlay with message and back button
        showPopup('No movies found for your search.');
      }
    });
}

function showPopup(message) {
  // Remove any existing popup
  const oldPopup = document.getElementById('popup-overlay');
  if (oldPopup) oldPopup.remove();

  const overlay = document.createElement('div');
  overlay.id = 'popup-overlay';
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100vw';
  overlay.style.height = '100vh';
  overlay.style.background = 'rgba(0,0,0,0.7)';
  overlay.style.display = 'flex';
  overlay.style.flexDirection = 'column';
  overlay.style.justifyContent = 'center';
  overlay.style.alignItems = 'center';
  overlay.style.zIndex = '9999';

  const box = document.createElement('div');
  box.style.background = '#23255a';
  box.style.color = '#fff';
  box.style.padding = '2rem 2.5rem';
  box.style.borderRadius = '16px';
  box.style.textAlign = 'center';
  box.style.boxShadow = '0 4px 16px rgba(0,0,0,0.3)';

  const msg = document.createElement('p');
  msg.textContent = message;
  msg.style.fontSize = '1.2rem';
  msg.style.marginBottom = '1.5rem';

  const backBtn = document.createElement('button');
  backBtn.textContent = 'Back';
  backBtn.style.padding = '0.7rem 2rem';
  backBtn.style.fontSize = '1rem';
  backBtn.style.borderRadius = '24px';
  backBtn.style.border = 'none';
  backBtn.style.background = '#ffd700';
  backBtn.style.color = '#23255a';
  backBtn.style.fontWeight = 'bold';
  backBtn.style.cursor = 'pointer';
  backBtn.onclick = function() {
    overlay.remove();
    getMovies(APILINK);
  };

  box.appendChild(msg);
  box.appendChild(backBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
}


form.addEventListener('submit', (e) => {
  e.preventDefault();
  const searchTerm = search.value;
  if (searchTerm) {
    getMovies(SEARCHAPI + searchTerm);
    search.value = '';
  }
});