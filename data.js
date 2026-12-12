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
  email: "mpoyi.fm@gmail.com",                // [MODIFIER ICI] le bouton e-mail ouvre la messagerie vers cette adresse
  whatsapp: "243833810857",                   // [MODIFIER ICI] numéro international, sans + ni espaces
  whatsappMessage: "Bonjour, j'ai vu votre portfolio et j'aimerais discuter d'un projet.", // [MODIFIER ICI]
  social: [                                   // [MODIFIER ICI] liens réseaux
    { label: "Facebook",   url: "https://www.facebook.com/people/Flory-Mpoyi/pfbid0Za25HTABTxTFQrndqchvDHoqC3NWVwRyzD3NQx7eQEqFMgJpCdT218mffsKoA9ntl/" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/votreprofil" },   // [MODIFIER ICI] mettez votre vrai profil
    { label: "Instagram", url: "https://www.instagram.com/iamryfl0" }
  ],

  // [MODIFIER ICI] Navigation
  nav: [
    { label: "Projets",  href: "#projets" },
    { label: "Événement", href: "#galerie" },
    { label: "Affiches", href: "#affiches" },
    { label: "Services", href: "#services" },
    { label: "À propos", href: "#apropos" }
  ],
  navCta: "Me contacter",

  // [MODIFIER ICI] Hero
  hero: {
    available: true,                                 // false = badge masqué
    availableText: "Disponible pour nouveaux projets",
    title: "Identité visuelle, Design graphique, Packaging & 3D.", // [MODIFIER ICI]
    subtitle: "Designer graphique et créateur visuel basé à Kinshasa. J’accompagne les entreprises et startups de l'idée initiale jusqu'au lancement digital et physique.", // [MODIFIER ICI]
    ctaProjects: "Voir mes projets",
    ctaContact: "Discuter sur WhatsApp"
  },

  // Filtres (les noms doivent correspondre EXACTEMENT aux catégories des projets, majuscules comprises)
  filters: ["Tous", "Identité Visuelle", "Design Graphique", "Packaging & 3D"],

  // [MODIFIER ICI] 4 projets phares. Image principale idéale : 1600x1067 ; secondaires : 1200x800
  // Pour chaque projet : client, role, year, tools, tagline et les 4 blocs de texte sont modifiables.
  projects: [
    {
      id: "buki", title: "Buki", categories: ["Identité Visuelle", "Design Graphique"],
      tagline: "Une identité claire et mémorable, pensée pour se décliner partout.",   // [MODIFIER ICI]
      cover: "assets/Buki.png",                                           // [MODIFIER ICI] image
      gallery: ["assets/Buki 1.png", "assets/Buki 2.png", "assets/Buki 3.png"], // [MODIFIER ICI] images
      client: "Buki", role: "Direction artistique, identité visuelle", year: "2026", tools: "Illustrator, Figma, Photoshop", // [MODIFIER ICI]
      context: "Buki avait besoin d'une image de marque distinctive pour se faire reconnaître dès son lancement. Le défi : rester simple et lisible tout en se démarquant d'un marché où beaucoup de marques se ressemblent.", // [MODIFIER ICI]
      direction: "Un logo épuré, une palette limitée et une typographie lisible. Chaque choix visuel a été testé sur plusieurs supports pour garantir la cohérence, du petit écran de téléphone à l'affiche.", // [MODIFIER ICI]
      deliverables: "Logo et déclinaisons, palette de couleurs, choix typographiques, charte graphique, modèles de supports de communication.", // [MODIFIER ICI]
      impact: "Une identité cohérente, facile à appliquer par l'équipe, qui rend la marque immédiatement reconnaissable sur tous ses supports." // [MODIFIER ICI]
    },
    {
      id: "karibu", title: "Karibu", categories: ["Design Graphique"],
      tagline: "L'application qui simplifie l'organisation d'événements.",              // [MODIFIER ICI]
      cover: "assets/Karibu.png",                                         // [MODIFIER ICI] image
      gallery: ["assets/Karibu 1.png", "assets/Karibu 2.png", ph(1200, 800, "Karibu 3")], // [MODIFIER ICI] images
      client: "Projet personnel (Karibu by ryflo)", role: "Conception de l'application et du design", year: "2026", tools: "Figma, Illustrator", // [MODIFIER ICI]
      context: "Karibu aide à créer et gérer des événements (mariages, conférences, soirées) : invitations, réponses des invités et organisation. Le défi : proposer une expérience aussi fluide et soignée que les grandes applications du quotidien.", // [MODIFIER ICI]
      direction: "Un univers noir, blanc et doré tiré du logo, des écrans aérés et des chargements en formes grisées plutôt qu'un indicateur qui tourne. Le tout suit un système de composants cohérent d'un écran à l'autre.", // [MODIFIER ICI]
      deliverables: "Logo en trois versions, maquettes de l'application, système de composants, parcours de création d'un événement.", // [MODIFIER ICI]
      impact: "L'application est en phase de test avec de premiers utilisateurs, dont les retours guident les prochaines améliorations de l'interface." // [MODIFIER ICI]
    },
    {
      id: "imani", title: "Imani", categories: ["Identité Visuelle", "Packaging & 3D"],
      tagline: "Une marque et un emballage qui donnent envie de prendre le produit en main.", // [MODIFIER ICI]
      cover: "assets/Imani.png",                                          // [MODIFIER ICI] image
      gallery: [ph(1200, 800, "Imani 2"), ph(1200, 800, "Imani 3"), ph(1200, 800, "Imani 4")], // [MODIFIER ICI] images
      client: "Imani", role: "Identité visuelle, packaging, mockups 3D", year: "2026", tools: "Illustrator, Photoshop, Mockups 3D", // [MODIFIER ICI]
      context: "Imani souhaitait lancer un produit avec une présence forte en rayon comme en ligne. Le défi : créer une marque crédible et un packaging qui se remarque sans surcharger.", // [MODIFIER ICI]
      direction: "Un univers de marque chaleureux, des couleurs franches et un packaging aux formes simples. Des mockups 3D réalistes ont permis de valider le rendu avant toute impression.", // [MODIFIER ICI]
      deliverables: "Logo, charte graphique, design du packaging, mockups 3D, visuels produit pour les réseaux sociaux, fichiers prêts à imprimer.", // [MODIFIER ICI]
      impact: "Un lancement appuyé par des visuels professionnels, et un packaging validé avant production, ce qui a évité les mauvaises surprises à l'impression." // [MODIFIER ICI]
    },
    {
      id: "yekola", title: "Yekola", categories: ["Identité Visuelle", "Design Graphique"],
      tagline: "Une identité accessible et moderne pour l'éducation.",                  // [MODIFIER ICI]
      cover: "assets/Yekola.png",                                         // [MODIFIER ICI] image
      gallery: ["assets/Yekola 1.png", "assets/Yekola 2.png", "assets/Yekola 3.png"], // [MODIFIER ICI] images
      client: "Yekola", role: "Identité visuelle, supports graphiques", year: "2026", tools: "Illustrator, Figma, Photoshop", // [MODIFIER ICI]
      context: "Yekola avait besoin d'une identité qui inspire confiance aux familles tout en restant moderne et proche des jeunes. Le défi : trouver un ton sérieux sans être froid.", // [MODIFIER ICI]
      direction: "Des formes arrondies, des couleurs vives mais maîtrisées et une typographie très lisible. Le ton visuel est accueillant et le système graphique reste simple à reproduire.", // [MODIFIER ICI]
      deliverables: "Logo, charte graphique, guide de marque, affiches et visuels pour les réseaux sociaux.", // [MODIFIER ICI]
      impact: "Une image de marque unifiée sur tous les supports, plus facile à reconnaître et à utiliser par l'équipe au quotidien." // [MODIFIER ICI]
    }
  ],

  // [MODIFIER ICI] Rubrique 1 : couverture événementielle
  galleryTitle: "Couverture événementielle",           // [MODIFIER ICI] titre de la rubrique
  gallery: [
    { src: "assets/Affiche pricipale.png", caption: "Je sais qui je suis — Affiche principale" },   // [MODIFIER ICI] image + légende
    { src: "assets/Invite.png",             caption: "Je sais qui je suis — Affiche d'invité" },
    { src: "assets/Rollup.png",             caption: "Je sais qui je suis — Roll-up" },
    { src: "assets/Bache.png",              caption: "Je sais qui je suis — Bâche" },
    { src: "assets/Invite2.png",            caption: "Je sais qui je suis — Affiche d'invité" },
    { src: "assets/Polos.png",              caption: "Je sais qui je suis — Polos de l'événement" }
  ],

  // [MODIFIER ICI] Rubrique 2 : diverses affiches (créations à l'unité)
  postersTitle: "Diverses affiches",                   // [MODIFIER ICI] titre de la rubrique
    posters: [
    { src: "assets/Application mobile (1).jpg",        caption: "Application mobile" },               // [MODIFIER ICI] image + légende
    { src: "assets/fauteuil.jpg",                      caption: "Fauteuil" },
    { src: "assets/Affiche campagne électoral.jpg",    caption: "Affiche de campagne électorale" },
    { src: "assets/affiche électorale.jpg",            caption: "Affiche électorale" },
    { src: "assets/affiche couverture single.jpg",     caption: "Couverture de single" },
    { src: "assets/Affiche Anniversaire.jpg",          caption: "Affiche d'anniversaire" }
  ],
   
  // [MODIFIER ICI] Services
  services: [
    { title: "Identité de marque & charte graphique", items: ["Logo et déclinaisons", "Palette et typographies", "Charte graphique PDF", "Papeterie et supports"] },
    { title: "Design graphique", items: ["Affiches et flyers", "Visuels réseaux sociaux", "Couvertures événementielles", "Supports print et digitaux"] },
    { title: "Packaging & mockups 3D", items: ["Design d'emballages", "Mockups 3D réalistes", "Visuels produit", "Fichiers prêts à imprimer"] }
  ],

  // [MODIFIER ICI] Processus
  process: [
    { title: "Découverte",          text: "On échange sur votre projet, vos objectifs et votre public." },   // [MODIFIER ICI]
    { title: "Direction créative",  text: "Je propose des pistes et un moodboard à valider ensemble." },
    { title: "Conception",          text: "Je crée les visuels, puis on ajuste en quelques allers-retours." },
    { title: "Livraison",           text: "Vous recevez tous les fichiers prêts à l'emploi, avec un suivi." }
  ],

  // [MODIFIER ICI] À propos. Portrait idéal : 1200x1500 (4:5)
  about: {
    portrait: "assets/Profil.jpg", // [MODIFIER ICI] image
    lead: "Je transforme des idées en images claires, soignées et mémorables.",           // [MODIFIER ICI]
    bio: "Designer graphique basé à Kinshasa, je crée des identités visuelles, des supports de communication et des visuels de packaging pour des entreprises, des startups et des événements. Je travaille aussi sur mes propres projets, comme l'application Karibu.", // [MODIFIER ICI]
    approach: "Je pars toujours de votre objectif avant de dessiner quoi que ce soit. Mon travail est simple, lisible et cohérent, et je reste proche de mes clients à chaque étape pour que le résultat leur ressemble vraiment.", // [MODIFIER ICI]
    tools: ["Photoshop", "Illustrator", "Figma", "Affinity"]                             // [MODIFIER ICI]
  },

  // [MODIFIER ICI] Footer (le bouton e-mail ouvre la messagerie avec un message prérempli)
  footer: {
    title: "Parlons de votre prochain projet.",                                          // [MODIFIER ICI]
    mailLabel: "M'écrire un e-mail",                                                     // [MODIFIER ICI] texte du bouton
    mailSubject: "Nouveau projet — prise de contact",                                    // [MODIFIER ICI] objet du mail
    mailBody: "Bonjour Flory,\n\nJ'ai vu votre portfolio et j'aimerais discuter d'un projet :\n\n- Type de projet :\n- Délai souhaité :\n- Budget approximatif :\n\nMerci !", // [MODIFIER ICI] message prérempli
    copyright: "© 2026 Flory MPOYI"                                                      // [MODIFIER ICI]
  }
};
