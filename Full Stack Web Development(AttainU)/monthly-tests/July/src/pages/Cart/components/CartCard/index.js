import React, { Component } from "react";
import styles from "./CartCard.module.scss";

class CartCard extends Component {
  render() {
    let { id, name, price, quantity } = this.props.product;
    return (
      <div className={styles["container"]}>
        <strong>
          Product code: <span>{id}</span>
        </strong>
        <strong>
          Name: <span>{name}</span>
        </strong>
        <strong>
          Price: <span>{price}</span>
        </strong>
        <div className={styles["btn__container"]}>
          <span>{quantity}</span>
          <button type="button" className="btn btn-dark">
            -
          </button>
          <button type="button" className="btn btn-dark">
            +
          </button>
        </div>
      </div>
    );
  }
}

export default CartCard;
