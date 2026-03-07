import React from "react";
import { Link } from "react-router-dom";

const NavRight = () => {
  return (
    <>
      <ul className="navright">
        <Link className="rig" to="/">
          <li>Home</li>
        </Link>
        <Link className="rig" to="/buy">
          <li>Buy</li>
        </Link>
        <Link className="rig" to="/sell">
          <li>Sell</li>
        </Link>
        <Link className="rig" to="/profile">
          <li>profile</li>
        </Link>
        <Link className="rig" to="/about">
          <li>About</li>
        </Link>
      </ul>
    </>
  );
};

export default NavRight;
