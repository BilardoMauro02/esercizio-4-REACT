const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

const KEY = import.meta.env.VITE_API_KEY;

const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer ' + KEY
    }
};

export async function fetchPopularMovies(page = 1) {
    const response = await fetch(`${BASE_URL}/movie/popular?page=${page}`, options);
    if (!response.ok) throw new Error('Errore nel recupero dei film popolari');
    return response.json();
}

export async function fetchMovieDetails(id) {
    const response = await fetch(`${BASE_URL}/movie/${id}`, options);
    if (!response.ok) throw new Error(`Errore nel recupero dei dettagli per il film ${id}`);
    return response.json();
}

export function getImageUrl(path) {
    return path ? IMAGE_URL + path : 'https://via.placeholder.com/500x750?text=No+Image';
}

export async function getGeneri() {
    const response = await fetch(`${BASE_URL}/genre/movie/list?language=it-IT`, options);
    if (!response.ok) throw new Error(`Errore nel recupero dei generi`);
    const data = await response.json();
    return data.genres;
}

export async function loadMoviesByGenre(genreId) {
    const response = await fetch(`${BASE_URL}/discover/movie?with_genres=${genreId}&language=it-IT`, options);
    if (!response.ok) throw new Error(`Errore nel caricamento dei film per genere`);
    const data = await response.json();
    return (data.results);
}
