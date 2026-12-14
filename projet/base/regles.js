export function remplir (grille, ligne, colonne, nouvelle){
    const ancienne = grille[ligne][colonne];
    if (ancienne === nouvelle) return;
    const aTraiter = [[ligne, colonne]];
    while (aTraiter.length > 0) {
        const caseCourante = aTraiter.pop();
        const l = caseCourante[0];
        const c = caseCourante[1];
        if (l < 0 || l >= grille.length || c < 0 || c >= grille[0].length) continue;
        if (grille[l][c] !== ancienne) continue;
        grille[l][c] = nouvelle;
        aTraiter.push([l-1, c], [l+1, c], [l, c-1], [l, c+1]);  
    }
}