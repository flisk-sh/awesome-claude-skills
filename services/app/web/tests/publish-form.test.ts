import { describe, expect, it } from "bun:test";
import { PUBLISH_JS } from "../src/client";

// Runs the form's script against a stub page and reads where it sends the visitor.
function submit(fields: Record<string, string>): URL {
	let onSubmit: (ev: { preventDefault(): void }) => void = () => {};
	const elements: Record<string, unknown> = {
		pub: {
			hidden: true,
			dataset: { repo: "https://github.com/flisk-sh/flisk-tools" },
			addEventListener: (_: string, fn: typeof onSubmit) => {
				onSubmit = fn;
			},
		},
		need: {},
		who: {},
	};
	const location = { href: "" };
	class Form {
		get(key: string) {
			return fields[key] ?? null;
		}
	}
	new Function("window", "document", "location", "FormData", PUBLISH_JS)(
		{ toolsLogin: "octocat" },
		{ getElementById: (id: string) => elements[id], addEventListener() {} },
		location,
		Form,
	);
	onSubmit({ preventDefault() {} });
	return new URL(location.href);
}

describe("publish form", () => {
	it("opens a new file at listings/<login>--<id>.json", () => {
		const url = submit({ kind: "app", id: "link-checker" });
		// GitHub puts `filename` under the directory in the path, so naming the folder in both gives listings/listings/.
		const directory = url.pathname.split("/new/main")[1] ?? "";
		const file = `${directory}/${url.searchParams.get("filename")}`.slice(1);
		expect(file).toBe("listings/octocat--link-checker.json");
		expect(JSON.parse(url.searchParams.get("value") ?? "").id).toBe(
			"link-checker",
		);
	});
});
