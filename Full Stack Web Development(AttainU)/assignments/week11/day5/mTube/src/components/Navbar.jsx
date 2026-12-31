import React from "react";
import { Navbar, Nav, NavItem } from "reactstrap";
import config from "../config";
import { NavLink, Link } from "react-router-dom";
import { GoogleLogout } from "react-google-login";
const mTubeNavbar = props => {
  const handleLogoutFailure = err => {
    console.error(err);
  };

  const handleLogoutSuccess = res => {
    console.log(res);
  };
  return (
    <Navbar color="light" light expand="md">
      <Link to="/">reactstrap</Link>
      <Nav className="ml-auto" navbar>
        {!props.user ? (
          <NavItem>
            <NavLink className="ml-3" to="/login/">
              Login
            </NavLink>
          </NavItem>
        ) : (
          <>
            <NavItem>
              <NavLink to="/profile">Profile</NavLink>
            </NavItem>
            <GoogleLogout
              clientId={config.CLIENT_ID}
              buttonText="Logout"
              onLogoutSuccess={handleLogoutSuccess}
              onFailure={handleLogoutFailure}
            />
          </>
        )}
      </Nav>
    </Navbar>
  );
};
export default mTubeNavbar;
