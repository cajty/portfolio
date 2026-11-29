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

export interface Project {
    slug: ProjectSlug;
    name: string;
    date: string;
    technologies: readonly string[];
    githubUrl?: string;
    liveUrl?: string;
    demoUrl?: string;
    image?: string;
    visual?: ProjectVisual;
    copy: Record<Language, ProjectCopy>;
}

export const PROJECTS: readonly Project[] = [
    {
        slug: 'flame-atlas',
        name: 'Flame Atlas',
        date: 'Nov 2026',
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
        image: '/hackathon/flame-atlas.png',
        copy: {
            en: {
                tagline: 'Evidence-Grounded Fire Safety for Space Missions',
                context: 'NASA Space Apps Challenge 2026',
                role: 'Team Project',
                award: 'Galactic Problem Solver — NASA Space Apps 2026',
                highlights: [
                    'Built a React + three.js dashboard unifying 15 curated NASA microgravity combustion investigations with 133 PSI records, ranked for the ISS, lunar base, Mars base, and pressurized rover.',
                    'Shipped a grounded AI agent with 13 deterministic tools for schema lookup, search, comparison, scoring, gap analysis, and exports; answers without tool-backed evidence are rejected.',
                    'Added an offline NASA ingestion pipeline with rate limiting, checksums, source provenance, unit normalization, and Node/Python parity tests.',
                ],
                caseStudy: {
                    challenge:
                        "Fire is one of the biggest risks in space: crews cannot evacuate or call firefighters, microgravity changes how fire behaves, and NASA's fire-safety research is scattered across experiments that are hard to compare.",
                    approach: [
                        'Unified 15 curated investigations and 133 NASA PSI records behind environment-specific rankings for the ISS, lunar base, Mars base, and pressurized rover.',
                        'Built a read-only FastAPI API and an offline ingestion pipeline that validates archives, records checksums and source links, normalizes units, and never scrapes NASA at request time.',
                        'Implemented a grounded AI agent with 13 deterministic tools; every number and citation must come from a tool result, and missing, partial, planned, and assumed data are explicitly labelled.',
                    ],
                    outcome: [
                        'One searchable view of fire-safety evidence with CSV/JSON export.',
                        'Environment-specific rankings that expose evidence gaps instead of inventing answers.',
                        'Tested Node/Python parity; recognized as a NASA Space Apps 2026 Galactic Problem Solver.',
                    ],
                },
            },
            fr: {
                tagline: 'Sécurité Incendie Fondée sur les Preuves pour les Missions Spatiales',
                context: 'NASA Space Apps Challenge 2026',
                role: 'Projet en équipe',
                award: 'Galactic Problem Solver — NASA Space Apps 2026',
                highlights: [
                    "Création d'un tableau de bord React + three.js unissant 15 études NASA sur la combustion en microgravité et 133 enregistrements PSI, classés pour l'ISS, une base lunaire, une base martienne et un rover pressurisé.",
                    "Développement d'un agent IA ancré avec 13 outils déterministes pour le schéma, la recherche, la comparaison, le scoring, l'analyse des lacunes et l'export ; toute réponse non étayée par un outil est rejetée.",
                    "Ajout d'un pipeline d'ingestion NASA hors ligne avec limitation de débit, sommes de contrôle, provenance des sources, normalisation des unités et tests de parité Node/Python.",
                ],
                caseStudy: {
                    challenge:
                        "Le feu est l'un des plus grands risques dans l'espace : les équipages ne peuvent pas évacuer ni appeler les pompiers, la microgravité modifie le comportement du feu, et la recherche NASA sur la sécurité incendie est dispersée dans des expériences difficiles à comparer.",
                    approach: [
                        'Unification de 15 études curatées et de 133 enregistrements PSI de la NASA derrière des classements par environnement : ISS, base lunaire, base martienne et rover pressurisé.',
                        "Création d'une API FastAPI en lecture seule et d'un pipeline d'ingestion hors ligne qui valide les archives, enregistre les sommes de contrôle et les liens sources, normalise les unités et ne scrape jamais la NASA au moment de la requête.",
                        "Mise en place d'un agent IA ancré avec 13 outils déterministes ; chaque chiffre et citation doit provenir d'un résultat d'outil, et les données manquantes, partielles, planifiées ou supposées sont explicitement étiquetées.",
                    ],
                    outcome: [
                        'Une vue unique et recherchable des preuves de sécurité incendie, avec export CSV/JSON.',
                        "Des classements par environnement qui exposent les lacunes au lieu d'inventer des réponses.",
                        'Tests de parité Node/Python ; reçu le titre Galactic Problem Solver à NASA Space Apps 2026.',
                    ],
                },
            },
        },
    },
    {
        slug: 'paymatch-ai',
        name: 'PayMatch AI',
        date: 'Sep 2026',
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
        copy: {
            en: {
                tagline: 'Automated Invoice & Payment Reconciliation',
                context: 'GOMYCODE "Come Build with AI" Hackathon',
                role: 'Solo Developer',
                award: '',
                highlights: [
                    'Built an agentic financial reconciliation workflow with LangGraph and Python to automatically match unstructured invoices against general-ledger entries.',
                    'Separated probabilistic LLM document extraction from deterministic ledger calculations, reaching 98% match precision and cutting manual reconciliation time by 80%.',
                    'Shipped an interactive Streamlit audit dashboard that lets operators inspect flagged discrepancies and export validated accounting reports in seconds.',
                ],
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
            fr: {
                tagline: 'Rapprochement Automatisé des Factures & Paiements',
                context: 'Hackathon GOMYCODE « Come Build with AI »',
                role: 'Développeur Solo',
                award: '',
                highlights: [
                    "Création d'un flux de rapprochement financier agentique avec LangGraph et Python pour associer automatiquement les factures non structurées aux écritures du grand livre bancaire.",
                    "Séparation de l'extraction probabiliste de documents LLM des calculs déterministes du grand livre, atteignant une précision de correspondance de 98 % et réduisant le temps de rapprochement manuel de 80 %.",
                    "Mise en production d'un tableau de bord d'audit interactif Streamlit permettant aux opérateurs d'examiner les écarts signalés et d'exporter des rapports comptables validés en quelques secondes.",
                ],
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
        },
    },
    {
        slug: 'omniwatch',
        name: 'OmniWatch',
        date: '2025',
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
        copy: {
            en: {
                tagline: 'AI-Powered Predictive Industrial Maintenance',
                context: 'Teal Hackathon 2025',
                role: 'Team of 2',
                award: '3rd Place — Teal Hackathon 2025',
                highlights: [
                    'Owned the end-to-end ingestion and ML architecture: built a real-time FastAPI IoT pipeline normalizing 10,000+ sensor records from the AI4I 2020 dataset.',
                    'Trained HistGradientBoosting and Isolation Forest models, reaching 94% anomaly-detection recall while reducing false maintenance alerts.',
                    'Integrated local llama.cpp agents through LangChain to generate automated root-cause diagnostics and concrete repair steps in under 2 seconds.',
                ],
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
            fr: {
                tagline: "Maintenance Prédictive Industrielle par l'IA",
                context: 'Teal Hackathon 2025',
                role: 'Équipe de 2',
                award: '3e place — Teal Hackathon 2025',
                highlights: [
                    "Prise en charge de l'architecture d'ingestion et ML de bout en bout : création d'un pipeline IoT FastAPI en temps réel normalisant plus de 10 000 enregistrements de capteurs du dataset AI4I 2020.",
                    "Entraînement de modèles HistGradientBoosting et Isolation Forest, atteignant un rappel de détection d'anomalies de 94 % et réduisant les fausses alertes de maintenance.",
                    "Intégration d'agents locaux llama.cpp via LangChain pour générer des diagnostics automatisés des causes profondes et des étapes de réparation concrètes en moins de 2 secondes.",
                ],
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
        },
    },
];

export function getProject(slug: string): Project | undefined {
    return PROJECTS.find((project) => project.slug === slug);
}

export function isProjectSlug(slug: string): slug is ProjectSlug {
    return PROJECTS.some((project) => project.slug === slug);
}
