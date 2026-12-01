export type Projet = {
  id: number;
  titre: string;
  description: string;
  image: string;
  techno: string[];
  lien: string;
  categorie: "web" | "design" | "video" | "branding" | "event";
};

export const projets: Projet[] = [
  {
    id: 1,
    titre: "ProxiTalents",
    description:
      "Plateforme de mise en relation entre talents et entreprises avec un système de matching intelligent.",
    image: "/web/ProxiTalent.jpg",
    techno: ["MERN", "Tailwind", "MongoDB"],
    lien: "https://proxitalents-frontend.onrender.com",
    categorie: "web",
  },

  {
    id: 2,
    titre: "Affiche Rentrée Scolaire",
    description:
      "Création d’une affiche professionnelle pour une campagne de rentrée scolaire 2024-2025.",
    image: "/affiche/jfsiscolaire.png",
    techno: ["Canva", "IA"],
    lien:
      "https://drive.google.com/file/d/1XzxQQdP9MoobpQMpZtelJtaVS64W0tvP/view?usp=sharing",
    categorie: "design",
  },

  {
    id: 3,
    titre: "TodoApp Business",
    description:
      "Application de gestion de tâches moderne avec interface fluide et réactive.",
    image: "/web/TodoApp.jpg",
    techno: ["React", "Node.js", "MongoDB"],
    lien: "https://todoappnext.onrender.com",
    categorie: "web",
  },

  {
    id: 4,
    titre: "HorairesApp",
    description:
      "Application web de gestion d’accès basée sur les horaires de travail.",
    image: "/web/HorrairesApp.jpg",
    techno: ["Node.js", "Express"],
    lien: "https://web-app-horaires.onrender.com/",
    categorie: "web",
  },

  {
    id: 5,
    titre: "Campagne Salubrité & Recyclage",
    description:
      "Conception d’une affiche de sensibilisation pour un projet de recyclage urbain.",
    image: "/affiche/psr.png",
    techno: ["Canva", "IA"],
    lien:
      "https://drive.google.com/file/d/1L7iu86HLRrIWgcoRoOyL00cZSpJoB4Gz/view?usp=sharing",
    categorie: "design",
  },

  {
    id: 6,
    titre: "Mini Calculatrice Web",
    description:
      "Application web simple de calcul avec interface intuitive et rapide.",
    image: "/web/MiniCalculatrice.jpg",
    techno: ["HTML", "Tailwind", "JavaScript"],
    lien: "https://mini-calculatrice.vercel.app/",
    categorie: "web",
  },

  // 🎨 DESIGN GRAPHIQUE — AFFICHES & VISUELS RÉSEAUX SOCIAUX

  ...(
    [
      ["Allez les Éléphants", "Visuel de soutien aux Éléphants de Côte d'Ivoire (CIV vs Norvège) aux couleurs de SALIMTECH SOLUTIONS.", "allez-les-elephants"],
      ["Bon début de mois de Juillet", "Visuel de vœux mensuels pour l'Honorable Alain Adja, Député de Port-Bouët.", "bon-debut-juillet"],
      ["Assemblée Municipale JMCI", "Affiche d'annonce de l'Assemblée Municipale des Jeunes Maires de Côte d'Ivoire – Port-Bouët.", "assemblee-municipale"],
      ["8 Mars – Journée de la Femme", "Visuel pour la Journée internationale des droits de la femme pour Femmes de Destinées.", "8-mars-femmes-de-destinees"],
      ["65 ans de l'Indépendance", "Affiche de célébration de la fête de l'indépendance pour l'AJMCI Adjouffou.", "65-ans-independance"],
      ["Success Lab – Prépa BEPC & BAC", "Affiche promotionnelle des cours de préparation aux examens BEPC et BAC.", "success-lab-bepc-bac"],
      ["Journée de la Paix – Port-Bouët Tourisme", "Affiche carrée pour la Journée de la Paix avec citation de Félix Houphouët-Boigny.", "journee-de-la-paix"],
      ["Journée Internationale de la Paix", "Visuel conceptuel (puzzle) pour la Plate-Forme de Services de Port-Bouët.", "journee-paix-puzzle"],
      ["Recrutement Agent d'entretien", "Affiche d'offre d'emploi avec conditions et dossier à fournir pour la PFS Port-Bouët.", "recrutement-agent-entretien"],
      ["Garba Choco", "Visuel publicitaire pour un restaurant de garba à Vridi Canal.", "garba-choco"],
      ["Bonjour Décembre – L'escalier de l'année", "Visuel de début de mois avec graphique en escalier pour le Centre Pilote de Port-Bouët.", "bonjour-decembre"],
      ["Décembre – Chapitre 12", "Visuel de vœux du mois de décembre pour la Plate-Forme de Services de Port-Bouët.", "decembre-chapitre-12"],
      ["Financement de projet – PFS", "Affiche paysage pour le programme de financement et d'accompagnement de projets.", "financement-projet-pfs"],
      ["Classement Commune Préférée", "Visuel podium du classement des communes préférées des Ivoiriens.", "classement-commune-preferee"],
      ["Port-Bouët classé 3e", "Visuel de félicitations pour la 3e place de Port-Bouët au Salon des collectivités.", "port-bouet-classe-3e"],
      ["Opération J'écoute ma radio", "Mockups de t-shirts pour la campagne « Opération J'écoute ma radio ».", "operation-jecoute-ma-radio"],
      ["Nesher Travel Agency", "Visuel de présentation des services d'une agence de voyage.", "nesher-agence-voyage"],
      ["Jeu Pronostic Port-Bouët Tourisme", "Affiche de jeu concours pronostic de match (FC Castilla vs Vanou FC).", "jeu-pronostic"],
      ["Abidjan, Carrefour des Cultures 2026", "Affiche officielle de l'événement culturel « Jeunesse et cohésion sociale ».", "abidjan-carrefour-cultures"],
      ["Stack Wallet Meetup", "Affiche du meetup Web3 & Privacy organisé au Centre Pilote de Port-Bouët.", "stack-wallet-meetup"],
      ["Campagne Foraine Gratuite de Santé", "Visuel d'annonce de soins médicaux gratuits au Centre Pilote de Port-Bouët.", "campagne-foraine-sante"],
      ["Bon début de semaine – PFS", "Visuel de motivation hebdomadaire pour la Plate-Forme de Services de Port-Bouët.", "bon-debut-de-semaine"],
      ["Offre d'emploi – Responsable d'agence de voyage", "Affiche de recrutement avec conditions, rémunération et lieu de dépôt.", "offre-emploi-agence-voyage"],
      ["Recrutement Danseurs", "Visuel de recrutement décalé pour la Plate-Forme de Services de Port-Bouët.", "recrutement-danseurs"],
      ["SALIMTECH soutient les Éléphants", "Visuel futuriste low-poly de soutien à l'équipe nationale de Côte d'Ivoire.", "salimtech-soutient-elephants"],
      ["Portrait SALIM", "Affiche portrait style gravure à l'encre pour l'identité personnelle de SalimTech Solutions.", "portrait-salim"],
      ["Formation Montage Vidéo – CapCut", "Affiche de formation gratuite aux bases de CapCut pour Youth Evolution.", "montage-video-capcut"],
      ["Septembre – On passe à l'action", "Visuel de rentrée au style éditorial pour Youth Evolution à Port-Bouët.", "septembre-youth-evolution"],
      ["Octobre Rose", "Visuel de sensibilisation à la lutte contre le cancer du sein pour Youth Evolution.", "octobre-rose"],
      ["Formation Google Forms & Sheets", "Affiche de formation en ligne sur la collecte et l'analyse de données pour Volontaires Ensemble.", "formation-google-forms"],
      ["Maîtrise de la collecte de données – Teaser", "Visuel teaser « Loading… » annonçant une formation à venir pour Volontaires Ensemble.", "collecte-donnees-loading"],
      ["Audience avec le Coordonnateur – PFS", "Affiche d'information avec QR code pour les demandes d'audience à la Mission Locale de Port-Bouët.", "audience-coordonnateur-pfs"],
      ["Bon mois d'Octobre – PFS", "Visuel de vœux mensuels aux couleurs de la Plate-Forme de Services de Port-Bouët.", "bon-mois-octobre"],
      ["Avis important – Fin de la tolérance", "Affiche d'annonce officielle pour la coordination des acteurs du transport à Port-Bouët.", "avis-fin-tolerance"],
      ["Fati Boutique – Sacs Summer Vibes", "Visuel publicitaire produit présentant 4 styles de sacs pour une boutique de mode.", "fati-boutique-sacs"],
      ["MK Service", "Visuel publicitaire pour un service de transfert d'unités et de souscriptions mobiles.", "mk-service"],
      ["Vision Board Tour 2026", "Affiche de parrainage pour un programme de leadership destiné aux élèves en classes d'examen.", "vision-board-tour-2026"],
      ["Conférence – Le mariage et ses avantages", "Affiche de conférence religieuse avec thème, date, horaires et lieu.", "conference-mariage"],
      ["Grande Ziaara – JFSI", "Affiche d'événement pour la 6e édition de la Grande Ziaara organisée par le JFSI.", "grande-ziaara"],
      ["Souna Kary – AJMCI Adjouffou", "Visuel format story pour une campagne de partage de rupture du jeûne.", "souna-kary"],
    ] as [string, string, string][]
  ).map(([titre, description, fichier], i): Projet => ({
    id: 100 + i,
    titre,
    description,
    image: `/design/${fichier}.jpg`,
    techno: ["Canva", "IA"],
    lien: `/design/${fichier}.jpg`,
    categorie: "design",
  })),
];
