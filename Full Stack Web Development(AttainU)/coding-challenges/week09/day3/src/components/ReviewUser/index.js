import React from 'react';
import styles from './ReviewUser.module.scss'

function ReviewUser(props) {
    return (
        <div className={styles['review__container']}>
            <p>{props.data.review}</p>
            <div className={styles['review__user']}>
                <img src={props.data.img} />
                <div>
                    <h5>{props.data.name}</h5>
                    <p>{props.data.email}</p>
                    <div>{props.data.rating}</div>
                </div>
            </div>
        </div>
    )
}

export default ReviewUser;