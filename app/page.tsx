import { HomeSections } from '@/components/HomeSections';
import { SiteShell } from '@/components/SiteShell';
import { resolveAudience } from '@/lib/audience-server';

type HomePageProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
    const params = await searchParams;
    const { initialView } = await resolveAudience(params);

    return (
        <SiteShell initialView={initialView}>
            <HomeSections />
        </SiteShell>
    );
}
