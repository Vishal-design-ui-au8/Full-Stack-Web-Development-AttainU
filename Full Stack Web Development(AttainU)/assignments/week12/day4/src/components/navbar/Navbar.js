import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="contianer-fluid bg-dark custom-nav">
      <div className="row">
        <div className="col-md-3 offset-md-3">
          <Link to="/movies">Movies</Link>
        </div>
        <div className="col-md-3 offset-md-3">
          <Link to="/tvshows">TV</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
