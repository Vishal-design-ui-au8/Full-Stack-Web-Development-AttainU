const action = {};

action.initCart = email => {
  return { type: "CART_INIT", payload: email };
};

action.addToCart = (email, product) => {
  product = { ...product, quantity: 1 };
  return { type: "ADD_TO_CART", payload: { email, product } };
};
export const { initCart, addToCart } = action;
