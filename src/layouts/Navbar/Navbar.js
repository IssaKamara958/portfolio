// src/layouts/Navbar.js
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const homeAnchor = (id) => `${pathname === "/cv" ? "/" : ""}#${id}`;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <a className="logo" href={homeAnchor("accueil")} aria-label="Retour à l'accueil">IK</a>

      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <a href={homeAnchor("a-propos")} onClick={handleLinkClick}>À propos</a>
        <a href={homeAnchor("it-systemes")} onClick={handleLinkClick}>IT & Systèmes</a>
        <a href={homeAnchor("competences")} onClick={handleLinkClick}>Compétences</a>
        <a href={homeAnchor("projets")} onClick={handleLinkClick}>Projets</a>
        <a href={homeAnchor("experience")} onClick={handleLinkClick}>Expérience</a>
        <a href={homeAnchor("cv")} onClick={handleLinkClick}>CV</a>
        <a href={homeAnchor("contact")} onClick={handleLinkClick}>Contact</a>
        <a href="https://github.com/IssaKamara958" target="_blank" rel="noopener noreferrer" onClick={handleLinkClick}>GitHub ↗</a>
      </div>

      <button className={`hamburger ${isOpen ? "open" : ""}`} onClick={toggleMenu} aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={isOpen}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>
    </nav>
  );
};

export default Navbar;
