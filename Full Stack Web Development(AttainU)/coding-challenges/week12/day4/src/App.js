import React from "react";
class RegisterForm extends React.Component {
  constructor(props) {
    super(props);
    this.nameRef = React.createRef();
    this.emailRef = React.createRef();
  }

  handleSubmit = event => {
    event.preventDefault();
    const inputElement = this.nameRef.current;
    const emailElement = this.emailRef.current;
    const numberElement = this.numberRef.current;
    console.log(inputElement.value, emailElement.value, numberElement.value);
  };

  componentDidUpdate() {
    console.log("Hi there");
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input type="text" name="name" ref={this.nameRef} />
        <input type="email" name="email" ref={this.emailRef} />
        <input type="number" ref={this.numberRef} />
        <input type="submit" value="Register" />
      </form>
    );
  }
}

//App component

const App = () => (
  <div className="App">
    <RegisterForm />
  </div>
);

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.querySelector("#root")
);
