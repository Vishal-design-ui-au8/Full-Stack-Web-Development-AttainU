let initialState = {
  users: [],
  fullname: "",
  email: "",
  isAuthenticated: false
};

const reducer = (state = initialState, action) => {
  let stateCopy = { ...state };
  switch (action.type) {
    case "REGISTER":
      stateCopy.users = [...stateCopy.users, action.payload];
      console.log(stateCopy);
      return stateCopy;
    case "LOGIN":
      let { fullname, email, isAuthenticated } = action.payload;
      stateCopy.fullname = fullname;
      stateCopy.email = email;
      stateCopy.isAuthenticated = isAuthenticated;
      console.log(stateCopy);
      return stateCopy;
    default:
      return stateCopy;
  }
};

export default reducer;
