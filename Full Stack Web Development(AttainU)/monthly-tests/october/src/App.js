import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import './App.css';
import Nav from './components/Nav';
import TodoList from './components/TodoList';

function App() {
  return (
    <Router>
      <Nav name />
      <Switch>
         <Route exact path="/todo" component={TodoList} />
      </Switch>
    </Router>       
    
  );
}

export default App;
