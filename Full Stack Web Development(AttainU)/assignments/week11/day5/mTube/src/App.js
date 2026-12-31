import React from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import VideoDetail from "./pages/VideoDetail";
import HomePage from "./pages/HomePage";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Switch>
        <Route
          exact
          path="/"
          render={routeProps => <HomePage {...routeProps} />}
        />
        <Route exact path="/login" component={LoginPage} />
        <Route exact path="/videos/:videoId" component={VideoDetail} />
        <Redirect to="/" />
      </Switch>
    </div>
  );
}
export default App;
