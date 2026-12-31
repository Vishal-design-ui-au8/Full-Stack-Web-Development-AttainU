import React from 'react';
import { getTvShows, getMoreTvShows } from '../../App';
import TvCard from './TvCard';

class Tvshows extends React.Component {
  state = {
    tv: []
  };

  async componentDidMount() {
    let data = await getTvShows();
    this.setState({
      tv: [...data]
    });
  }

  loadMore = async () => {
    let data = await getMoreTvShows();
    this.setState({
      tv: [...this.state.tv, ...data]
    });
  };

  render() {
    return (
      <div>
        <h1 className="text-center display-3 text-danger mb-5">TV Shows</h1>

        <div className="container-fluid">
          <div className="row">
            {this.state.tv.length > 0
              ? this.state.tv.map((tv, idx) => (
                  <TvCard
                    title={tv.title}
                    key={idx}
                    poster={tv.poster_path}
                    id={tv.id}
                  />
                ))
              : null}
          </div>
        </div>

        <button className="btn btn-danger mb-5" onClick={this.loadMore}>
          Load More
        </button>
      </div>
    );
  }
}

export default Tvshows;
