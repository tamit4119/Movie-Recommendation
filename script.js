function getGenres() {
  const baseUrl = "https://api.themoviedb.org/3/";
  const endPoint = "genre/movie/list";
  const apiKey = "1d0b6d476ca0452b53982b7d783743c7";
  const urlToFetch = baseUrl + endPoint + "?api_key=" + apiKey;

  const xhr = new XMLHttpRequest();
  xhr.open("GET", urlToFetch, true);
  xhr.responseType = "json";

  xhr.onreadystatechange = () => {
    if (xhr.readyState === 4 && xhr.status === 200) {
      const data = xhr.response;

      const genres = data.genres;
      const selectElement = document.getElementById("genres");

      genres.forEach((genre) => {
        const option = document.createElement("option");
        option.value = genre.id;
        option.textContent = genre.name;
        selectElement.appendChild(option);
      });
    }
  };
  xhr.send();
}

let currentMovies = [];

function getMovies() {
  const selectElement = document.getElementById("genres");
  const selectedGenre = selectElement.value;

  const baseUrl = "https://api.themoviedb.org/3/";
  const endPoint = "discover/movie";
  const apiKey = "1d0b6d476ca0452b53982b7d783743c7";
  const urlToFetch =
    baseUrl + endPoint + "?api_key=" + apiKey + "&with_genres=" + selectedGenre;

  const xhr = new XMLHttpRequest();
  xhr.open("GET", urlToFetch, true);
  xhr.responseType = "json";

  xhr.onreadystatechange = () => {
    if (xhr.readyState === 4 && xhr.status === 200) {
      currentMovies = xhr.response.results;
      getMovieDetails();
    }
  };

  xhr.send();
}

const playBtn = document.getElementById("playBtn");
playBtn.addEventListener("click", getMovies);

function getMovieDetails() {
  const randomIndex = Math.floor(Math.random() * currentMovies.length);
  const randomMovie = currentMovies[randomIndex];
  const movieId = randomMovie.id;

  const baseUrl = "https://api.themoviedb.org/3/";
  const apiKey = "1d0b6d476ca0452b53982b7d783743c7";
  const urlToFetch = baseUrl + "movie/" + movieId + "?api_key=" + apiKey;

  const xhr = new XMLHttpRequest();
  xhr.open("GET", urlToFetch, true);
  xhr.responseType = "json";

  xhr.onreadystatechange = () => {
    if (xhr.readyState === 4 && xhr.status === 200) {
      const movie = xhr.response;

      const posterDiv = document.getElementById("moviePoster");
      posterDiv.innerHTML = `<img id="moviePoster" src="https://image.tmdb.org/t/p/w500${movie.poster_path}" />`;

      const textDiv = document.getElementById("movieText");
      textDiv.innerHTML = `
        <h2 id="movieTitle">${movie.title}</h2>
        <p id="movieOverview">${movie.overview}</p>
      `;

      document.getElementById("likeOrDislikeBtns").hidden = false;
    }
  };

  xhr.send();
}

const likeBtn = document.getElementById("likeBtn");
likeBtn.addEventListener("click", getMovieDetails);

getGenres();
