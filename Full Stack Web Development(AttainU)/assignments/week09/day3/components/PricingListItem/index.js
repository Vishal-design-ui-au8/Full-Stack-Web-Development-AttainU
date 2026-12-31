import React, { Component } from 'react';
import styles from './PricingListItem.module.css';
import Button from './../Button';

function PricingListItem(props) {
    // if (prevsProps.price !== this.props.price) {

    // }
    return (
        <div className={styles['container']+' '+styles[props.bgcolor]}>
            <ul>
                <li>
                    <div>{props.name}</div>
                    <div>{props.price}</div>
                </li>
                <li>{props.feat1}</li>
                <li>{props.feat2}</li>
                <li>{props.feat3}</li>
            </ul>
            <Button color={props.color}/>
        </div>
    )
}

export default PricingListItem;