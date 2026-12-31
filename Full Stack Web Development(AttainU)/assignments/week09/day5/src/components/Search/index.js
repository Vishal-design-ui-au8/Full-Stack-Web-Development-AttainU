import React, { Component } from "react";
import { connect } from "react-redux";
import { setPanetsOnSearch } from "./../../redux/actions/index";

class Search extends Component {
  state = {
    query: ""
  };
  render() {
    return (
      <section>
        <input
          type="text"
          className="form-control w-75 d-inline-block"
          placeholder="Search"
          onChange={e => this.setState({ query: e.target.value })}
        />
        <button
          type="button"
          className="btn btn-dark d-inline-block"
          onClick={() => this.props.setPlanetsOnquery(this.state.query)}
        >
          Search
        </button>
      </section>
    );
  }
}

const mapDispatchToProps = dispatch => {
  return {
    setPlanetsOnquery: query => dispatch(setPanetsOnSearch(query))
  };
};

export default connect(
  null,
  mapDispatchToProps
)(Search);
