// Point d'entrée de votre borne. À vous de structurer : vous pouvez créer d'autres modules (etat.js, rendu.js...).
import * as donnees from "./donnees.js";

// 1) L'ÉTAT : tout ce qu'il faut savoir pour dessiner l'écran. Un seul objet.
const etat = {
  // à compléter selon votre thème
};

// 2) Le DESSIN : une fonction qui lit l'état et fabrique TOUTE l'interface.
function rendre() {
  const app = document.querySelector("#app");
  const titre = document.createElement("p");
  titre.textContent = "Bienvenue ! Les données chargées : " + Object.keys(donnees).join(", ");
  app.replaceChildren(titre);
}

// 3) Les ACTIONS : elles modifient l'état, puis appellent rendre().

rendre();
