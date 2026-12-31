import React, { Component } from 'react';
class About extends Component {
  render() {
    return (
      <section class="container">
        <h2 class="text-center p-4 border-bottom">About Us</h2>
        <hr />
        <div class="row no-gutters justify-content-center my-3">
          <div class="col-5">
            <h5>CEO</h5>
            <h6>Divyam Goel</h6>
            <p>Cofounder & CEO<br />Ex-Google, Ex-Uber, IITB-CSE</p>
          </div>
          <div class="col-2">
            
          </div>
        </div>
        <div class="row no-gutters justify-content-center my-3">
          <div class="col-5">
            <h5>COO</h5>    
            <h6>Vaibhav Bajpal</h6>
            <p>Cofounder & COO<br />GeeksforGeeks - Founding Member</p>
          </div>
          <div class="col-2">
           
          </div>
        </div>
        <div class="row no-gutters justify-content-center my-3">
          <div class="col-5">
            <h5>Head of Business Development</h5>
            <h6>Pramod Kumar</h6>
            <p>Winsight, AimTheTarger, IITB - Chem</p>
          </div>
          <div class="col-2">
        
          </div>
        </div>
      </section>               
    )

  }
}
export default About;