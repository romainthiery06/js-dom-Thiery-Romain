// Pixel Wall : palette et modèles (données fournies)
export const TAILLE = 16;

export const palette = [
  { nom: "Nuit",      couleur: "#14112b" },
  { nom: "Or",        couleur: "#ffb703" },
  { nom: "Rose",      couleur: "#ff5ecb" },
  { nom: "Menthe",    couleur: "#57e389" },
  { nom: "Ciel",      couleur: "#4cc9f0" },
  { nom: "Corail",    couleur: "#ff6b6b" },
  { nom: "Violet",    couleur: "#7b2cbf" },
  { nom: "Blanc",     couleur: "#f4f1ff" },
];

export const outils = [
  { id: "pinceau", nom: "pinceau"},
  { id: "gomme", nom: "gomme"},
  { id: "seau", nom: "seau" },
];

// Modèles 8 x 8 : chaque caractère est l'indice d'une couleur de la palette
export const modeles = [
  { nom: "Note", lignes: ["00000000", "00011100", "00010100", "00010100", "01110100", "01110100", "00110000", "00000000"] },
  { nom: "Étoile", lignes: ["00010000", "00010000", "00111000", "11111110", "00111000", "01101100", "01000100", "00000000"] },
];
