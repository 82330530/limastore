import React from "react";
import {Link} from "react-router-dom";
import  "../styles/NavBar.css";
function NavBar(){
  return (
    <div className="navbar">
        <div className="hiddenLinks">
          <Link to="/">Home</Link>
          <Link to="/Clothes"> Clothes </Link>
          <Link to="/Cart"> Cart </Link>
          <Link to="/Accessories"> Accessoires </Link>
        </div>
      
      <div className="rightSide">
        <Link to="/"> Home </Link>
        <Link to="/Clothes">Clothes</Link>
        <Link to="/Cart"> Cart </Link>
        <Link to="/Accessories"> Accessories </Link>
        
        
      </div>
    </div>
  )
}

export default NavBar
