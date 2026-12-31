const action = {}

action.setExpression = (value) => {
    //return action object
    return {type: 'SET_EXPRESSION', payload: value}
}

action.setResult = (expression) => {
    let result = eval(expression)
    return {type: 'SET_RESULT', payload: result}
}

action.clear = () => {
    return {type: 'CLEAR'}
}

export const { setExpression, setResult, clear} = action;