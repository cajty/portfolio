export type Language = 'en' | 'fr';

export const en = {
    nav: {
        home: 'Ayoub Belyamane — home',
        primaryNavigation: 'Primary navigation',
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        experience: 'Experience',
        contact: 'Contact',
        readingOptions: 'Open reading options',
        downloadCv: 'Download CV',
        switchLanguage: 'Passer en français',
        toggleTheme: 'Change theme',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
    },
    a11y: {
        skipToContent: 'Skip to main content',
        expandSection: 'Expand section',
        collapseSection: 'Collapse section',
    },
    reader: {
        title: 'Reading options',
        description:
            'Change text size, background tint, and font. This site saves your choices on this device.',
        textSize: 'Text size',
        sizes: {
            default: 'Standard',
            large: 'Large',
            xLarge: 'Extra large',
        },
        background: 'Background tint',
        tints: {
            cream: 'Cream',
            yellow: 'Soft yellow',
            blue: 'Soft blue',
        },
        font: 'Font',
        fonts: {
            atkinson: 'Atkinson Hyperlegible',
            plain: 'Verdana',
        },
        fontHint: 'Atkinson Hyperlegible helps readers with dyslexia or low vision.',
        tintHint: 'Tints work when dark mode is off.',
        reset: 'Reset reading options',
        updatedLabel: 'Reading options updated:',
        close: 'Close reading options',
    },
    audience: {
        labels: {
            recruiter: 'Recruiter',
            engineer: 'Engineer',
            both: 'Both',
        },
        control: {
            changeView: 'Change view',
        },
        prompt: {
            firstVisitTitle: 'Choose your view',
            firstVisitDescription:
                'Choose the view that fits your goal. You can change it later in the header.',
            changeTitle: 'Change view',
            changeDescription:
                'Choose the view that fits your goal. Every section stays available, and you can switch back here at any time.',
            close: 'Keep current view',
        },
        options: {
            recruiter: {
                label: 'Recruiter',
                description: 'See impact, experience, and outcomes first.',
            },
            engineer: {
                label: 'Engineer',
                description: 'See technologies, architecture, and case studies first.',
            },
            both: {
                label: 'Explore both',
                description: 'See the full portfolio in the standard order.',
            },
        },
        hero: {
            viewCaseStudies: 'Explore case studies',
        },
        announcements: {
            recruiter: 'Recruiter view shows impact and experience first.',
            engineer: 'Engineer view shows skills and case studies first.',
            both: 'Standard view shows all sections in the default order.',
        },
    },
    hero: {
        openToWork: 'Open to work',
        greeting: "Hello, I'm Ayoub",
        titleLead: 'Full-stack and',
        titleAccent: 'Applied AI Engineer',
        intro:
            'I build full-stack apps and applied artificial intelligence (AI) systems. My work includes FastAPI and Spring Boot microservices, React and Next.js apps, and processes powered by large language models (LLMs).',
        expertise: [
            { label: 'Frontend', subtext: 'React, Next.js' },
            { label: 'Backend', subtext: 'FastAPI, Spring Boot' },
            { label: 'AI and machine learning', subtext: 'LangChain, LangGraph' },
            { label: 'Data', subtext: 'PostgreSQL, Redis' },
        ],
        photoAlt: 'Ayoub Belyamane, full-stack and applied AI engineer',
    },
    about: {
        title: 'What I do',
        paragraphs: [
            'I am a full-stack and applied AI engineer with 2 years of experience. I build FastAPI and Spring Boot microservices, React and Next.js apps, and repeatable large language model (LLM) processes.',
        ],
        quickFactsTitle: 'Key facts',
        focusTitle: 'What I focus on',
        facts: [
            { icon: 'location', text: '**Home base:** Rabat, Morocco.' },
            { icon: 'work', text: '**Work experience:** 2 years in full-stack development.' },
            { icon: 'award', text: '**Recent award:** 3rd place at Teal Hackathon 2025.' },
            { icon: 'education', text: '**Education path:** YouCode graduate.' },
            { icon: 'ai', text: '**Main focus:** Full-stack development and applied AI.' },
            { icon: 'languages', text: '**Spoken languages:** Arabic, French, and English.' },
        ],
        cards: [
            {
                title: 'Full-stack development',
                description:
                    'I build FastAPI and Spring Boot services, React and Next.js apps, and modern web tools.',
            },
            {
                title: 'Applied AI and LLMs',
                description:
                    'I use LangChain, LangGraph, scikit-learn, and llama.cpp to combine LLMs with machine learning.',
            },
            {
                title: 'Data and performance',
                description:
                    'I improve PostgreSQL queries and indexes. I also work with Redis and MongoDB.',
            },
            {
                title: 'Cloud and DevOps',
                description:
                    'I use Amazon Web Services (AWS), Docker, GitHub Actions, Linux, and Bash.',
            },
            {
                title: 'Spoken languages',
                description:
                    'Arabic is my native language. I speak French and English fluently.',
            },
            {
                title: 'Team collaboration',
                description:
                    'I work in hackathon teams and with other people to deliver projects.',
            },
        ],
    },
    skills: {
        title: 'Skills and tools',
        subtitle: 'I use these tools to build full-stack apps and applied AI processes.',
        all: 'All skills',
        filterLabel: 'Filter skills by category',
        coreSkill: 'Core skill',
        categories: {
            backend: 'Backend',
            frontend: 'Frontend',
            ai: 'AI and machine learning',
            databases: 'Databases',
            devops: 'Cloud and DevOps',
            testing: 'Testing and security',
        },
    },
    projects: {
        title: 'Case studies',
        subtitle: 'Read how I solved problems and what changed.',
        pageTitle: 'Project case studies',
        pageSubtitle: 'Read how I built each project and what changed.',
        caseStudiesTitle: 'All projects',
        named: {
            readCaseStudy: 'Read the {name} case study',
            viewGithub: 'View {name} on GitHub',
            viewLive: 'Open the {name} live demo',
            watchDemo: 'Watch the {name} demo',
        },
        readCaseStudy: 'Read the case study',
        viewGithub: 'View on GitHub',
        viewLive: 'Open the live demo',
        watchDemo: 'Watch the demo',
        viewAll: 'View all projects',
        backToProjects: 'Return to projects',
        discussProject: 'Discuss a project',
        viewCertificate: 'View the certificate',
        opensInNewTab: 'opens in a new tab',
        more: 'View more projects on GitHub',
        githubTitle: 'Find more projects on GitHub',
        githubSubtitle: 'This list comes from my GitHub profile and updates automatically.',
        githubProfile: 'View my GitHub profile',
        githubNoDescription: 'Description coming soon.',
        githubStars: 'GitHub stars',
        githubAll: 'All',
        githubOtherLanguage: 'Other languages',
        githubFilterLabel: 'Filter repositories by language',
        githubFork: 'Forked repository',
        labels: {
            challenge: 'What problem did this solve?',
            approach: 'What I built',
            outcome: 'What changed',
            stack: 'Technologies used',
            recognition: 'Awards and recognition',
        },
    },
    career: {
        title: 'Work history and education',
        subtitle: 'Read about my roles, results, and training.',
        experiences: 'Work experience',
        education: 'Education',
    },
    experience: {
        keyContributions: 'Key contributions',
        technologiesUsed: 'Technologies used',
        items: [
            {
                position: 'Full-stack developer',
                company: 'Nextwi',
                location: 'Marrakech, Morocco',
                period: 'October 2025 – August 2026',
                logo: '/companies/nextwi-logo.webp',
                website: 'https://www.nextwi.co/',
                description:
                    'I build a real-time admin platform for operations teams. It runs on a FastAPI backend.',
                tasks: [
                    '**Built the backend:** I designed and deployed a FastAPI backend for real-time admin dashboards. It served more than 50 internal users and kept 95% of requests under 100 ms.',
                    '**Sent critical alerts:** I built an Amazon Simple Email Service (SES) alert service. It sent more than 2,500 critical alerts each week with 99.9% availability. This saved 8 administrators from manual follow-ups.',
                    '**Cut setup time:** I built a React portal that automates and customizes welcome screens. It cut admin configuration time by 35%.',
                    '**Improved database speed:** I improved PostgreSQL queries, indexes, and response sizes. This cut peak database load by 25%.',
                ],
                technologies: ['FastAPI', 'React', 'PostgreSQL', 'Amazon SES', 'Python'],
            },
            {
                position: 'Web developer (internship)',
                company: 'Gear9',
                location: 'Casablanca, Morocco',
                period: 'April 2025 – August 2025',
                logo: '/companies/gear9-logo.webp',
                website: 'https://www.gear9.ma/',
                description:
                    'I built a high-volume sensor-data service and frontend modules. The work supported the Wafa Assurance portal redesign.',
                tasks: [
                    '**Processed 50,000 events:** I built a Spring Boot service that analyzed sensor data. It handled more than 50,000 events a day and made reports 3 times faster.',
                    '**Sped up page loads:** I delivered key frontend modules for the Next.js redesign of the Wafa Assurance portal. Page load time fell 40% to 1.4 seconds. Google Lighthouse search and speed scores rose by 28 points.',
                ],
                technologies: ['Java', 'Spring Boot', 'Next.js', 'TypeScript', 'JavaScript'],
            },
            {
                position: 'AI developer (internship)',
                company: 'Novec SA',
                location: 'Sala Al Jadida, Morocco',
                period: 'May 2024 – August 2024',
                logo: '/companies/novec-logo.webp',
                website: 'https://www.novec.ma/',
                description:
                    'I built an internal AI chatbot that helped employees find company information quickly.',
                tasks: [
                    '**Answered staff questions:** I built an internal AI chatbot. It gave employees fast, accurate answers about company information.',
                    '**Ran models locally:** I built the FastAPI backend. It connected Ollama (Mistral-Nemo) and LangChain so the company could run large language models (LLMs) on its own servers.',
                    '**Searched company documents:** I designed a search system with ChromaDB. It found related text in company documents and worked with a relational database.',
                    '**Built a desktop app:** I designed and built a cross-platform desktop client with Electron.',
                ],
                technologies: [
                    'FastAPI',
                    'LangChain',
                    'Ollama (Mistral-Nemo)',
                    'ChromaDB',
                    'Electron',
                    'Relational database',
                ],
            },
        ],
    },
    education: {
        items: [
            {
                degree: 'Full-stack web development program',
                school: 'YouCode, Mohammed VI Polytechnic University, Youssoufia, Morocco',
                year: '2023 – 2025',
                description:
                    'I completed project-based training in Java, Spring, JavaScript, databases, and modern web development.',
            },
            {
                degree: '2-year diploma in physical sciences',
                school: 'Faculty of Sciences, Mohammed V University, Rabat, Morocco',
                year: '2018 – 2021',
                description:
                    'I studied physics for 2 years. The course built my analytical and problem-solving skills, which shape my engineering approach.',
            },
        ],
    },
    contact: {
        eyebrow: 'Contact',
        cta: 'Contact me',
        title: 'Start a project with me',
        description:
            "I am open to full-time roles and freelance work in full-stack engineering and applied AI. Do you have a product, a data process, or an LLM process to deliver? Let's talk.",
        emailCta: 'Send me an email',
        cvCta: 'Download CV',
        location: 'Rabat, Morocco',
        availability: 'I am available for full-time and freelance work.',
    },
    footer: {
        rights: '© 2026 Ayoub Belyamane.',
        built: 'I built this site with Next.js, TypeScript, and Tailwind CSS.',
        readingOptions: 'Open reading options',
        backToTop: 'Return to top',
    },
};

export type Copy = typeof en;

export const fr: Copy = {
    nav: {
        home: 'Ayoub Belyamane — accueil',
        primaryNavigation: 'Navigation principale',
        about: 'À propos',
        skills: 'Compétences',
        projects: 'Projets',
        experience: 'Expérience',
        contact: 'Contact',
        readingOptions: 'Ouvrir les options de lecture',
        downloadCv: 'Télécharger le CV',
        switchLanguage: 'Switch to English',
        toggleTheme: 'Changer de thème',
        openMenu: 'Ouvrir le menu',
        closeMenu: 'Fermer le menu',
    },
    a11y: {
        skipToContent: 'Aller au contenu principal',
        expandSection: 'Développer la section',
        collapseSection: 'Réduire la section',
    },
    reader: {
        title: 'Options de lecture',
        description:
            'Changez la taille du texte, la teinte du fond et la police. Ce site enregistre vos choix sur cet appareil.',
        textSize: 'Taille du texte',
        sizes: {
            default: 'Standard',
            large: 'Grande',
            xLarge: 'Très grande',
        },
        background: 'Teinte du fond',
        tints: {
            cream: 'Crème',
            yellow: 'Jaune doux',
            blue: 'Bleu doux',
        },
        font: 'Police',
        fonts: {
            atkinson: 'Atkinson Hyperlegible',
            plain: 'Verdana',
        },
        fontHint: 'Atkinson Hyperlegible aide les lecteurs dyslexiques ou malvoyants.',
        tintHint: 'Les teintes fonctionnent quand le mode sombre est désactivé.',
        reset: 'Réinitialiser les options de lecture',
        updatedLabel: 'Options de lecture mises à jour :',
        close: 'Fermer les options de lecture',
    },
    audience: {
        labels: {
            recruiter: 'Recruteur',
            engineer: 'Ingénieur',
            both: 'Les deux',
        },
        control: {
            changeView: 'Changer de vue',
        },
        prompt: {
            firstVisitTitle: 'Choisissez votre vue',
            firstVisitDescription:
                'Choisissez la vue qui correspond à votre objectif. Vous pouvez la changer plus tard dans l’en-tête.',
            changeTitle: 'Changer de vue',
            changeDescription:
                'Choisissez la vue qui correspond à votre objectif. Toutes les sections restent disponibles et vous pouvez revenir ici à tout moment.',
            close: 'Garder la vue actuelle',
        },
        options: {
            recruiter: {
                label: 'Recruteur',
                description: 'Voir d’abord l’impact, l’expérience et les résultats.',
            },
            engineer: {
                label: 'Ingénieur',
                description:
                    'Voir d’abord les technologies, l’architecture et les études de cas.',
            },
            both: {
                label: 'Explorer les deux',
                description: 'Voir tout le portfolio dans l’ordre standard.',
            },
        },
        hero: {
            viewCaseStudies: 'Voir les études de cas',
        },
        announcements: {
            recruiter: 'La vue recruteur affiche d’abord l’impact et l’expérience.',
            engineer:
                'La vue ingénieur affiche d’abord les compétences et les études de cas.',
            both: 'La vue standard affiche toutes les sections dans l’ordre par défaut.',
        },
    },
    hero: {
        openToWork: 'Ouvert aux opportunités',
        greeting: 'Bonjour, je suis Ayoub',
        titleLead: 'Ingénieur Full-stack et',
        titleAccent: 'IA appliquée',
        intro:
            'Je crée des applications full-stack et des systèmes d’intelligence artificielle (IA). Je construis aussi des microservices FastAPI et Spring Boot. Je crée des applications React et Next.js et des processus fondés sur de grands modèles de langage (LLM).',
        expertise: [
            { label: 'Frontend', subtext: 'React, Next.js' },
            { label: 'Backend', subtext: 'FastAPI, Spring Boot' },
            {
                label: 'IA et apprentissage automatique',
                subtext: 'LangChain, LangGraph',
            },
            { label: 'Données', subtext: 'PostgreSQL, Redis' },
        ],
        photoAlt: 'Ayoub Belyamane, ingénieur full-stack et IA appliquée',
    },
    about: {
        title: 'Ce que je fais',
        paragraphs: [
            'Je suis ingénieur full-stack et IA appliquée avec 2 ans d’expérience. Je construis des microservices FastAPI et Spring Boot, des applications React et Next.js, et des processus LLM répétables.',
        ],
        quickFactsTitle: 'Faits clés',
        focusTitle: 'Mes domaines de travail',
        facts: [
            { icon: 'location', text: '**Ville de résidence :** Rabat, Maroc.' },
            {
                icon: 'work',
                text: '**Expérience pro :** 2 ans en développement full-stack.',
            },
            { icon: 'award', text: '**Prix récent :** 3e place au Teal Hackathon 2025.' },
            { icon: 'education', text: '**Parcours scolaire :** Diplômé de YouCode.' },
            {
                icon: 'ai',
                text: '**Domaine principal :** Développement full-stack et IA appliquée.',
            },
            {
                icon: 'languages',
                text: '**Langues parlées :** Arabe, français et anglais.',
            },
        ],
        cards: [
            {
                title: 'Développement full-stack',
                description:
                    'Je construis des services FastAPI et Spring Boot, des applications React et Next.js et des outils web modernes.',
            },
            {
                title: 'IA appliquée et LLM',
                description:
                    'J’utilise LangChain, LangGraph, scikit-learn et llama.cpp pour combiner des LLM avec l’apprentissage automatique.',
            },
            {
                title: 'Données et performance',
                description:
                    'J’améliore les requêtes et les index PostgreSQL. J’utilise aussi Redis et MongoDB.',
            },
            {
                title: 'Cloud et DevOps',
                description:
                    'J’utilise Amazon Web Services (AWS), Docker, GitHub Actions, Linux et Bash.',
            },
            {
                title: 'Langues parlées',
                description:
                    'L’arabe est ma langue maternelle. Je parle français et anglais couramment.',
            },
            {
                title: 'Travail en équipe',
                description:
                    'Je travaille dans des équipes de hackathon et avec d’autres personnes pour livrer des projets.',
            },
        ],
    },
    skills: {
        title: 'Compétences et outils',
        subtitle:
            'J’utilise ces outils pour créer des applications full-stack et des processus d’IA appliquée.',
        all: 'Toutes les compétences',
        filterLabel: 'Filtrer les compétences par catégorie',
        coreSkill: 'Compétence clé',
        categories: {
            backend: 'Backend',
            frontend: 'Frontend',
            ai: 'IA et apprentissage automatique',
            databases: 'Bases de données',
            devops: 'Cloud et DevOps',
            testing: 'Tests et sécurité',
        },
    },
    projects: {
        title: 'Études de cas',
        subtitle: 'Lisez comment j’ai résolu des problèmes et ce qui a changé.',
        pageTitle: 'Études de cas de projets',
        pageSubtitle: 'Lisez comment j’ai construit chaque projet et ce qui a changé.',
        caseStudiesTitle: 'Tous les projets',
        named: {
            readCaseStudy: 'Lire l’étude de cas {name}',
            viewGithub: 'Voir {name} sur GitHub',
            viewLive: 'Ouvrir la démo en ligne de {name}',
            watchDemo: 'Regarder la démo de {name}',
        },
        readCaseStudy: 'Lire l’étude de cas',
        viewGithub: 'Voir sur GitHub',
        viewLive: 'Ouvrir la démo en ligne',
        watchDemo: 'Regarder la démo',
        viewAll: 'Voir tous les projets',
        backToProjects: 'Revenir aux projets',
        discussProject: 'Discuter d’un projet',
        viewCertificate: 'Voir le certificat',
        opensInNewTab: 's’ouvre dans un nouvel onglet',
        more: 'Voir plus de projets sur GitHub',
        githubTitle: 'Trouver plus de projets sur GitHub',
        githubSubtitle:
            'Cette liste vient de mon profil GitHub et se met à jour automatiquement.',
        githubProfile: 'Voir mon profil GitHub',
        githubNoDescription: 'Une description arrive bientôt.',
        githubStars: 'Étoiles GitHub',
        githubAll: 'Tous',
        githubOtherLanguage: 'Autres langages',
        githubFilterLabel: 'Filtrer les dépôts par langage',
        githubFork: 'Dépôt forké',
        labels: {
            challenge: 'Quel problème fallait-il résoudre ?',
            approach: 'Ce que j’ai construit',
            outcome: 'Ce qui a changé',
            stack: 'Technologies utilisées',
            recognition: 'Prix et reconnaissance',
        },
    },
    career: {
        title: 'Parcours professionnel et formation',
        subtitle: 'Lisez mes postes, mes résultats et ma formation.',
        experiences: 'Expérience professionnelle',
        education: 'Formation',
    },
    experience: {
        keyContributions: 'Contributions clés',
        technologiesUsed: 'Technologies utilisées',
        items: [
            {
                position: 'Développeur full-stack',
                company: 'Nextwi',
                location: 'Marrakech, Maroc',
                period: 'Octobre 2025 – Août 2026',
                logo: '/companies/nextwi-logo.webp',
                website: 'https://www.nextwi.co/',
                description:
                    'Je construis une plateforme d’administration en temps réel pour les équipes d’exploitation. Elle utilise un backend FastAPI.',
                tasks: [
                    '**Backend créé :** J’ai conçu et déployé un backend FastAPI pour des tableaux de bord en temps réel. Il a servi plus de 50 utilisateurs internes et gardé 95 % des requêtes sous 100 ms.',
                    '**Alertes envoyées :** J’ai créé un service d’alertes avec Amazon Simple Email Service (SES). Il envoie plus de 2 500 alertes critiques par semaine avec 99,9 % de disponibilité. Cela a libéré 8 administrateurs des suivis manuels.',
                    '**Configuration accélérée :** J’ai créé un portail React qui automatise et personnalise les écrans de démarrage. Il a réduit le temps de configuration de 35 %.',
                    '**Base plus rapide :** J’ai amélioré les requêtes PostgreSQL, les index et la taille des réponses. Cela a réduit la charge de la base de données de 25 % au pic.',
                ],
                technologies: ['FastAPI', 'React', 'PostgreSQL', 'Amazon SES', 'Python'],
            },
            {
                position: 'Développeur web (stage)',
                company: 'Gear9',
                location: 'Casablanca, Maroc',
                period: 'Avril 2025 – Août 2025',
                logo: '/companies/gear9-logo.webp',
                website: 'https://www.gear9.ma/',
                description:
                    'J’ai créé un service de données de capteurs à fort volume et des modules frontend. Ce travail a soutenu la refonte du portail Wafa Assurance.',
                tasks: [
                    '**50 000 événements traités :** J’ai créé un service Spring Boot qui analyse des données de capteurs. Il a traité plus de 50 000 événements par jour et rendu les rapports 3 fois plus rapides.',
                    '**Pages plus rapides :** J’ai livré des modules frontend clés pour la refonte Next.js du portail Wafa Assurance. Le temps de chargement a baissé de 40 %, à 1,4 seconde. Les scores de recherche et de vitesse Google Lighthouse ont gagné 28 points.',
                ],
                technologies: ['Java', 'Spring Boot', 'Next.js', 'TypeScript', 'JavaScript'],
            },
            {
                position: 'Développeur IA (stage)',
                company: 'Novec SA',
                location: 'Sala Al Jadida, Maroc',
                period: 'Mai 2024 – Août 2024',
                logo: '/companies/novec-logo.webp',
                website: 'https://www.novec.ma/',
                description:
                    'J’ai créé un chatbot IA interne pour aider les employés à trouver rapidement les informations de l’entreprise.',
                tasks: [
                    '**Réponses aux employés :** J’ai créé un chatbot IA interne. Il a donné aux employés des réponses rapides et exactes sur l’entreprise.',
                    '**Modèles locaux :** J’ai créé le backend FastAPI. Il a connecté Ollama (Mistral-Nemo) et LangChain pour exécuter de grands modèles de langage (LLM) sur les serveurs de l’entreprise.',
                    '**Recherche documentaire :** J’ai conçu un système de recherche avec ChromaDB. Il a trouvé du texte lié dans les documents de l’entreprise et fonctionné avec une base de données relationnelle.',
                    '**Application de bureau :** J’ai conçu et créé un client de bureau multiplateforme avec Electron.',
                ],
                technologies: [
                    'FastAPI',
                    'LangChain',
                    'Ollama (Mistral-Nemo)',
                    'ChromaDB',
                    'Electron',
                    'Base de données relationnelle',
                ],
            },
        ],
    },
    education: {
        items: [
            {
                degree: 'Programme de développement web full-stack',
                school: 'YouCode, Université Mohammed VI Polytechnique, Youssoufia, Maroc',
                year: '2023 – 2025',
                description:
                    'J’ai suivi une formation par projets en Java, Spring, JavaScript, bases de données et développement web moderne.',
            },
            {
                degree: 'Diplôme de 2 ans en sciences physiques',
                school: 'Faculté des Sciences, Université Mohammed V, Rabat, Maroc',
                year: '2018 – 2021',
                description:
                    'J’ai étudié la physique pendant 2 ans. Cette formation a développé mes compétences d’analyse et de résolution de problèmes, qui guident mon approche d’ingénieur.',
            },
        ],
    },
    contact: {
        eyebrow: 'Contact',
        cta: 'Me contacter',
        title: 'Démarrer un projet avec moi',
        description:
            'Je suis ouvert aux postes à temps plein et aux missions freelance en développement full-stack et IA appliquée. Avez-vous un produit, un processus de données ou un processus LLM à livrer ? Parlons-en.',
        emailCta: 'Envoyez-moi un email',
        cvCta: 'Télécharger le CV',
        location: 'Rabat, Maroc',
        availability:
            'Je suis disponible pour des postes à temps plein et des missions freelance.',
    },
    footer: {
        rights: '© 2026 Ayoub Belyamane.',
        built: 'J’ai créé ce site avec Next.js, TypeScript et Tailwind CSS.',
        readingOptions: 'Ouvrir les options de lecture',
        backToTop: 'Revenir en haut',
    },
};

export const translations: Record<Language, Copy> = { en, fr };
