import React from 'react';
import styles from './Input.module.scss';
import { connect } from 'react-redux';

function Input(props) {
    return (
        <section className={styles['container']}>
            <div className={styles['res']}>{props.result}</div>
            <form>
                <input type='text' value={props.expression} readOnly placeholder='0'/>
            </form>
        </section>
    )
}

const mapStateToProps = (state) => {
    let {expression, result} = state
    return {
        expression, result
    }
}

export default connect(mapStateToProps)(Input);