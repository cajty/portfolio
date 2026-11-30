import { unstable_cache } from 'next/cache';

export interface GithubRepo {
    name: string;
    description: string | null;
    url: string;
    language: { name: string; color: string | null } | null;
    stars: number | null;
    fork: boolean;
}

const GITHUB_LOGIN = (process.env.GITHUB_USERNAME?.trim() || 'cajty').replace(/[^A-Za-z0-9-]/g, '');
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_LOGIN}`;
export const GITHUB_REPOSITORIES_URL = `${GITHUB_PROFILE_URL}?tab=repositories`;

const MAX_PAGES = 5;

const LANGUAGE_COLORS: Record<string, string> = {
    Blade: '#f7523f',
    C: '#555555',
    'C#': '#178600',
    'C++': '#f34b7d',
    CSS: '#563d7c',
    Dart: '#00B4AB',
    Go: '#00ADD8',
    HTML: '#e34c26',
    Java: '#b07219',
    JavaScript: '#f1e05a',
    'Jupyter Notebook': '#DA5B0B',
    Kotlin: '#A97BFF',
    PHP: '#4F5D95',
    Python: '#3572A5',
    Ruby: '#701516',
    Rust: '#dea584',
    Shell: '#89e051',
    Svelte: '#ff3e00',
    Swift: '#F05138',
    TypeScript: '#3178c6',
    Vue: '#41b883',
};

function errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
}

function normalizeDescription(description: string | null | undefined): string | null {
    const value = description?.trim();
    return value ? value : null;
}

function normalizeLanguage(
    language: { name?: string; color?: string | null } | null | undefined,
): GithubRepo['language'] {
    if (!language?.name) {
        return null;
    }
    const provided =
        language.color && /^#[0-9a-fA-F]{3,8}$/.test(language.color) ? language.color : null;
    return { name: language.name, color: provided ?? LANGUAGE_COLORS[language.name] ?? null };
}

function normalizeStars(stars: number | null | undefined): number | null {
    return typeof stars === 'number' && Number.isFinite(stars) && stars >= 0 ? stars : null;
}

interface ApiRepo {
    name?: string;
    description?: string | null;
    html_url?: string;
    language?: string | null;
    stargazers_count?: number;
    fork?: boolean;
}

async function fetchReposFromApi(login: string, token: string): Promise<GithubRepo[]> {
    const repos: GithubRepo[] = [];

    for (let page = 1; page <= MAX_PAGES; page += 1) {
        const response = await fetch(
            `https://api.github.com/users/${login}/repos?per_page=100&page=${page}&sort=updated&direction=desc`,
            {
                headers: {
                    Accept: 'application/vnd.github+json',
                    Authorization: `Bearer ${token}`,
                    'User-Agent': 'ayoub-portfolio-public-repos',
                },
            },
        );

        if (!response.ok) {
            throw new Error(`GitHub API request failed with status ${response.status}`);
        }

        const batch = (await response.json()) as ApiRepo[];
        if (!Array.isArray(batch)) {
            throw new Error('GitHub API returned an unexpected payload');
        }

        for (const repo of batch) {
            if (!repo.name || !repo.html_url?.startsWith('https://github.com/')) {
                continue;
            }
            repos.push({
                name: repo.name,
                description: normalizeDescription(repo.description),
                url: repo.html_url,
                language: normalizeLanguage(repo.language ? { name: repo.language } : null),
                stars: normalizeStars(repo.stargazers_count),
                fork: Boolean(repo.fork),
            });
        }

        if (batch.length < 100) {
            break;
        }
    }

    return repos;
}

const NAMED_ENTITIES: Record<string, string> = {
    amp: '&',
    apos: "'",
    gt: '>',
    lt: '<',
    nbsp: ' ',
    quot: '"',
};

function decodeEntities(value: string): string {
    return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
        if (entity.startsWith('#')) {
            const isHex = entity[1]?.toLowerCase() === 'x';
            const digits = entity.slice(isHex ? 2 : 1);
            const codePoint = Number.parseInt(digits, isHex ? 16 : 10);
            if (!Number.isFinite(codePoint) || codePoint <= 0 || codePoint > 0x10ffff) {
                return match;
            }
            return String.fromCodePoint(codePoint);
        }
        return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
    });
}

function toPlainText(value: string): string {
    return decodeEntities(value.replace(/<[^>]*>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim();
}

function parseRepoListHtml(html: string, login: string): GithubRepo[] {
    const items =
        html.match(/<li\b[^>]*class="[^"]*col-12[^"]*"[^>]*>[\s\S]*?<\/li>/g) ?? [];

    return items.flatMap((item) => {
        const name = item.match(
            /itemprop="name codeRepository"[^>]*>\s*([^<]+?)\s*<\/a>/,
        )?.[1]?.trim();

        if (!name || !/^[A-Za-z0-9._-]+$/.test(name)) {
            return [];
        }

        const descriptionHtml = item.match(
            /<p[^>]*itemprop="description"[^>]*>([\s\S]*?)<\/p>/,
        )?.[1];
        const languageName = item.match(
            /<span itemprop="programmingLanguage">([^<]+)<\/span>/,
        )?.[1]?.trim();
        const languageColor = item.match(
            /class="repo-language-color" style="background-color:\s*([^";]+)/,
        )?.[1]?.trim();

        return [
            {
                name,
                description: descriptionHtml ? normalizeDescription(toPlainText(descriptionHtml)) : null,
                url: `https://github.com/${login}/${name}`,
                language: languageName
                    ? normalizeLanguage({ name: languageName, color: languageColor })
                    : null,
                stars: null,
                fork: /\bForked from\b/.test(item),
            },
        ];
    });
}

function nextPageUrl(html: string): string | null {
    const href =
        html.match(/<a[^>]*class="next_page"[^>]*href="([^"]+)"/)?.[1] ??
        html.match(/<a[^>]*rel="next"[^>]*href="([^"]+)"/)?.[1];

    if (!href) {
        return null;
    }

    try {
        return new URL(decodeEntities(href), 'https://github.com').toString();
    } catch {
        return null;
    }
}

/**
 * Fallback for builds without a GITHUB_TOKEN. Reads the public repositories
 * tab page by page, which needs no authentication. Prefer the API path in
 * production: HTML structure can change.
 */
async function fetchReposFromProfile(login: string): Promise<GithubRepo[]> {
    const repos = new Map<string, GithubRepo>();
    const visited = new Set<string>();
    let nextUrl: string | null = GITHUB_REPOSITORIES_URL;
    let page = 0;

    while (nextUrl && page < MAX_PAGES && !visited.has(nextUrl)) {
        visited.add(nextUrl);
        page += 1;

        const response = await fetch(nextUrl, {
            headers: {
                Accept: 'text/html',
                'User-Agent': 'Mozilla/5.0 (compatible; portfolio-public-repos/1.0)',
            },
        });

        if (!response.ok) {
            throw new Error(`Repositories page request failed with status ${response.status}`);
        }

        const html = await response.text();
        for (const repo of parseRepoListHtml(html, login)) {
            repos.set(repo.name.toLowerCase(), repo);
        }

        nextUrl = nextPageUrl(html);
    }

    return [...repos.values()];
}

async function loadPublicRepos(): Promise<GithubRepo[]> {
    const token = process.env.GITHUB_TOKEN?.trim();

    try {
        if (token) {
            try {
                return await fetchReposFromApi(GITHUB_LOGIN, token);
            } catch (error) {
                console.warn(
                    `[github] API repository lookup failed (${errorMessage(error)}); falling back to the public repositories page.`,
                );
            }
        }

        return await fetchReposFromProfile(GITHUB_LOGIN);
    } catch (error) {
        console.warn(`[github] Could not load public repositories: ${errorMessage(error)}`);
        return [];
    }
}

export const getPublicRepos = unstable_cache(
    loadPublicRepos,
    ['github-public-repos', GITHUB_LOGIN],
    {
        revalidate: 3600,
        tags: ['github-repos'],
    },
);
