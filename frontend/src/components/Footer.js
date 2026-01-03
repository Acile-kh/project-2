import React from "react";
import "../styles/main.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Tasty Bites. All rights reserved.</p>
    </footer>
  );
}
