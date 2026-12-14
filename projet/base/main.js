// Point d'entrée de votre borne. À vous de structurer : vous pouvez créer d'autres modules (etat.js, rendu.js...).
import rendre from "./rendu.js";
import { TAILLE } from "./donnees.js";
import { remplir } from "./regles.js";

// 1) L'ÉTAT : tout ce qu'il faut savoir pour dessiner l'écran. Un seul objet.

// La grille : TAILLE lignes de TAILLE cases. Chaque case contient un NUMÉRO,
// l'indice d'une couleur de la palette (0 = "Nuit" = case vide).
const grille = [];
for (let i = 0; i < TAILLE; i++) {
  const ligne = [];
  for (let j = 0; j < TAILLE; j++) {
    ligne.push(0);
  }
  grille.push(ligne);
}

const etat = {
  grille: grille,   // 16 × 16 numéros de couleur
  couleur: 1,       // indice de la couleur choisie dans la palette (1 = "Or")
  outil: "pinceau", // outil en cours : "pinceau", "gomme" ou "seau"
};


// 3) Les ACTIONS : elles modifient l'état, puis appellent rendre(etat).
addEventListener("click", (e) => {
  //Changer la couleur
  if (e.target.matches("[data-couleur]")) {
    etat.couleur = Number(e.target.dataset.couleur);
    rendre(etat);
  }

  //Changer l'outil
  if (e.target.matches("[data-outil]")) {
    etat.outil = e.target.dataset.outil;
    rendre(etat);
  }

  //Dessiner sur la grille
  if (e.target.matches(".pixel")) {
    const i = Number(e.target.dataset.ligne);
    const j = Number(e.target.dataset.colonne);
    if (etat.outil === "pinceau") {
      etat.grille[i][j] = etat.couleur;
    } else if (etat.outil === "gomme") {
      etat.grille[i][j] = 0;
    } else if (etat.outil === "seau"){
      remplir(etat.grille, i, j, etat.couleur);
    }
    rendre(etat);
  }
});
rendre(etat);
