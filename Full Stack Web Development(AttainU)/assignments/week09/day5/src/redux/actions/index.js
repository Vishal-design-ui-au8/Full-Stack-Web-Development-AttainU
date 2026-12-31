import axios from "axios";
const action = {};

action.setPlanetsOnMount = () => {
  //return action object
  // if async return function
  return dispatch => {
    axios
      .get("https://corsanywhere.herokuapp.com/https://swapi.dev/api/planets")
      .then(res => {
        return res.data.results;
      })
      .then(results => {
        dispatch({ type: "SET_PLANETS", payload: results });
      });
  };
};

action.setPanetsOnSearch = query => {
  return dispatch => {
    axios
      .get(
        `https://corsanywhere.herokuapp.com/https://swapi.dev/api/planets?search=${query}`
      )
      .then(res => {
        return res.data.results;
      })
      .then(results => {
        dispatch({ type: "SET_PLANETS", payload: results });
      });
  };
};

export const { setPanetsOnSearch, setPlanetsOnMount } = action;
