import type { Language } from '@/i18n/translations';

export type ProjectSlug = 'flame-atlas' | 'paymatch-ai' | 'omniwatch';
export type ProjectVisual = 'paymatch' | 'omniwatch';

export interface ProjectCopy {
    tagline: string;
    context: string;
    role: string;
    award: string;
    highlights: readonly string[];
    caseStudy: {
        challenge: string;
        approach: readonly string[];
        outcome: readonly string[];
    };
}

export interface ProjectRecognition {
    image: string;
    file?: string;
    fit?: 'contain' | 'cover';
    orientation?: 'landscape' | 'portrait';
    title: Record<Language, string>;
    description: Record<Language, string>;
    linkLabel?: Record<Language, string>;
}

export interface Project {
    slug: ProjectSlug;
    name: string;
    date: Record<Language, string>;
    technologies: readonly string[];
    githubUrl?: string;
    liveUrl?: string;
    demoUrl?: string;
    image?: string;
    visual?: ProjectVisual;
    recognition?: ProjectRecognition;
    copy: Record<Language, ProjectCopy>;
}

export const PROJECTS: readonly Project[] = [
    {
        slug: 'flame-atlas',
        name: 'Flame Atlas',
        date: { en: 'November 2026', fr: 'Novembre 2026' },
        technologies: [
            'React',
            'three.js',
            'FastAPI',
            'Pydantic AI',
            'Gemini',
            'BM25',
            'ONNX Runtime',
            'Docker',
        ],
        liveUrl: 'http://51.170.133.32:8080/',
        demoUrl:
            'https://drive.google.com/file/d/1jL6r0g-MJ0JHZ2dlOKbK23EBGUwfMRNQ/view?usp=sharing',
        image: '/projects/flame-atlas-cover.png',
        recognition: {
            image: '/projects/flame-atlas-certificate.webp',
            title: {
                en: 'NASA Space Apps Challenge 2026 — Galactic Problem Solver',
                fr: 'NASA Space Apps Challenge 2026 — Galactic Problem Solver',
            },
            description: {
                en: "The NASA Space Apps Challenge team gave this certificate to Ayoub Belyamane. It recognizes Ayoub Belyamane's participation and work on challenges on Earth and in space.",
                fr: "L'équipe du NASA Space Apps Challenge a remis ce certificat à Ayoub Belyamane. Il récompense la participation et le travail d'Ayoub Belyamane sur des défis sur Terre et dans l'espace.",
            },
        },
        copy: {
            en: {
                tagline: 'Fire safety for space missions, based on evidence',
                context: 'NASA Space Apps Challenge 2026',
                role: 'Team project',
                award: 'Galactic Problem Solver — NASA Space Apps 2026',
                highlights: [
                    '**Unified NASA data:** I built a React and three.js dashboard. It combines 15 NASA fire experiments with 133 NASA records. Users can rank results for the International Space Station (ISS), a lunar base, a Mars base, and a rover.',
                    '**Built an evidence-based agent:** I built an artificial intelligence (AI) agent with 13 fixed tools. The tools look up data fields, search, compare, score, find gaps, and export data. The agent accepts only answers backed by tool results.',
                    '**Added an offline process:** I added an offline NASA import process. It limits request rates, checks file integrity, records source links, and uses consistent units. I also added tests that compare the Node.js and Python versions.',
                ],
                caseStudy: {
                    challenge:
                        'Fire is a top risk for National Aeronautics and Space Administration (NASA) missions. Crews must fight it alone, and microgravity changes how fire behaves. NASA also keeps its fire-safety research in many separate experiments. This makes comparison hard.',
                    approach: [
                        '**Unified the evidence:** I brought 15 selected studies and 133 NASA records into a single view. The system ranks them for the International Space Station (ISS), a lunar base, a Mars base, and a rover.',
                        '**Used saved data:** I built a read-only FastAPI service and an offline import process. The process checks file integrity, records source links, and uses consistent units. The live site serves saved NASA data from disk.',
                        '**Required evidence:** I built an artificial intelligence (AI) agent with 13 fixed tools. Every number and citation must come from a tool result. The agent labels missing, partial, planned, and assumed data.',
                    ],
                    outcome: [
                        '**Single search view:** Users can search all fire-safety evidence in a single view and export results to a spreadsheet or data file.',
                        '**Clear rankings:** The rankings show missing evidence and label it clearly.',
                        '**Award won:** NASA Space Apps 2026 named the project a Galactic Problem Solver. Tests also compare the Node.js and Python versions.',
                    ],
                },
            },
            fr: {
                tagline: 'Sécurité incendie pour les missions spatiales, fondée sur les preuves',
                context: 'NASA Space Apps Challenge 2026',
                role: 'Projet en équipe',
                award: 'Galactic Problem Solver — NASA Space Apps 2026',
                highlights: [
                    '**Données NASA unifiées :** J’ai créé un tableau de bord React et three.js. Il combine 15 expériences NASA sur le feu avec 133 enregistrements NASA. Les utilisateurs peuvent classer les résultats. Les filtres couvrent la Station spatiale internationale (ISS), une base lunaire, une base martienne et un rover.',
                    '**Agent fondé sur les preuves :** J’ai livré un agent d’intelligence artificielle (IA) avec 13 outils fixes. Ces outils cherchent des champs de données, comparent, notent, trouvent les lacunes et exportent les données. L’agent accepte seulement les réponses appuyées par un outil.',
                    '**Processus hors ligne :** J’ai ajouté un processus d’import NASA hors ligne. Il limite le débit des requêtes, vérifie l’intégrité des fichiers, enregistre les liens sources et utilise des unités cohérentes. J’ai aussi ajouté des tests qui comparent les versions Node.js et Python.',
                ],
                caseStudy: {
                    challenge:
                        'Le feu est un risque majeur pour les missions de l’Administration nationale de l’aéronautique et de l’espace (NASA). Les équipages doivent le combattre seuls, et la microgravité change son comportement. La NASA garde aussi ses recherches sur la sécurité incendie dans de nombreuses expériences séparées. Cela rend la comparaison difficile.',
                    approach: [
                        '**Preuves unifiées :** J’ai réuni 15 études sélectionnées et 133 enregistrements NASA dans une seule vue. Le système les classe pour la Station spatiale internationale (ISS), une base lunaire, une base martienne et un rover.',
                        '**Données enregistrées :** J’ai créé un service FastAPI en lecture seule et un processus d’import hors ligne. Le processus vérifie l’intégrité des fichiers, enregistre les liens sources et utilise des unités cohérentes. Le site en ligne sert des données NASA enregistrées sur disque.',
                        '**Preuves obligatoires :** J’ai créé un agent d’intelligence artificielle (IA) avec 13 outils fixes. Chaque chiffre et citation doit venir d’un résultat d’outil. L’agent étiquette les données manquantes, partielles, planifiées ou supposées.',
                    ],
                    outcome: [
                        '**Une seule recherche :** Les utilisateurs peuvent chercher toutes les preuves de sécurité incendie dans une seule vue. Ils peuvent aussi exporter les résultats vers un tableur ou un fichier de données.',
                        '**Classements clairs :** Les classements montrent les preuves manquantes et les identifient clairement.',
                        '**Prix remporté :** NASA Space Apps 2026 a nommé le projet Galactic Problem Solver. Des tests comparent aussi les versions Node.js et Python.',
                    ],
                },
            },
        },
    },
    {
        slug: 'paymatch-ai',
        name: 'PayMatch AI',
        date: { en: 'September 2026', fr: 'Septembre 2026' },
        technologies: [
            'Python',
            'LangGraph',
            'LangChain',
            'Pydantic',
            'Streamlit',
            'PostgreSQL',
        ],
        githubUrl: 'https://github.com/cajty/PayMatch-AI',
        visual: 'paymatch',
        recognition: {
            image: '/projects/paymatch-ai-certificate-preview.webp',
            file: '/projects/paymatch-ai-certificate.pdf',
            title: {
                en: 'GOMYCODE “Come Build with AI” — Certificate of participation',
                fr: 'GOMYCODE « Come Build with AI » — Certificat de participation',
            },
            description: {
                en: "GOMYCODE gave this certificate to Ayoub Belyamane. It recognizes Ayoub Belyamane's participation in the Come Build with AI hackathon. The certificate lists Ayoub Belyamane as a member of the PayMatch AI project.",
                fr: "GOMYCODE a remis ce certificat à Ayoub Belyamane. Il récompense la participation d'Ayoub Belyamane au hackathon Come Build with AI. Le certificat liste Ayoub Belyamane comme membre du projet PayMatch AI.",
            },
        },
        copy: {
            en: {
                tagline: 'Automated invoice and payment matching',
                context: 'GOMYCODE "Come Build with AI" Hackathon',
                role: 'Solo developer',
                award: '',
                highlights: [
                    '**Matched invoices automatically:** I built a matching process with LangGraph and Python. It matches unstructured invoices with ledger entries automatically.',
                    '**Separated AI and rules:** I separated large language model (LLM) document extraction from fixed ledger rules. The process matched 98% of invoices correctly and cut manual matching time by 80%.',
                    '**Added an audit dashboard:** I built an interactive Streamlit dashboard. Operators can inspect flagged mismatches and export validated accounting reports in seconds.',
                ],
                caseStudy: {
                    challenge:
                        'Accounting teams match invoices against purchase orders, delivery receipts, and ledger entries. These records live in separate systems, and the documents come in many formats. A wrong decision can pay a fraudulent or duplicate invoice.',
                    approach: [
                        '**Guided the process:** LangGraph runs the process from document extraction to matching and decisions.',
                        '**Separated AI from rules:** Large language model (LLM) extraction stays separate from fixed ledger rules and fraud checks. Pydantic defines the data rules between them.',
                        '**Gave operators control:** A Streamlit audit console lets operators inspect flagged mismatches and export validated reports.',
                    ],
                    outcome: [
                        '**98% match rate:** The process matched 98% of invoices correctly.',
                        '**80% less manual work:** Manual matching time fell by 80%.',
                        '**Clear decisions:** Operators can check pay, review, or block decisions in seconds.',
                    ],
                },
            },
            fr: {
                tagline: 'Rapprochement automatisé des factures et paiements',
                context: 'Hackathon GOMYCODE « Come Build with AI »',
                role: 'Développeur solo',
                award: '',
                highlights: [
                    '**Factures rapprochées :** J’ai créé un processus de rapprochement avec LangGraph et Python. Il associe automatiquement les factures non structurées aux écritures du grand livre.',
                    '**IA et règles séparées :** J’ai séparé l’extraction des documents par grands modèles de langage (LLM) des règles fixes du grand livre. Le processus atteint 98 % de précision et réduit le temps de rapprochement manuel de 80 %.',
                    '**Tableau de bord d’audit :** J’ai livré un tableau de bord Streamlit interactif. Les opérateurs peuvent examiner les écarts signalés et exporter des rapports comptables validés en quelques secondes.',
                ],
                caseStudy: {
                    challenge:
                        'Les équipes comptables rapprochent les factures des bons de commande, des bons de livraison et des écritures du grand livre. Ces documents viennent dans des formats différents et vivent dans des systèmes séparés. Une mauvaise décision peut payer une facture frauduleuse ou en double.',
                    approach: [
                        '**Processus guidé :** LangGraph exécute le processus, de l’extraction du document au rapprochement puis à la décision.',
                        '**IA et règles séparées :** L’extraction par grands modèles de langage (LLM) reste séparée des règles fixes du grand livre et des contrôles de fraude. Pydantic définit les règles de données entre ces parties.',
                        '**Contrôle aux opérateurs :** Une console d’audit Streamlit permet aux opérateurs d’examiner les écarts signalés et d’exporter des rapports validés.',
                    ],
                    outcome: [
                        '**98 % de précision :** Le processus a rapproché correctement 98 % des factures.',
                        '**80 % de temps gagné :** Le temps de rapprochement manuel a baissé de 80 %.',
                        '**Décisions claires :** Les opérateurs peuvent vérifier les décisions payer, examiner ou bloquer en quelques secondes.',
                    ],
                },
            },
        },
    },
    {
        slug: 'omniwatch',
        name: 'OmniWatch',
        date: { en: '2025', fr: '2025' },
        technologies: [
            'FastAPI',
            'scikit-learn',
            'LangChain',
            'llama.cpp',
            'React',
            'PostgreSQL',
            'Docker',
        ],
        githubUrl: 'https://github.com/cajty',
        visual: 'omniwatch',
        recognition: {
            image: '/projects/omniwatch-award.webp',
            fit: 'cover',
            orientation: 'portrait',
            title: {
                en: 'Teal Hackathon 2025 — 3rd place',
                fr: 'Teal Hackathon 2025 — 3e place',
            },
            description: {
                en: 'OmniWatch won 3rd place at the Teal Hackathon 2025. The judges recognized the team’s AI-powered predictive maintenance platform.',
                fr: 'OmniWatch a remporté la 3e place au Teal Hackathon 2025. Le jury a récompensé la plateforme de maintenance prédictive par IA de l’équipe.',
            },
            linkLabel: {
                en: 'View photo',
                fr: 'Voir la photo',
            },
        },
        copy: {
            en: {
                tagline: 'Predicting industrial equipment failures with artificial intelligence (AI)',
                context: 'Teal Hackathon 2025',
                role: 'Team of 2',
                award: '3rd place — Teal Hackathon 2025',
                highlights: [
                    '**Owned the data system:** I designed the full data and machine learning architecture. I built a real-time FastAPI service that cleaned and standardized more than 10,000 sensor records from the AI4I 2020 dataset.',
                    '**Trained detection models:** I trained HistGradientBoosting and Isolation Forest models. They found 94% of real anomalies and reduced false maintenance alerts.',
                    '**Added repair advice:** I connected local llama.cpp agents through LangChain. They generate likely causes and concrete repair steps in under 2 seconds.',
                ],
                caseStudy: {
                    challenge:
                        'Industrial equipment fails without warning. Sensor noise makes real anomalies hard to separate from false alarms. Maintenance teams need clear diagnoses and repair steps that they can act on.',
                    approach: [
                        '**Collected sensor data:** A real-time FastAPI service cleans and standardizes more than 10,000 sensor records from the AI4I 2020 dataset.',
                        '**Flagged anomalies:** HistGradientBoosting and Isolation Forest models flag anomalies. I tuned them to find real problems first.',
                        '**Explained the cause:** Local llama.cpp agents run through LangChain. They turn detections into likely causes and repair steps.',
                    ],
                    outcome: [
                        '**94% detection rate:** The models found 94% of real anomalies.',
                        '**Fast repair advice:** The agents produced diagnoses and repair steps in under 2 seconds.',
                        '**3rd place:** OmniWatch won 3rd place at the Teal Hackathon 2025.',
                    ],
                },
            },
            fr: {
                tagline: 'Prévision des pannes industrielles avec l’intelligence artificielle (IA)',
                context: 'Teal Hackathon 2025',
                role: 'Équipe de 2',
                award: '3e place — Teal Hackathon 2025',
                highlights: [
                    '**Processus de données :** J’ai conçu l’architecture complète des données et de l’apprentissage automatique. J’ai créé un service FastAPI en temps réel. Il nettoie et harmonise plus de 10 000 enregistrements de capteurs du jeu de données AI4I 2020.',
                    '**Modèles de détection :** J’ai entraîné des modèles HistGradientBoosting et Isolation Forest. Ils ont trouvé 94 % des vraies anomalies et réduit les fausses alertes de maintenance.',
                    '**Conseils de réparation :** J’ai connecté des agents llama.cpp locaux avec LangChain. Ils génèrent les causes probables et des étapes de réparation concrètes en moins de 2 secondes.',
                ],
                caseStudy: {
                    challenge:
                        'Les équipements industriels tombent en panne sans prévenir. Le bruit des capteurs rend les vraies anomalies difficiles à distinguer des fausses alertes. Les équipes de maintenance ont besoin de diagnostics clairs et d’étapes de réparation applicables.',
                    approach: [
                        '**Données de capteurs :** Un service FastAPI en temps réel traite les capteurs. Il nettoie et harmonise plus de 10 000 enregistrements du jeu de données AI4I 2020.',
                        '**Anomalies signalées :** Les modèles HistGradientBoosting et Isolation Forest signalent les anomalies. Je les ai réglés pour trouver d’abord les vrais problèmes.',
                        '**Cause expliquée :** Des agents llama.cpp locaux fonctionnent avec LangChain. Ils transforment les détections en causes probables et en étapes de réparation.',
                    ],
                    outcome: [
                        '**94 % de détection :** Les modèles ont trouvé 94 % des vraies anomalies.',
                        '**Conseils rapides :** Les agents ont produit des diagnostics et des étapes de réparation en moins de 2 secondes.',
                        '**3e place :** OmniWatch a remporté la 3e place au Teal Hackathon 2025.',
                    ],
                },
            },
        },
    },
];

export function getProject(slug: string): Project | undefined {
    return PROJECTS.find((project) => project.slug === slug);
}

export function isProjectSlug(slug: string): slug is ProjectSlug {
    return PROJECTS.some((project) => project.slug === slug);
}
