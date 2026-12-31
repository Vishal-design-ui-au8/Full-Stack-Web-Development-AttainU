import { combineReducers } from "redux";
import videoReducer from "./reducers/videoReducer";
import userReducer from "./reducers/userReducer";

const rootReducer = combineReducers({
  videoState: videoReducer,
  userState: userReducer
});

export default rootReducer;
