import React from 'react';
import logo from './logo.svg';
import './App.css';
import { Component } from 'react'
import Title from './components/Title';
import Option from './components/Option';
import PricingList from './components/PricingList';

class App extends Component {
  state = {
    option : 'annually'
  }
  getOptionState(value) {
    this.setState({option: value})
  }
  componentDidUpdate(prevsProps,prevsState) {
    if (prevsProps !== this.props) {
      this.setState({})
    }
  }
  render() {
    return (
      <div className="App">
        <Title name='Our Pricing'/>
        <Option option={this.state.option} sendOptionState={(value) => this.getOptionState(value)}/>
        <PricingList option={this.state.option}/>
      </div>
    );
  }
  
}

export default App;
