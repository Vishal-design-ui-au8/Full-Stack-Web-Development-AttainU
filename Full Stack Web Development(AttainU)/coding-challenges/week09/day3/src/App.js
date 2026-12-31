import React, { Component } from 'react';
import './App.css';
import ReviewUser from './components/ReviewUser';

class App extends Component {
  state = {
    reviewData: [{
      name: 'John',
      email: 'john@email.com',
      review: 'As we have learned state and how to use it, Create a component called It takes a props called review which is an object containingm the following properties,',
      rating: 5,
      img: 'https://i.pravatar.cc/150?img=8'
    },{
      name: 'george',
      email: 'george@email.com',
      review: 'As we have learned state and how to use it, Create a component called It takes a props called review which is an object containingm the following properties,',
      rating: 5,
      img: 'https://i.pravatar.cc/150?img=6'
    },{
      name: 'smick',
      email: 'smick@email.com',
      review: 'As we have learned state and how to use it, Create a component called It takes a props called review which is an object containingm the following properties,',
      rating: 5,
      img: 'https://i.pravatar.cc/150?img=4'
    }]
  }
  render() {
    return (
      <section style={{display:'flex', width:'80%',margin:'auto', justifyContent: 'space-around'}}>
        {this.state.reviewData.map((data,index) => {
          return <ReviewUser key={index} data={data}/>
        })}
      </section>
    );
  }
}

export default App;