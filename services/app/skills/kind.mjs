// What is special about the site of the skills. Everything else is in kit/, which is the same in every list and is never
// changed here (docs/adr/0007). The skills themselves are kept in ../../../catalog and ../../../listings, not in docs/.
import { readFileSync } from 'node:fs';

export const OURS = 'Flisk skills';
const catalog = JSON.parse(readFileSync(new URL('../web/src/catalog.generated.json', import.meta.url), 'utf8'));
const categories = [...new Set(catalog.filter((e) => e.kind === 'skill' && e.author !== 'flisk-sh').map((e) => e.category))].sort((a, b) => a.localeCompare(b, 'en'));

export const KIND = {
  id: 'skills',
  one: 'skill',
  title: 'Awesome Claude Skills',
  name: 'Skills',
  headline: 'Teach Claude a job.',
  lede: 'Paste one line and ask.',
  about: 'A skill is a page of instructions, and Claude reads it when your question needs it.',
  repo: 'flisk-sh/awesome-claude-skills',
  site: 'https://skills.flisk.si',
  icon: 'flisk-tools',
  add: 'https://github.com/flisk-sh/awesome-claude-skills/blob/main/listings/README.md',
  care: 'A skill can tell Claude to run commands on your computer. Read it before you add it. Stars belong to a skill’s whole repository.',
  // Our own first, then the kinds of work.
  groups: [{ title: OURS, by: 'flisk', about: 'Made by us. Most of them build, run and deploy apps.' }, ...categories.map((title) => ({ title, by: 'community' }))],
  fields: {},
  facts: (e) => (e.repo ? [e.repo] : []),
  button: () => 'Add',
  rising: 'agents/skills',
};
