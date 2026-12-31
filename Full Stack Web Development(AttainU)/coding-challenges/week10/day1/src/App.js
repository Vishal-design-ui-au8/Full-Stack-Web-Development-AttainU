import React, { Component } from 'react';
import { BrowserRouter, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './scenes/Home';
import About from './scenes/About';
import Contact from './scenes/Contact';

class App extends Component {
  render() {
    return (
      <BrowserRouter>
        <Header/>
        <Route path='/home'>
          <Home/>
        </Route>
        <Route path='/about'><About/></Route>
        <Route path='/contact'>
          <Contact/>
        </Route>
      </BrowserRouter>
    );
  }
}
export default App;
