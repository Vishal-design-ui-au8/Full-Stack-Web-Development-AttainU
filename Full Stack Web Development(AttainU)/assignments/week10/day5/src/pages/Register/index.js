import React, { Component } from "react";
import styles from "./Register.module.scss";
import { Link } from "react-router-dom";
import { register } from "./../../redux/actions/authActions";
//import { initCart } from './../../redux/actions/cartActions';
import { connect } from "react-redux";

class Register extends Component {
  state = {
    fullname: "",
    email: "",
    password: ""
  };
  render() {
    return (
      <section className={styles["container"]}>
        <form
          onSubmit={e => {
            e.preventDefault();
            this.props.register(this.state);
          }}
        >
          <div className="form-group">
            <label htmlFor="name">Fulname</label>
            <input
              type="text"
              className="form-control"
              id="name"
              aria-describedby="emailHelp"
              onChange={e => this.setState({ fullname: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="exampleInputEmail1">Email address</label>
            <input
              type="email"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              onChange={e => this.setState({ email: e.target.value })}
            />
            <small id="emailHelp" className="form-text text-muted">
              We'll never share your email with anyone else.
            </small>
          </div>
          <div className="form-group">
            <label htmlFor="exampleInputPassword1">Password</label>
            <input
              type="password"
              className="form-control"
              id="exampleInputPassword1"
              autoComplete="on"
              onChange={e => this.setState({ password: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
          <Link to="/login">Existing user? Login now</Link>
        </form>
      </section>
    );
  }
}

const mapDispatchToProps = dispatch => {
  return {
    register: userDetails => dispatch(register(userDetails))
  };
};

export default connect(
  null,
  mapDispatchToProps
)(Register);
