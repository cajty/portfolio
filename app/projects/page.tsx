import type { Metadata } from 'next';
import { ProjectsIndex } from '@/components/projects/ProjectsIndex';
import { SiteShell } from '@/components/SiteShell';
import { resolveAudience } from '@/lib/audience-server';

export const metadata: Metadata = {
    title: 'Projects — Ayoub Belyamane',
    description:
        'Hackathon wins and production systems by Ayoub Belyamane, with the decisions, architecture, and outcomes behind each project.',
    alternates: {
        canonical: '/projects',
    },
};

type ProjectsPageProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
    const params = await searchParams;
    const { initialView } = await resolveAudience(params);

    return (
        <SiteShell initialView={initialView} initialPrompt={false}>
            <ProjectsIndex />
        </SiteShell>
    );
}
