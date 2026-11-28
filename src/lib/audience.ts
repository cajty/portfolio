export const AUDIENCE_VIEWS = ['recruiter', 'engineer', 'both'] as const;

export type AudienceView = (typeof AUDIENCE_VIEWS)[number];

export const DEFAULT_AUDIENCE_VIEW: AudienceView = 'both';
export const AUDIENCE_COOKIE = 'portfolio-view';
export const AUDIENCE_STORAGE_KEY = 'portfolio-view';

export type SectionId =
    | 'proof'
    | 'about'
    | 'skills'
    | 'projects'
    | 'experience'
    | 'contact';

export type NavSectionId = Exclude<SectionId, 'proof'>;

export const SECTION_ORDER: Record<AudienceView, readonly SectionId[]> = {
    both: ['proof', 'about', 'skills', 'projects', 'experience', 'contact'],
    recruiter: ['proof', 'experience', 'projects', 'about', 'skills', 'contact'],
    engineer: ['skills', 'projects', 'experience', 'about', 'proof', 'contact'],
};

export const NAV_SECTION_ORDER: Record<AudienceView, readonly NavSectionId[]> = {
    both: ['about', 'skills', 'projects', 'experience', 'contact'],
    recruiter: ['experience', 'projects', 'about', 'skills', 'contact'],
    engineer: ['skills', 'projects', 'experience', 'about', 'contact'],
};

export function parseAudienceView(value: unknown): AudienceView | null {
    const candidate = Array.isArray(value) ? value[0] : value;

    if (typeof candidate !== 'string') {
        return null;
    }

    return (AUDIENCE_VIEWS as readonly string[]).includes(candidate)
        ? (candidate as AudienceView)
        : null;
}
