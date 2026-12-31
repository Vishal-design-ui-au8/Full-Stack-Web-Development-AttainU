import React, { useEffect, useState } from 'react';
import { movie } from '../../App';

const MovieDetails = props => {
  const [moviedetails, setMoviedetails] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await movie(props.match.params.movieID);
      setMoviedetails({ ...data });
    }
    fetchData();
  }, [props.match.params.movieID]);

  return (
    <div className="container">
      {moviedetails ? (
        <div>
          <h1 className="display-3 text-center mb-5">
            {moviedetails.original_title}
          </h1>
          <div className="row">
            <div className="col-md-6">
              <img
                src={`http://image.tmdb.org/t/p/w342${moviedetails.poster_path}`}
                alt="..."
              />
            </div>
            <div className="col-md-6">
              <table className="table table-dark">
                <tbody>
                  <tr>
                    <th scope="row">Budget $</th>
                    <td>$ {moviedetails.budget}</td>
                  </tr>
                  <tr>
                    <th scope="row">Release Date</th>
                    <td>{moviedetails.release_date}</td>
                  </tr>
                  <tr>
                    <th scope="row">Revenue $</th>
                    <td>$ {moviedetails.revenue}</td>
                  </tr>
                  <tr>
                    <th scope="row">Genre</th>
                    <td>
                      {moviedetails.genres.map(genre => (
                        <span key={genre.id}>{genre.name}, </span>
                      ))}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Runtime</th>
                    <td>{moviedetails.runtime} mins</td>
                  </tr>
                  <tr>
                    <th scope="row">Rating</th>
                    <td>{moviedetails.vote_average} / 10</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default MovieDetails;
