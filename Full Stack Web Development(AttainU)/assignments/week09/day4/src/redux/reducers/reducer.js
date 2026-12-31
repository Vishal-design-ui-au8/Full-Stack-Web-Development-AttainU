let initialState = {
  expression: '',
  result: ''
}
//action = {type: 'SET_EXPRESSION', payload: expression}
// return state, setState
const reducer = (state=initialState, action) => {
  let stateCopy = {...state}
  switch (action.type) {
      case 'SET_EXPRESSION':
          stateCopy.expression += action.payload;
          return stateCopy;
      case 'SET_RESULT':
          stateCopy.result = action.payload;
          stateCopy.expression = action.payload;
          return stateCopy;
      case 'CLEAR':
          stateCopy = {...stateCopy, expression: '', result: ''}
          return stateCopy;
      default:
          return stateCopy;
  }
}

export default reducer;