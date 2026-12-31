import React from "react";
//import logo from './logo.svg';
import "./App.css";
import { Component } from "react";
import { connect } from "react-redux";
import Search from "./components/Search";
import Planets from "./components/Planets";
import { setPlanetsOnMount } from "./redux/actions/index";

class App extends Component {
  state = {
    date: null
  };
  componentDidMount() {
    this.props.setPlanetsOnMount();
    let dateObj = new Date();
    let date =
      dateObj.getDate() / 10 < 1 ? "0" + dateObj.getDate() : dateObj.getDate();
    let month =
      dateObj.getMonth() / 10 < 1
        ? "0" + (dateObj.getMonth() + 1)
        : dateObj.getMonth() + 1;
    let year = dateObj.getFullYear();
    dateObj = year + "-" + month + "-" + date;
    this.setState({ date: dateObj });
  }
  render() {
    return (
      <section style={{ width: "80%", margin: "auto" }}>
        <input type="date" value={this.state.date} min={this.state.date} />
        <Search />
        <Planets />
      </section>
    );
  }
}

const mapDispatchToProps = dispatch => {
  return {
    setPlanetsOnMount: () => dispatch(setPlanetsOnMount())
  };
};

export default connect(
  null,
  mapDispatchToProps
)(App);
