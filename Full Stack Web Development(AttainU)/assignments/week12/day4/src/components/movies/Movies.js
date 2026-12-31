import React, { useState, useEffect } from 'react';
import { getMovies, getMoreMovies, getSearchMovies } from '../../App';
import MovieCard from './MovieCard';
import Search from '../search.js';


const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(2);

  const loadMore = async () => {
    setPage(page + 1);
    let moreMovies = await getMoreMovies(page);
    setMovies([...movies, ...moreMovies]);
  };

  const search = async(searchValue) => {
    let searchMovies = await getSearchMovies(searchValue);
    setMovies([...searchMovies]);
  };


  useEffect(() => {
    async function fetchData() {
      let data = await getMovies();
      setMovies([...data]);
    }
    fetchData();
  }, []);

  

  return (
    <div>
      <h1 className="text-center display-3 text-danger mb-5">Movies</h1>

      <Search search={search} />

      <div className="container-fluid">
        <div className="row">
          {movies.length < 1 ? (
            <div className="spinner-border" role="status">
              <span className="sr-only">Loading...</span>
            </div>
          ) : (
            movies.map((movie, idx) => (
              <MovieCard
                poster={movie.poster_path}
                title={movie.title}
                id={movie.id}
                key={idx}
              />
            ))
          )}
        </div>
      </div>

      <div className="loadmore">
        <button className="btn btn-danger" onClick={loadMore}>
          Load More
        </button>
      </div>
    
    </div>
  );
};

export default Movies;
