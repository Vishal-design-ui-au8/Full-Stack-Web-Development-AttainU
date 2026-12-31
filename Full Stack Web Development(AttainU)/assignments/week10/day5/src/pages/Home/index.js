import React, { Component } from "react";
import { connect } from "react-redux";
import ProductCard from "./components/ProductCard";
import styles from "./Home.module.scss";

class Home extends Component {
  render() {
    return (
      <section className={styles["container"]}>
        {this.props.products.map(prod => {
          return <ProductCard key={prod.id} product={prod} />;
        })}
      </section>
    );
  }
}

const mapStateToProps = reducState => {
  let state = reducState.productsReducer;
  return {
    products: state.products
  };
};

export default connect(mapStateToProps)(Home);
