// Données de démonstration
const dataSN4 = [
    { 
      // SN4 - GEO ANAL - 03
      "categorie": "Géométrie analytique", 
      "titre": "Prouver un parallélogramme : Pente er Distances (2 méthodes)", 
      "pdf": "https://drive.google.com/file/d/17tPhR94jRdktAenCfXURORLbtvz7hY_Q/view?usp=sharing", 
      "youtube": "https://youtu.be/99SuRUuYTn8" 
    },
    { 
      // SN4 - SE - 06
      "categorie": "Système d'équations", 
      "titre": "Méthode de substitution : résoudre 2 systèmes facilement", 
      "pdf": "https://drive.google.com/file/d/1SVF8RHwgrVYedXX0AIMJVCmY6QNS4tk5/view?usp=sharing", 
      "youtube": "https://youtu.be/yXsybbJCRuA" 
    },
    { 
      // SN4 - GEO ANAL - 05
      "categorie": "Géométrie analytique", 
      "titre": "Forme symétrique d'une droite et droites parallèles", 
      "pdf": "https://drive.google.com/file/d/19zwz4pllqoD3ob1xlPYjFuavp8SHT02e/view?usp=sharing", 
      "youtube": "https://youtu.be/XKGpt1hbfw8" 
    }
];

const dataSN5 = [
  {
    // sn5-rational-01
    "categorie": "Fonctions",
    "titre": "Comment tracer une fonction rationnelle ?",
    "pdf": "https://drive.google.com/file/d/1v5mXnwznARaUnyaS8Z9uFKL2l-7OwM1e/view?usp=sharing",
    "youtube": "https://youtu.be/szPIjddy6Qs"
  },
  {
    // sn5-sqrt-04
    "categorie": "Fonctions",
    "titre": "Comment trouver la réciproque d'une fonction racine carrée",
    "pdf": "https://drive.google.com/file/d/1xJ8Z67G3k60IKhsCdRv4FMMIxN8ue1aD/view?usp=sharing",
    "youtube": "https://youtu.be/jfRXlvoWf1I"
  },
  {
    // sn5-rational-02
    "categorie": "Fonctions",
    "titre": "Trouver la règle d'une fonction rationnelle à partir d'un graphique",
    "pdf": "https://drive.google.com/file/d/1LDHjxHnn-B93YCMVU_hnILADsA9iO84U/view?usp=sharing",
    "youtube": "https://youtu.be/g4vHKhhXHug"
  },
  {
    // sn5-sqrt-03
    "categorie": "Fonctions",
    "titre": "Résoudre des équations et inéquations avec racines carrées",
    "pdf": "https://drive.google.com/file/d/1NHsGVzG25O4_LB4YW56UI0Epi5o4NRNU/view?usp=sharing",
    "youtube": "https://youtu.be/REaPqMkDF6M"
  },
  {
    // sn5-rational-03
    "categorie": "Fonctions",
    "titre": "Fonction rationnelle | Exercices corrigés - Équations et inéquations",
    "pdf": "https://drive.google.com/file/d/1N_AlCRAqo_2iStPFNg3zmVRgFMEnlHgi/view?usp=sharing",
    "youtube": "https://youtu.be/r97bhwDPn60"
  },
  {
    // sn5-abs-01
    "categorie": "Fonctions",
    "titre": "Fonction valeur absolue : formes, paramètres et graphique",
    "pdf": "https://drive.google.com/file/d/1WuqLvGRmcD3Z6XF1D-BNi6HinHZa28vI/view?usp=sharing",
    "youtube": "https://youtu.be/ZREEVSmHLOA"
  },
  {
    // sn5-abs-02
    "categorie": "Fonctions",
    "titre": "Fonction valeur absolue : trouver la règle à partir de points",
    "pdf": "https://drive.google.com/file/d/1YS1kDcm_8DC-ckcwaj8i9vDc8JQfwV78/view?usp=sharing",
    "youtube": "https://youtu.be/UMBRdb-iL3I"
  },
  {
    // sn5-abs-03
    "categorie": "Fonctions",
    "titre": "Résoudre des équations et inéquations avec valeur absolue",
    "pdf": "https://drive.google.com/file/d/1OFXmF7Q7UelrWyAnk78Jq_plrAWFrJmv/view?usp=sharing",
    "youtube": "https://youtu.be/-V1PeGQnI0o"
  },
  {
    // sn5-sqrt-01
    "categorie": "Fonctions",
    "titre": "Fonction racine carrée  transformations et graphique",
    "pdf": "https://drive.google.com/file/d/1b7xmbuafQLWY9yf6X2leUvLoNWNfSW2d/view?usp=sharing",
    "youtube": "https://youtu.be/Sqbv8ADtQcY"
  }
];

// Fonction pour afficher le tableau
function renderTable(data) {
    const tbody = document.getElementById('table-body');
    if (!tbody) return; // Si la page actuelle n'a pas de tableau, on ne fait rien

    tbody.innerHTML = "";

    data.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${item.categorie}</strong></td>
            <td>${item.titre}</td>
            <td><a href="${item.pdf}" target="_blank" class="btn-link btn-pdf">Télécharger PDF</a></td>
            <td><a href="${item.youtube}" target="_blank" class="btn-link btn-yt">Visionner sur YouTube</a></td>
        `;
        tbody.appendChild(row);
    });
}

// Recherche en temps réel
function filterTable(level) {
    const searchInput = document.getElementById('search-input').value.toLowerCase();
    const data = level === 'sn4' ? dataSN4 : dataSN5;

    const filteredData = data.filter(item => {
        return item.categorie.toLowerCase().includes(searchInput) ||
               item.titre.toLowerCase().includes(searchInput);
    });

    renderTable(filteredData);
}

// Chargement automatique au lancement de la page
document.addEventListener("DOMContentLoaded", () => {
    // On vérifie quelle page est actuellement ouverte en lisant l'URL
    if (window.location.pathname.includes('sn4.html')) {
        renderTable(dataSN4);
    } else if (window.location.pathname.includes('sn5.html')) {
        renderTable(dataSN5);
    }
});