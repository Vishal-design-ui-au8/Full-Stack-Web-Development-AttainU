import React from 'react';
import './App.css';
import { Component } from 'react'
import Input from './calculator/Input';
import SymbolGrid from './calculator/SymbolGrid';
import { Provider } from 'react-redux';
import store from './redux/store/store';

class App extends Component {
  togglePlusMinus() {
    //console.log(this.state.result)
    if (this.state.result[0] === '-') {
      //console.log(this.state.result)
      let temp = this.state.result.slice(1)
      console.log(temp)
      this.setState({result: temp})
    }
  }
  render() {
    let container = {width: '50%', position: 'relative', left: '25%', top: '100px'};
    return (
      <Provider store={store}>
        <section style={container}>
          <Input/>
          <SymbolGrid togglePlusMinus={() => this.togglePlusMinus()}/>
        </section>
      </Provider>
    )
  }
  
}

export default App;
