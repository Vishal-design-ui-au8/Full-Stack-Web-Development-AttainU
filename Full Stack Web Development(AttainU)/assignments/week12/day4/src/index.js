import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect
} from 'react-router-dom';

import Movies from './components/movies/Movies';
import Tvshows from './components/tvshows/Tvshows';
import MovieDetails from './components/movie-details/Movie-details';
import Navbar from './components/navbar/Navbar';
import TvshowDetails from './components/tvshow-details/Tvshow-details';

function Home() {
  return (
    <Router>
      <Navbar />
      <Switch>
        <Route exact path="/">
          <Redirect to="/movies" />
        </Route>
        <Route path="/movies" component={Movies} />
        <Route path="/tvshows" component={Tvshows} />
        <Route path="/movie/:movieID" component={MovieDetails} />
        <Route path="/tv/:tvID" component={TvshowDetails} />
      </Switch>
    </Router>
  );
}

ReactDOM.render(<Home />, document.getElementById('root'));
