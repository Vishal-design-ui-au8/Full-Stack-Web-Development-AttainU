import React, { Component } from 'react';
import styles from './Option.module.css';

class Option extends Component {
    toggle() {
        this.props.option === 'annually' ? 
        this.props.sendOptionState('monthly') : this.props.sendOptionState('annually')
    }
    render() {
        return (
            <div className={styles['container']}>
                <span>Annually</span>
                <label className={styles['switch']}>
                    <input type="checkbox" onChange={()=>this.toggle()}/>
                    <span className={styles['slider']+' '+styles['round']}></span>
                </label>
                <span>Monthly</span>
            </div>
        )
    }
}

export default Option;