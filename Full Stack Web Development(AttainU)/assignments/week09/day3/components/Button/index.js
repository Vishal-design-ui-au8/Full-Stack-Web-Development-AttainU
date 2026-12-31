import React from 'react';
import styles from './Button.module.css';

function Button(props) {
    return (
        <button type='button' className={styles['btn']+' '+styles[props.color]}>learn more</button>
    )
}

export default Button;