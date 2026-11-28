import { cookies } from 'next/headers';
import { Portfolio } from '@/components/Portfolio';
import {
    AUDIENCE_COOKIE,
    DEFAULT_AUDIENCE_VIEW,
    parseAudienceView,
} from '@/lib/audience';

type HomePageProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
    const [params, cookieStore] = await Promise.all([searchParams, cookies()]);

    const urlView = parseAudienceView(params.view);
    const savedView = parseAudienceView(cookieStore.get(AUDIENCE_COOKIE)?.value);

    const initialView = urlView ?? savedView ?? DEFAULT_AUDIENCE_VIEW;
    const initialPrompt = urlView === null && savedView === null;

    return <Portfolio initialView={initialView} initialPrompt={initialPrompt} />;
}
