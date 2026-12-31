import React, { Component } from "react";
import { connect } from "react-redux";
import styles from "./ProductCard.module.scss";
import { addToCart } from "./../../../../redux/actions/cartActions";

class ProductCard extends Component {
  render() {
    let { id, name, price } = this.props.product;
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
        <button
          type="button"
          className="btn btn-dark"
          onClick={() =>
            this.props.addToCart(this.props.email, this.props.product)
          }
        >
          Add to cart
        </button>
      </div>
    );
  }
}

const mapStateToProps = reducState => {
  let state = reducState.authReducer;
  return {
    email: state.email
  };
};

const mapDispatchToProps = dispatch => {
  return {
    addToCart: (email, product) => dispatch(addToCart(email, product))
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ProductCard);
