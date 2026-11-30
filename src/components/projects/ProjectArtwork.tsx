import type { ProjectVisual } from '@/data/projects';

function PayMatchVisual() {
    return (
        <svg viewBox="0 0 320 170" className="h-32 w-52" fill="none" aria-hidden="true">
            <rect x="18" y="26" width="84" height="118" rx="10" fill="white" fillOpacity="0.12" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" />
            <path d="M36 52h48M36 68h48M36 84h30" stroke="white" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="218" y="26" width="84" height="118" rx="10" fill="white" fillOpacity="0.12" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" />
            <path d="M236 52h48M236 68h48M236 84h30" stroke="white" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M102 62c34 0 34 46 68 46h48" stroke="white" strokeOpacity="0.7" strokeWidth="2" strokeDasharray="6 6" />
            <path d="M102 108c34 0 34-46 68-46h48" stroke="white" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="160" cy="85" r="21" fill="white" fillOpacity="0.18" stroke="white" strokeOpacity="0.65" strokeWidth="2" />
            <path d="M151 85l6 6 12-13" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="160" cy="62" r="5" className="fill-accent-300" />
            <circle cx="160" cy="108" r="5" className="fill-primary-300" />
        </svg>
    );
}

function OmniWatchVisual() {
    return (
        <svg viewBox="0 0 320 170" className="h-32 w-52" fill="none" aria-hidden="true">
            <path d="M18 100h34l12-38 16 76 18-56 15 34 13-52 16 66 17-40 15 22 14-12h60" stroke="white" strokeOpacity="0.75" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M18 134h284" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
            <circle cx="64" cy="62" r="5" className="fill-accent-300" />
            <circle cx="128" cy="116" r="5" className="fill-warning-400" />
            <circle cx="223" cy="64" r="5" className="fill-accent-300" />
            <path d="M246 130a38 38 0 0 1 70 0" stroke="white" strokeOpacity="0.35" strokeWidth="8" strokeLinecap="round" />
            <path d="M246 130a38 38 0 0 1 54-33" className="stroke-accent-300" strokeOpacity="0.85" strokeWidth="8" strokeLinecap="round" />
            <circle cx="281" cy="130" r="5" fill="white" />
        </svg>
    );
}

export function ProjectArtwork({ visual }: { visual?: ProjectVisual }) {
    if (visual === 'paymatch') return <PayMatchVisual />;
    if (visual === 'omniwatch') return <OmniWatchVisual />;
    return null;
}
