async function chargerJSON(chemin) {
    const reponse = await fetch(chemin);
    if (!reponse.ok) throw new Error(`Fichier introuvable : ${chemin}`);
    return reponse.json();
}

// Crée un élément avec son texte et l'ajoute à un parent
function ajouter(parent, balise, texte = '') {
    const element = document.createElement(balise);
    element.textContent = texte;
    parent.append(element);
    return element;
}


async function afficherCompetences() {
    const techniques = document.querySelector('#hSkillDips');
    const comportementales = document.querySelector('#sSkillDips');
    const competences = await chargerJSON('../assets/data/competences.json');

    competences.forEach((competence) => {
        // On choisit la zone selon le booléen
        const conteneur = competence.technique ? techniques : comportementales;

        const carte = ajouter(conteneur, 'article');
        carte.classList.add('cptCard');
        ajouter(carte, 'h3', competence.nom);
        ajouter(carte, 'p', competence.description);

        const barre = ajouter(carte, 'progress');
        barre.max = 100;
        barre.value = competence.niveau;
        barre.classList.add('barreSkills');

        

        if (competence.autoeval) {
            const aEval = ajouter(carte, 'p', competence.autoeval);
            aEval.classList.add('autoEval')
        };
    });
}


afficherCompetences().catch(console.error);