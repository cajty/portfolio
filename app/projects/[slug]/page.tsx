import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetail } from '@/components/projects/ProjectDetail';
import { SiteShell } from '@/components/SiteShell';
import { getProject } from '@/data/projects';
import { resolveAudience } from '@/lib/audience-server';

type ProjectPageProps = {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Pick<ProjectPageProps, 'params'>): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject(slug);

    if (!project) {
        return {};
    }

    const description = project.copy.en.tagline;
    const ogImage = project.image
        ? {
              url: project.image,
              width: 1280,
              height: 800,
              alt: `${project.name} dashboard`,
          }
        : undefined;

    return {
        title: `${project.name} — Case Study | Ayoub Belyamane`,
        description,
        alternates: {
            canonical: `/projects/${project.slug}`,
        },
        openGraph: {
            type: 'article',
            title: `${project.name} — Case Study`,
            description,
            url: `/projects/${project.slug}`,
            ...(ogImage ? { images: [ogImage] } : {}),
        },
    };
}

export default async function ProjectPage({ params, searchParams }: ProjectPageProps) {
    const [{ slug }, query] = await Promise.all([params, searchParams]);
    const project = getProject(slug);

    if (!project) {
        notFound();
    }

    const { initialView } = await resolveAudience(query);

    return (
        <SiteShell initialView={initialView} initialPrompt={false}>
            <ProjectDetail slug={slug} />
        </SiteShell>
    );
}
