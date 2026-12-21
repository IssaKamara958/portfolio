import React from 'react';
import { Helmet } from 'react-helmet';
import './Cv.css';

const Cv = () => {
  const printCv = () => window.print();

  const itSkills = ['Support IT', 'Windows 10/11', 'Hardware', 'Maintenance', 'Dépannage', 'TCP/IP', 'LAN / Wi-Fi', 'DHCP / DNS', 'PowerShell', 'Switches'];
  const devSkills = ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'UX/UI', 'Git / GitHub', 'Figma', 'Firebase'];
  const projects = [
    ['MetalStock Manager', 'Gestion de stock · React / Node'],
    ['Security Monitoring Dashboard', 'Supervision · TypeScript'],
    ['WiFiQRCode', 'Générateur QR Wi-Fi · Python / TS'],
    ['Senegal Energy Xool', 'Web App énergie · Next.js'],
    ['Chackor Shop', 'E-commerce · TypeScript'],
    ['Portfolios 3D & Web', 'issa-portfeuil · portfolio 3D'],
    ['Adama Touré — Mini Forage', 'Dashboard SI · React / TS'],
    ['ETS Touba Gotte', 'Gestion & Analytics · Web App'],
  ];
  const techBadges = [
    'Windows 10/11', 'PowerShell', 'TCP/IP · IPv4', 'LAN · Wi-Fi', 'RJ45 · Switches · Routeurs',
    'VLAN / VPN (notions)', 'React · Next.js', 'TypeScript · Node.js', 'Express · REST API',
    'PostgreSQL · Supabase', 'Figma · UX/UI', 'Netlify · Firebase', 'VS Code · GitHub',
    'Dashboards SI', 'Aide à la décision', 'Sécurité électronique (en cours)',
  ];

  return (
    <>
    <Helmet>
      <title>CV Issa KAMARA | Support IT, Systèmes, Réseaux &amp; Solutions SI</title>
      <meta name="description" content="Consultez et téléchargez le CV d’Issa KAMARA : 13+ ans d’expérience en support IT, systèmes, réseaux et développement de solutions SI au Sénégal." />
      <link rel="canonical" href="https://issa-portfeuil.netlify.app/cv" />
      <meta property="og:title" content="CV Issa KAMARA | Support IT & Solutions SI" />
      <meta property="og:url" content="https://issa-portfeuil.netlify.app/cv" />
    </Helmet>
    <div className="cv-page">
      <button className="cv-print-button no-print" type="button" onClick={printCv} aria-label="Télécharger ou imprimer le CV en PDF">
        <span aria-hidden="true">PDF</span> Télécharger / Imprimer
      </button>

      <article className="cv-sheet" aria-label="CV professionnel d'Issa Kamara">
        <aside className="cv-sidebar">
          <div className="cv-avatar">IK</div>
          <h1>ISSA KAMARA</h1>
          <p className="cv-role">INFORMATICIEN EXPÉRIMENTÉ</p>
          <p className="cv-location">📍 Thiès, Sénégal</p>

          <section className="cv-sidebar-block">
            <h2>CONTACT</h2>
            <p>✉ issakamara958@gmail.com</p>
            <p>☎ +221 77 682 84 41</p>
            <p>github.com/IssaKamara958</p>
            <p>linkedin.com/in/issakamara</p>
            <p>issa-portfeuil.netlify.app</p>
          </section>

          <section className="cv-sidebar-block">
            <h2>COMPÉTENCES IT</h2>
            <div className="cv-tags">{itSkills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </section>

          <section className="cv-sidebar-block">
            <h2>DEV &amp; DIGITAL</h2>
            <div className="cv-tags">{devSkills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </section>

          <section className="cv-sidebar-block">
            <h2>CHIFFRES CLÉS</h2>
            <div className="cv-stats">
              <div><strong>13+</strong><span>ANS IT</span></div>
              <div><strong>5+</strong><span>ANS WEB</span></div>
              <div><strong>20+</strong><span>PROJETS</span></div>
            </div>
          </section>

          <section className="cv-sidebar-block cv-languages">
            <h2>LANGUES</h2>
            <div><span>Français</span><b aria-label="5 sur 5">● ● ● ● ●</b></div>
            <div><span>Anglais</span><b aria-label="3 sur 5">● ● ● <i>● ●</i></b></div>
          </section>
        </aside>

        <section className="cv-main">
          <header className="cv-header">
            <div>
              <h2>Support IT · Systèmes · Réseaux &amp; Solutions SI</h2>
              <p>Digitalisation, infrastructure &amp; applications métiers</p>
            </div>
            <span className="cv-available">✓ Disponible</span>
          </header>

          <section className="cv-section-block">
            <h2><b>01</b> PROFIL</h2>
            <p>Informaticien polyvalent avec plus de 13 ans d’expérience en environnement informatique, support technique, matériel, maintenance, systèmes Windows et assistance utilisateurs. Compétences complémentaires en développement web, UX/UI et digitalisation de solutions métiers. Fondateur de Chackor Organisation — conseil, formation, solutions numériques et systèmes d’information.</p>
          </section>

          <section className="cv-section-block">
            <h2><b>02</b> EXPÉRIENCE &amp; PROJETS</h2>
            <div className="cv-experience-title">
              <div><strong>Développeur freelance &amp; Entrepreneur digital</strong><span>Fondateur — Chackor Organisation</span></div>
              <em>2020 — Présent</em>
            </div>
            <p className="cv-experience-copy">Digitalisation de processus, formation, conseil et conception de solutions numériques sur mesure. Conception de tableaux de bord décisionnels et d’applications web pour la gestion de stock, le suivi commercial, le monitoring et les portails Wi-Fi.</p>
            <div className="cv-project-grid">
              {projects.map(([title, detail]) => <div key={title}><strong>{title}</strong><span>{detail}</span></div>)}
            </div>
          </section>

          <section className="cv-section-block">
            <h2><b>03</b> ENVIRONNEMENT TECHNIQUE</h2>
            <div className="cv-tech">{techBadges.map(badge => <span key={badge}>{badge}</span>)}</div>
          </section>

          <section className="cv-section-block cv-orientation">
            <h2><b>04</b> ORIENTATION</h2>
            <p>Je souhaite contribuer à un environnement professionnel orienté support IT, systèmes, réseaux, maintenance et digitalisation SI. Mon approche associe rigueur informatique, résolution de problèmes et conception d’outils métiers utiles aux PME et hôtels.</p>
          </section>

          <footer className="cv-footer">
            <span>Issa Kamara · Thiès, Sénégal · 2026</span>
            <span>Portfolio · 3D Portfolio · GitHub</span>
          </footer>
        </section>
      </article>
    </div>
    </>
  );
};

export default Cv;
