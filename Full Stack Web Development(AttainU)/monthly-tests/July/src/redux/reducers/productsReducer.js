let initialState = {
  products: [
    { id: "1", name: "product01", price: 400 },
    { id: "2", name: "product02", price: 500 },
    { id: "3", name: "product03", price: 260 },
    { id: "4", name: "product04", price: 730 },
    { id: "5", name: "product05", price: 900 },
    { id: "6", name: "product06", price: 1200 },
    { id: "7", name: "product07", price: 1300 },
    { id: "8", name: "product08", price: 1250 }
  ]
};

const reducer = (state = initialState, action) => {
  let stateCopy = { ...state };
  switch (action.type) {
    default:
      return stateCopy;
  }
};

export default reducer;
