# 0005. A README and three similar skills

Status: Accepted (2026-12-29). The owner asked for both on every Flisk list. The reasons and the other options are in [ADR 0002 of listing-template](https://github.com/flisk-sh/listing-template/blob/main/docs/adr/0002-a-readme-button-and-three-similar-on-hover.md).

## Decision

1. A skill has a README button, on its card and on its page. The visitor's browser asks GitHub for the README of its repository, and it is shown in a frame that cannot run scripts.
2. Resting the pointer or the keyboard on a card of the home page shows up to three similar skills. The build works out which; the box is made in the browser from their own cards.

## Consequences

- This site does not use `kit/`, so `readme.js` and `scripts/similar.ts` are copies.
- A skill in a folder of a larger repository shows the README of the repository.
- The content rule now lets pictures and video load from any https address, and lets the page ask api.github.com.
