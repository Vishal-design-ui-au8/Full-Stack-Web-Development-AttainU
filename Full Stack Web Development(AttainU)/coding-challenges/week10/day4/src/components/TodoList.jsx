import React from "react";
import TodoListItem from "./TodoListItem";
import { connect } from "react-redux";
import TodoCreate from "./TodoCreate";

const TodoList = (props) => {
  console.log("All props", props);
  return (
    <>
      <TodoCreate />
      <ul>
        {props.todos.map((todo) => (
          <TodoListItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </>
  );
};

const mapStateToProps = (storeState) => {
  return {
    todos: storeState.todos,
  };
};

export default connect(mapStateToProps)(TodoList);
