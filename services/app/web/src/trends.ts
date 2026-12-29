// Stars gained on GitHub in the last week, for the tools Flisk Ranker tracks, from Ranker's catalog.json. It is read
// once, when the static listing pages are built (scripts/static-pages.ts); .github/workflows/deploy.yml builds them
// again every day.
// The file ranker.flisk.si/catalog.json redirects to. Ranker's own address answers 403 to a GitHub runner, which is
// where this is read.
export const CATALOG_URL =
	"https://raw.githubusercontent.com/flisk-sh/awesome-github-repos/catalog/catalog.json";

/** A catalog older than this says nothing about "this week", so no number is shown. */
const MAX_AGE_MS = 3 * 86_400_000;

export interface Trend {
	gain: number;
	/** The product's page on Ranker. */
	page: string;
}

/** A repository's week, by owner/name. */
export type Trends = (repo: string) => Trend | undefined;

export function weeklyGains(catalog: unknown, now: number): Trends {
	const c = catalog as {
		version?: number;
		updated?: string;
		items?: {
			repo?: string;
			state?: string;
			gain_week?: number | null;
			page?: string;
		}[];
	} | null;
	if (c?.version !== 1 || !Array.isArray(c.items))
		throw new Error("not a catalog this code knows");
	if (!(now - Date.parse(c.updated ?? "") < MAX_AGE_MS))
		throw new Error(`the catalog is old: ${c.updated}`);
	const by = new Map<string, Trend>();
	for (const i of c.items) {
		const gain = i.gain_week ?? 0;
		if (
			i.state !== "blocked" &&
			Number.isSafeInteger(gain) &&
			gain > 0 &&
			String(i.page).startsWith("https://ranker.flisk.si/p/")
		)
			by.set(String(i.repo).toLowerCase(), { gain, page: String(i.page) });
	}
	return (repo) => by.get(repo.toLowerCase());
}
