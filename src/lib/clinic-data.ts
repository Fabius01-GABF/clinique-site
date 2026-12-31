export const CLINIC = {
  name: "Azur Dentaire",
  subtitle: "Cabinet Dentaire & Implantologie",
  city: "Cotonou, Haie Vive",
  address: "Rue des Cocotiers, Quartier Haie Vive, Cotonou",
  phone: "+229 01 43 50 58 47",
  phoneRaw: "2290143505847",
  email: "bonjour@azurdentaire.bj",
  hoursWeek: "Lun – Ven : 08h00 – 19h00",
  hoursSat: "Samedi : 08h30 – 14h00",
  hoursUrgent: "Urgences : 7j/7 sur appel",
  demoNote: "Projet de démonstration — coordonnées et tarifs indicatifs à personnaliser",
};

export type SpecialtyCategory =
  | "all"
  | "prevention"
  | "esthetique"
  | "chirurgie"
  | "orthodontie"
  | "enfants";

export interface Specialty {
  id: string;
  index: string;
  name: string;
  category: Exclude<SpecialtyCategory, "all">;
  categoryLabel: string;
  short: string;
  description: string;
  duration: string;
  priceFrom: string;
  comfort: string;
  steps: string[];
}

export const SPECIALTY_FILTERS: { id: SpecialtyCategory; label: string }[] = [
  { id: "all", label: "Tous les soins" },
  { id: "prevention", label: "Prévention" },
  { id: "esthetique", label: "Esthétique" },
  { id: "chirurgie", label: "Implantologie" },
  { id: "orthodontie", label: "Orthodontie" },
  { id: "enfants", label: "Enfants" },
];

export const SPECIALTIES: Specialty[] = [
  {
    id: "bilan-detartrage",
    index: "01",
    name: "Bilan complet & détartrage",
    category: "prevention",
    categoryLabel: "Prévention",
    short: "Examen clinique doux, radiographie si nécessaire et détartrage ultrasons.",
    description:
      "Une première consultation rassurante pour faire le point sur la santé de vos dents et gencives, prévenir les caries et retrouver une bouche fraîche et saine.",
    duration: "30 à 45 min",
    priceFrom: "15 000 FCFA",
    comfort: "Ultrasons doux sans douleur",
    steps: [
      "Échange sur vos antécédents et éventuelles sensibilités",
      "Contrôle complet des dents et des gencives",
      "Détartrage et polissage délicat",
      "Conseils d'hygiène personnalisés",
    ],
  },
  {
    id: "blanchiment",
    index: "02",
    name: "Éclaircissement & esthétique",
    category: "esthetique",
    categoryLabel: "Esthétique",
    short: "Blanchiment professionnel sécurisé et facettes pour un sourire naturel.",
    description:
      "Un éclaircissement respectueux de votre émail, encadré par votre chirurgien-dentiste, pour illuminer votre sourire sans sensibilité excessive.",
    duration: "60 min",
    priceFrom: "85 000 FCFA",
    comfort: "Gel désensibilisant inclus",
    steps: [
      "Évaluation de la teinte et de la santé de l'émail",
      "Protection gingivale complète",
      "Application du soin éclaircissant dosé sur mesure",
      "Suivi post-séance et recommandations alimentaires",
    ],
  },
  {
    id: "implants",
    index: "03",
    name: "Implants & couronnes céramique",
    category: "chirurgie",
    categoryLabel: "Implantologie",
    short: "Remplacement durable et naturel d'une ou plusieurs dents absentes.",
    description:
      "Grâce à une planification numérique précise et une anesthésie locale maîtrisée, l'implant restaure confort de mastication et esthétique durable.",
    duration: "60 à 90 min",
    priceFrom: "Sur devis clair",
    comfort: "Anesthésie locale de précision",
    steps: [
      "Bilan radiographique et plan de traitement détaillé",
      "Pose douce de l'implant en salle stérile",
      "Phase de cicatrisation accompagnée",
      "Pose de la couronne céramique sur mesure",
    ],
  },
  {
    id: "orthodontie",
    index: "04",
    name: "Orthodontie & aligneurs transparents",
    category: "orthodontie",
    categoryLabel: "Orthodontie",
    short: "Alignement discret pour adolescents et adultes avec suivi régulier.",
    description:
      "Des gouttières transparentes confortables ou des bagues modernes pour aligner votre sourire progressivement, en toute discrétion.",
    duration: "45 min (bilan)",
    priceFrom: "À partir de 25 000 FCFA",
    comfort: "Gouttières amovibles et discrètes",
    steps: [
      "Empreinte et simulation du sourire final",
      "Remise des premiers aligneurs sur mesure",
      "Contrôles courts toutes les 6 semaines",
      "Contention finale pour stabiliser le résultat",
    ],
  },
  {
    id: "pedodontie",
    index: "05",
    name: "Soins enfants (pédodontie)",
    category: "enfants",
    categoryLabel: "Enfants",
    short: "Un accueil patient et bienveillant dès 3 ans pour grandir sans peur.",
    description:
      "Des gestes expliqués simplement, un rythme adapté à chaque enfant et des soins préventifs (fluor, scellement de sillons) pour protéger les dents définitives.",
    duration: "30 min",
    priceFrom: "12 000 FCFA",
    comfort: "Approche douce & ludique",
    steps: [
      "Découverte rassurante du fauteuil et des outils",
      "Contrôle de la pousse des dents de lait / définitives",
      "Nettoyage doux ou prévention ciblée",
      "Astuces brossage pour la maison",
    ],
  },
  {
    id: "soins-urgences",
    index: "06",
    name: "Soins conservateurs & urgences",
    category: "prevention",
    categoryLabel: "Urgence & Soin",
    short: "Rage de dent, dent cassée, abcès ou couronne décollée : prise en charge rapide.",
    description:
      "Nous réservons des créneaux dédiés chaque jour pour soulager rapidement la douleur, traiter la cause en douceur et sécuriser votre dent.",
    duration: "30 à 60 min",
    priceFrom: "20 000 FCFA",
    comfort: "Soulagement prioritaire le jour même",
    steps: [
      "Accueil prioritaire et évaluation de la douleur",
      "Anesthésie douce et radiographie ciblée",
      "Traitement d'urgence pour stopper la douleur",
      "Planification du soin définitif si nécessaire",
    ],
  },
];

export const DOCTORS = [
  {
    id: "dr-amivi",
    initials: "AD",
    name: "Dr Amivi Dossou",
    role: "Chirurgienne-dentiste · Fondatrice",
    focus: "Esthétique dentaire & soins conservateurs",
    experience: "12 ans d'exercice",
    languages: "Français · Anglais · Fon",
    accent: "from-[#1560d4] to-[#6aa3ff]",
    photo: "/images/dr-amivi.jpg",
  },
  {
    id: "dr-kofi",
    initials: "KM",
    name: "Dr Kofi Mensah",
    role: "Implantologie & chirurgie orale",
    focus: "Implants, couronnes céramique & urgences",
    experience: "9 ans d'exercice",
    languages: "Français · Anglais",
    accent: "from-[#0b439e] to-[#2e7cf6]",
    photo: "/images/dr-kofi.jpg",
  },
  {
    id: "dr-nadine",
    initials: "NA",
    name: "Dr Nadine Agossou",
    role: "Orthodontie & pédodontie",
    focus: "Aligneurs transparents & soins enfants",
    experience: "7 ans d'exercice",
    languages: "Français · Fon · Yoruba",
    accent: "from-[#2d74e8] to-[#8cb8ff]",
    photo: "/images/dr-nadine.jpg",
  },
];

export const BOOKING_MOTIFS = [
  { id: "bilan", label: "Bilan & détartrage", duration: "30–45 min", tag: "Prévention" },
  { id: "urgence", label: "Urgence / douleur", duration: "Prioritaire", tag: "Urgent" },
  { id: "blanchiment", label: "Éclaircissement / esthétique", duration: "60 min", tag: "Esthétique" },
  { id: "implant", label: "Consultation implant", duration: "45 min", tag: "Implantologie" },
  { id: "ortho", label: "Orthodontie / aligneurs", duration: "45 min", tag: "Alignement" },
  { id: "enfant", label: "Consultation enfant", duration: "30 min", tag: "Pédodontie" },
];

export const BOOKING_DAYS = [
  { id: "jeu", label: "Jeu", date: "07", month: "Janv." },
  { id: "ven", label: "Ven", date: "08", month: "Janv." },
  { id: "sam", label: "Sam", date: "09", month: "Janv." },
  { id: "lun", label: "Lun", date: "11", month: "Janv." },
  { id: "mar", label: "Mar", date: "12", month: "Janv." },
  { id: "mer", label: "Mer", date: "13", month: "Janv." },
];

export const BOOKING_SLOTS: { time: string; period: "matin" | "aprem"; busy?: boolean }[] = [
  { time: "08:30", period: "matin" },
  { time: "09:15", period: "matin", busy: true },
  { time: "10:00", period: "matin" },
  { time: "11:00", period: "matin" },
  { time: "11:45", period: "matin", busy: true },
  { time: "14:00", period: "aprem" },
  { time: "15:00", period: "aprem" },
  { time: "16:15", period: "aprem", busy: true },
  { time: "17:00", period: "aprem" },
  { time: "18:00", period: "aprem" },
];

export const KEY_STATS = [
  { value: 12, suffix: "+", label: "Années d'expérience" },
  { value: 4800, suffix: "+", label: "Patients accompagnés" },
  { value: 98, suffix: "%", label: "Satisfaction patient" },
  { value: 24, suffix: "h", label: "Réponse urgences" },
];

export const FAQ_CATEGORIES = [
  "Toutes",
  "Première visite",
  "Douleur & confort",
  "Tarifs & assurance",
  "Urgences",
] as const;

export const FAQ_ITEMS = [
  {
    num: "01",
    category: "Douleur & confort",
    question: "Les soins dentaires font-ils mal ?",
    answer:
      "Votre confort est notre priorité. Nous utilisons une anesthésie locale douce et progressive, des gels pré-anesthésiants et nous vous expliquons chaque étape avant de commencer. Vous gardez toujours la main : un simple geste suffit pour faire une pause.",
  },
  {
    num: "02",
    category: "Première visite",
    question: "Comment se déroule la première consultation ?",
    answer:
      "Nous prenons 30 à 45 minutes pour vous écouter, examiner vos dents et gencives sans jugement, réaliser un détartrage si adapté et vous remettre un plan de soin clair avec les priorités et le budget.",
  },
  {
    num: "03",
    category: "Urgences",
    question: "J'ai une rage de dent ou une dent cassée, puis-je venir vite ?",
    answer:
      "Oui. Des créneaux d'urgence sont réservés chaque jour. Sélectionnez le motif « Urgence / douleur » dans le module de rendez-vous ou appelez directement notre ligne prioritaire pour être reçu le jour même.",
  },
  {
    num: "04",
    category: "Tarifs & assurance",
    question: "Les tarifs sont-ils communiqués avant de commencer les soins ?",
    answer:
      "Toujours. Aucun acte n'est réalisé sans devis transparent et accord de votre part. Nous acceptons espèces, Mobile Money (MTN / Moov), carte bancaire et délivrons une facture détaillée pour votre assurance.",
  },
  {
    num: "05",
    category: "Première visite",
    question: "À partir de quel âge emmener un enfant chez le dentiste ?",
    answer:
      "Dès 3 ans pour une première visite de découverte toute simple. Ces rencontres courtes permettent à l'enfant de se sentir en confiance et d'éviter l'appréhension plus tard.",
  },
  {
    num: "06",
    category: "Douleur & confort",
    question: "Comment garantissez-vous l'hygiène et la stérilisation ?",
    answer:
      "Chaque instrument suit un protocole strict : décontamination, nettoyage ultrasons, mise sous sachet individuel et stérilisation en autoclave certifié de classe B entre chaque patient.",
  },
];

export const URGENCY_SIGNS = [
  "Douleur intense empêchant de dormir",
  "Dent cassée ou expulsée après un choc",
  "Gonflement de la joue ou abcès",
  "Saignement persistant après un soin",
];
