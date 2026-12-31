import { combineReducers } from "redux";
import authReducer from "./authReducer";
import productsReducer from "./productsReducer";
import cartReducer from "./cartReducer";

const rootReducer = combineReducers({
  authReducer,
  productsReducer,
  cartReducer
});

export default rootReducer;
