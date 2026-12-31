import React from 'react';
import { Link } from 'react-router-dom';

export default props => (
  <div className="col-md-2 col-sm-6 mb-5">
    <div className="card">
      <img
        src={`http://image.tmdb.org/t/p/w342${props.poster}`}
        className="card-img-top"
        alt="..."
      />
      <p className="card-text text-center">{props.title}</p>
      <Link to={`/movie/${props.id}`}>More details...</Link>
    </div>
  </div>
);
