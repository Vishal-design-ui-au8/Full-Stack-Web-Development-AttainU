import React, { Component } from 'react';
import styles from './SymbolGrid.module.scss';
import Button from './../Button';
import { connect } from 'react-redux';
import { setExpression, clear, setResult} from './../../redux/actions/index';

class SymbolGrid extends Component {
    state = {
        model: [
            {symbol: 'AC', color: '#646464', event: this.props.clearExpression},
            {symbol: '+/-', color: '#646464', event: this.props.togglePlusMinus},
            {symbol: '%', color: '#646464'},
            {symbol: '÷', color: '#646464', event: () => this.props.setExpression('/')},
            {symbol: '7', color: '#646464', event: () => this.props.setExpression('7')},
            {symbol: '8', color: '#646464', event: () => this.props.setExpression('8')},
            {symbol: '9', color: '#646464', event: () => this.props.setExpression('9')},
            {symbol: 'x', color: '#646464', event: () => this.props.setExpression('*')},
            {symbol: '4', color: '#646464', event: () => this.props.setExpression('4')},
            {symbol: '5', color: '#646464', event: () => this.props.setExpression('5')},
            {symbol: '6', color: '#646464', event: () => this.props.setExpression('6')},
            {symbol: '-', color: '#646464', event: () => this.props.setExpression('-')},
            {symbol: '1', color: '#646464', event: () => this.props.setExpression('1')},
            {symbol: '2', color: '#646464', event: () => this.props.setExpression('2')},
            {symbol: '3', color: '#646464', event: () => this.props.setExpression('3')},
            {symbol: '+', color: '#646464', event: () => this.props.setExpression('+')},
            {symbol: '0', color: '#646464', name:'0', event: () => this.props.setExpression('0')},
            {symbol: '.', color: '#646464', event: () => this.props.setExpression('.')},
            {symbol: '=', color: '#646464', event: () => this.props.eval(this.props.expression)}
        ]
    }
    render() {
        return (
            <section>
                {this.state.model.map((btn) => {
                    return <Button symbol={btn.symbol} color={btn.color} event={btn.event}
                    name={btn.name ? btn.name:null}/>
                })}
            </section>
        )
    }
}

const mapStateToProps = (state) => {
    //return props
    return {
        expression : state.expression
    }
}

const mapDispatchToProps = (dispatch) => {
    //return props
    // dispatch({type :'TYPE', payload: value})
    return {
        setExpression: (value) => dispatch(setExpression(value)),
        eval: (expression) => dispatch(setResult(expression)),
        clearExpression: () => dispatch(clear())
    }
}

export default connect(mapStateToProps,mapDispatchToProps)(SymbolGrid);