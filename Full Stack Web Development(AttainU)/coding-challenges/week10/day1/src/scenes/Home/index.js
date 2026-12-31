import React, { Component } from 'react';
class Home extends Component {
  render() {
    return (
      <>
        <section class="container">
          <div class="jumbotron text-center">
            <h1 class="display-4">Attainu your Dream</h1>
            <hr />
            <p class="lead">
              Your College Alternative to a Premium Software Engineering Career
            </p>
          </div>
        </section>
        <section class="row mx-5 text-center">
          <div class="col">
            <h5>Apply online</h5>
            <p>No coding background required We assess for Dedication</p>
          </div>
          <div class="col">
            <h5>Submit Documents</h5>
            <p>
              Submit all the documents required under the Income Share Agreement
            </p>
          </div>
          <div class="col">
            <h5>Become an Attainu Graduate</h5>
            <p>
              Be industry-ready with 7 months-long, full-time, live Online
              interactivecourse
            </p>
          </div>
          <div class="col">
            <h5>Get Hired</h5>
            <p>We help you get hired, at minimum annual CTC of INR 5 lacs</p>
          </div>
        </section>
      </>
    );
  }
}
export default Home;
