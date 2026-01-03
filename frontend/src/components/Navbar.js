import React from "react";
import { Link } from "react-router-dom";
import "../styles/main.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">Tasty Bites</div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Sign Up</Link>
      </nav>
    </header>
  );
}
