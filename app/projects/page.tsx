import type { Metadata } from 'next';
import { ProjectsIndex } from '@/components/projects/ProjectsIndex';
import { SiteShell } from '@/components/SiteShell';
import { resolveAudience } from '@/lib/audience-server';
import { GITHUB_PROFILE_URL, getPublicRepos } from '@/lib/github';

export const metadata: Metadata = {
    title: 'Projects — Ayoub Belyamane',
    description:
        'Read how Ayoub Belyamane solved real problems in hackathons and production. Each case study shows the decisions, the build, and the result.',
    alternates: {
        canonical: '/projects',
    },
};

type ProjectsPageProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
    const params = await searchParams;
    const [{ initialView }, repos] = await Promise.all([
        resolveAudience(params),
        getPublicRepos(),
    ]);

    return (
        <SiteShell initialView={initialView}>
            <ProjectsIndex repos={repos} githubProfileUrl={GITHUB_PROFILE_URL} />
        </SiteShell>
    );
}
