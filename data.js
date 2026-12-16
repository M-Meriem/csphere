/* ============================================================
   CSphere — Données, logique et rendu
   ============================================================

   GUIDE DÉVELOPPEUR : GÉRER LES MODULES D'UNE SPÉCIALITÉ
   -------------------------------------------------------
   Chaque spécialité contient  modules: [ ... ].
   Chaque module est un objet que VOUS nommez librement :

     { name: "Réseaux avancés",   // nom du module (onglet)
       icon: "🌍",                // emoji (facultatif)
       cours:      [ ... ],
       ressources: [ ... ],
       pratiques:  [ ... ],
       annonces:   [ ... ] }

   → AJOUTER un module : copiez un bloc { ... } dans modules.
   → RENOMMER / SUPPRIMER / RÉORDONNER : modifiez, supprimez ou déplacez le bloc.
   (Les onglets de modules n'apparaissent que s'il y en a 2 ou plus.)

   cours / ressources / pratiques :
     ["Titre", "chemin ou https://url", "Description", "local" | "web"]
       local = fichier du dossier ressources/ (téléchargé)
       web   = ouvert dans un nouvel onglet

   annonces : objets, tous les champs sont facultatifs sauf text ou title :
     { type: "test",            // info | important | urgent | test | event
       title: "Titre",
       date: "24-11-2026", time: "10h", place: "Salle 3",
       text: "Message (**gras** accepté)",
       note: "Observation complémentaire",
       link: "https://...", linkText: "Texte du lien",
       new: true }              // affiche le badge « Nouveau »

   EXTRAS D'UN MODULE (tous facultatifs) :
     niveau: "Débutant", duree: "6 h", prerequis: "Algorithmique",
     objectifs: ["Savoir déployer un modèle", "..."],
     quiz: [ { q: "Question ?", options: ["A", "B", "C"], answer: 1, explain: "Pourquoi B." } ]
       (answer = numéro de la bonne option, en commençant à 0)

   Ce fichier est le SEUL à modifier pour ajouter du contenu.
   Ancien format (sections: [...] et modules: ["nom"]) toujours accepté.
   ============================================================ */

const DATA = {
  ds: {
    name: "Data Science",
    icon: "📊",
    desc: "La Data Science (Science des données) est un domaine interdisciplinaire qui combine les statistiques, les mathématiques, la programmation et l'intelligence artificielle afin d'extraire des connaissances pertinentes à partir de grandes quantités de données. Elle permet de transformer des données brutes en informations exploitables, de découvrir des tendances, d'identifier des relations, de réaliser des prédictions et d'accompagner la prise de décision.",
    modules: [
      {
        name: "Déploiement et automatisation des modèles d'apprentissage automatique", icon: "🚀",
        niveau: "Intermédiaire", duree: "30 h", prerequis: "Python et bases du Machine Learning",
        objectifs: [
          "**Sérialiser** un modèle entraîné (Pickle) et le réutiliser",
          "Exposer un modèle via une **API REST** et comprendre les méthodes HTTP",
          "Expliquer le rôle de **Docker**, du registry et du load balancer"
        ],
        quiz: [
          { q: "Quelle méthode HTTP envoie des données à un modèle pour obtenir une prédiction ?", options: ["GET", "POST", "DELETE"], answer: 1, explain: "POST transporte un corps (JSON) contenant les variables d'entrée." },
          { q: "À quoi sert Pickle dans ce module ?", options: ["Visualiser les données", "Sérialiser un modèle entraîné", "Nettoyer un jeu de données"], answer: 1, explain: "Pickle enregistre le modèle dans un fichier pour le recharger sans réentraîner." },
          { q: "Que fait un load balancer ?", options: ["Répartit les requêtes entre plusieurs instances", "Stocke les images Docker", "Entraîne le modèle"], answer: 0, explain: "Il distribue la charge pour assurer disponibilité et performance." },
          { q: "Où stocke-t-on les images Docker pour les partager ?", options: ["Dans un registry", "Dans un fichier CSV", "Dans le navigateur"], answer: 0, explain: "Un registry (Docker Hub, privé…) héberge les images versionnées." }
        ]
      }
    ],
    jobs: ["Data analyst", "Data scientist", "Data engineer"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: [
          ["Cours", "ressources/ds/m17 cour.pptx", "Support de cours complet", "local"]
        ]
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: [
          ["Guide API / HTTP", "ressources/ds/Guide_API_Maouche_Meriem.pdf", "Explication des API et méthodes HTTP", "local"],
          ["Guide Arab", "ressources/ds/m17_explication_simplifiee.pdf", "Explication en arabe du cours", "local"],
          ["Résumé de cours", "ressources/ds/Déploiement et automatisation des modèles d'apprentissage (1).pdf", "Résumé", "local"],
          ["Cloud_docker", "ressources/ds/cloud_docker_ihm_client.pdf", "Graphe cloud_docker", "local"],
          ["Ressources vidéo", "ressources/ds/Fiche ressources vidéo · Module 17 Maouche Meriem.pdf", "Ressources supplémentaires", "local"],
          ["Load Balancer, Registry d'images, Stockage persistant", "ressources/ds/load_balancer_registry_stockage.pdf", "Ressources supplémentaires", "local"],
          ["ML méthodes", "ressources/ds/ML Maouche Meriem.jfif", "Ressources supplémentaires ML méthodes", "local"],
          ["Parcours data scientist", "ressources/ds/data.jpg", "Parcours data scientist", "local"]
        ]
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: [
          ["TP Pickle", "ressources/ds/Guide du stagiaire – TP Module 17 déployer un modèle de prédiction du prix des maisons.pdf", "TP", "local"],
          ["Sujet test", "ressources/ds/Evaluation_Module17_Projets_DataScientist.pdf", "Sujet test", "local"],
          ["Laboratoire virtuel", "ressources/ds/labo Mme Maouche.html", "Laboratoire virtuel", "web"]
        ]
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: [
          { type: "test", title: "Test du module", date: "24-11-2026", time: "10h", text: "Début des présentations", new: true }
        ]
      }
    ]
  },
  fs: {
    name: "Full Stack Developer",
    icon: "🌐",
    desc: "Le Full Stack Development est une spécialité du développement informatique qui englobe la conception et la réalisation d'applications web, aussi bien du côté client (Front-End) que du côté serveur (Back-End). Un développeur Full Stack maîtrise les différentes couches d'une application : l'interface utilisateur, la logique métier, la gestion des données, les API et le déploiement.",
    modules: [],
    jobs: ["Développeur front-end", "Développeur back-end", "Développeur full stack"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: [
          ["freeCodeCamp", "https://www.freecodecamp.org/", "Parcours web complets et gratuits.", "web"],
          ["The Odin Project", "https://www.theodinproject.com/", "Cursus full stack avec projets.", "web"]
        ]
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: [
          ["MDN Web Docs", "https://developer.mozilla.org/fr/", "HTML, CSS, JavaScript.", "web"],
          ["React", "https://react.dev/", "Documentation officielle.", "web"],
          ["Node.js", "https://nodejs.org/docs/latest/api/", "API Node.js.", "web"],
          ["Pro Git (français)", "https://git-scm.com/book/fr/v2", "Livre gratuit sur Git.", "web"],
          ["Cheatsheet HTML/CSS (PDF)", "ressources/fs/cheatsheet-html.pdf", "Mémento HTML5 et CSS3.", "local"]
        ]
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: [
          ["Frontend Mentor", "https://www.frontendmentor.io/", "Défis de développement front-end.", "web"],
          ["TP API REST (PDF)", "ressources/fs/tp-api-rest.pdf", "Énoncé complet du TP Express.", "local"]
        ]
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: [
          ["12 novembre 2026", "Lab : Créer une API REST avec Express"],
          ["05 novembre 2026", "Séminaire : Composants React"],
          ["22 octobre 2026", "Lab : Mise en page responsive"]
        ]
      }
    ]
  },
  cy: {
    name: "Cybersécurité",
    icon: "🔒",
    desc: "La cybersécurité est un domaine de l'informatique consacré à la protection des systèmes informatiques, des réseaux, des applications et des données contre les cyberattaques, les accès non autorisés, les altérations et les différentes formes de menaces numériques. Elle repose sur un ensemble de techniques, de technologies, de méthodes et de bonnes pratiques permettant de garantir la confidentialité, l'intégrité et la disponibilité des informations.",
    modules: [
      {
        name: "Communication professionnelle", icon: "🗣️",
        cours: [
          ["Cours communication FR", "ressources/cy/MC5_Support_de_cours_detaille Maouche Meriem.pdf", "Cours en français", "local"],
          ["Cours communication AR", "ressources/cy/MC5_Support_de_cours_AR Maouche Meriem.pdf", "Cours en arabe", "local"]
        ],
        ressources: [
          ["Résumé de cours communication", "ressources/cy/Schemas_Communication_Professionnelle.pdf", "Résumé de cours communication", "local"],
          ["CV – Karim Benali", "ressources/cy/01_CV_Karim_Benali.docx", "CV technicien SOC junior", "local"],
          ["Lettre de motivation", "ressources/cy/02_Lettre_de_motivation.docx", "Candidature poste technicien SOC junior", "local"],
          ["Pitch de présentation 30s", "ressources/cy/03_Pitch_de_presentation_30s.docx", "Discours de présentation et structure", "local"],
          ["Simulation d'entretien d'embauche", "ressources/cy/04_Simulation_entretien_embauche.docx", "Questions/réponses et conseils entretien", "local"],
          ["Message de remerciement", "ressources/cy/05_Message_de_remerciement.docx", "Modèle de remerciement post-entretien", "local"],
          ["Note de service – Mots de passe", "ressources/cy/06_Note_de_service.docx", "Politique de mots de passe obligatoire", "local"],
          ["Rapport d'incident de sécurité", "ressources/cy/07_Rapport_incident.docx", "Rapport tentative d'intrusion 12/09/2026", "local"],
          ["Compte-rendu de réunion", "ressources/cy/08_Compte_rendu_reunion.docx", "Point hebdomadaire sécurité 15/09/2026", "local"],
          ["Extrait charte informatique", "ressources/cy/09_Extrait_charte_informatique.docx", "Articles 3 et 5 – confidentialité et accès", "local"]
        ],
        pratiques: [],
        annonces: [
          { type: "test", title: "Technique d'expression", date: "18-11-2026", text: "Un thème par groupe : **01 CV**, **02 Lettre de motivation**, **03 Pitch de présentation**" }
        ]
      },
      {
        name: "Fondamentaux de cybersécurité", icon: "🛡️",
        cours: [
          ["Cours cybersécurité", "ressources/cy/Cours_Fondamentaux_Cybersecurite_MC6.pptx", "Cours PowerPoint", "local"]
        ],
        ressources: [
          ["Guide en cybersécurité", "ressources/cy/Fondamentaux_Cybersecurite_M.C.6 Maouche Meriem.pdf", "Guide supplémentaire", "local"]
        ],
        pratiques: [
          ["Travaux_de_groupe_Cybersecurite", "ressources/cy/Travaux_de_groupe_Cybersecurite.pdf", "Sujet de test", "local"]
        ],
        annonces: [
          { type: "test", title: "Test — Fondamentaux de la cybersécurité", date: "18-11-2026", time: "11h", text: "Distribution des thèmes." },
          { type: "important", title: "Envoi des présentations des projets", text: "Bonjour à toutes et à tous, vous devez envoyer par e-mail **la présentation du projet**. Vérifiez que tous les documents sont complets et clairement identifiés.", note: "Un seul envoi par groupe suffit, à condition de mentionner tous les membres ayant contribué.",date:"Date limite : 9 décembre 2026", link: "mailto:maouchemeriem01@gmail.com", linkText: "maouchemeriem01@gmail.com", new: true }
        ]
      }
    ],
    jobs: ["Analyste SOC", "Pentester", "Responsable sécurité (RSSI)"]
  },
  ia: {
    name: "Intelligence artificielle et Télécommunications",
    icon: "🤖",
    desc: "L'association de l'Intelligence Artificielle (IA) et des Télécommunications représente l'un des axes majeurs de l'évolution des technologies numériques. L'intelligence artificielle permet aux systèmes de télécommunications d'analyser de grandes quantités de données, d'automatiser certaines opérations, de prédire les anomalies, d'optimiser les performances des réseaux et d'améliorer l'expérience des utilisateurs. Cette spécialité se situe à l'intersection de plusieurs disciplines : intelligence artificielle, science des données, réseaux informatiques, traitement du signal et systèmes de communication.",
    modules: [
      "Programmation algorithmique et programmation en C"
    ],
    jobs: ["Ingénieur IA", "Ingénieur ML", "Chercheur en IA"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: [
          ["Cours", "ressources/ia/Programmation_Procedurale_Algorithmique_C.pptx", "Cours PowerPoint", "local"],
           ["Cours", "ressources/ia/Procedural_Programming_C_Explainer_EN.mp4", "Procedural_Programming_C_Explainer_EN", "web"],
              ["Cours", "ressources/ia/Cours_Programmation_Procedurale_Avatar.mp4", "Cours_Programmation_Procedurale_Avatar_fr", "web"],
                ["Cours", "ressources/ia/Cours_Algorithmes_BTS_Avatar_3m30.mp4", "Cours_Algorithmes_BTS_Avatar_3m30", "web"],
              
          ["Architecture problème somme en C", "ressources/ia/architecteur problem somme en c.png", "Architecture du problème somme en C", "web"],
          ["Architecture problème somme en C (détaillée)", "ressources/ia/architecteur problem somme en c detaille.png", "Architecture détaillée du problème somme en C", "web"],
          ["Histoire_types_de_variables", "ressources/ia/histoire_types_de_variables.pdf", "histoire_types_de_variables", "web"],
        ]
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: [
          ["Guide en algorithmique et programmation en C", "ressources/ia/BTS Guide_Programmation_Procedurale_Algorithmique_C Maouche Meriem.pdf", "Guide supplémentaire", "local"],
          ["Ressources", "ressources/ia/Capture d'écran 2026-11-15 141011.png", "Plateformes et logiciels", "local"],
          ["Algolabindex", "ressources/ia/index.html", "Site pour tester des algorithmes", "local"],
          
        ]
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: [
          ["Série d'exercices Algo et C", "ressources/ia/Série d'exercices Programmation procédurale en langage C.pdf", "Série d'exercices en algorithmique et C", "local"],
          ["Laboratoire virtuel", "ressources/ia/labo Mme Maouche Meriem.html", "Laboratoire virtuel", "web"],
           ["ALgoLab", "https://byte-sized-algorithms.vercel.app/#/big-o/1", "Algo Lab", "web"],
        ]
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: [
          ["Date du test : 23-11-2026, Heure : 13h, Observations : QCM / Questions libres"]
        ]
      }
    ]
  },
  cm: {
    name: "Cloud Computing",
    icon: "☁️",
    desc: "Le cloud computing (ou informatique en nuage) désigne la fourniture à la demande de ressources informatiques (serveurs, stockage, bases de données, réseaux, logiciels) via Internet, sur un modèle de paiement à l'usage.",
    modules: [],
    jobs: ["Ingénieur cloud", "Chercheur en cloud"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: [
          ["Formation_Formateurs_Technicien_Cloud_Slides", "ressources/cm/Formation_Formateurs_Technicien_Cloud_Slides.pptx", "Technicien_Cloud_Slides", "web"],
          ["Cahier_TP_Technicien_CloudV2", "ressources/cm/Cahier_TP_Technicien_CloudV2.pdf", "Cahier_TP_Technicien_CloudV2", "web"],
            ["Livre interactif_Mme Maouche Meriem", "ressources/cm/Livre interactif – Formation des formateurs Cloud.html", "Livre interactif_Mme Maouche Meriem", "web"],
        ]
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: []
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: []
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: []
      }
    ]
  },
  en: {
    name: "Encadrement & Accompagnement",
    icon: "🎓",
    desc: "L'encadrement est un espace d'accompagnement, de partage et de transmission des connaissances. Il vise à guider les étudiants dans leurs parcours académiques et leurs projets pratiques, en les aidant à développer leurs compétences techniques, leur esprit d'analyse et leur autonomie. À travers un accompagnement personnalisé, je les encourage à transformer leurs idées en réalisations concrètes et à relever les défis du monde numérique et technologique.",
    modules: [],
    jobs: ["BTS"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: []
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: [
          ["Guide rédaction mémoire BTS", "ressources/en/Guide_Redaction_Memoire_BTS Mme Maouche Meriem.pdf", "Guide rédaction mémoire BTS", "local"],
          ["Guide rédaction mémoire BTS (arabe)", "ressources/en/Guide_Redaction_Memoire_BTS_Arabe.pdf", "Guide rédaction mémoire BTS en arabe", "local"],
          ["Template mémoire BTS", "ressources/en/Template_Memoire_BTS Maouche Meriem.docx", "Modèle de mémoire BTS", "local"],
          ["Guide_Memoire_INSFP_Rahmania", "ressources/en/Guide_Memoire_INSFP_Rahmania.pdf", "Guide mémoire INSFP", "local"]
        ]
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: []
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: [
          ["Date : 16-11-2026 : Début des encadrements"]
        ]
      }
    ]
  },
  
};

/* E-mail affiché dans « Poser une question » */
const CONTACT = "maouchemeriem01@gmail.com";
