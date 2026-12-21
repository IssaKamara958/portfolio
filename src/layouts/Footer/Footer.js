import React from "react";
import "./Footer.css";
import { FaFacebook, FaTwitter, FaGithub, FaWhatsapp } from "react-icons/fa";

const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="footer-brand">
        <h2>Issa KAMARA</h2>
        <p>Informaticien expérimenté</p>
        <p>Support IT • Systèmes • Réseaux • Solutions SI</p>
        <p className="footer-quote">« Concevoir des solutions techniques utiles et accessibles. »</p>
      </div>

      <nav className="footer-links" aria-label="Navigation de pied de page">
        <h3>Navigation</h3>
        <a href="/">Accueil</a>
        <a href="https://issa-kamara-portfolio-3d.web.app/" target="_blank" rel="noopener noreferrer">Portfolio projets ↗</a>
        <a href="/#competences">Compétences</a>
        <a href="/cv">CV</a>
        <a href="/#contact">Contact</a>
      </nav>

      <div className="footer-services">
        <h3>Services</h3>
        <p>Support informatique</p>
        <p>Systèmes &amp; réseaux</p>
        <p>Digitalisation</p>
        <p>Applications métiers</p>
      </div>

      <div className="footer-contact">
        <h3>Contact</h3>
        <p>📍 Thiès, Sénégal</p>
        <p>📞 +221 77 682 84 41</p>
        <p>✉️ issakamara958@gmail.com</p>
        <a href="https://wa.me/221776828441" target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
          <FaWhatsapp aria-hidden="true" /> Discuter sur WhatsApp
        </a>
      </div>
    </div>

    <div className="footer-social" aria-label="Réseaux sociaux">
      <a href="https://www.facebook.com/profile.php?id=100074472115745" target="_blank" rel="noopener noreferrer" aria-label="Facebook d’Issa Kamara">
        <FaFacebook aria-hidden="true" />
      </a>
      <a href="https://x.com/ISSAKAM74750821" target="_blank" rel="noopener noreferrer" aria-label="Compte X d’Issa Kamara">
        <FaTwitter aria-hidden="true" />
      </a>
      <a href="https://github.com/IssaKamara958" target="_blank" rel="noopener noreferrer" aria-label="GitHub d’Issa Kamara">
        <FaGithub aria-hidden="true" />
      </a>
    </div>

    <div className="footer-bottom">
      <p>© 2026 Issa Kamara — Tous droits réservés</p>
      <p className="footer-mini">Support IT • Systèmes • Digitalisation</p>
    </div>
  </footer>
);

export default Footer;
