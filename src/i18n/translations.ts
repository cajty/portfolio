export type Language = 'en' | 'fr';

export const en = {
    nav: {
        home: 'Ayoub Belyamane — home',
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        experience: 'Experience',
        contact: 'Contact',
        downloadCv: 'Download CV',
        switchLanguage: 'Passer en français',
        toggleTheme: 'Toggle dark mode',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
    },
    a11y: {
        skipToContent: 'Skip to content',
    },
    audience: {
        labels: {
            recruiter: 'Recruiter',
            engineer: 'Engineer',
            both: 'Both',
        },
        control: {
            changeView: 'Change audience view',
        },
        prompt: {
            firstVisitTitle: 'Who is this portfolio for?',
            firstVisitDescription:
                'Choose the view that leads with what matters most to you. Every section stays available, and you can switch anytime from the header. Press Esc or choose “Explore both” for the balanced view.',
            changeTitle: 'Switch view',
            changeDescription:
                'Same portfolio, different emphasis. All sections remain available.',
            close: 'Keep current view',
        },
        options: {
            recruiter: {
                label: 'Recruiter',
                description: 'Impact, experience, outcomes, and CV first.',
            },
            engineer: {
                label: 'Engineer',
                description: 'Stack, architecture, case studies, and GitHub first.',
            },
            both: {
                label: 'Explore both',
                description: 'The complete portfolio in its standard order.',
            },
        },
        hero: {
            subtitles: {
                recruiter:
                    'Full-stack engineer with 2 years of production impact: 98% LLM match precision, 99.9% notification uptime, and measurable latency, cost, and load-time wins.',
                engineer:
                    'I design deterministic LLM/ML pipelines and scalable microservices with FastAPI, Spring Boot, LangChain, and React/Next.js.',
            },
            viewCaseStudies: 'Explore case studies',
        },
        announcements: {
            recruiter: 'Recruiter view: impact and experience are shown first.',
            engineer: 'Engineer view: skills and case studies are shown first.',
            both: 'Standard view: all sections in their original order.',
        },
    },
    hero: {
        openToWork: 'Open to Work',
        greeting: "Hello, I'm Ayoub 👋",
        titleLead: 'Full-Stack &',
        titleAccent: 'Applied AI Engineer',
        subtitle: 'Building scalable microservices and LLM-powered workflows with Spring Boot, FastAPI, and React/Next.js',
        expertise: [
            { label: 'Front-end', subtext: 'React, Next.js' },
            { label: 'Back-end', subtext: 'FastAPI, Spring Boot' },
            { label: 'AI & ML', subtext: 'LangChain, LangGraph' },
            { label: 'Data', subtext: 'PostgreSQL, Redis' },
        ],
        photoAlt: 'Belyamane Ayoub — Full-Stack & Applied AI Engineer',
    },
    proof: {
        items: [
            { value: '2+', label: 'Years of experience' },
            { value: '98%', label: 'LLM match precision' },
            { value: '50k+', label: 'Telemetry events / day' },
            { value: '99.9%', label: 'Notification uptime' },
        ],
    },
    about: {
        title: 'About Me',
        paragraphs: [
            "I'm a Full-Stack & Applied AI Engineer with 2 years of experience building scalable Spring Boot and FastAPI microservices, interactive React/Next.js applications, and deterministic LLM/ML workflows.",
        ],
        quickFactsTitle: 'Quick Facts',
        facts: [
            { emoji: '📍', text: 'Based in Rabat, Morocco' },
            { emoji: '💼', text: '2 years of experience' },
            { emoji: '🏆', text: '3rd Place — Teal Hackathon 2025' },
            { emoji: '🎓', text: 'YouCode (UM6P) graduate' },
            { emoji: '🤖', text: 'Full-stack + applied AI' },
            { emoji: '🌐', text: 'Arabic · French · English' },
        ],
        cards: [
            {
                title: 'Full-Stack Development',
                description: 'FastAPI, Spring Boot, React/Next.js, and modern web tooling',
            },
            {
                title: 'Applied AI & LLM',
                description: 'LangChain, LangGraph, scikit-learn, llama.cpp — hybrid LLM/ML workflows',
            },
            {
                title: 'Data & Performance',
                description: 'PostgreSQL query optimization, indexing, Redis, MongoDB',
            },
            {
                title: 'Cloud & DevOps',
                description: 'AWS (SES), Docker, GitHub Actions, Linux, and Bash',
            },
            {
                title: 'Languages',
                description: 'Arabic (Native), French (Fluent), English (Fluent)',
            },
            {
                title: 'Team Collaboration',
                description: 'Hackathon teams, agile delivery, and cross-functional work',
            },
        ],
    },
    skills: {
        title: 'Technical Expertise',
        subtitle: 'Full-Stack & Applied AI — from REST microservices to LLM workflows',
        all: 'All Skills',
        categories: {
            backend: 'Backend',
            frontend: 'Frontend',
            ai: 'AI & ML',
            databases: 'Databases',
            devops: 'Cloud & DevOps',
            testing: 'Testing & Security',
        },
    },
    projects: {
        title: 'Featured Projects',
        subtitle: 'Hackathon wins and production-grade systems built end to end',
        readCaseStudy: 'Read case study',
        viewGithub: 'View on GitHub',
        more: 'More projects on GitHub',
        close: 'Close case study',
        labels: {
            challenge: 'The challenge',
            approach: 'What I built',
            outcome: 'Outcome',
            stack: 'Stack',
        },
        items: [
            {
                name: 'PayMatch AI',
                tagline: 'Automated Invoice & Payment Reconciliation',
                context: 'GOMYCODE "Come Build with AI" Hackathon',
                role: 'Solo Developer',
                date: 'Sep 2026',
                award: '',
                highlights: [
                    'Built an agentic financial reconciliation workflow with LangGraph and Python to automatically match unstructured invoices against general-ledger entries.',
                    'Separated probabilistic LLM document extraction from deterministic ledger calculations, reaching 98% match precision and cutting manual reconciliation time by 80%.',
                    'Shipped an interactive Streamlit audit dashboard that lets operators inspect flagged discrepancies and export validated accounting reports in seconds.',
                ],
                technologies: ['Python', 'LangGraph', 'LangChain', 'Pydantic', 'Streamlit', 'PostgreSQL'],
                githubUrl: 'https://github.com/cajty/PayMatch-AI',
                caseStudy: {
                    challenge:
                        'Accounts-payable teams reconcile invoices against purchase orders, goods receipts, and ledger entries that live in separate systems. The documents are unstructured, and a wrong decision means paying a fraudulent or duplicate invoice.',
                    approach: [
                        'LangGraph orchestrates an agentic pipeline from document extraction to matching and decisioning.',
                        'Probabilistic LLM extraction is isolated from deterministic ledger rules and fraud checks, with Pydantic enforcing the contract between them.',
                        'A Streamlit audit console lets operators inspect flagged discrepancies and export validated reports.',
                    ],
                    outcome: [
                        '98% reconciliation match precision.',
                        '80% reduction in manual reconciliation time.',
                        'Auditable PAY / REVIEW / BLOCK decisions operators can verify in seconds.',
                    ],
                },
            },
            {
                name: 'OmniWatch',
                tagline: 'AI-Powered Predictive Industrial Maintenance',
                context: 'Teal Hackathon 2025',
                role: 'Team of 2',
                date: '2025',
                award: '3rd Place — Teal Hackathon 2025',
                highlights: [
                    'Owned the end-to-end ingestion and ML architecture: built a real-time FastAPI IoT pipeline normalizing 10,000+ sensor records from the AI4I 2020 dataset.',
                    'Trained HistGradientBoosting and Isolation Forest models, reaching 94% anomaly-detection recall while reducing false maintenance alerts.',
                    'Integrated local llama.cpp agents through LangChain to generate automated root-cause diagnostics and concrete repair steps in under 2 seconds.',
                ],
                technologies: ['FastAPI', 'scikit-learn', 'LangChain', 'llama.cpp', 'React', 'PostgreSQL', 'Docker'],
                githubUrl: 'https://github.com/cajty',
                caseStudy: {
                    challenge:
                        'Industrial equipment fails silently. Sensor noise makes real anomalies hard to separate from false alarms, and maintenance teams need actionable diagnoses, not raw scores.',
                    approach: [
                        'A real-time FastAPI IoT ingestion pipeline normalizes 10,000+ sensor records from the AI4I 2020 dataset.',
                        'HistGradientBoosting and Isolation Forest models flag anomalies, tuned for recall over easy wins.',
                        'Local llama.cpp agents orchestrated with LangChain turn detections into root-cause diagnostics and repair steps.',
                    ],
                    outcome: [
                        '94% anomaly-detection recall.',
                        'Root-cause diagnostics and repair steps in under 2 seconds.',
                        '3rd place at the Teal Hackathon 2025.',
                    ],
                },
            },
        ],
    },
    career: {
        experiences: 'Experiences',
        education: 'Education',
    },
    experience: {
        keyContributions: 'Key Contributions',
        technologiesUsed: 'Technologies Used',
        items: [
            {
                position: 'Full-Stack Developer',
                company: 'Nextwi',
                location: 'Marrakech, Morocco',
                period: 'Oct 2025 – Aug 2026',
                logo: '/companies/nextwi.png',
                website: 'https://www.nextwi.co/',
                description: 'Real-time internal admin platform for operations teams, built on a FastAPI backend.',
                tasks: [
                    'Designed and deployed a FastAPI REST backend powering real-time administrative dashboards for 50+ internal users, maintaining p95 latency under 100 ms.',
                    'Built an automated AWS SES notification service sending 2,500+ critical alerts per week at 99.9% availability, eliminating manual follow-ups for 8 operations administrators.',
                    'Built an interactive React.js portal to automate and customize splash screens, reducing administrative configuration time by 35%.',
                    'Optimized PostgreSQL query plans, indexing strategies, and API payload serialization, reducing peak database CPU load by 25%.',
                ],
                technologies: ['FastAPI', 'React.js', 'PostgreSQL', 'AWS SES', 'Python'],
            },
            {
                position: 'Web Developer (Internship)',
                company: 'Gear9',
                location: 'Casablanca, Morocco',
                period: 'Apr 2025 – Aug 2025',
                logo: '/companies/gear9.webp',
                website: 'https://www.gear9.ma/',
                description: 'High-throughput telemetry microservice and frontend delivery for the Wafa Assurance portal redesign.',
                tasks: [
                    'Built a high-throughput Spring Boot telemetry analysis microservice handling 50,000+ events per day, making reporting queries 3× faster.',
                    'Delivered key frontend modules for the Next.js redesign of the Wafa Assurance portal, reducing page load time by 40% (to 1.4s) and raising Google Lighthouse SEO/Performance scores by 28 points.',
                ],
                technologies: ['Java', 'Spring Boot', 'Next.js', 'TypeScript', 'JavaScript'],
            },
            {
                position: 'AI Developer (Internship)',
                company: 'Novec SA',
                location: 'Sala Al Jadida, Morocco',
                period: 'May 2024 – Aug 2024',
                logo: '/companies/novec.png',
                website: 'https://www.novec.ma/',
                description: 'Internal AI chatbot for fast, accurate information retrieval across the company.',
                tasks: [
                    'Developed an internal AI chatbot giving employees fast and accurate answers to company information queries.',
                    'Built the FastAPI backend integrating Ollama (Mistral-Nemo) and LangChain for secure local LLM inference.',
                    'Architected a RAG (Retrieval-Augmented Generation) pipeline using ChromaDB for semantic vector search alongside a classic SQL database.',
                    'Designed and shipped a cross-platform desktop client using Electron.',
                ],
                technologies: ['FastAPI', 'LangChain', 'Ollama (Mistral-Nemo)', 'ChromaDB', 'Electron', 'SQL'],
            },
        ],
    },
    education: {
        items: [
            {
                degree: 'Full-Stack Web Development Program',
                school: 'YouCode (UM6P), Youssoufia, Morocco',
                year: '2023 – 2025',
                description: 'Project-based full-stack training covering Java/Spring, JavaScript, databases, and modern web development.',
            },
            {
                degree: 'DEUG in Physical Sciences',
                school: 'Faculty of Sciences, Mohammed V University, Rabat, Morocco',
                year: '2018 – 2021',
                description: 'Two-year university diploma in physics, building the analytical and problem-solving foundation behind my engineering approach.',
            },
        ],
    },
    contact: {
        eyebrow: 'Contact',
        title: "Let's build something reliable",
        description:
            "I'm open to full-time roles and freelance work in full-stack engineering and applied AI. If you have a product, a data pipeline, or an LLM workflow that needs shipping, let's talk.",
        emailCta: 'Send an email',
        cvCta: 'Download CV',
        location: 'Rabat, Morocco',
        availability: 'Open to full-time and freelance opportunities',
        form: {
            title: 'Send a message',
            subtitle: 'Have a role, project, or question in mind? I usually reply within 24 hours.',
            name: 'Your name',
            namePlaceholder: 'Jane Doe',
            email: 'Email address',
            emailPlaceholder: 'you@company.com',
            message: 'Message',
            messagePlaceholder: 'Tell me about the role, product, or project…',
            required: 'required',
            submit: 'Send message',
            sending: 'Sending…',
            privacy: 'Your details are only used to reply. No newsletters, ever.',
            responseTime: 'Usually replies within 24 hours',
            shortcutHint: '⌘ / Ctrl + Enter to send',
            successTitle: 'Message sent',
            successDescription: "Thanks for reaching out — I'll get back to you within 24 hours.",
            sendAnother: 'Send another message',
            orEmail: 'Prefer email?',
            emailLink: 'Send an email instead',
            openMailApp: 'Open your email app',
            errors: {
                invalid: 'Please check the highlighted fields.',
                invalid_name: 'Please enter your name (2–100 characters).',
                invalid_email: 'Please enter a valid email address.',
                invalid_message: 'Please write a message between 10 and 5,000 characters.',
                rate_limited: 'Too many messages from this device. Please try again in a few minutes.',
                unconfigured: "The form isn't connected to email yet. Please email me directly.",
                send_failed: 'Something went wrong while sending. Please try again or email me directly.',
            },
        },
    },
    footer: {
        rights: '© 2026 Ayoub Belyamane. All rights reserved.',
        built: 'Built with React, TypeScript, and Tailwind CSS.',
        backToTop: 'Back to top',
    },
};

export type Copy = typeof en;

export const fr: Copy = {
    nav: {
        home: 'Ayoub Belyamane — accueil',
        about: 'À propos',
        skills: 'Compétences',
        projects: 'Projets',
        experience: 'Expérience',
        contact: 'Contact',
        downloadCv: 'Télécharger le CV',
        switchLanguage: 'Switch to English',
        toggleTheme: 'Changer de thème',
        openMenu: 'Ouvrir le menu',
        closeMenu: 'Fermer le menu',
    },
    a11y: {
        skipToContent: 'Aller au contenu',
    },
    audience: {
        labels: {
            recruiter: 'Recruteur',
            engineer: 'Ingénieur',
            both: 'Les deux',
        },
        control: {
            changeView: "Changer de vue selon l'audience",
        },
        prompt: {
            firstVisitTitle: 'À qui s’adresse ce portfolio ?',
            firstVisitDescription:
                'Choisissez la vue qui met en avant ce qui compte le plus pour vous. Toutes les sections restent disponibles et vous pouvez changer à tout moment depuis l’en-tête. Appuyez sur Échap ou choisissez « Explorer les deux » pour la vue équilibrée.',
            changeTitle: 'Changer de vue',
            changeDescription:
                'Même portfolio, autre priorité. Toutes les sections restent disponibles.',
            close: 'Conserver la vue actuelle',
        },
        options: {
            recruiter: {
                label: 'Recruteur',
                description: 'Impact, expérience, résultats et CV en premier.',
            },
            engineer: {
                label: 'Ingénieur',
                description: 'Stack, architecture, études de cas et GitHub en premier.',
            },
            both: {
                label: 'Explorer les deux',
                description: 'Le portfolio complet dans son ordre habituel.',
            },
        },
        hero: {
            subtitles: {
                recruiter:
                    'Ingénieur full-stack avec 2 ans d’impact en production : 98 % de précision de matching LLM, 99,9 % de disponibilité des notifications et des gains mesurables de latence, de coûts et de temps de chargement.',
                engineer:
                    'Je conçois des pipelines LLM/ML déterministes et des microservices évolutifs avec FastAPI, Spring Boot, LangChain et React/Next.js.',
            },
            viewCaseStudies: 'Voir les études de cas',
        },
        announcements: {
            recruiter: 'Vue recruteur : l’impact et l’expérience sont affichés en premier.',
            engineer: 'Vue ingénieur : les compétences et les études de cas sont affichées en premier.',
            both: 'Vue standard : toutes les sections dans leur ordre d’origine.',
        },
    },
    hero: {
        openToWork: 'Ouvert aux opportunités',
        greeting: 'Bonjour, je suis Ayoub 👋',
        titleLead: 'Ingénieur Full-Stack &',
        titleAccent: 'IA Appliquée',
        subtitle: 'Je conçois des microservices évolutifs et des workflows LLM avec Spring Boot, FastAPI et React/Next.js',
        expertise: [
            { label: 'Front-end', subtext: 'React, Next.js' },
            { label: 'Back-end', subtext: 'FastAPI, Spring Boot' },
            { label: 'IA & ML', subtext: 'LangChain, LangGraph' },
            { label: 'Données', subtext: 'PostgreSQL, Redis' },
        ],
        photoAlt: 'Belyamane Ayoub — Ingénieur Full-Stack & IA Appliquée',
    },
    proof: {
        items: [
            { value: '2+', label: "Années d'expérience" },
            { value: '98%', label: 'Précision de matching LLM' },
            { value: '50k+', label: 'Événements de télémétrie / jour' },
            { value: '99.9%', label: 'Disponibilité des notifications' },
        ],
    },
    about: {
        title: 'À propos',
        paragraphs: [
            "Ingénieur Full-Stack & IA Appliquée avec 2 ans d'expérience dans la création de microservices évolutifs Spring Boot et FastAPI, d'applications interactives React/Next.js et de flux de travail hybrides déterministes LLM/ML.",
        ],
        quickFactsTitle: 'En bref',
        facts: [
            { emoji: '📍', text: 'Basé à Rabat, Maroc' },
            { emoji: '💼', text: "2 ans d'expérience" },
            { emoji: '🏆', text: '3e place — Teal Hackathon 2025' },
            { emoji: '🎓', text: 'Diplômé de YouCode (UM6P)' },
            { emoji: '🤖', text: 'Full-stack + IA appliquée' },
            { emoji: '🌐', text: 'Arabe · Français · Anglais' },
        ],
        cards: [
            {
                title: 'Développement Full-Stack',
                description: 'FastAPI, Spring Boot, React/Next.js et outils web modernes',
            },
            {
                title: 'IA appliquée & LLM',
                description: 'LangChain, LangGraph, scikit-learn, llama.cpp — workflows hybrides LLM/ML',
            },
            {
                title: 'Données & performance',
                description: 'Optimisation de requêtes PostgreSQL, indexation, Redis, MongoDB',
            },
            {
                title: 'Cloud & DevOps',
                description: 'AWS (SES), Docker, GitHub Actions, Linux et Bash',
            },
            {
                title: 'Langues',
                description: 'Arabe (langue maternelle), Français (courant), Anglais (courant)',
            },
            {
                title: 'Collaboration',
                description: 'Équipes hackathon, livraison agile et travail transverse',
            },
        ],
    },
    skills: {
        title: 'Expertise technique',
        subtitle: 'Full-Stack & IA Appliquée — des microservices REST aux workflows LLM',
        all: 'Toutes les compétences',
        categories: {
            backend: 'Backend',
            frontend: 'Frontend',
            ai: 'IA & ML',
            databases: 'Bases de données',
            devops: 'Cloud & DevOps',
            testing: 'Tests & Sécurité',
        },
    },
    projects: {
        title: 'Projets phares',
        subtitle: 'Victoires en hackathon et systèmes de production conçus de bout en bout',
        readCaseStudy: "Lire l'étude de cas",
        viewGithub: 'Voir sur GitHub',
        more: 'Plus de projets sur GitHub',
        close: "Fermer l'étude de cas",
        labels: {
            challenge: 'Le défi',
            approach: "Ce que j'ai construit",
            outcome: 'Résultat',
            stack: 'Stack technique',
        },
        items: [
            {
                name: 'PayMatch AI',
                tagline: 'Rapprochement Automatisé des Factures & Paiements',
                context: 'Hackathon GOMYCODE « Come Build with AI »',
                role: 'Développeur Solo',
                date: 'Sep 2026',
                award: '',
                highlights: [
                    "Création d'un flux de rapprochement financier agentique avec LangGraph et Python pour associer automatiquement les factures non structurées aux écritures du grand livre bancaire.",
                    "Séparation de l'extraction probabiliste de documents LLM des calculs déterministes du grand livre, atteignant une précision de correspondance de 98 % et réduisant le temps de rapprochement manuel de 80 %.",
                    "Mise en production d'un tableau de bord d'audit interactif Streamlit permettant aux opérateurs d'examiner les écarts signalés et d'exporter des rapports comptables validés en quelques secondes.",
                ],
                technologies: ['Python', 'LangGraph', 'LangChain', 'Pydantic', 'Streamlit', 'PostgreSQL'],
                githubUrl: 'https://github.com/cajty/PayMatch-AI',
                caseStudy: {
                    challenge:
                        "Les équipes comptables rapprochent les factures des bons de commande, des bons de réception et des écritures du grand livre, répartis dans plusieurs systèmes. Les documents sont non structurés et une mauvaise décision signifie payer une facture frauduleuse ou en double.",
                    approach: [
                        "LangGraph orchestre un pipeline agentique, de l'extraction du document au matching puis à la décision.",
                        "L'extraction probabiliste par LLM est isolée des règles déterministes du grand livre et des contrôles de fraude, avec Pydantic comme contrat entre les deux.",
                        "Une console d'audit Streamlit permet aux opérateurs d'examiner les écarts signalés et d'exporter des rapports validés.",
                    ],
                    outcome: [
                        'Précision de rapprochement de 98 %.',
                        'Réduction de 80 % du temps de rapprochement manuel.',
                        'Décisions PAY / REVIEW / BLOCK auditables et vérifiables en quelques secondes.',
                    ],
                },
            },
            {
                name: 'OmniWatch',
                tagline: 'Maintenance Prédictive Industrielle par l\'IA',
                context: 'Teal Hackathon 2025',
                role: 'Équipe de 2',
                date: '2025',
                award: '3e place — Teal Hackathon 2025',
                highlights: [
                    "Prise en charge de l'architecture d'ingestion et ML de bout en bout : création d'un pipeline IoT FastAPI en temps réel normalisant plus de 10 000 enregistrements de capteurs du dataset AI4I 2020.",
                    "Entraînement de modèles HistGradientBoosting et Isolation Forest, atteignant un rappel de détection d'anomalies de 94 % et réduisant les fausses alertes de maintenance.",
                    "Intégration d'agents locaux llama.cpp via LangChain pour générer des diagnostics automatisés des causes profondes et des étapes de réparation concrètes en moins de 2 secondes.",
                ],
                technologies: ['FastAPI', 'scikit-learn', 'LangChain', 'llama.cpp', 'React', 'PostgreSQL', 'Docker'],
                githubUrl: 'https://github.com/cajty',
                caseStudy: {
                    challenge:
                        "Les équipements industriels tombent en panne sans prévenir. Le bruit des capteurs rend les vraies anomalies difficiles à distinguer des fausses alertes, et les équipes de maintenance ont besoin de diagnostics actionnables, pas de scores bruts.",
                    approach: [
                        "Un pipeline d'ingestion IoT FastAPI en temps réel normalise plus de 10 000 enregistrements de capteurs du dataset AI4I 2020.",
                        'Des modèles HistGradientBoosting et Isolation Forest détectent les anomalies, optimisés pour le rappel.',
                        'Des agents locaux llama.cpp orchestrés avec LangChain transforment les détections en diagnostics de causes profondes et en étapes de réparation.',
                    ],
                    outcome: [
                        "Rappel de détection d'anomalies de 94 %.",
                        'Diagnostics et étapes de réparation en moins de 2 secondes.',
                        '3e place au Teal Hackathon 2025.',
                    ],
                },
            },
        ],
    },
    career: {
        experiences: 'Expériences',
        education: 'Formation',
    },
    experience: {
        keyContributions: 'Contributions clés',
        technologiesUsed: 'Technologies utilisées',
        items: [
            {
                position: 'Développeur Full-Stack',
                company: 'Nextwi',
                location: 'Marrakech, Maroc',
                period: 'Oct 2025 – Août 2026',
                logo: '/companies/nextwi.png',
                website: 'https://www.nextwi.co/',
                description: 'Plateforme d\'administration interne en temps réel pour les équipes opérationnelles, sur un backend FastAPI.',
                tasks: [
                    "Conception et déploiement d'un backend REST FastAPI alimentant des tableaux de bord administratifs en temps réel pour plus de 50 utilisateurs internes, maintenant une latence p95 inférieure à 100 ms.",
                    "Développement d'un service de notification automatisé AWS SES envoyant plus de 2 500 alertes critiques par semaine (disponibilité de 99,9 %), éliminant les suivis manuels pour 8 administrateurs opérationnels.",
                    "Conception d'un portail interactif en React.js pour l'automatisation et la personnalisation des écrans d'accueil, réduisant le temps de configuration administrative de 35 %.",
                    "Optimisation des plans d'exécution de requêtes PostgreSQL, des stratégies d'indexation et de la sérialisation des payloads API, réduisant la charge CPU maximale de la base de données de 25 %.",
                ],
                technologies: ['FastAPI', 'React.js', 'PostgreSQL', 'AWS SES', 'Python'],
            },
            {
                position: 'Développeur Web (Stage)',
                company: 'Gear9',
                location: 'Casablanca, Maroc',
                period: 'Avr 2025 – Août 2025',
                logo: '/companies/gear9.webp',
                website: 'https://www.gear9.ma/',
                description: 'Microservice de télémétrie à haut débit et livraison frontend pour la refonte du portail Wafa Assurance.',
                tasks: [
                    "Création d'un microservice d'analyse Spring Boot à haut débit gérant plus de 50 000 événements de télémétrie par jour, accélérant les requêtes de reporting par 3.",
                    "Livraison de modules frontend clés pour la refonte en Next.js du portail Wafa Assurance, réduisant le temps de chargement des pages de 40 % (à 1,4 s) et augmentant les scores Google Lighthouse SEO/Performance de +28 points.",
                ],
                technologies: ['Java', 'Spring Boot', 'Next.js', 'TypeScript', 'JavaScript'],
            },
            {
                position: 'Développeur IA (Stage)',
                company: 'Novec SA',
                location: 'Sala Al Jadida, Maroc',
                period: 'Mai 2024 – Août 2024',
                logo: '/companies/novec.png',
                website: 'https://www.novec.ma/',
                description: 'Chatbot IA interne pour une recherche rapide et précise des informations de l\'entreprise.',
                tasks: [
                    "Développement d'un chatbot interne basé sur l'IA pour fournir une recherche d'informations rapide et précise aux employés de l'entreprise.",
                    'Création du backend avec FastAPI, intégrant Ollama (Mistral-Nemo) et LangChain pour une inférence LLM locale et sécurisée.',
                    "Architecture d'un pipeline RAG (Retrieval-Augmented Generation) utilisant ChromaDB pour la recherche vectorielle sémantique en parallèle d'une base de données SQL classique.",
                    "Conception et déploiement d'une interface client de bureau multiplateforme en utilisant Electron.",
                ],
                technologies: ['FastAPI', 'LangChain', 'Ollama (Mistral-Nemo)', 'ChromaDB', 'Electron', 'SQL'],
            },
        ],
    },
    education: {
        items: [
            {
                degree: 'Programme de Développement Web Full-Stack',
                school: 'YouCode (UM6P), Youssoufia, Maroc',
                year: '2023 – 2025',
                description: 'Formation full-stack par projets couvrant Java/Spring, JavaScript, les bases de données et le développement web moderne.',
            },
            {
                degree: 'DEUG en Sciences Physiques',
                school: 'Faculté des Sciences, Université Mohammed V, Rabat, Maroc',
                year: '2018 – 2021',
                description: "Diplôme universitaire de deux ans en physique, posant les bases analytiques et de résolution de problèmes de mon approche d'ingénieur.",
            },
        ],
    },
    contact: {
        eyebrow: 'Contact',
        title: 'Construisons quelque chose de fiable',
        description:
            "Je suis ouvert aux postes à temps plein et aux missions freelance en développement full-stack et IA appliquée. Si vous avez un produit, un pipeline de données ou un workflow LLM à mettre en production, parlons-en.",
        emailCta: 'Envoyer un email',
        cvCta: 'Télécharger le CV',
        location: 'Rabat, Maroc',
        availability: 'Ouvert aux opportunités CDI et freelance',
        form: {
            title: 'Envoyez un message',
            subtitle: 'Un poste, un projet ou une question ? Je réponds généralement sous 24 heures.',
            name: 'Votre nom',
            namePlaceholder: 'Jane Doe',
            email: 'Adresse email',
            emailPlaceholder: 'vous@entreprise.com',
            message: 'Message',
            messagePlaceholder: 'Parlez-moi du poste, du produit ou du projet…',
            required: 'requis',
            submit: 'Envoyer le message',
            sending: 'Envoi…',
            privacy: 'Vos coordonnées servent uniquement à vous répondre. Jamais de newsletter.',
            responseTime: 'Réponse généralement sous 24 heures',
            shortcutHint: '⌘ / Ctrl + Entrée pour envoyer',
            successTitle: 'Message envoyé',
            successDescription: 'Merci de votre message — je vous réponds sous 24 heures.',
            sendAnother: 'Envoyer un autre message',
            orEmail: 'Vous préférez l’email ?',
            emailLink: 'Envoyer un email à la place',
            openMailApp: 'Ouvrir votre application email',
            errors: {
                invalid: 'Vérifiez les champs en évidence.',
                invalid_name: 'Indiquez votre nom (2 à 100 caractères).',
                invalid_email: 'Indiquez une adresse email valide.',
                invalid_message: 'Écrivez un message de 10 à 5 000 caractères.',
                rate_limited: 'Trop de messages depuis cet appareil. Réessayez dans quelques minutes.',
                unconfigured: "Le formulaire n'est pas encore relié à l'email. Écrivez-moi directement.",
                send_failed: "L'envoi a échoué. Réessayez ou écrivez-moi directement.",
            },
        },
    },
    footer: {
        rights: '© 2026 Ayoub Belyamane. Tous droits réservés.',
        built: 'Conçu avec React, TypeScript et Tailwind CSS.',
        backToTop: 'Retour en haut',
    },
};

export const translations: Record<Language, Copy> = { en, fr };
