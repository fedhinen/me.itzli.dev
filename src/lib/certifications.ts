import { getCollection, type CollectionEntry } from 'astro:content';

export type Cert = CollectionEntry<'certifications'>;
export type Status = 'active' | 'expiring' | 'expired' | 'lifetime';

/** Issuers listed first, in this order; any other issuer follows alphabetically. */
const ISSUER_ORDER = ['Amazon Web Services', 'Fortinet', 'Meta'];
const TIER_RANK = { foundational: 1, associate: 2, professional: 3, specialty: 4, expert: 5 } as const;
const EXPIRING_WINDOW_MS = 90 * 24 * 60 * 60 * 1000;

/** Rendered at build time: status is as of the last deploy. */
const now = Date.now();

export function statusOf(cert: Cert): Status {
    const expires = cert.data.expires?.valueOf();
    if (expires === undefined) return 'lifetime';
    if (expires < now) return 'expired';
    if (expires - now < EXPIRING_WINDOW_MS) return 'expiring';
    return 'active';
}

const rank = (c: Cert) => TIER_RANK[c.data.tier ?? 'foundational'] ?? 0;
/** Higher tier first, then the most recent. */
const byRank = (a: Cert, b: Cert) =>
    rank(b) - rank(a) || b.data.date.valueOf() - a.data.date.valueOf();

export type Entry =
    | { kind: 'single'; cert: Cert; top: Cert }
    | { kind: 'track'; id: string; name: string; steps: Cert[]; top: Cert };

export interface IssuerGroup {
    name: string;
    /** Delivery platform shared by the issuer's credentials, if any. */
    via?: string;
    slug: string;
    entries: Entry[];
    /** Highest-ranked credential of the issuer. */
    top: Cert;
    /** The entry that holds `top`. */
    topEntry: Entry;
    count: number;
}

const groupName = (c: Cert) => c.data.issuer;
export const slugify = (s: string) =>
    s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function buildEntries(certs: Cert[]): Entry[] {
    const tracks = new Map<string, Cert[]>();
    const entries: Entry[] = [];
    for (const cert of certs) {
        const track = cert.data.track;
        if (!track) {
            entries.push({ kind: 'single', cert, top: cert });
            continue;
        }
        tracks.set(track.id, [...(tracks.get(track.id) ?? []), cert]);
    }
    for (const [id, steps] of tracks) {
        steps.sort((a, b) => a.data.track!.step - b.data.track!.step);
        const top = steps[steps.length - 1];
        entries.push(
            steps.length === 1
                ? { kind: 'single', cert: top, top }
                : { kind: 'track', id, name: top.data.track!.name, steps, top },
        );
    }
    return entries.sort((a, b) => byRank(a.top, b.top));
}

function groupByIssuer(certs: Cert[]): IssuerGroup[] {
    const map = new Map<string, Cert[]>();
    for (const cert of certs) map.set(groupName(cert), [...(map.get(groupName(cert)) ?? []), cert]);

    const order = (name: string) => {
        const i = ISSUER_ORDER.indexOf(name);
        return i === -1 ? ISSUER_ORDER.length : i;
    };

    return [...map.entries()]
        .sort(([a], [b]) => order(a) - order(b) || a.localeCompare(b))
        .map(([name, list]) => {
            const entries = buildEntries(list);
            return {
                name,
                via: list.every((c) => c.data.via && c.data.via === list[0].data.via) ? list[0].data.via : undefined,
                slug: slugify(name),
                entries,
                top: entries[0].top,
                topEntry: entries[0],
                count: list.length,
            };
        });
}

export async function loadCertifications() {
    const all = await getCollection('certifications');
    const current = all.filter((c) => statusOf(c) !== 'expired');
    const expired = all
        .filter((c) => statusOf(c) === 'expired')
        .sort((a, b) => b.data.expires!.valueOf() - a.data.expires!.valueOf());
    return {
        groups: groupByIssuer(current),
        expired,
        currentCount: current.length,
    };
}

export function dateFormatter(lang: 'es' | 'en') {
    return new Intl.DateTimeFormat(lang === 'es' ? 'es-MX' : 'en-US', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    });
}

export const certificationsPath = (lang: 'es' | 'en') =>
    lang === 'es' ? '/certifications' : '/en/certifications';
