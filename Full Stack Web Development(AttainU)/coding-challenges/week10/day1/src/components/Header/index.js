import React from "react";
import { Link } from "react-router-dom";
function Header() {
  return (
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <h1 class="navbar-brand font-weight-bold px-4">Attainu</h1>
      <ul clas="nav nav-pills">
        <Link to="/home">
          <li class="nav-item">Home</li>
        </Link>
        <Link to="/about">
          <li class="nav-item">About Us</li>
        </Link>
        <Link to="/contact">
          <li class="nav-item">Contact Us</li>
        </Link>
      </ul>
    </nav>
  );
}
export default Header;
