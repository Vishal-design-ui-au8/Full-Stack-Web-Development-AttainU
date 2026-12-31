let initialState = {
  cart: []
};

const reducer = (state = initialState, action) => {
  let stateCopy = { ...state };
  switch (action.type) {
    case "CART_INIT":
      //register
      let cart = {
        email: action.payload,
        products: [],
        totalQuantity: 0,
        totalPrice: 0
      };
      stateCopy.cart = [...stateCopy.cart, cart];
      console.log(stateCopy);
      return stateCopy;
    case "ADD_TO_CART":
      let { email, product } = action.payload;
      let userCart = stateCopy.cart.find(
        userscart => userscart.email === email
      );
      userCart.products.push(product);
      userCart.totalQuantity = userCart.products.reduce((accum, curr) => {
        return accum + curr.quantity;
      }, 0);
      userCart.totalPrice = userCart.products.reduce((accum, curr) => {
        return accum + curr.price;
      }, 0);
      let temp = stateCopy.cart;
      let index = temp.findIndex(userCart => userCart.email === email);
      temp.splice(index, 1, userCart);
      stateCopy.cart = [...temp];
      console.log(stateCopy);
      return stateCopy;
    default:
      return stateCopy;
  }
};

export default reducer;
