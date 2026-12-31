import React from 'react';
import { tvShows } from '../../App';

class TvshowDetails extends React.Component {
  state = {
    showDetails: {}
  };

  async componentDidMount() {
    let data = await tvShows(this.props.match.params.tvID);
    this.setState({
      showDetails: { ...data }
    });
  }

  render() {
    const details = this.state.showDetails;
    return (
      <div className="container">
        {details ? (
          <div>
            <h1 className="display-3 text-center mb-5">{details.name}</h1>
            <div className="row">
              <div className="col-md-6">
                <img
                  src={`http://image.tmdb.org/t/p/w342${details.backdrop_path}`}
                  alt="..."
                />
              </div>
              <div className="col-md-6">
                <table className="table table-dark">
                  <tbody>
                    <tr>
                      <th scope="row">Last air date</th>
                      <td>{details.last_air_date}</td>
                    </tr>
                    <tr>
                      <th scope="row">No of seasons</th>
                      <td>{details.number_of_seasons}</td>
                    </tr>
                    <tr>
                      <th scope="row">No of episodes</th>
                      <td>{details.number_of_episodes}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    );
  }
}

export default TvshowDetails;
