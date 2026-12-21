import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import './Home.css';

const portfolio3dUrl = 'https://issa-kamara-portfolio-3d.web.app/';

const projects = [
  { icon: '📦', title: 'MetalStock Manager', category: 'ERP / SI / Full-stack', description: 'Application de gestion des stocks, clients, fournisseurs, devis, factures, livraisons et inventaires.', tags: ['React', 'TypeScript', 'Electron', 'Prisma', 'SQLite'], demo: portfolio3dUrl },
  { icon: '📡', title: 'Security Monitoring Dashboard', category: 'IT & Systèmes / SI', description: 'Supervision de caméras IP, sites, équipements, alertes et interventions pour une aide opérationnelle à la décision.', tags: ['React', 'TypeScript', 'Tailwind', 'Monitoring'], demo: portfolio3dUrl },
  { icon: '📶', title: 'WiFiQRCode', category: 'Réseaux / Wi-Fi / SI hôtelier', description: 'Portail Wi-Fi QR Code simplifiant le partage sécurisé des paramètres de connexion pour les hôtels et entreprises.', tags: ['React', 'Wi-Fi', 'Utility'], demo: portfolio3dUrl },
  { icon: '⚡', title: 'Senegal Energy Xool', category: 'Dashboard SI / Énergie', description: 'Interface interactive destinée à piloter et exploiter des données énergétiques de façon accessible.', tags: ['Dashboard', 'Data', 'UX'], demo: portfolio3dUrl },
  { icon: '🛒', title: 'Chackor Shop', category: 'E-commerce / SI', description: 'Plateforme e-commerce digitalisant la présentation, la gestion commerciale et la vente de produits.', tags: ['Web App', 'Firebase', 'Database'], demo: portfolio3dUrl },
  { icon: '💧', title: 'Adama Touré — Mini Forage & Solutions Hydrauliques', category: 'Dashboard SI / Commercial', description: 'Tableau de bord de pilotage opérationnel et commercial conçu pour le suivi des chantiers hydrauliques, des devis et des indicateurs clés de performance au Sénégal.', tags: ['Dashboard SI', 'React', 'TypeScript', 'Aide à la décision'], demo: 'https://adama-tour-mini-forage-solutions-hydrauliques.ai.studio/' },
  { icon: '📊', title: 'ETS Touba Gotte — Gestion Commerciale & Suivi', category: 'Système d’Information / Analytics', description: 'Interface de gestion et tableau de bord analytique centralisant les flux commerciaux, le suivi d’activité et la prise de décision.', tags: ['Système d’Information', 'Analytics', 'Web App', 'UX/UI'], demo: 'https://ets-touba-gotte-adama-konteye-freres.lovable.app/' },
];

const skillGroups = [
  ['IT & Support', 'Support informatique', 'Hardware', 'Windows 10 / 11', 'Maintenance', 'Dépannage', 'Assistance utilisateurs'],
  ['Réseaux & Systèmes', 'TCP/IP', 'IPv4', 'LAN', 'Wi-Fi', 'RJ45', 'DHCP / DNS', 'Switches & routeurs'],
  ['Développement', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'REST API'],
  ['Données & Outils', 'PostgreSQL', 'Supabase', 'Firebase', 'SQL', 'Git', 'GitHub', 'VS Code', 'Netlify'],
];

const Home = () => {
  const [contactStatus, setContactStatus] = useState('');
  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set('form-name', 'contact');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });
      if (!response.ok) throw new Error('Netlify submission failed');
      setContactStatus('✅ Merci ! Votre message a bien été envoyé. Je vous répondrai rapidement.');
      form.reset();
    } catch (error) {
      setContactStatus('⚠️ Une erreur est survenue. Vous pouvez aussi écrire à issakamara958@gmail.com.');
    }
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Issa Kamara",
    "url": "https://issa-portfeuil.netlify.app/",
    "sameAs": [
      "https://www.linkedin.com/in/issakamara/",
      "https://github.com/IssaKamara958"
    ],
    "jobTitle": "Informaticien expérimenté - Support IT, Systèmes, Réseaux et Digitalisation",
    "email": "mailto:issakamara958@gmail.com",
    "address": { "@type": "PostalAddress", "addressLocality": "Thiès", "addressCountry": "SN" }
  };

  return (
    <>
      <Helmet>
        <title>Issa KAMARA | Informaticien IT, Réseaux &amp; Développeur Solutions SI — Thiès, Mbour, Dakar</title>
        <meta name="description" content="Issa KAMARA, informaticien à Thiès, Mbour/Saly et Dakar : support IT, systèmes, réseaux, maintenance, sécurité et développeur de solutions SI. Digitalisation des PME, tableaux de bord, gestion de stock et portails Wi-Fi." />
        <meta name="author" content="Issa KAMARA" />
        <link rel="canonical" href="https://issa-portfeuil.netlify.app/" />
        <meta property="og:title" content="Issa KAMARA | Informaticien & Support IT" />
        <meta property="og:description" content="Support IT • Systèmes • Réseaux • Digitalisation" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://issa-portfeuil.netlify.app/" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <section className="hero" id="accueil">
        <div className="hero-copy"><p className="eyebrow">ISSA KAMARA · THIÈS · MBour/Saly · Dakar</p><h1>Informaticien expérimenté</h1><p className="hero-specialties">IT &amp; Infrastructure <span>•</span> Support <span>•</span> Réseaux <span>•</span> Solutions SI</p><p className="hero-lead">13+ ans d'expérience en IT, systèmes Windows, matériel, support technique et réseaux pour les PME et le secteur hôtelier.</p><p>Je combine l'infrastructure IT (support, réseaux, sécurité) à la digitalisation des processus métiers : tableaux de bord décisionnels, gestion de stocks, outils commerciaux et portails Wi-Fi QR Code.</p><div className="hero-actions"><a className="button button-primary" href="/cv">Voir / télécharger mon CV</a><a className="button button-secondary" href="#projets">Voir mes projets</a><a className="text-link" href="#contact">Me contacter</a></div><div className="availability"><span>✓</span> Disponible pour opportunités professionnelles</div></div>
        <div className="hero-panel" aria-label="Résumé professionnel"><div className="panel-portrait"><img src="/assets/images/issa.jpg" alt="Portrait professionnel d'Issa Kamara" /></div><div className="panel-mark">IK</div><p>Profil polyvalent · 🛠️</p><strong>Résoudre. Configurer. Digitaliser.</strong><div className="panel-grid"><span>13+<small>ans informatique</small></span><span>5+<small>ans web</small></span><span>20+<small>projets numériques</small></span></div></div>
      </section>

      <section className="section intro-section" id="a-propos"><div className="section-heading"><p className="eyebrow">01 · À PROPOS</p><h2>👋 Une informatique ancrée dans le réel</h2></div><div className="intro-grid"><p>Je suis un informaticien et entrepreneur digital basé à Thiès, au Sénégal, avec plus de 13 ans d'expérience dans l'environnement informatique. Mon parcours couvre le matériel, les systèmes Windows, la maintenance, le dépannage, l'assistance utilisateurs et les solutions numériques.</p><p>J'ai également développé des compétences en développement web, UX/UI et digitalisation avec React, Next.js, TypeScript, Node.js, PostgreSQL, Firebase et Supabase. Je conçois des outils métiers qui répondent à des besoins concrets.</p></div></section>

      <section className="section systems-section" id="it-systemes"><div className="section-heading"><p className="eyebrow">02 · DOMAINE STRATÉGIQUE</p><h2>IT + SI : infrastructure & solutions métiers</h2><p>Une double compétence pour assurer les outils, les réseaux et la sécurité, puis digitaliser les processus avec des tableaux de bord décisionnels, la gestion de stocks, des outils commerciaux et des portails Wi-Fi QR Code adaptés aux hôtels et entreprises.</p></div><div className="systems-grid"><article><span className="card-index">🔧 01</span><h3>Infrastructure & Support IT</h3><p>Diagnostic matériel, maintenance préventive/corrective, installation de postes, assistance utilisateurs, Windows 10/11 et résolution d'incidents.</p></article><article><span className="card-index">🌐 02</span><h3>Systèmes & Réseaux</h3><p>TCP/IP, LAN/Wi-Fi, DHCP/DNS, RJ45, switches, routeurs, administration Windows et diagnostic réseau.</p></article><article><span className="card-index">📊 03</span><h3>SI & Digitalisation</h3><p>Digitalisation des process, tableaux de bord décisionnels, gestion de stock, suivi commercial, monitoring et applications métiers sur mesure.</p></article><article><span className="card-index">📶 04</span><h3>Solutions adaptées au terrain</h3><p>Portails Wi-Fi QR Code pour hôtels et entreprises, outils de supervision et automatisation des besoins opérationnels.</p></article></div></section>

      <section className="section approach-section"><div className="section-heading"><p className="eyebrow">03 · APPROCHE TERRAIN</p><h2>Une méthode simple, documentée et utile</h2></div><div className="approach-grid">{['Diagnostiquer', 'Configurer', 'Dépanner', 'Documenter', 'Digitaliser'].map((step, index) => <div key={step}><span>0{index + 1}</span><h3>{step}</h3><p>{['Identifier rapidement l’origine d’un problème.', 'Installer et paramétrer les équipements et logiciels.', 'Résoudre les incidents avec une approche méthodique.', 'Consigner les interventions et les solutions.', 'Transformer les besoins métiers en outils numériques.'][index]}</p></div>)}</div></section>

      <section className="section" id="competences"><div className="section-heading"><p className="eyebrow">04 · COMPÉTENCES</p><h2>🧰 Une boîte à outils sans pourcentages artificiels</h2></div><div className="skills-grid">{skillGroups.map(([title, ...skills]) => <article key={title}><h3>{title}</h3><div className="tag-list">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div></section>

      <section className="section projects-section" id="projets"><div className="section-heading"><p className="eyebrow">05 · PROJETS TECHNIQUES</p><h2>🚀 Des solutions SI construites autour de problèmes concrets</h2><p>Dashboards, outils métiers, infrastructure et applications web orientés pilotage, productivité et prise de décision.</p></div><div className="projects-grid">{projects.map(project => <article className="project-card" key={project.title}><div className="project-preview" aria-label={`Aperçu visuel de ${project.title}`}><div className="preview-browser"><span /><span /><span /></div><div className="preview-dashboard"><strong>{project.icon}</strong><div><b>{project.title}</b><i /></div><small>Dashboard · KPI · Analytics</small></div></div><p className="project-category">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><a href={project.demo} target="_blank" rel="noopener noreferrer">Voir la démo ↗</a><a href={portfolio3dUrl} target="_blank" rel="noopener noreferrer">Portfolio 3D ↗</a></div></article>)}</div></section>

      <section className="section experience-section" id="experience"><div className="section-heading"><p className="eyebrow">06 · EXPÉRIENCE</p><h2>Un parcours professionnel polyvalent</h2></div><div className="timeline"><article><span>2020 — Présent</span><div><h3>Développeur Freelance &amp; Entrepreneur Digital — Fondateur de Chackor Organisation</h3><p>• Digitalisation de process métiers, formation, conseil et conception de solutions numériques sur mesure (React / Next.js / TypeScript / Supabase).</p><p>• Conception et déploiement de tableaux de bord décisionnels (SI) et d'outils métiers (gestion de stock, suivi commercial, monitoring, portails Wi-Fi QR Code).</p></div></article><article><span>2013 — Présent</span><div><h3>Technicien Support IT, Systèmes &amp; Réseaux — 13+ ans d'expérience</h3><p>• Diagnostic matériel, maintenance préventive/corrective, administration Windows 10/11 et assistance utilisateurs.</p><p>• Déploiement, configuration et dépannage de réseaux locaux (LAN/Wi-Fi, TCP/IP, DHCP/DNS, switches, routeurs).</p></div></article></div></section>

      <section className="section creative-section"><div><p className="eyebrow">07 · AU-DELÀ DE L'INFORMATIQUE</p><h2>Une autre facette de mon expertise</h2><p>Plus de 10 ans de pratique artistique ont renforcé ma créativité, mon observation, ma précision et mon sens du détail.</p><p>L'entrepreneuriat m'a appris la responsabilité, la gestion, l'organisation, la relation client et l'adaptation.</p><a className="button button-secondary" href="https://issa-kamara-portfolio-3d.web.app/" target="_blank" rel="noopener noreferrer">Explorer mon Portfolio 3D ↗</a></div><div className="creative-note">Frontend · UX/UI · Three.js<br />Une compétence différenciante, au service de projets utiles.</div></section>

      <section className="section cv-section" id="cv"><div className="cv-callout"><div><p className="eyebrow">08 · CV</p><h2>Curriculum Vitae</h2><p>Informaticien expérimenté · Support IT · Systèmes · Réseaux · Solutions SI</p></div><div className="cv-actions"><a className="button button-primary" href="/cv">Voir / Télécharger le CV</a><a className="button button-secondary" href="https://github.com/IssaKamara958" target="_blank" rel="noopener noreferrer">Voir mon GitHub ↗</a></div></div></section>

      <section className="section contact-section" id="contact"><div className="section-heading"><p className="eyebrow">09 · CONTACT</p><h2>Parlons de votre projet</h2><p>Vous recherchez un profil IT &amp; SI polyvalent pour le support, les systèmes, les réseaux, la sécurité ou la digitalisation de vos opérations ? Je suis disponible pour échanger.</p></div><div className="contact-grid"><div className="contact-details"><p><strong>Thiès · Mbour/Saly · Dakar, Sénégal</strong></p><a href="mailto:issakamara958@gmail.com">issakamara958@gmail.com</a><a href="tel:+221776828441">+221 77 682 84 41</a><a href="https://wa.me/221776828441" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><a href="https://www.linkedin.com/in/issakamara/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div><form name="contact" method="POST" data-netlify="true" className="contact-form" onSubmit={handleContactSubmit}><input type="hidden" name="form-name" value="contact" /><label htmlFor="nom">Nom<input id="nom" name="nom" type="text" required /></label><label htmlFor="email">Email<input id="email" name="email" type="email" required /></label><label htmlFor="telephone">Téléphone <span>(optionnel)</span><input id="telephone" name="telephone" type="tel" /></label><label htmlFor="organisation">Organisation <span>(optionnel)</span><input id="organisation" name="organisation" type="text" /></label><label htmlFor="objet">Objet<input id="objet" name="objet" type="text" required /></label><label htmlFor="message">Message<textarea id="message" name="message" rows="5" required /></label><button className="button button-primary" type="submit">Envoyer le message</button>{contactStatus && <p className="contact-status" role="status">{contactStatus}</p>}</form></div></section>
    </>
  );
};

export default Home;
