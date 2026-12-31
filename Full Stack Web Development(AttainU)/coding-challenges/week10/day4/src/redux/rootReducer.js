import { CREATE_TODO } from "./actionTypes";
const intialState = {
  todos: [],
};

const reducer = (state = intialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case CREATE_TODO:
      return { ...state, todos: [...state.todos, payload] };
    default:
      return state;
  }
};

export default reducer;
