// src/layouts/Navbar.js
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const homeAnchor = (id) => `${pathname === "/cv" ? "/" : ""}#${id}`;

  useEffect(() => {
    if (pathname !== "/" || !hash) return undefined;
    const targetId = hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash, pathname]);

  useEffect(() => {
    const sectionIds = ["accueil", "a-propos", "it-systemes", "competences", "projets", "experience", "cv", "contact"];
    let progressFrame = null;
    const updateProgress = () => {
      if (progressFrame !== null) return;
      progressFrame = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(scrollableHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100)) : 0);
        progressFrame = null;
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window) || sections.length === 0) {
      return () => {
        window.removeEventListener("scroll", updateProgress);
        if (progressFrame !== null) window.cancelAnimationFrame(progressFrame);
      };
    }

    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter(entry => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
      if (current) setActiveSection(current.target.id);
    }, { rootMargin: "-18% 0px -66% 0px", threshold: [0, .1, .25, .5] });
    sections.forEach(section => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", updateProgress);
      observer.disconnect();
      if (progressFrame !== null) window.cancelAnimationFrame(progressFrame);
    };
  }, [pathname]);

  const handleHomeAnchorClick = (event, id) => {
    setIsOpen(false);
    if (pathname === "/cv") {
      event.preventDefault();
      navigate({ pathname: "/", hash: `#${id}` });
    }
  };
  const handleLinkClick = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen(open => !open);
  const navItems = [
    ["a-propos", "À propos"],
    ["it-systemes", "IT & Systèmes"],
    ["competences", "Compétences"],
    ["projets", "Projets"],
    ["experience", "Expérience"],
    ["cv", "CV"],
    ["contact", "Contact"],
  ];

  return (
    <>
      <div className="scroll-progress" role="progressbar" aria-label="Progression de lecture" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(scrollProgress)}>
        <span style={{ width: `${scrollProgress}%` }} />
      </div>
      <nav className="navbar" aria-label="Navigation principale">
        <a className="logo" href={homeAnchor("accueil")} onClick={event => handleHomeAnchorClick(event, "accueil")} aria-label="Retour à l'accueil">IK</a>

        <div id="primary-navigation" className={`nav-links ${isOpen ? "open" : ""}`}>
          {navItems.map(([id, label]) => (
            <a key={id} href={homeAnchor(id)} onClick={event => handleHomeAnchorClick(event, id)} className={pathname === "/" && activeSection === id ? "is-active" : ""} aria-current={pathname === "/" && activeSection === id ? "location" : undefined}>{label}</a>
          ))}
          <a className="nav-github" href="https://github.com/IssaKamara958" target="_blank" rel="noopener noreferrer" onClick={handleLinkClick}>GitHub ↗</a>
        </div>

        <button className={`hamburger ${isOpen ? "open" : ""}`} type="button" onClick={toggleMenu} aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-controls="primary-navigation" aria-expanded={isOpen}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </nav>
      <nav className="mobile-quick-actions" aria-label="Accès rapides">
        <a href={homeAnchor("projets")} onClick={event => handleHomeAnchorClick(event, "projets")}><span aria-hidden="true">▦</span> Projets</a>
        <a href="/cv" onClick={handleLinkClick}><span aria-hidden="true">▤</span> CV</a>
        <a href={homeAnchor("contact")} onClick={event => handleHomeAnchorClick(event, "contact")}><span aria-hidden="true">↗</span> Contact</a>
      </nav>
    </>
  );
};

export default Navbar;
