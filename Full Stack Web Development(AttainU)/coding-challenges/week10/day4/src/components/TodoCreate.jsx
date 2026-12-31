import React, { Component } from "react";
import { createTodo } from "../redux/actions/todoAction";
import { connect } from "react-redux";

class TodoCreate extends Component {
  state = {
    content: "",
  };

  handleChange = (e) => {
    console.log(this.props);
    this.setState({ content: e.target.value });
  };
  handleSubmit = (e) => {
    e.preventDefault();
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          name="content"
          value={this.state.content}
          onChange={this.handleChange}
        />
      </form>
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    propsCreateTodo: function (todo) {
      const todoDisPatchObject = createTodo(todo);
      return dispatch(todoDisPatchObject);
    },
    // propsCreateTodo:todo=>dispatch(createTodo(todo))
  };
};
export default connect(null, mapDispatchToProps)(TodoCreate);
