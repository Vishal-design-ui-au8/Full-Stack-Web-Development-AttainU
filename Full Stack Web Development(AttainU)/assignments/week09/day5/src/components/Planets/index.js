import React, { Component } from "react";
import PlanetCard from "./../Planetcard";
import { connect } from "react-redux";

class Planets extends Component {
  render() {
    console.log(this.props);
    return (
      <section>
        {this.props.planets.map(planet => {
          return <PlanetCard planet={planet} />;
        })}
      </section>
    );
  }
}

const mapStateToProps = state => {
  return {
    planets: state.planets
  };
};

export default connect(mapStateToProps)(Planets);
