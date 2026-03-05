import React from "react";
import NavLeft from "./NavLeft";
import NavRight from "./NavRight";
import "/src/Components/NavBar/NavBar.css";

const NavBar = () => {
  return (
    <div className="nav-main">
      <NavLeft />
      <NavRight />
    </div>
  );
};

export default NavBar;
