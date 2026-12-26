/* ==========================================================================
   Project list used by projects.html
   ========================================================================== */
const projectsData = [

  {
    id: "nexcord",
    category: "web",
    icon: "bi-chat-dots",
    gradient: "g3",
    tag: { en: "Community chat app", fr: "Application de chat communautaire" },
    title: { en: "NexCord", fr: "NexCord" },
    desc: {
      en: "A Discord-inspired workspace in vanilla JavaScript: servers, channels, direct messages, roles, and WebRTC voice and screen sharing. The preview runs in the browser with simulated members; the full version uses a Socket.IO server.",
      fr: "Un espace inspiré de Discord en JavaScript pur : serveurs, salons, messages privés, rôles, voix et partage d'écran WebRTC. L'aperçu tourne dans le navigateur avec des membres simulés ; la version complète utilise un serveur Socket.IO."
    },
    tech: ["JavaScript", "Vite", "Socket.IO", "WebRTC", "Node.js"],
    demo: "demos/nexcord/index.html",
    github: "https://github.com/0dh4m/nexcord"
  },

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
  }

];
