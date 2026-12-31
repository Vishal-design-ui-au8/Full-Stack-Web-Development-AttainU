import { createStore, applyMiddleware } from "redux";
import rootReducer from "./rootReducer";
import { createTodo } from "./actions/todoAction";
import { composeWithDevTools } from "redux-devtools-extension";

const store = createStore(rootReducer, composeWithDevTools(applyMiddleware()));

store.subscribe(() => console.log(store.getState()));
const todo1 = createTodo({
  id: 1,
  content: "homework done",
  isCompleted: true,
});
const todo2 = createTodo({
  id: 1,
  content: "create todo",
  isCompleted: true,
});
store.dispatch(todo1);
store.dispatch(todo2);

console.log(store);

export default store;
