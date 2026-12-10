import * as donnees from "./donnees.js"

// Le DESSIN : une fonction qui lit l'état et fabrique TOUTE l'interface.
export default function rendre() {
  const app = document.querySelector("#app");
  const titre = document.createElement("p");
  titre.textContent = "Bienvenue ! Les données chargées : " + Object.keys(donnees).join(", ");
  app.replaceChildren(titre);
}
