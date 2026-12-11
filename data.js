/* =====================================================================
   data.js — TOUT le contenu modifiable du portfolio est ici.
   Ne touchez pas à index.html / style.css / app.js pour changer un texte.
   Cherchez les balises  // [MODIFIER ICI]
   Images : remplacez les URL placehold.co par vos fichiers, ex. "assets/buki-1.jpg"
   ===================================================================== */

// Petit utilitaire : génère une image provisoire avec ses dimensions idéales.
const ph = (w, h, label) => `https://placehold.co/${w}x${h}/E5E5E0/666660?text=${encodeURIComponent(label + ' ' + w + 'x' + h)}`;

const PORTFOLIO_DATA = {

  // [MODIFIER ICI] Identité & coordonnées
  brand: "Flory MPOYI",                       // [MODIFIER ICI] affiché en haut à gauche
  email: "mpoyi.fm@gmail.com",                  // [MODIFIER ICI]
  whatsapp: "243833810857",                          // [MODIFIER ICI] numéro international, sans + ni espaces
  whatsappMessage: "Bonjour, j'ai vu votre portfolio et j'aimerais discuter d'un projet.",
  social: [                                          // [MODIFIER ICI] liens réseaux
    { label: "Facebook",   url: "https://www.facebook.com/people/Flory-Mpoyi/pfbid0Za25HTABTxTFQrndqchvDHoqC3NWVwRyzD3NQx7eQEqFMgJpCdT218mffsKoA9ntl/" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/votreprofil" },
    { label: "Instagram", url: "https://www.instagram.com/iamryfl0" }
  ],

  // [MODIFIER ICI] Navigation
  nav: [
    { label: "Projets",  href: "#projets" },
    { label: "Galerie",  href: "#galerie" },
    { label: "Services", href: "#services" },
    { label: "À propos", href: "#apropos" }
  ],
  navCta: "Me contacter",

  // [MODIFIER ICI] Hero
  hero: {
    available: true,                                 // false = badge masqué
    availableText: "Disponible pour nouveaux projets",
    title: "Identité visuelle, Design graphique, Packaging & 3D.", // [MODIFIER ICI]
    subtitle: "Designer graphique et créateur visuel basé à Kinshasa. J’accompagne les entreprises et startups de l'idée initiale jusqu'au lancement digital et physique.",
    ctaProjects: "Voir mes projets",
    ctaContact: "Discuter sur WhatsApp"
  },

  // Filtres (les noms doivent correspondre EXACTEMENT aux catégories des projets, majuscules comprises)
  filters: ["Tous", "Identité Visuelle", "Design Graphique", "Packaging & 3D"],

  // [MODIFIER ICI] 4 projets phares. Image principale idéale : 1600x1067 ; secondaires : 1200x800
  projects: [
    {
      id: "buki", title: "Buki", categories: ["Identité Visuelle", "Design Graphique"],
      tagline: "[À COMPLÉTER : une phrase d'accroche]",
      cover: ph(1600, 1067, "Visuel Buki"),
      gallery: [ph(1200, 800, "Buki 2"), ph(1200, 800, "Buki 3"), ph(1200, 800, "Buki 4")],
      client: "[À COMPLÉTER : client]", role: "[À COMPLÉTER : rôle]", year: "2026", tools: "Figma, Illustrator",
      context: "[À COMPLÉTER : contexte du projet et défi principal à relever.]",
      direction: "[À COMPLÉTER : concept, couleurs, typographies, intentions.]",
      deliverables: "[À COMPLÉTER : logo, charte graphique, maquettes d'interface...]",
      impact: "[À COMPLÉTER : résultats, chiffres, retours du client.]"
    },
    {
      id: "karibu", title: "Karibu", categories: ["Design Graphique"],
      tagline: "[À COMPLÉTER : une phrase d'accroche]",
      cover: ph(1600, 1067, "Visuel Karibu"),
      gallery: [ph(1200, 800, "Karibu 2"), ph(1200, 800, "Karibu 3"), ph(1200, 800, "Karibu 4")],
      client: "[À COMPLÉTER : client]", role: "[À COMPLÉTER : rôle]", year: "2026", tools: "Figma",
      context: "[À COMPLÉTER : contexte du projet et défi principal à relever.]",
      direction: "[À COMPLÉTER : parcours utilisateur, design system, choix d'interface.]",
      deliverables: "[À COMPLÉTER : wireframes, maquettes, prototype cliquable...]",
      impact: "[À COMPLÉTER : résultats des tests, nombre d'utilisateurs, retours.]"
    },
    {
      id: "imani", title: "Imani", categories: ["Identité Visuelle", "Packaging & 3D"],
      tagline: "[À COMPLÉTER : une phrase d'accroche]",
      cover: ph(1600, 1067, "Visuel Imani"),
      gallery: [ph(1200, 800, "Imani 2"), ph(1200, 800, "Imani 3"), ph(1200, 800, "Imani 4")],
      client: "[À COMPLÉTER : client]", role: "[À COMPLÉTER : rôle]", year: "2026", tools: "Illustrator, Photoshop, Mockups 3D",
      context: "[À COMPLÉTER : contexte du projet et défi principal à relever.]",
      direction: "[À COMPLÉTER : univers de marque, matières, couleurs, packaging.]",
      deliverables: "[À COMPLÉTER : logo, packaging, mockups 3D, supports de communication...]",
      impact: "[À COMPLÉTER : résultats, lancement, retours du client.]"
    },
    {
      id: "yekola", title: "Yekola", categories: ["Identité Visuelle", "Design Graphique"],
      tagline: "[À COMPLÉTER : une phrase d'accroche]",
      cover: ph(1600, 1067, "Visuel Yekola"),
      gallery: [ph(1200, 800, "Yekola 2"), ph(1200, 800, "Yekola 3"), ph(1200, 800, "Yekola 4")],
      client: "[À COMPLÉTER : client]", role: "[À COMPLÉTER : rôle]", year: "2026", tools: "Figma, Illustrator",
      context: "[À COMPLÉTER : contexte du projet et défi principal à relever.]",
      direction: "[À COMPLÉTER : identité, ton, système d'interface.]",
      deliverables: "[À COMPLÉTER : identité visuelle, interface, guide de marque...]",
      impact: "[À COMPLÉTER : résultats, adoption, retours du client.]"
    }
  ],

  // [MODIFIER ICI] Galerie (6 à 8 visuels). Hauteurs variées = effet masonry.
  gallery: [
    { src: ph(900, 1200, "Affiche"),        caption: "Affiche — [À COMPLÉTER : titre]" },
    { src: ph(1200, 800, "Couverture"),     caption: "Couverture événementielle — [À COMPLÉTER]" },
    { src: ph(1000, 1000, "Reseaux"),       caption: "Visuel réseaux sociaux — [À COMPLÉTER]" },
    { src: ph(800, 1100, "Flyer"),          caption: "Flyer — [À COMPLÉTER]" },
    { src: ph(1200, 800, "Couverture 2"),   caption: "Couverture événementielle — [À COMPLÉTER]" },
    { src: ph(900, 1200, "Affiche 2"),      caption: "Affiche — [À COMPLÉTER]" },
    { src: ph(1000, 1000, "Reseaux 2"),     caption: "Visuel réseaux sociaux — [À COMPLÉTER]" },
    { src: ph(800, 1100, "Flyer 2"),        caption: "Flyer — [À COMPLÉTER]" }
  ],

  // [MODIFIER ICI] Services
  services: [
    { title: "Identité de marque & charte graphique", items: ["Logo et déclinaisons", "Palette et typographies", "Charte graphique PDF", "Papeterie et supports"] },
    { title: "Design graphique", items: ["Affiches et flyers", "Visuels réseaux sociaux", "Couvertures événementielles", "Supports print et digitaux"] },
    { title: "Packaging & mockups 3D", items: ["Design d'emballages", "Mockups 3D réalistes", "Visuels produit", "Fichiers prêts à imprimer"] }
  ],

  // [MODIFIER ICI] Processus
  process: [
    { title: "Découverte",          text: "[À COMPLÉTER : brief, objectifs, audit]" },
    { title: "Direction créative",  text: "[À COMPLÉTER : pistes, moodboards]" },
    { title: "Conception",          text: "[À COMPLÉTER : design, itérations]" },
    { title: "Livraison",           text: "[À COMPLÉTER : fichiers, suivi]" }
  ],

  // [MODIFIER ICI] À propos. Portrait idéal : 1200x1500 (4:5)
  about: {
    portrait: "https://placehold.co/1200x1500/E5E5E0/666660?text=Portrait+4:5+1200x1500",
    lead: "[À COMPLÉTER : une phrase forte qui résume qui vous êtes.]",
    bio: "[À COMPLÉTER : parcours, formation, expériences, ville.]",
    approach: "[À COMPLÉTER : votre approche du design, vos valeurs, votre façon de travailler avec les clients.]",
    tools: ["Photoshop", "Illustrator", "Figma", "Affinity"]
  },

  // [MODIFIER ICI] Footer
  footer: { title: "Parlons de votre prochain projet.", copyText: "Copier l'adresse e-mail", copyright: "© 2026 Flory MPOYI" }
};
