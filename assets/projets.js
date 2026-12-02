
async function chargerJSON(chemin) {
    const reponse = await fetch(chemin);
    if (!reponse.ok) throw new Error(`Fichier introuvable : ${chemin}`);
    return reponse.json();
}

function ajouter(parent, balise, texte = '', classe = '') {
    const element = document.createElement(balise);
    element.textContent = texte;
    if (classe) element.className = classe;
    parent.append(element);
    return element;
}

// Crée un lien qui s'ouvre dans un nouvel onglet
function ajouterLien(parent, texte, url, classe = '') {
    const a = ajouter(parent, 'a', texte, classe);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
}

async function afficherProjets() {
    const conteneur = document.querySelector('#projets');
    if (!conteneur) return;

    const projets = await chargerJSON('assets/data/projets.json');

    projets.forEach((projet) => {
        const carte = ajouter(conteneur, 'div', '', 'project-card');
        carte.tabIndex = 0;

        ajouter(carte, 'h3', projet.nom);

        // Image : cliquable seulement s'il y a une démo
        let image;
        if (projet.demo) {
            image = ajouterLien(carte, '', projet.demo, 'img-div');
            image.tabIndex = -1; // le bouton sert à la navigation clavier
            image.setAttribute('aria-label', `Voir ${projet.nom} en ligne`);
        } else {
            image = ajouter(carte, 'div', '', 'img-div');
        }

        if (projet.image) {
            image.style.backgroundImage = `url('${projet.image}')`;
        }

        const extra = ajouter(carte, 'div', '', 'project-extra');
        const interieur = ajouter(extra, 'div', '', 'project-extra-inner');

        const description = ajouter(interieur, 'span', '', 'project-desc');
        projet.description.forEach((ligne, i) => {
            if (i > 0) description.append(document.createElement('br'));
            description.append(ligne);
        });

        const tags = ajouter(interieur, 'div', '', 'project-tags');
        projet.tags.forEach((tag) => ajouter(tags, 'p', `▫ ${tag}`, 'tag'));

        if (projet.demo) {
            ajouterLien(interieur, '▶ Voir le projet en ligne', projet.demo);
        }

        if (projet.lien) {
            ajouterLien(interieur, projet.lien.texte, projet.lien.url);
        }
    });
}

afficherProjets().catch(console.error);
