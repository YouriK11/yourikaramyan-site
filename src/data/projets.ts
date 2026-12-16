// The six project pages (/projets/<slug>/), in display order, and their card on the home page.
// Youri, 26/10/2026: the site is a professional portfolio. It shows what he did, what he achieved and with which
// tools. Titles and dates come from the CV (sources/CV_Youri_Karamyan.pdf); figures only from the validated list in
// docs/suivi.md (Youri's answers of 27/10/2026 included). Nothing is made up: what is missing is listed in
// docs/suivi.md.
// The slug is also the "projet" field of src/data/profil.ts, so the timeline links to the page.
import type { ImageMetadata } from 'astro';
import ecranFil from '../assets/monarc/app-fil.jpg';
import grilleInstagram from '../assets/monarc/instagram-grille.jpg';
import statsTiktok from '../assets/monarc/tiktok-stats.jpg';
import logoBoutique from '../assets/projets/boutique-logo.jpg';
import gobeletsGobeat from '../assets/projets/gobeat-gobelets.jpg';
import enseigneGobeat from '../assets/projets/gobeat-enseigne.jpg';
import dividedGroupe from '../assets/divided/groupe.png';
import dividedDepenses from '../assets/divided/depenses.png';
import dividedNouvelleDepense from '../assets/divided/nouvelle-depense.png';
import sillageLogo from '../assets/sillage/logo.png';
import sillageUnique from '../assets/sillage/l-unique.png';
import sillageCarnet from '../assets/sillage/le-carnet.png';
import sillageBoite from '../assets/sillage/la-boite.png';
import sillageCercle from '../assets/sillage/le-cercle.png';
import sillageEtiquette from '../assets/sillage/etiquette.png';
import sillageSiteV1 from '../assets/sillage/site-v1.webp';
import sillageSiteV2 from '../assets/sillage/site-v2.webp';
import sillageTeaser from '../assets/sillage/teaser.webp';
import { PROFIL } from './profil';

export interface Chiffre {
  libelle: string;
  /** A number that counts up (src/components/Compteur.astro)... */
  valeur?: number;
  decimales?: number;
  prefixe?: string;
  suffixe?: string;
  /** ...or a fixed text ("2 M", "2e")... */
  texte?: string;
  /** ...read this way by screen readers, when the symbols would be read literally ("+500" is "Plus de 500"). */
  lecture?: string;
}

export interface Image {
  src: ImageMetadata;
  alt: string;
  legende: string;
  /** A logo sits on a white tile, never cropped (shown in the page header). */
  logo?: boolean;
  /** Screenshots shown in a phone frame (src/components/Telephone.astro); camera: the capture shows a status bar. */
  telephone?: { camera: boolean };
}

export interface Etape {
  titre: string;
  texte: string[];
}

export interface Projet {
  slug: string;
  titre: string;
  /** Dates as on the CV, with the place for the academic project ("HEPL, 2025"). */
  periode: string;
  role: string;
  /** The one result shown on the card. */
  resultat: string;
  /** Page description for search engines and link previews. */
  description: string;
  /** The card's visual, decorative (the link is in the title): an image, or the services in words. */
  carte: { image: ImageMetadata; logo?: boolean; cadrage?: string } | { mots: string[] };
  contexte: string[];
  fait: Etape[];
  /** releve: when the figures were read, shown right under them (Youri, 27/10/2026). */
  accompli?: { chiffres: Chiffre[]; releve?: string };
  outils: string[];
  /** The mobile app's fan of three screens (src/components/Eventail.astro). */
  eventail?: boolean;
  /** Divided's data-flow diagram (src/components/Flux.astro). */
  flux?: boolean;
  visuels?: Image[];
  boutons?: { texte: string; href: string }[];
}

const [application, boutique, freelance] = PROFIL.experiences;
const academique = (slug: string) => PROFIL.projetsAcademiques.find((p) => p.projet === slug)!;
const sillage = academique('maison-sillage');
const divided = academique('divided');
const yep = academique('young-enterprise-project');

/** The mobile app's validated figures (docs/suivi.md), shared by its page, "Mes résultats" and the company pages. */
export const CHIFFRES_APPLICATION = {
  lancement: { valeur: 500, prefixe: '+', lecture: 'Plus de 500' },
  inscrits: { valeur: 1000, prefixe: '+', lecture: 'Plus de 1 000' },
  actifs: { valeur: 300, lecture: 'Environ 300' },
  attente: { valeur: 1700, prefixe: '+', lecture: 'Plus de 1 700' },
  vues: { texte: '2 M', lecture: '2 millions' },
  abonnes: { valeur: 6500, prefixe: '+', lecture: 'Plus de 6 500' },
} satisfies Record<string, Omit<Chiffre, 'libelle'>>;

/** "Une dizaine de clients" (Youri, 26/10/2026): shown as "10" with "environ" in the label. */
export const CLIENTS_FREELANCE = { valeur: 10 } satisfies Omit<Chiffre, 'libelle'>;

/** The shop's sales: "21 000 € générés en 6 mois" (Youri, 27/10/2026). The conversion rate stays private. */
export const VENTES_BOUTIQUE = { valeur: 21000, prefixe: '+', suffixe: ' €', lecture: 'Plus de 21 000 euros' } satisfies Omit<
  Chiffre,
  'libelle'
>;

export const PROJETS: Projet[] = [
  {
    slug: application.projet,
    titre: 'MonArc',
    periode: application.periode,
    role: 'J’ai conçu une appli pour suivre ses habitudes.',
    resultat: 'Plus de 1 000 inscrits en 3 semaines.',
    description:
      "Projet d'application mobile de Youri Karamyan : MonArc, une application de suivi d'habitudes lancée le 1er octobre 2026, avec plus de 1 000 inscrits en 3 semaines.",
    carte: { image: ecranFil, cadrage: '50% 35%' },
    // Mechanics as described on the App Store listing (checked 19/10/2026); dates, users and tools: Youri, 27/10/2026.
    // No number of habits or grades: neither is validated.
    contexte: [
      'Chaque jour, on peut ajouter une photo pour prouver qu’on a tenu son engagement. Elle rapporte tous les points du jour et compte pour le classement de la semaine.',
    ],
    fait: [
      {
        titre: 'Développement',
        texte: [
          'Avec Claude Code, j’ai développé MonArc et configuré Supabase pour la connexion par e-mail et le stockage des photos.',
        ],
      },
      {
        titre: 'Lancement',
        texte: [
          'Le 1er octobre 2026, j’ai lancé MonArc sur le web et sur iPhone. Après un test avec environ 150 personnes, la version Android est sortie le 21 octobre.',
        ],
      },
      {
        titre: 'TikTok et e-mail',
        texte: [
          'Je monte une vidéo par jour à partir des photos des participants. Avec Brevo, j’envoie un bilan hebdomadaire et je relance les inscrits inactifs.',
        ],
      },
    ],
    accompli: {
      chiffres: [
        { ...CHIFFRES_APPLICATION.lancement, libelle: 'inscrits le jour du lancement' },
        { ...CHIFFRES_APPLICATION.inscrits, libelle: 'inscrits en 3 semaines' },
        { ...CHIFFRES_APPLICATION.actifs, libelle: 'utilisateurs actifs par semaine environ' },
        { ...CHIFFRES_APPLICATION.attente, libelle: "inscrits sur la liste d'attente avant le lancement" },
        { ...CHIFFRES_APPLICATION.vues, libelle: 'de vues sur TikTok' },
        { ...CHIFFRES_APPLICATION.abonnes, libelle: 'abonnés sur TikTok' },
      ],
    },
    outils: ['Claude Code', 'Supabase', 'Brevo', 'TikTok', 'Instagram'],
    eventail: true,
    visuels: [
      {
        src: grilleInstagram,
        alt: 'Grille Instagram du compte @monarc_app : les publications des jours 11 à 18 du Winter Arc.',
        legende: 'Les preuves du jour sur Instagram',
        telephone: { camera: true },
      },
      {
        // Cropped under the "J'aime" and "Commentaires" tiles (Youri, 21/10/2026): no "Récompenses estimées $0.00".
        src: statsTiktok,
        alt: 'Statistiques TikTok du compte @monarc_app sur 60 jours, au 17 octobre 2026 : 1,9 million de vues de publications.',
        legende: 'Les statistiques TikTok sur 60 jours, au 17 octobre 2026',
        telephone: { camera: false },
      },
    ],
    boutons: [
      { texte: "Voir MonArc sur l'App Store", href: PROFIL.monarc.appStore },
      { texte: 'Voir MonArc sur Google Play', href: PROFIL.monarc.googlePlay },
    ],
  },
  {
    // Youri, 30/11/2026: a fictional brand made during a three-day AI course in November 2026. Facts from the
    // project's files (OneDrive\Bureau\03 - Business\Maison Sillage): brief v1.2, golden circle, value propositions,
    // graphic charter, Higgsfield README, site and site-v2, teaser (41.5 s), presentation (14 slides, 15 min).
    // Left out on purpose: Luca's face (his agreement is needed), the Unsplash moodboard, the portraits of Hugo and Léa.
    slug: sillage.projet,
    titre: sillage.titre,
    periode: `${sillage.lieu}, novembre ${sillage.periode}`,
    role: 'Une marque fictive de parfums inspirés de souvenirs.',
    resultat: 'Deux versions du site et un teaser de 41 secondes.',
    description:
      "Maison Sillage, projet de Youri Karamyan : une marque fictive de parfums créés à partir d'un souvenir, avec sa stratégie, son identité visuelle, son site et son teaser vidéo.",
    carte: { image: sillageUnique, cadrage: '50% 55%' },
    contexte: [
      'Pendant une formation de trois jours, j’ai imaginé un service de parfumerie sur mesure. Une IA propose une formule à partir du récit du client, puis un parfumeur la valide.',
    ],
    fait: [
      {
        titre: 'Du souvenir au flacon',
        texte: [
          'Sur chaque étiquette, j’ai repris la date et le lieu du souvenir. J’ai généré les photos avec Higgsfield à partir des dessins du flacon et de son emballage.',
        ],
      },
      {
        titre: 'Deux versions du site',
        texte: [
          'Dans la première, le flacon vaporise une brume. Dans la seconde, il tourne en 3D et dévoile un souvenir à chaque tour.',
        ],
      },
      {
        titre: 'Vidéo',
        texte: [
          'J’ai réalisé le teaser et créé sa bande-son.',
        ],
      },
    ],
    accompli: {
      chiffres: [
        { valeur: 5, libelle: 'personas analysés' },
        { valeur: 5, libelle: 'produits dans la gamme' },
        { valeur: 2, libelle: 'versions du site' },
        { valeur: 41, suffixe: ' s', lecture: '41 secondes', libelle: 'de vidéo' },
      ],
    },
    outils: ['Claude Code', 'ChatGPT', 'Gemini', 'Higgsfield', 'three.js'],
    visuels: [
      {
        src: sillageLogo,
        alt: "Monogramme MS de Maison Sillage, à l'encre.",
        legende: 'Le monogramme de la marque',
        logo: true,
      },
      {
        src: sillageSiteV1,
        alt: 'Accueil du site vitrine : « Chaque souvenir a son parfum. », un flacon sous une arche, sur fond ambré.',
        legende: "L'accueil du site vitrine",
      },
      {
        src: sillageSiteV2,
        alt: 'Accueil de la deuxième version du site : un flacon devant un coucher de soleil sur la mer, souvenir de Nazaré.',
        legende: 'Le flacon en 3D, version 2',
      },
      {
        src: sillageUnique,
        alt: "Flacon L'Unique posé sur du lin, avec une figue et du bois flotté.",
        legende: "L'Unique, photo de produit",
      },
      {
        src: sillageCarnet,
        alt: 'Le Carnet : un étui et trois fioles, Lumière, Fidèle et Profonde.',
        legende: 'Le Carnet, trois versions du même souvenir',
      },
      {
        src: sillageBoite,
        alt: 'La boîte ouverte comme un livre : le récit du souvenir à gauche, le flacon à droite.',
        legende: 'La boîte, ouverte comme un livre',
      },
      {
        src: sillageCercle,
        alt: "Cinq flacons du Cercle, chacun au prénom d'une personne, sur une carte routière.",
        legende: 'Le Cercle : un souvenir partagé à cinq',
      },
      {
        src: sillageEtiquette,
        alt: 'Étiquette « Nazaré, 18 août 2019 » : lieu, date, récit et composition du parfum.',
        legende: "L'étiquette, qui raconte le souvenir",
      },
      {
        src: sillageTeaser,
        alt: 'Image du teaser vidéo : un flacon vaporise une brume dorée sur fond noir.',
        legende: 'Le teaser vidéo',
      },
    ],
  },
  {
    // Youri, 30/11/2026: made alone for the "Flux de données" course (databases, electronic document management, web
    // security, PHP, SQL), March to June 2026. Features read in the app's own code (index.html, app.js) the same day.
    // The three screens are the real interface, filled with demonstration data in the browser only (no account).
    slug: divided.projet,
    titre: divided.titre,
    periode: `${divided.lieu}, mars-juin ${divided.periode}`,
    role: 'Une appli pour partager les dépenses entre amis.',
    resultat: 'J’ai développé ce projet seul en PHP et Vue 3.',
    description:
      'Divided, projet de Youri Karamyan à la HEPL : une application web de partage de dépenses entre amis, développée seul en PHP, SQL et Vue 3 pour le cours de Flux de données.',
    carte: { image: dividedGroupe, cadrage: '50% 34%' },
    contexte: [
      'En voyage ou en colocation, chacun indique ce qu’il a payé. Divided calcule qui doit combien à qui.',
    ],
    fait: [
      {
        titre: 'Répartition des frais',
        texte: [
          'Pour le cours de Flux de données, j’ai conçu une base SQL qui enregistre la part de chacun. On peut joindre le ticket en photo ou en PDF.',
        ],
      },
      {
        titre: 'Soldes',
        texte: [
          'Quand on ajoute une dépense, l’interface Vue actualise les soldes sans recharger la page. Le serveur PHP vérifie les droits de chaque membre.',
        ],
      },
    ],
    flux: true,
    outils: ['PHP', 'SQL', 'Vue 3', 'JavaScript', 'HTML', 'CSS'],
    visuels: [
      {
        src: dividedGroupe,
        alt: "Écran d'un groupe « Week-end à Barcelone » : quatre membres et leur solde, en vert ou en rouge.",
        legende: 'Les membres et leurs soldes',
        telephone: { camera: false },
      },
      {
        src: dividedDepenses,
        alt: 'Liste des dépenses du groupe : payeur, date, part de chaque participant et tickets de caisse joints.',
        legende: 'Les dépenses et leurs tickets',
        telephone: { camera: false },
      },
      {
        src: dividedNouvelleDepense,
        alt: "Formulaire d'ajout d'une dépense : description, montant, payeur et participants.",
        legende: "L'ajout d'une dépense",
        telephone: { camera: false },
      },
    ],
    boutons: [{ texte: 'Voir Divided en ligne', href: 'https://divided.hepl-e-business.be/' }],
  },
  {
    slug: boutique.projet,
    titre: 'Boutique de sport',
    periode: boutique.periode,
    role: 'J’ai ouvert ma boutique en ligne sur Shopify.',
    resultat: 'Plus de 21 000 € de ventes en 6 mois.',
    description:
      "Entrepreneuriat e-commerce de Youri Karamyan : une boutique en ligne d'équipements sportifs créée sur Shopify et gérée seul, avec plus de 21 000 € de ventes en 6 mois.",
    carte: { image: logoBoutique, logo: true },
    // What the shop sold and how it found its customers: Youri, 21/10/2026. Sales and "tout seul": Youri, 27/10/2026.
    // The site, the products and the social networks come from the CV of 19/10/2026. The shop's name stays private.
    contexte: [
      'En 2022, j’ai choisi les équipements sportifs à vendre et créé le site. J’ai géré seul la boutique jusqu’en 2023.',
    ],
    fait: [
      {
        titre: 'Premiers contacts',
        texte: [
          'Des influenceurs sur Twitter et YouTube m’ont permis de trouver des clients.',
        ],
      },
      {
        titre: 'Commandes',
        texte: [
          'Je suivais les commandes auprès des fournisseurs et répondais aux clients.',
        ],
      },
    ],
    accompli: {
      chiffres: [{ ...VENTES_BOUTIQUE, libelle: 'de ventes en 6 mois' }],
    },
    outils: ['Shopify'],
    visuels: [
      {
        src: logoBoutique,
        alt: 'Logo de la boutique : une chaussure de football qui frappe un ballon, en bleu.',
        legende: 'Le logo de la boutique',
        logo: true,
      },
    ],
  },
  {
    slug: freelance.projet,
    titre: freelance.titre,
    periode: freelance.periode,
    role: 'Des missions en parallèle de mes études.',
    resultat: 'Une dizaine de clients.',
    description:
      'Freelance digital de Youri Karamyan, de 2020 à 2023 : photo, vidéo, sites web, supports de communication, traduction et sous-titrage.',
    carte: { mots: ['Photo', 'Vidéo', 'Sites web', 'Traduction'] },
    contexte: [
      'Des particuliers et des entreprises me confiaient leurs photos, leurs vidéos et la création de sites web.',
    ],
    fait: [
      {
        titre: 'Traduction et sous-titrage',
        texte: [
          'Je travaillais en français, en anglais et en arménien. J’ai notamment sous-titré un cours en ligne.',
        ],
      },
    ],
    accompli: {
      chiffres: [{ ...CLIENTS_FREELANCE, libelle: 'clients environ, particuliers et entreprises' }],
    },
    outils: ['Adobe Premiere Pro', 'Adobe Photoshop', 'Canva'],
  },
  {
    slug: yep.projet,
    titre: 'Gob’Eat',
    periode: `${yep.lieu}, ${yep.periode}`,
    role: 'Directeur général d’une entreprise étudiante de gobelets en biscuit.',
    resultat: '2e place au prix professionnel des jurys.',
    description:
      "Young Enterprise Project de Youri Karamyan à la HEPL : directeur général de Gob'Eat, une entreprise étudiante de gobelets en biscuit, 2e place au prix professionnel des jurys.",
    carte: { image: gobeletsGobeat, cadrage: '50% 62%' },
    // The prize: Youri, 27/10/2026. Everything else comes from the Gob'Eat business plan (sources/business-plan-gobeat.pdf),
    // which Youri allowed to use in full on 27/10/2026: team, poles and role (p. 3 and 10), general meeting (p. 4),
    // product (p. 6), recipe and resistance (p. 8), SWOT and PESTEL (p. 14-15), four competitors (p. 16-19), three
    // suppliers and material cost (p. 21-24), cafés and their price range (p. 29-31), B2B2C model and targets
    // (p. 33-34), positioning (p. 36), networks (p. 41), survey (p. 54). The commercial launch comes from the CV.
    // No team member and no café is named, and no team photo (Youri, 21/10/2026).
    contexte: [
      'À la HEPL, nous avons imaginé un gobelet qu’on peut manger après le café. Il contient 140 ml et son biscuit est nappé de chocolat belge.',
    ],
    fait: [
      {
        titre: 'La recette',
        texte: [
          'Avec des pâtissiers, nous avons testé la recette plus de 15 fois. Les ingrédients revenaient à environ 0,18 € par gobelet.',
        ],
      },
      {
        titre: 'Les cafés de Liège',
        texte: [
          'Je dirigeais l’équipe et j’étais le contact des cafés. Les deux établissements interrogés envisageaient de payer entre 0,50 € et 2 € par gobelet.',
        ],
      },
      {
        titre: 'La prospection',
        texte: [
          'Nous utilisions LinkedIn pour contacter les gérants et Instagram et TikTok pour présenter le gobelet au public.',
        ],
      },
    ],
    accompli: {
      chiffres: [
        { texte: '2e', lecture: 'Deuxième', libelle: 'place au prix professionnel des jurys' },
        { valeur: 120, prefixe: '+', lecture: 'Plus de 120', libelle: "gobelets présentés lors de l'assemblée générale" },
        { valeur: 85, libelle: "personnes interrogées pour l'étude de marché" },
        { valeur: 75, suffixe: ' %', libelle: 'des personnes interrogées prêtes à essayer le produit' },
        { valeur: 40, suffixe: ' min', lecture: '40 minutes', libelle: 'de résistance du biscuit aux liquides chauds' },
        { valeur: 10, libelle: "étudiants dans l'équipe que j'ai dirigée" },
      ],
    },
    // Named in the business plan: the three networks (p. 41) and the website on Odoo (gobeat.odoo.com, p. 10).
    outils: ['Instagram', 'TikTok', 'LinkedIn', 'Odoo'],
    visuels: [
      {
        src: gobeletsGobeat,
        alt: "Gobelets Gob'Eat en biscuit, garnis et décorés de vermicelles colorés, sur deux plateaux blancs.",
        legende: "Les gobelets Gob'Eat sur notre stand",
      },
      {
        src: enseigneGobeat,
        alt: "Enseigne au néon jaune « Gobeat » au-dessus du stand, entre des ballons et une guirlande d'ampoules.",
        legende: "L'enseigne lumineuse du stand",
      },
    ],
  },
];

/** Address of a project page, from its slug. */
export const lienProjet = (slug: string) => `/projets/${slug}/`;

/** The projects that have a page, by slug (the timeline links to them). */
export const SLUGS_PROJETS = new Set(PROJETS.map((p) => p.slug));
