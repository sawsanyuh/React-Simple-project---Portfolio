// src/components/Header.jsx
import { useState } from "react";
import "../style/main.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <a
        href="#home"
        className="logo"
        style={{ fontFamily: "'Dancing Script', cursive" }}
      >
        Sawsan Mohammad
      </a>

      <i
        className="bx bx-menu"
        id="menu-icon"
        onClick={toggleMenu}
      ></i>

      <nav className={`navbar ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu} className="active">
          Home
        </a>
        <a href="#about" onClick={closeMenu}>
          About
        </a>
        <a href="#experience" onClick={closeMenu}>
          Experience
        </a>
        <a href="#project" onClick={closeMenu}>
          Projects
        </a>
        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>
      </nav>
    </header>
  );
}
