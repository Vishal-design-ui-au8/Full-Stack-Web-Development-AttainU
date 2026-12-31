import React, { Component } from "react";
import { connect } from "react-redux";
import styles from "./Cart.module.scss";
import CartCard from "./components/CartCard";

class Cart extends Component {
  state = {
    cart: undefined
  };
  componentDidMount() {
    let cart = this.props.cart.find(
      cartObj => cartObj.email === this.props.email
    );
    this.setState({ cart });
  }
  render() {
    return (
      <section className={styles["container"]}>
        <section className={styles["products"]}>
          {this.state.cart ? (
            this.state.cart.products.map(prod => {
              return <CartCard product={prod} />;
            })
          ) : (
            <div>No products in your cart</div>
          )}
        </section>
        <section className={styles["total"]}>
          <div>
            Total quantity:
            <span>{this.state.cart ? this.state.cart.totalQuantity : 0}</span>
          </div>
          <div>
            Total price:
            <span>{this.state.cart ? this.state.cart.totalPrice : 0}</span>
          </div>
          <button
              onClick={() => alert("Order successfully created.")}
              className="btn btn-primary"
            >
              checkout
            </button>
        </section>
      </section>
    );
  }
}

const mapStateToProps = redcState => {
  let state = { ...redcState.authReducer, ...redcState.cartReducer };
  return {
    email: state.email,
    cart: state.cart
  };
};

export default connect(mapStateToProps)(Cart);
