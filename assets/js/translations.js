/* ==========================================================================
   Portfolio Translations — English (default) / French
   Used by main.js : elements carry data-i18n="section.key"
   ========================================================================== */
const translations = {

  /* ------------------------------ ENGLISH ------------------------------ */
  en: {
    cv_banner: {
      title: "CV",
      subtitle: "PDF in English and French",
      preview: "Preview CV"
    },
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      systems: "Systems",
      projects: "Projects",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Rabat, Morocco",
      headline: "I build web and desktop software.",
      subtitle: "I'm a software developer in Rabat. I work on web apps, Windows desktop tools, and small real-time features.",
      btn_cv: "Download CV",
      btn_systems: "See the systems",
      btn_contact: "Contact me",
      meta_location: "Rabat / Salé",
      meta_status: "Open to work"
    },
    hero_titles: ["Web Developer", "C# Desktop Developer", "Real-Time Developer", "PHP & Node.js Developer"],
    about: {
      kicker: "About",
      title: "About me",
      heading: "What I work on",
      p1: "I'm Adham, a software developer in Rabat. I build and maintain web apps, Windows desktop tools, and small real-time systems. Most of my work is CRUD, forms, reports, and the database behind them.",
      p2: "I studied literature and human sciences before moving into software. That background helps when a request is vague and has to be turned into something concrete.",
      info: { name: "Full Name", location: "Location", email: "Email", status: "Status" },
      status_value: "Open to work",
      stats: { t1: "Projects", t2: "Tech areas", t3: "Diploma" }
    },
    edu: {
      title: "Education",
      i1: {
        title: "Specialized Technician in Software Development",
        place: "MIAGE Rabat · Morocco",
        time: "2024 – 2026",
        desc: "Web development, database design with MySQL and PDO, OOP in C# and PHP, and software design."
      },
      i2: {
        title: "High School Baccalaureate — Literature & Human Sciences",
        place: "Lycée Abdellah Guennoun · Rabat, Morocco",
        time: "2023 – 2024",
        desc: "Literature, philosophy and human sciences."
      }
    },
    skills: {
      kicker: "Skills",
      title: "What I use",
      cat1: "Languages & Core",
      cat2: "Desktop & Web UI",
      cat3: "Real-Time, Databases & APIs",
      cat4: "Tools & Automation"
    },
    projects_filter: {
      all: "All Projects (7)",
      web: "Web & Real-Time (3)",
      desktop: "Desktop & Hardware (3)",
      ai: "Cybersecurity & AI (1)"
    },
    projects: {
      kicker: "Projects",
      title: "Other projects",
      subtitle: "Six projects, with previews and source code.",
      demo: "Preview",
      view_all: "All projects",
      c1: {
        tag: "Cybersecurity platform",
        desc: "A study platform for security basics: 19 modules, browser exercises, a 10-question practice exam, and an optional AI helper. It runs from static files or with the PHP/MySQL backend."
      },
      c2: {
        tag: "Nutrition & desktop",
        desc: "Final-year project: a nutrition and meal-planning app with a C# WPF desktop client and a PHP 8 web version. It calculates BMR/TDEE, saves meals, reads fridge photos with Gemini, and shares plans over WhatsApp."
      },
      c3: {
        tag: "BLE hardware",
        desc: "A Windows tray app that controls ELK-BLEDOM and KeepSmile Bluetooth lights, with scene presets, a small floating panel, and an Electron window for the Python backend."
      },
      c4: {
        tag: "Real-time web app",
        desc: "A shared viewing room where people watch the same video, chat, and talk over WebRTC. Socket.IO keeps playback in sync and corrects clients that drift."
      },
      c5: {
        tag: "Windows audio",
        desc: "Sends one Windows audio stream to a Sonos speaker and a Bluetooth or AUX speaker at the same time. A delay setting lines up the two outputs."
      },
      c6: {
        tag: "Hotel management",
        desc: "A hotel and guest-house management app built during an internship at SARL HIND ET PIERRE in Rabat. It covers rooms, guests, check-in/check-out, reservations and invoices in MAD."
      }
    },
    projects_page: {
      kicker: "Projects",
      title: "All projects",
      subtitle: "Seven projects, filtered by type.",
      back_home: "Back to Home",
      more_title: "Source code on GitHub",
      more: "Source code is on GitHub.",
      github_cta: "GitHub"
    },
    systems: {
      kicker: "Systems",
      title: "Four projects in more detail",
      subtitle: "What each one does and how it is put together.",
      repo: "Repo",
      s1: {
        domain: "Real-time web",
        title: "Watch Together",
        desc: "A shared viewing room with host controls, chat and WebRTC voice. Socket.IO keeps playback in sync and corrects clients that fall behind."
      },
      s2: {
        domain: "Windows audio",
        title: "DualAudio Sync",
        desc: "Sends the same Windows audio to a Sonos speaker and a Bluetooth or AUX speaker at once. A delay setting lines them up by ear."
      },
      s3: {
        domain: "BLE hardware",
        title: "DualLumi PRO",
        desc: "A Windows tray app that controls ELK-BLEDOM and KeepSmile Bluetooth lights, with scene presets, a small floating panel, and an Electron window over a Python backend."
      },
      s4: {
        domain: "Transactional CRUD",
        title: "Hotel Management",
        desc: "Rooms, guests, reservations and invoices in PHP 8. The booking form rejects overlapping dates and saves the reservation and room status in one transaction."
      }
    },
    github: {
      kicker: "GitHub",
      title: "Code and setup notes",
      text: "Each repository has a README with setup steps and a note on what is finished or still missing."
    },
    contact: {
      kicker: "Contact",
      title: "Get in touch",
      subtitle: "For work, questions, or anything else, use email or phone.",
      info_title: "Contact",
      info_text: "Email or phone is best. I usually reply within a day.",
      location: "Rabat / Salé, Morocco",
      form: { name: "Full Name", email: "Email Address", subject: "Subject", message: "Your Message", send: "Send Message" },
      ph: { name: "Enter your name", email: "Enter your email", subject: "What is this regarding?", message: "Write your message here..." },
      success: "The form checked your input but does not send anything. Please email me directly.",
      form_note: "This form validates locally and does not send yet. For a real reply, use email or phone."
    },
    footer: {
      made: "Built by 0dh4m (Adham Cherkaoui Eddeqaqi).",
      rights: "All rights reserved.",
      tagline: "Web, desktop and real-time projects. Rabat, Morocco."
    }
  },

  /* ------------------------------ FRENCH ------------------------------ */
  fr: {
    cv_banner: {
      title: "CV",
      subtitle: "Version PDF en français et en anglais",
      preview: "Aperçu du CV"
    },
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      systems: "Systèmes",
      projects: "Projets",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Rabat, Maroc",
      headline: "Je développe des applications web et desktop.",
      subtitle: "Développeur informatique à Rabat. Je travaille sur des applications web, des outils desktop Windows et quelques fonctionnalités temps réel.",
      btn_cv: "Télécharger CV",
      btn_systems: "Voir les systèmes",
      btn_contact: "Me contacter",
      meta_location: "Rabat / Salé",
      meta_status: "Ouvert aux opportunités"
    },
    hero_titles: ["Développeur Web", "Développeur Desktop C#", "Développeur Temps Réel", "Développeur PHP & Node.js"],
    about: {
      kicker: "À propos",
      title: "À propos",
      heading: "Ce sur quoi je travaille",
      p1: "Je suis Adham, développeur informatique à Rabat. Je conçois et maintiens des applications web, des outils desktop Windows et de petits systèmes temps réel. L'essentiel de mon travail : du CRUD, des formulaires, des rapports et la base de données derrière.",
      p2: "J'ai étudié les lettres et les sciences humaines avant de passer au développement. Ce parcours aide quand une demande est floue et doit être transformée en quelque chose de concret.",
      info: { name: "Nom complet", location: "Localisation", email: "E-mail", status: "Statut" },
      status_value: "Ouvert aux opportunités",
      stats: { t1: "Projets", t2: "Domaines", t3: "Diplôme" }
    },
    edu: {
      title: "Formations",
      i1: {
        title: "Technicien Spécialisé en Développement Informatique",
        place: "MIAGE Rabat · Maroc",
        time: "2024 – 2026",
        desc: "Développement web, conception de bases de données avec MySQL et PDO, POO en C# et PHP, et conception logicielle."
      },
      i2: {
        title: "Baccalauréat — Lettres et Sciences Humaines",
        place: "Lycée Abdellah Guennoun · Rabat, Maroc",
        time: "2023 – 2024",
        desc: "Lettres, philosophie et sciences humaines."
      }
    },
    skills: {
      kicker: "Compétences",
      title: "Ce que j'utilise",
      cat1: "Langages & Fondamentaux",
      cat2: "Desktop & Interfaces Web",
      cat3: "Temps Réel, Bases de Données & APIs",
      cat4: "Outils & Automatisation"
    },
    projects_filter: {
      all: "Tous les projets (7)",
      web: "Web & Temps Réel (3)",
      desktop: "Desktop & Matériel (3)",
      ai: "Cybersécurité & IA (1)"
    },
    projects: {
      kicker: "Projets",
      title: "Autres projets",
      subtitle: "Six projets, avec aperçus et code source.",
      demo: "Aperçu",
      view_all: "Tous les projets",
      c1: {
        tag: "Plateforme cybersécurité",
        desc: "Une plateforme pour apprendre les bases de la sécurité : 19 modules, exercices dans le navigateur, examen d'entraînement de 10 questions et aide IA optionnelle. Fonctionne en statique ou avec le backend PHP/MySQL."
      },
      c2: {
        tag: "Nutrition & desktop",
        desc: "Projet de fin d'études : une application de nutrition et de planification de repas, avec un client desktop C# WPF et une version web PHP 8. Calcul BMR/TDEE, repas enregistrés, analyse de photos de frigo avec Gemini et partage WhatsApp."
      },
      c3: {
        tag: "Matériel BLE",
        desc: "Une application de barre système Windows pour piloter les lampes Bluetooth ELK-BLEDOM et KeepSmile. Scènes prédéfinies, petit panneau flottant et fenêtre Electron pour le backend Python."
      },
      c4: {
        tag: "Application web temps réel",
        desc: "Une salle de visionnage partagée : même vidéo, chat et voix WebRTC. Socket.IO synchronise la lecture et corrige les clients qui dérivent."
      },
      c5: {
        tag: "Audio Windows",
        desc: "Envoie un même flux audio Windows vers une enceinte Sonos et une enceinte Bluetooth ou AUX en même temps. Un réglage de retard aligne les deux sorties."
      },
      c6: {
        tag: "Gestion hôtelière",
        desc: "Une application de gestion d'hôtel et de maison d'hôtes, réalisée pendant un stage chez SARL HIND ET PIERRE à Rabat. Chambres, clients, arrivées/départs, réservations et factures en MAD."
      }
    },
    projects_page: {
      kicker: "Projets",
      title: "Tous les projets",
      subtitle: "Sept projets, filtrés par type.",
      back_home: "Retour à l'accueil",
      more_title: "Code source sur GitHub",
      more: "Le code source est sur GitHub.",
      github_cta: "GitHub"
    },
    systems: {
      kicker: "Systèmes",
      title: "Quatre projets en détail",
      subtitle: "Ce que fait chacun et comment il est construit.",
      repo: "Dépôt",
      s1: {
        domain: "Web temps réel",
        title: "Watch Together",
        desc: "Une salle de visionnage partagée : même vidéo, chat et voix WebRTC. Socket.IO synchronise la lecture et corrige les clients qui dérivent."
      },
      s2: {
        domain: "Audio Windows",
        title: "DualAudio Sync",
        desc: "Envoie un même flux audio Windows vers une enceinte Sonos et une enceinte Bluetooth ou AUX en même temps. Un réglage de retard aligne les deux sorties."
      },
      s3: {
        domain: "Matériel BLE",
        title: "DualLumi PRO",
        desc: "Une application de barre système Windows pour piloter les lampes Bluetooth ELK-BLEDOM et KeepSmile. Scènes prédéfinies, petit panneau flottant et fenêtre Electron pour le backend Python."
      },
      s4: {
        domain: "CRUD transactionnel",
        title: "Gestion d'hôtel",
        desc: "Chambres, clients, réservations et factures en PHP 8. Le formulaire de réservation refuse les dates qui se chevauchent et enregistre la réservation et le statut de la chambre dans une seule transaction."
      }
    },
    github: {
      kicker: "GitHub",
      title: "Code et notes d'installation",
      text: "Chaque dépôt a un README avec les étapes d'installation et ce qui est terminé ou encore manquant."
    },
    contact: {
      kicker: "Contact",
      title: "Me contacter",
      subtitle: "Pour un projet, une question ou autre chose, utilisez l'e-mail ou le téléphone.",
      info_title: "Coordonnées",
      info_text: "L'e-mail ou le téléphone est le plus simple. Je réponds généralement dans la journée.",
      location: "Rabat / Salé, Maroc",
      form: { name: "Nom complet", email: "Adresse e-mail", subject: "Sujet", message: "Votre message", send: "Envoyer le message" },
      ph: { name: "Entrez votre nom", email: "Entrez votre e-mail", subject: "Sujet de votre message", message: "Écrivez votre message ici..." },
      success: "Le formulaire a vérifié votre saisie mais n'envoie rien. Écrivez-moi directement par e-mail.",
      form_note: "Ce formulaire valide localement et n'envoie rien pour l'instant. Pour une vraie réponse, utilisez l'e-mail ou le téléphone."
    },
    footer: {
      made: "Réalisé par 0dh4m (Adham Cherkaoui Eddeqaqi).",
      rights: "Tous droits réservés.",
      tagline: "Projets web, desktop et temps réel. Rabat, Maroc."
    }
  }
};
