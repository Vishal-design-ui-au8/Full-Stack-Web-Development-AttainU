import React from 'react';
import styles from './Button.module.scss';

function Button(props) {
    return (
        <button type='button' name={props.name} onClick={props.event}
        style={{backgroundColor: props.color}}
        >{props.symbol}</button>
    )
}

export default Button;