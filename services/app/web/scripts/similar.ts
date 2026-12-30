// The three skills shown when somebody rests on a card (docs/adr/0005). As kit/similar.mjs in flisk-sh/listing-template:
// alike by the words they share, and the places that stay free go to the same category, the most starred first.
const STOP = new Set(
	"a an and are as at be by can for from get how in into is it its of on or that the this to use using with without you your my our we any all no not one more most best free open source tool app project simple fast easy new build built based just like via up out do does claude skill when".split(
		" ",
	),
);
const MIN_SCORE = 0.2;
const MIN_WORDS = 2;

export type Likeness = {
	id: string;
	name: string;
	text: string;
	group: string;
	stars: number;
};

const words = (s: string) =>
	(s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
		.map((w) =>
			w.length > 3 && w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("os")
				? w.slice(0, -1)
				: w,
		)
		.filter((w) => w.length > 1 && !STOP.has(w));

/** Entries -> (entry -> up to `n` other entries). */
export function similar(entries: Likeness[], n = 3) {
	const docs = new Map(
		entries.map((e) => [e.id, new Set(words(`${e.name} ${e.text}`))]),
	);
	const used = new Map<string, number>();
	for (const d of docs.values())
		for (const w of d) used.set(w, (used.get(w) ?? 0) + 1);
	const weight = (w: string) =>
		Math.log(entries.length / (used.get(w) ?? 1)) ** 2;
	const norms = new Map(
		[...docs].map(([id, d]) => [
			id,
			Math.sqrt([...d].reduce((a, w) => a + weight(w), 0)),
		]),
	);
	return (entry: Likeness): Likeness[] => {
		const mine = docs.get(entry.id) ?? new Set<string>();
		return entries
			.filter((e) => e.id !== entry.id)
			.map((e) => {
				const theirs = docs.get(e.id) ?? new Set<string>();
				const shared = [...mine].filter((w) => theirs.has(w));
				const sum = shared.reduce((a, w) => a + weight(w), 0);
				const score =
					shared.length >= MIN_WORDS && sum
						? sum / ((norms.get(entry.id) ?? 1) * (norms.get(e.id) ?? 1))
						: 0;
				return { e, score: score >= MIN_SCORE ? score : 0 };
			})
			.filter((x) => x.score || x.e.group === entry.group)
			.sort(
				(a, b) =>
					b.score - a.score ||
					b.e.stars - a.e.stars ||
					a.e.name.localeCompare(b.e.name, "en"),
			)
			.slice(0, n)
			.map((x) => x.e);
	};
}
