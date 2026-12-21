# Issa KAMARA — Portfolio IT & Solutions SI

[![Site](https://img.shields.io/badge/Portfolio-En%20ligne-06B6D4)](https://issa-portfeuil.netlify.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Issa%20Kamara-0A66C2)](https://www.linkedin.com/in/issakamara/)
[![GitHub](https://img.shields.io/badge/GitHub-IssaKamara958-181717)](https://github.com/IssaKamara958)

## Profil

**Issa KAMARA** est informaticien expérimenté basé à **Thiès, Sénégal**, avec plus de **13 ans d’expérience** en support IT, systèmes, réseaux, matériel, maintenance et assistance utilisateurs.

Son positionnement associe :

- **IT** : Support, Windows 10/11, matériel, maintenance, dépannage, LAN/Wi-Fi, TCP/IP, DHCP/DNS, switches et routeurs ;
- **Sécurité & systèmes** : supervision, équipements réseau, connaissance des environnements caméras/IP ;
- **SI** : digitalisation des processus, tableaux de bord décisionnels, gestion de stocks, suivi commercial et monitoring ;
- **Solutions terrain** : applications métiers et portails Wi-Fi QR Code pour les PME, hôtels et entreprises.

Il intervient notamment sur **Thiès, Mbour/Saly et Dakar** et développe ses solutions avec React, Next.js, TypeScript et Supabase.

## Projets

| Projet | Description | Technologies | Démo |
|---|---|---|---|
| Adama Touré — Mini Forage & Solutions Hydrauliques | Tableau de bord de pilotage opérationnel et commercial pour les chantiers hydrauliques, devis et indicateurs clés au Sénégal. | Dashboard SI, React, TypeScript, Aide à la décision | [Voir la démo](https://adama-tour-mini-forage-solutions-hydrauliques.ai.studio/) |
| ETS Touba Gotte — Gestion Commerciale & Suivi | Gestion commerciale, suivi d’activité, analytics et centralisation des flux décisionnels. | Système d’Information, Analytics, Web App, UX/UI | [Voir la démo](https://ets-touba-gotte-adama-konteye-freres.lovable.app/) |
| MetalStock Manager | ERP de gestion des stocks, clients, fournisseurs, devis, factures, livraisons et inventaires. | React, TypeScript, Electron, Prisma, SQLite | [Portfolio 3D](https://issa-kamara-portfolio-3d.web.app/) |
| Security Monitoring Dashboard | Supervision de caméras IP, équipements, sites, alertes et interventions. | React, TypeScript, Tailwind, Monitoring | [Portfolio 3D](https://issa-kamara-portfolio-3d.web.app/) |
| WiFiQRCode | Générateur et portail de partage Wi-Fi via QR Code, adapté aux hôtels et entreprises. | React, Wi-Fi, JavaScript, QR | [Portfolio 3D](https://issa-kamara-portfolio-3d.web.app/) |
| Senegal Energy Xool | Web app interactive de présentation et d’exploitation de données énergétiques. | Dashboard, Data, Next.js, UX | [Portfolio 3D](https://issa-kamara-portfolio-3d.web.app/) |
| Chackor Shop | E-commerce pour digitaliser la présentation, la gestion commerciale et la vente de produits. | Web App, TypeScript, Firebase, Database | [Portfolio 3D](https://issa-kamara-portfolio-3d.web.app/) |
| Portfolio 3D | Présentation immersive des projets techniques et créatifs. | React, Three.js, UX/UI | [Explorer](https://issa-kamara-portfolio-3d.web.app/) |

## Stack technique

### IT, Systèmes & Réseaux

- Support informatique et assistance utilisateurs ;
- Windows 10/11, maintenance préventive/corrective ;
- TCP/IP, IPv4, LAN, Wi-Fi, DHCP/DNS ;
- RJ45, switches, routeurs ;
- PowerShell ;
- VLAN/VPN : notions ;
- Supervision, caméras IP, ONVIF/RTSP : montée en compétence.

### Développement Web & SI

- React, Next.js, TypeScript, JavaScript ;
- Node.js, Express, REST API ;
- PostgreSQL, Supabase, Firebase, SQL ;
- Figma, UX/UI et responsive design ;
- Git, GitHub, VS Code, Netlify ;
- Dashboards SI, analytics et aide à la décision.

## Architecture du portfolio

```text
public/
├── index.html        # SEO, Open Graph/Twitter, Schema.org et détection Netlify Forms
├── assets/images/    # images publiques
├── robots.txt        # règles d’exploration
├── sitemap.xml       # routes indexables
└── _redirects        # fallback SPA Netlify

src/
├── pages/
│   ├── Home.js       # landing page, projets, filtres, animations et formulaire
│   └── Home.css      # système visuel, bento grid et responsive
├── components/
│   └── Cv/           # CV web A4 et styles d’impression isolés
├── layouts/
│   ├── Navbar/       # navigation sticky, progression et accès rapide mobile
│   └── Footer/
├── App.js            # routage React
└── index.css
```

## Expérience & identité visuelle

- Thème sombre premium avec halos, trame technique et cartes glassmorphism.
- Grilles Bento, cartes projets avec aperçu animé et bénéfice métier.
- Rôle professionnel animé, statut de disponibilité et révélations au défilement.
- Filtres interactifs par compétence : infrastructure, développement/SI et outils métiers.
- Barre de navigation flottante avec progression de lecture, section active et accès rapide mobile.
- Animations réduites automatiquement avec `prefers-reduced-motion`.
- Mise en page mobile-first avec zones tactiles confortables et prévention des débordements horizontaux.

## Installation locale

Prérequis : Node.js LTS et npm.

```bash
git clone https://github.com/IssaKamara958/portfolio.git
cd portfolio
npm install
npm run dev
```

Pour ce projet React, la commande de développement habituelle est aussi disponible :

```bash
npm start
```

Le serveur local s’ouvre généralement sur `http://localhost:3000`.

## Build de production

```bash
npm run build
```

Le dossier généré est `build/`.

## Déploiement Netlify

- Build command : `npm run build`
- Publish directory : `build`
- Framework : Create React App

Le formulaire Netlify conserve `name="contact"`, `method="POST"` et `data-netlify="true"`. Une forme HTML masquée dans `public/index.html` permet à Netlify de détecter le formulaire au build ; les noms de ses champs doivent rester alignés avec le formulaire React.

## Téléchargement du CV

La page `/cv` reprend la structure professionnelle en deux colonnes. Le bouton flottant **Télécharger / Imprimer** lance `window.print()`.

Dans la fenêtre d’impression :

1. sélectionner **Format A4** ;
2. choisir l’orientation **Portrait** ;
3. activer l’impression des graphiques/couleurs ;
4. enregistrer au format PDF.

## Coordonnées professionnelles

- **Localisation** : Thiès, Sénégal
- **Zones** : Thiès, Mbour/Saly, Dakar
- **Email** : [issakamara958@gmail.com](mailto:issakamara958@gmail.com)
- **Téléphone / WhatsApp** : [+221 77 682 84 41](https://wa.me/221776828441)
- **Portfolio** : [issa-portfeuil.netlify.app](https://issa-portfeuil.netlify.app/)
- **Portfolio 3D** : [issa-kamara-portfolio-3d.web.app](https://issa-kamara-portfolio-3d.web.app/)
- **GitHub** : [github.com/IssaKamara958](https://github.com/IssaKamara958)
- **LinkedIn** : [linkedin.com/in/issakamara](https://www.linkedin.com/in/issakamara/)
