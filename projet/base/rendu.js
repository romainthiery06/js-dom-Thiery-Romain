import { palette } from "./donnees.js";

// Le DESSIN : une fonction qui lit l'état et fabrique TOUTE l'interface.
// Aucun texte ni couleur écrit en dur : tout vient de l'état et des données.
export default function rendre(etat) {
  const app = document.querySelector("#app");

  // --- La grille ---
  const grille = document.createElement("div");
  grille.classList.add("grille");
  grille.style.gridTemplateColumns = "repeat(" + etat.grille.length + ", 24px)";

  etat.grille.forEach((ligne, i) => {
    ligne.forEach((numero, j) => {
      const pixel = document.createElement("div");
      pixel.classList.add("pixel");
      pixel.setAttribute("data-ligne", i);
      pixel.setAttribute("data-colonne", j);
      // La couleur vient des données (palette) : changer donnees.js change l'écran.
      pixel.style.backgroundColor = palette[numero].couleur;
      grille.append(pixel);
    });
  });

  // --- La palette ---
  const choix = document.createElement("div");
  choix.classList.add("palette");

  palette.forEach((c, i) => {
    const bouton = document.createElement("button");
    bouton.textContent = c.nom;
    bouton.style.backgroundColor = c.couleur;
    bouton.setAttribute("data-couleur", i);
    if (i === etat.couleur) {
      bouton.classList.add("active");
    }
    choix.append(bouton);
  });

  // --- L'outil en cours ---
  const outil = document.createElement("p");
  outil.textContent = "Outil : " + etat.outil + " · Couleur : " + palette[etat.couleur].nom;

  // On remplace TOUT le contenu de #app (jamais d'append ailleurs).
  app.replaceChildren(grille, choix, outil);
}
