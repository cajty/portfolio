import { cookies } from 'next/headers';
import {
    AUDIENCE_COOKIE,
    DEFAULT_AUDIENCE_VIEW,
    parseAudienceView,
    type AudienceView,
} from './audience';

export interface AudienceResolution {
    initialView: AudienceView;
}

export async function resolveAudience(
    searchParams?: { view?: string | string[] }
): Promise<AudienceResolution> {
    const cookieStore = await cookies();

    const urlView = parseAudienceView(searchParams?.view);
    const savedView = parseAudienceView(cookieStore.get(AUDIENCE_COOKIE)?.value);

    return {
        initialView: urlView ?? savedView ?? DEFAULT_AUDIENCE_VIEW,
    };
}
