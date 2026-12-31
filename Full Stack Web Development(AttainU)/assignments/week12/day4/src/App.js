import axios from 'axios';
const API_KEY = '76185723bda30688044647742006134b';

async function getMovies() {
  let data = await axios.get(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
  );
  return data.data.results;
}

async function getMoreMovies(page) {
  let data = await axios.get(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`
  );
  return data.data.results;
}

async function movie(id) {
  let data = await axios.get(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
  );
  return data.data;
}

async function getSearchMovies(searchValue) {
  let data = await axios.get(
    `https://api.themoviedb.org/3/search/movie?query=${searchValue}&api_key=${API_KEY}`
  );
  return data.data.results;
}

//TV SHOWS
async function getTvShows() {
  let data = await axios.get(
    `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}&language=en-US&page=1`
  );
  return data.data.results;
}

async function getMoreTvShows(page) {
  let data = await axios.get(
    `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}&language=en-US&page=${page}`
  );
  return data.data.results;
}

async function tvShows(id) {
  let data = await axios.get(
    `https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}&language=en-US`
  );
  return data.data;
}

export { getMovies, getTvShows, getMoreMovies, getSearchMovies, movie, getMoreTvShows, tvShows };
