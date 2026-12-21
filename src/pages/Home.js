import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import './Home.css';

const portfolio3dUrl = 'https://issa-kamara-portfolio-3d.web.app/';

const projects = [
  {
    icon: '📦',
    title: 'MetalStock Manager',
    category: 'Système d’Information',
    description: 'Centralise les stocks, clients, fournisseurs, devis, factures, livraisons et inventaires dans un outil de gestion unique.',
    outcome: 'Moins de suivi dispersé, une meilleure visibilité sur les mouvements et les opérations commerciales.',
    tags: ['React', 'TypeScript', 'Electron', 'Prisma', 'SQLite'],
    demo: portfolio3dUrl,
  },
  {
    icon: '📡',
    title: 'Security Monitoring Dashboard',
    category: 'Réseau & Sécurité',
    description: 'Interface de supervision de démonstration pour suivre caméras IP, sites, équipements, alertes et interventions.',
    outcome: 'Une vue consolidée pour faciliter le suivi des équipements et la priorisation des interventions.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Monitoring'],
    demo: portfolio3dUrl,
  },
  {
    icon: '📶',
    title: 'WiFiQRCode',
    category: 'Réseau & Sécurité',
    description: 'Portail Wi-Fi QR Code qui simplifie l’accès au réseau des visiteurs en hôtel ou en entreprise.',
    outcome: 'Un accueil numérique plus fluide et moins de demandes répétées de codes Wi-Fi.',
    tags: ['React', 'Wi-Fi', 'QR Code'],
    demo: portfolio3dUrl,
  },
  {
    icon: '⚡',
    title: 'Senegal Energy Xool',
    category: 'Système d’Information',
    description: 'Interface de visualisation et d’exploitation de données énergétiques sous forme de tableaux de bord.',
    outcome: 'Des informations plus lisibles pour explorer les données et soutenir le pilotage.',
    tags: ['Next.js', 'Dashboard', 'Data', 'UX'],
    demo: portfolio3dUrl,
  },
  {
    icon: '🛒',
    title: 'Chackor Shop',
    category: 'Web App',
    description: 'Plateforme e-commerce pour présenter les produits et organiser leur commercialisation en ligne.',
    outcome: 'Une vitrine commerciale accessible qui accompagne la découverte et la vente des produits.',
    tags: ['TypeScript', 'Firebase', 'E-commerce'],
    demo: portfolio3dUrl,
  },
  {
    icon: '💧',
    title: 'Adama Touré — Mini Forage & Solutions Hydrauliques',
    category: 'Système d’Information',
    description: 'Tableau de bord de pilotage opérationnel et commercial pour le suivi des chantiers hydrauliques, des devis et des indicateurs clés au Sénégal.',
    outcome: 'Centralise le suivi d’activité et rend les indicateurs utiles à la décision plus accessibles.',
    tags: ['Dashboard SI', 'React', 'TypeScript', 'Aide à la décision'],
    demo: 'https://adama-tour-mini-forage-solutions-hydrauliques.ai.studio/',
  },
  {
    icon: '📊',
    title: 'ETS Touba Gotte — Gestion Commerciale & Suivi',
    category: 'Système d’Information',
    description: 'Interface de gestion et tableau de bord analytique pour centraliser les flux commerciaux et le suivi d’activité.',
    outcome: 'Donne une lecture unifiée de l’activité afin de soutenir le suivi opérationnel et la prise de décision.',
    tags: ['Analytics', 'Web App', 'UX/UI', 'SI'],
    demo: 'https://ets-touba-gotte-adama-konteye-freres.lovable.app/',
  },
];

const skillGroups = [
  {
    domain: 'Infrastructure & Réseaux',
    title: 'Support IT',
    skills: ['Support informatique', 'Hardware', 'Windows 10 / 11', 'Maintenance', 'Dépannage', 'Assistance utilisateurs'],
  },
  {
    domain: 'Infrastructure & Réseaux',
    title: 'Systèmes & Réseaux',
    skills: ['TCP/IP', 'IPv4', 'LAN', 'Wi-Fi', 'RJ45', 'DHCP / DNS', 'Switches & routeurs', 'PowerShell'],
  },
  {
    domain: 'Développement & SI',
    title: 'Développement Web',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'REST API'],
  },
  {
    domain: 'Outils Métiers',
    title: 'Données & Solutions métiers',
    skills: ['PostgreSQL', 'Supabase', 'Firebase', 'SQL', 'Dashboards SI', 'Aide à la décision', 'Gestion de stock'],
  },
  {
    domain: 'Développement & SI',
    title: 'Design & Outils',
    skills: ['UX/UI', 'Figma', 'Git', 'GitHub', 'VS Code', 'Netlify'],
  },
];

const skillFilters = ['Tout', 'Infrastructure & Réseaux', 'Développement & SI', 'Outils Métiers'];
const roles = ['Support IT & Réseaux', 'Développeur Solutions SI', 'Créateur de Dashboards Métiers'];

const Home = () => {
  const [contactStatus, setContactStatus] = useState('');
  const [activeSkillFilter, setActiveSkillFilter] = useState('Tout');
  const [typedRole, setTypedRole] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;
    let timer;

    const typeNext = () => {
      const currentRole = roles[roleIndex];
      characterIndex += deleting ? -1 : 1;
      setTypedRole(currentRole.slice(0, characterIndex));

      let delay = deleting ? 38 : 76;
      if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 260;
      }

      timer = window.setTimeout(typeNext, delay);
    };

    timer = window.setTimeout(typeNext, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      targets.forEach(target => target.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, [activeSkillFilter]);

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
      if (!response.ok) throw new Error('Netlify form submission failed');
      setContactStatus('Merci, votre message a bien été envoyé. Je vous répondrai rapidement.');
      form.reset();
    } catch {
      setContactStatus('Une erreur est survenue. Vous pouvez aussi écrire à issakamara958@gmail.com.');
    }
  };

  const filteredSkills = activeSkillFilter === 'Tout'
    ? skillGroups
    : skillGroups.filter(group => group.domain === activeSkillFilter);

  return (
    <>
      <Helmet>
        <title>Issa KAMARA | Informaticien IT, Réseaux &amp; Développeur Solutions SI — Sénégal</title>
        <meta name="description" content="Issa KAMARA, informaticien IT à Thiès, Mbour, Saly et Dakar : support IT, administration réseaux, développement React/TypeScript, tableaux de bord SI et digitalisation des PME et de l’hôtellerie au Sénégal." />
        <meta name="author" content="Issa KAMARA" />
        <link rel="canonical" href="https://issa-portfeuil.netlify.app/" />
        <meta property="og:title" content="Issa KAMARA | Informaticien IT & Développeur Solutions SI — Sénégal" />
        <meta property="og:description" content="Support IT, systèmes, réseaux et digitalisation des PME et de l’hôtellerie à Thiès, Mbour, Saly et Dakar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://issa-portfeuil.netlify.app/" />
        <meta property="og:image" content="https://issa-portfeuil.netlify.app/assets/images/issa.jpg" />
        <meta property="og:image:alt" content="Issa KAMARA, informaticien IT et développeur de solutions SI au Sénégal" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Issa KAMARA | Informaticien IT & Solutions SI" />
        <meta name="twitter:description" content="Support IT, réseaux, tableaux de bord SI et digitalisation à Thiès, Mbour, Saly et Dakar." />
        <meta name="twitter:image" content="https://issa-portfeuil.netlify.app/assets/images/issa.jpg" />
      </Helmet>

      <header className="hero" id="accueil">
        <div className="hero-copy">
          <p className="eyebrow">ISSA KAMARA <span>·</span> THIÈS, SÉNÉGAL</p>
          <h1>Informaticien IT &amp; Développeur de solutions métiers</h1>
          <p className="hero-specialties"><span className="role-prefix">Je suis</span> <span className="typed-role" aria-label={roles.join(', ')}>{typedRole}</span><span className="typing-cursor" aria-hidden="true">▋</span></p>
          <p className="hero-lead">13+ ans d’expérience IT, systèmes Windows, support technique, matériel et réseaux au service des PME et du secteur hôtelier.</p>
          <p className="hero-description">Je relie l’infrastructure (support, réseaux, sécurité) aux systèmes d’information : digitalisation des processus, tableaux de bord décisionnels, gestion de stocks, suivi commercial et portails Wi-Fi QR Code.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/cv">Voir / télécharger mon CV</a>
            <a className="button button-secondary" href="#projets">Explorer les projets</a>
            <a className="text-link" href="#contact">Me contacter <span aria-hidden="true">↗</span></a>
          </div>
          <p className="availability"><span className="status-pulse" aria-hidden="true" /> Disponible pour opportunités — Thiès, Mbour, Dakar</p>
        </div>

        <aside className="hero-panel glass-card" aria-label="Résumé professionnel">
          <div className="panel-topline"><span>PROFIL / 001</span><span className="panel-dot" aria-hidden="true" /></div>
          <div className="panel-portrait"><img src="/assets/images/issa.jpg" alt="Portrait professionnel d’Issa Kamara" fetchPriority="high" /></div>
          <p className="panel-mark">IT <span>+</span> SI</p>
          <strong>Résoudre. Configurer. Digitaliser.</strong>
          <div className="panel-grid">
            <span>13+<small>ans IT</small></span>
            <span>5+<small>ans Web</small></span>
            <span>20+<small>projets</small></span>
          </div>
        </aside>
        <a className="hero-scroll" href="#a-propos" aria-label="Défiler vers la présentation">↓ <span>Explorer</span></a>
      </header>

      <section className="section intro-section" id="a-propos" aria-labelledby="about-title">
        <div className="section-heading">
          <p className="eyebrow">01 / À PROPOS</p>
          <h2 id="about-title">Une informatique ancrée dans le réel.</h2>
        </div>
        <div className="intro-grid">
          <p>Informaticien et entrepreneur digital basé à Thiès, au Sénégal, j’ai plus de 13 ans d’expérience dans l’environnement informatique. Mon parcours couvre le matériel, les systèmes Windows, la maintenance, le dépannage, l’assistance utilisateurs et les solutions numériques.</p>
          <p>J’ai également développé des compétences en développement web, UX/UI et digitalisation avec React, Next.js, TypeScript, Node.js, PostgreSQL, Firebase et Supabase. Je conçois des outils métiers qui répondent à des besoins concrets.</p>
        </div>
      </section>

      <section className="section systems-section" id="it-systemes" aria-labelledby="systems-title">
        <div className="section-heading">
          <p className="eyebrow">02 / DOMAINE STRATÉGIQUE</p>
          <h2 id="systems-title">La technique au service de l’activité.</h2>
          <p>Une double compétence IT + SI pour assurer les outils, les réseaux et la sécurité, puis digitaliser les processus des PME et des hôtels.</p>
        </div>
        <div className="systems-grid">
          <article className="glass-card system-card system-card-featured" data-reveal>
            <span className="card-index">01 / INFRASTRUCTURE</span>
            <h3>Support IT &amp; maintenance</h3>
            <p>Diagnostic matériel, maintenance préventive et corrective, installation de postes, assistance utilisateurs, Windows 10/11 et résolution d’incidents.</p>
            <span className="card-visual" aria-hidden="true">⌘</span>
          </article>
          <article className="glass-card system-card" data-reveal>
            <span className="card-index">02 / CONNECTIVITÉ</span>
            <h3>Systèmes &amp; réseaux</h3>
            <p>TCP/IP, LAN/Wi-Fi, DHCP/DNS, RJ45, switches, routeurs, administration Windows et diagnostic réseau.</p>
            <span className="card-visual" aria-hidden="true">⌁</span>
          </article>
          <article className="glass-card system-card" data-reveal>
            <span className="card-index">03 / PILOTAGE</span>
            <h3>Systèmes d’information</h3>
            <p>Digitalisation des processus, tableaux de bord décisionnels, gestion de stock, suivi commercial et monitoring.</p>
            <span className="card-visual" aria-hidden="true">▥</span>
          </article>
          <article className="glass-card system-card system-card-wide" data-reveal>
            <span className="card-index">04 / EXPÉRIENCE CLIENT</span>
            <h3>Solutions connectées pour les hôtels</h3>
            <p>Portails Wi-Fi QR Code et outils métiers adaptés aux usages des visiteurs, équipes et responsables d’exploitation.</p>
            <span className="hotel-tags"><i>Wi-Fi QR</i><i>Dashboard</i><i>Support</i></span>
          </article>
        </div>
      </section>

      <section className="section approach-section" aria-labelledby="approach-title">
        <div className="section-heading">
          <p className="eyebrow">03 / APPROCHE TERRAIN</p>
          <h2 id="approach-title">Simple, documentée, utile.</h2>
        </div>
        <div className="approach-grid">
          {[
            ['Diagnostiquer', 'Identifier rapidement l’origine d’un problème.'],
            ['Configurer', 'Installer et paramétrer les équipements et logiciels.'],
            ['Dépanner', 'Résoudre les incidents avec une approche méthodique.'],
            ['Documenter', 'Consigner les interventions et les solutions.'],
            ['Digitaliser', 'Transformer les besoins métiers en outils numériques.'],
          ].map(([step, description], index) => (
            <article key={step} data-reveal>
              <span>0{index + 1}</span><h3>{step}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section" id="competences" aria-labelledby="skills-title">
        <div className="section-heading">
          <p className="eyebrow">04 / COMPÉTENCES</p>
          <h2 id="skills-title">Une boîte à outils qui évolue avec vos besoins.</h2>
          <p>Explorez les compétences par domaine.</p>
        </div>
        <div className="skill-filters" role="group" aria-label="Filtrer les compétences">
          {skillFilters.map(filter => (
            <button key={filter} type="button" className={activeSkillFilter === filter ? 'is-active' : ''} aria-pressed={activeSkillFilter === filter} onClick={() => setActiveSkillFilter(filter)}>{filter}</button>
          ))}
        </div>
        <div className="skills-grid">
          {filteredSkills.map(group => (
            <article className="glass-card skill-card" key={group.title} data-reveal>
              <p className="card-index">{group.domain}</p>
              <h3>{group.title}</h3>
              <div className="tag-list">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projets" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="eyebrow">05 / PROJETS TECHNIQUES</p>
          <h2 id="projects-title">Des outils pensés pour le terrain.</h2>
          <p>Chaque réalisation répond à un besoin opérationnel : mieux suivre, mieux servir et décider avec des informations plus claires.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card glass-card" key={project.title} data-reveal>
              <div className="project-preview" role="img" aria-label={`Aperçu visuel du dashboard ${project.title}`}>
                <div className="preview-browser"><span /><span /><span /><small>CHACKOR / SI</small></div>
                <div className="preview-dashboard">
                  <strong aria-hidden="true">{project.icon}</strong>
                  <div><b>{project.title}</b><i /></div>
                  <small>INDICATEURS · SUIVI · PILOTAGE</small>
                </div>
                <span className="preview-number">0{index + 1}</span>
              </div>
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <p className="project-outcome"><strong>Valeur métier</strong>{project.outcome}</p>
              <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="project-actions">
                <a className="button button-primary" href={project.demo} target="_blank" rel="noopener noreferrer">Démo Live ↗</a>
                <a className="button button-ghost" href={portfolio3dUrl} target="_blank" rel="noopener noreferrer">Voir en 3D ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience-section" id="experience" aria-labelledby="experience-title">
        <div className="section-heading">
          <p className="eyebrow">06 / EXPÉRIENCE</p>
          <h2 id="experience-title">Un parcours professionnel polyvalent.</h2>
        </div>
        <div className="timeline">
          <article data-reveal>
            <span>2020 — Présent</span>
            <div>
              <h3>Développeur Freelance &amp; Entrepreneur Digital — Fondateur de Chackor Organisation</h3>
              <p>Digitalisation de process métiers, formation, conseil et conception de solutions numériques sur mesure (React / Next.js / TypeScript / Supabase).</p>
              <p>Conception et déploiement de tableaux de bord décisionnels (SI) et d’outils métiers : gestion de stock, suivi commercial, monitoring et portails Wi-Fi QR Code.</p>
            </div>
          </article>
          <article data-reveal>
            <span>2013 — Présent</span>
            <div>
              <h3>Technicien Support IT, Systèmes &amp; Réseaux — 13+ ans d’expérience</h3>
              <p>Diagnostic matériel, maintenance préventive/corrective, administration Windows 10/11 et assistance utilisateurs.</p>
              <p>Déploiement, configuration et dépannage de réseaux locaux (LAN/Wi-Fi, TCP/IP, DHCP/DNS, switches, routeurs).</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section creative-section" aria-labelledby="creative-title">
        <div>
          <p className="eyebrow">07 / AU-DELÀ DE L’INFORMATIQUE</p>
          <h2 id="creative-title">La créativité au service de l’expérience.</h2>
          <p>Plus de 10 ans de pratique artistique ont renforcé ma créativité, mon observation, ma précision et mon sens du détail.</p>
          <p>L’entrepreneuriat m’a appris la responsabilité, la gestion, l’organisation, la relation client et l’adaptation.</p>
          <a className="button button-secondary" href={portfolio3dUrl} target="_blank" rel="noopener noreferrer">Explorer mon Portfolio 3D ↗</a>
        </div>
        <div className="creative-note glass-card"><span>FRONTEND / UX / 3D</span><strong>Une compétence différenciante, au service de projets utiles.</strong><span aria-hidden="true">✳</span></div>
      </section>

      <section className="section cv-section" id="cv" aria-labelledby="cv-title">
        <div className="cv-callout glass-card">
          <div><p className="eyebrow">08 / CV</p><h2 id="cv-title">Parcours, compétences, projets.</h2><p>Informaticien expérimenté · Support IT · Systèmes · Réseaux · Solutions SI</p></div>
          <a className="button button-primary" href="/cv">Consulter le CV A4 <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="section-heading">
          <p className="eyebrow">09 / CONTACT</p>
          <h2 id="contact-title">Parlons de vos opérations.</h2>
          <p>Besoin d’un appui IT, d’une infrastructure mieux suivie ou d’un outil pour simplifier votre activité ? Échangeons sur vos priorités.</p>
        </div>
        <div className="contact-grid">
          <address className="contact-details glass-card">
            <p><strong>Disponible à Thiès, Mbour/Saly et Dakar</strong></p>
            <a href="mailto:issakamara958@gmail.com">issakamara958@gmail.com</a>
            <a href="tel:+221776828441">+221 77 682 84 41</a>
            <a href="https://wa.me/221776828441" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            <a href="https://www.linkedin.com/in/issakamara/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </address>
          <form name="contact" method="POST" data-netlify="true" className="contact-form glass-card" onSubmit={handleContactSubmit}>
            <input type="hidden" name="form-name" value="contact" />
            <label htmlFor="nom">Nom<input id="nom" name="nom" type="text" autoComplete="name" required /></label>
            <label htmlFor="email">Email<input id="email" name="email" type="email" autoComplete="email" required /></label>
            <label htmlFor="telephone">Téléphone <span>(optionnel)</span><input id="telephone" name="telephone" type="tel" autoComplete="tel" /></label>
            <label htmlFor="organisation">Organisation <span>(optionnel)</span><input id="organisation" name="organisation" type="text" autoComplete="organization" /></label>
            <label className="form-full" htmlFor="objet">Objet<input id="objet" name="objet" type="text" required /></label>
            <label className="form-full" htmlFor="message">Message<textarea id="message" name="message" rows="5" required /></label>
            <button className="button button-primary form-full" type="submit">Envoyer le message <span aria-hidden="true">↗</span></button>
            {contactStatus && <p className="contact-status form-full" role="status">{contactStatus}</p>}
          </form>
        </div>
      </section>
    </>
  );
};

export default Home;
