/* ==========================================================================
   Project list used by projects.html
   ========================================================================== */
const projectsData = [

  {
    id: "watch-together",
    category: "web",
    icon: "bi-film",
    gradient: "g1",
    tag: { en: "Real-time web app", fr: "Application web temps réel" },
    title: { en: "Watch Together", fr: "Watch Together" },
    desc: {
      en: "A shared viewing room where people watch the same video, chat, and talk over WebRTC. Socket.IO keeps playback in sync and corrects clients that drift.",
      fr: "Une salle de visionnage partagée : même vidéo, chat et voix WebRTC. Socket.IO synchronise la lecture et corrige les clients qui dérivent."
    },
    tech: ["Node.js", "Express", "Socket.IO", "WebRTC", "SQLite", "Tailwind CSS"],
    demo: "demos/watch-together/index.html",
    github: "https://github.com/0dh4m/watch-together"
  },

  {
    id: "cyberops",
    category: "ai",
    icon: "bi-shield-check",
    gradient: "g4",
    tag: { en: "Security learning platform", fr: "Plateforme d'apprentissage sécurité" },
    title: { en: "CyberOps Academy", fr: "CyberOps Academy" },
    desc: {
      en: "A study platform for security basics: 19 modules, browser exercises, a 10-question practice exam, and an optional AI helper. It runs from static files or with the PHP/MySQL backend.",
      fr: "Une plateforme pour apprendre les bases de la sécurité : 19 modules, exercices dans le navigateur, examen d'entraînement de 10 questions et aide IA optionnelle. Fonctionne en statique ou avec le backend PHP/MySQL."
    },
    tech: ["PHP 8", "JavaScript", "MySQL", "Docker"],
    demo: "demos/cyberops/index.html",
    github: "https://github.com/0dh4m/cyberops-academy"
  },

  {
    id: "hmp",
    category: "desktop",
    icon: "bi-egg-fried",
    gradient: "g2",
    tag: { en: "Web + desktop app", fr: "Application web + desktop" },
    title: { en: "Happy Gym PRO", fr: "Happy Gym PRO" },
    desc: {
      en: "Final-year project: a nutrition and meal-planning app with a C# WPF desktop client and a PHP 8 web version. It calculates BMR/TDEE, saves meals, reads fridge photos with Gemini, and shares plans over WhatsApp.",
      fr: "Projet de fin d'études : une application de nutrition et de planification de repas, avec un client desktop C# WPF et une version web PHP 8. Calcul BMR/TDEE, repas enregistrés, analyse de photos de frigo avec Gemini et partage WhatsApp."
    },
    tech: ["C# / WPF", "PHP 8", "MySQL", "Gemini API", "Tailwind CSS"],
    demo: "demos/hmp/home.html",
    github: "https://github.com/0dh4m/happy-gym-pro"
  },

  {
    id: "dualaudio",
    category: "desktop",
    icon: "bi-soundwave",
    gradient: "g1",
    tag: { en: "Windows audio", fr: "Audio Windows" },
    title: { en: "DualAudio Sync", fr: "DualAudio Sync" },
    desc: {
      en: "Sends one Windows audio stream to a Sonos speaker and a Bluetooth or AUX speaker at the same time. A delay setting lines up the two outputs.",
      fr: "Envoie un même flux audio Windows vers une enceinte Sonos et une enceinte Bluetooth ou AUX en même temps. Un réglage de retard aligne les deux sorties."
    },
    tech: ["Python", "WASAPI", "SoCo / UPnP", "Web Audio API"],
    demo: "demos/dualaudio/index.html",
    github: "https://github.com/0dh4m/dualaudio-sync"
  },

  {
    id: "duallumi",
    category: "desktop",
    icon: "bi-lightbulb",
    gradient: "g2",
    tag: { en: "BLE lighting", fr: "Éclairage BLE" },
    title: { en: "DualLumi PRO", fr: "DualLumi PRO" },
    desc: {
      en: "A Windows tray app that controls ELK-BLEDOM and KeepSmile Bluetooth lights. It includes scene presets, a small floating panel, and an Electron window for the Python backend.",
      fr: "Une application de barre système Windows pour piloter les lampes Bluetooth ELK-BLEDOM et KeepSmile. Scènes prédéfinies, petit panneau flottant et fenêtre Electron pour le backend Python."
    },
    tech: ["Python", "Bleak", "PyQt6", "Electron"],
    demo: "demos/duallumi/index.html",
    github: "https://github.com/0dh4m/duallumi-pro"
  },

  {
    id: "tapocam",
    category: "desktop",
    icon: "bi-camera-video",
    gradient: "g4",
    tag: { en: "Camera viewer", fr: "Visionneuse caméra" },
    title: { en: "TapoCam Viewer", fr: "TapoCam Viewer" },
    desc: {
      en: "A private viewer for a Tapo C510W camera. go2rtc provides the WebRTC stream, a Python server handles settings and ONVIF pan/tilt, and the page is protected by a PIN.",
      fr: "Une visionneuse privée pour une caméra Tapo C510W. go2rtc fournit le flux WebRTC, un serveur Python gère les réglages et le pan/tilt ONVIF, et la page est protégée par un code PIN."
    },
    tech: ["Python", "go2rtc", "WebRTC", "ONVIF"],
    demo: "demos/tapocam/index.html",
    github: "https://github.com/0dh4m/tapocam-viewer"
  },

  {
    id: "pharmacare",
    category: "ai",
    icon: "bi-capsule-pill",
    gradient: "g3",
    tag: { en: "Pharmacy demo", fr: "Démo pharmacie" },
    title: { en: "PharmaCare PRO", fr: "PharmaCare PRO" },
    desc: {
      en: "A browser demo of a pharmacy system: patient records, stock, prescription scanning with Gemini Vision, and a Chart.js dashboard. Data is stored in the browser.",
      fr: "Une démo navigateur de gestion d'officine : dossiers patients, stock, scan d'ordonnances avec Gemini Vision et tableau de bord Chart.js. Les données restent dans le navigateur."
    },
    tech: ["JavaScript", "LocalStorage", "Gemini Vision", "Chart.js", "Tailwind CSS"],
    demo: "demos/pharmacare/index.html",
    github: "https://github.com/0dh4m/pharmacare-pro-ai"
  },

  {
    id: "hotel",
    category: "web",
    icon: "bi-building",
    gradient: "g4",
    tag: { en: "Hotel management", fr: "Gestion hôtelière" },
    title: { en: "Hotel Management System", fr: "Système de Gestion Hôtelière" },
    desc: {
      en: "A hotel and guest-house management app built during an internship at SARL HIND ET PIERRE in Rabat. It covers rooms, guests, check-in/check-out, reservations and invoices in MAD.",
      fr: "Une application de gestion d'hôtel et de maison d'hôtes, réalisée pendant un stage chez SARL HIND ET PIERRE à Rabat. Chambres, clients, arrivées/départs, réservations et factures en MAD."
    },
    tech: ["PHP 8", "PDO", "MySQL", "Bootstrap 5"],
    demo: "demos/hotel/index.html",
    github: "https://github.com/0dh4m/hotel-management-system"
  },

  {
    id: "radio-maroc",
    category: "web",
    icon: "bi-broadcast-pin",
    gradient: "g5",
    tag: { en: "Radio player", fr: "Lecteur radio" },
    title: { en: "Radio Maroc Live", fr: "Radio Maroc Live" },
    desc: {
      en: "A single-page player for 24 Moroccan radio stations, with search, favourites and an audio visualizer. No backend or build step.",
      fr: "Un lecteur monopage de 24 radios marocaines, avec recherche, favoris et visualiseur audio. Sans backend ni étape de build."
    },
    tech: ["JavaScript", "Web Audio API", "Bootstrap RTL", "LocalStorage"],
    demo: "demos/radio-maroc/index.html",
    github: "https://github.com/0dh4m/radio-maroc-live"
  },

  {
    id: "movies",
    category: "web",
    icon: "bi-camera-reels",
    gradient: "g1",
    tag: { en: "Movie catalog", fr: "Catalogue de films" },
    title: { en: "Movies & Series Platform", fr: "Plateforme Films & Séries" },
    desc: {
      en: "A PHP 8 and MySQL catalog for films and series, with genre filters, search, local favourites and third-party embeds. No media files are included.",
      fr: "Un catalogue PHP 8 et MySQL de films et séries, avec filtres par genre, recherche, favoris locaux et lecteurs tiers intégrés. Aucun fichier média n'est inclus."
    },
    tech: ["PHP 8", "MySQL", "JavaScript", "Tailwind CSS"],
    demo: "demos/movies/index.html",
    github: "https://github.com/0dh4m/movies-streaming-platform"
  }

];
