import { afterAll, describe, expect, test } from "bun:test";
import {
	chmodSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = join(import.meta.dir, "../../../..");
const script = join(root, "scripts/push-refresh.sh");
const temp = mkdtempSync(join(tmpdir(), "push-refresh-"));
afterAll(() => rmSync(temp, { recursive: true, force: true }));

function git(cwd: string, ...args: string[]) {
	const done = Bun.spawnSync(
		["git", "-c", "user.name=t", "-c", "user.email=t@t", ...args],
		{ cwd },
	);
	if (done.exitCode !== 0) throw new Error(done.stderr.toString());
	return done.stdout.toString().trim();
}

// A repository with a remote, a `bun` that changes the README, and a `gh` that answers every check with `conclusion`.
function run(name: string, conclusion: string) {
	const dir = join(temp, name);
	const remote = join(dir, "remote.git");
	const work = join(dir, "work");
	const bin = join(dir, "bin");
	mkdirSync(join(work, "services/app/web/src"), { recursive: true });
	mkdirSync(bin, { recursive: true });
	git(dir, "init", "--quiet", "--bare", "-b", "main", remote);
	git(work, "init", "--quiet", "-b", "main");
	writeFileSync(join(work, "README.md"), "old\n");
	writeFileSync(
		join(work, "services/app/web/src/catalog.generated.json"),
		"[]\n",
	);
	git(work, "add", ".");
	git(work, "commit", "--quiet", "-m", "start");
	git(work, "remote", "add", "origin", `file://${remote}`);
	git(work, "push", "--quiet", "origin", "main");

	const log = join(dir, "gh.log");
	writeFileSync(
		join(bin, "bun"),
		`#!/bin/sh\n[ "$2" = readme ] && echo new > ../../../README.md\nexit 0\n`,
	);
	writeFileSync(
		join(bin, "gh"),
		`#!/bin/sh\necho "$@" >> "${log}"\n[ "$1" = api ] && printf 'gel / GEL guards\\t${conclusion}\\nWeb\\t${conclusion}\\nWorker bundle\\t${conclusion}\\n'\nexit 0\n`,
	);
	chmodSync(join(bin, "bun"), 0o755);
	chmodSync(join(bin, "gh"), 0o755);

	const done = Bun.spawnSync(["bash", script], {
		cwd: work,
		env: {
			...process.env,
			PATH: `${bin}:${process.env.PATH}`,
			GITHUB_REPOSITORY: "o/r",
			GITHUB_RUN_ID: "1",
			TRIES: "2",
			PAUSE: "0",
		},
	});
	return {
		code: done.exitCode,
		readme: git(remote, "show", "main:README.md"),
		branches: git(remote, "branch", "--format=%(refname:short)"),
		calls: readFileSync(log, "utf8"),
	};
}

describe("push-refresh", () => {
	test("pushes to main once the required checks pass, then asks for the deploys", () => {
		const result = run("passes", "success");
		expect(result.code).toBe(0);
		expect(result.readme).toBe("new");
		expect(result.branches).toBe("main");
		expect(result.calls).toContain("workflow run ci.yml --ref bot/catalog-1-1");
		expect(result.calls).toContain(
			"workflow run gel.yml --ref bot/catalog-1-1",
		);
		expect(result.calls).toContain("workflow run deploy-skills.yml --ref main");
	});

	test.each(["failure", "waiting"])(
		"leaves main alone when a check is %s",
		(conclusion) => {
			const result = run(conclusion, conclusion);
			expect(result.code).toBe(1);
			expect(result.readme).toBe("old");
			expect(result.branches).toBe("main");
			expect(result.calls).not.toContain("deploy");
		},
	);

	test("the workflow gives it what it needs", () => {
		const listings = readFileSync(
			join(root, ".github/workflows/listings.yml"),
			"utf8",
		);
		expect(listings).toContain("bash scripts/push-refresh.sh");
		expect(listings).toContain("actions: write");
		for (const file of [
			"ci.yml",
			"gel.yml",
			"deploy.yml",
			"deploy-skills.yml",
		]) {
			expect(
				readFileSync(join(root, ".github/workflows", file), "utf8"),
			).toContain("workflow_dispatch");
		}
	});
});
