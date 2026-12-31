import React, { Component } from "react";
import styles from "./Login.module.scss";
import { Link, Redirect } from "react-router-dom";
import { connect } from "react-redux";
import { login } from "./../../redux/actions/authActions";

class Login extends Component {
  state = {
    email: "",
    password: ""
  };
  login(e) {
    e.preventDefault();
    this.props.login(this.state, this.props.users);
  }
  render() {
    return (
      <section className={styles["container"]}>
        {this.props.isAuthenticated ? <Redirect to="/" /> : ""}
        <form onSubmit={e => this.login(e)}>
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
          <Link to="/register">New user? Register now</Link>
        </form>
      </section>
    );
  }
}

const mapStateToProps = reducState => {
  let state = reducState.authReducer;
  return {
    users: state.users,
    isAuthenticated: state.isAuthenticated
  };
};

const mapDispatchToProps = dispatch => {
  return {
    login: (userCreds, userArray) => dispatch(login(userCreds, userArray))
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Login);
