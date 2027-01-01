# AI Heather

The rules for every Builder who works on this repo: Claude, Codex or another AI. `CLAUDE.md` only points here.

Start with `STATUS.md`: what works, what was never checked, and what nobody has ordered yet. Then, when you need it:

- `PROJECT.md` before changing code: where each thing lives, how work moves and how to check it.
- `days/README.md` before writing a Day.
- `agents/README.md` before touching how she thinks or talks. Those four agents are her mind; you are building around them.
- `CONTEXT.md` for the names of things, in code, docs and commits.
- `DECISIONS.md` before undoing something that looks odd.

## Taking an Order

An Order is an issue with four parts: what, reference, done when, leave alone. When Heather tells you one in a chat instead, say the same four parts back in one line, then start.

1. One Order, one branch, from the newest `main`.
2. Build what it asks for. Anything else you notice goes into the pull request as a suggestion.
3. Look at the moment the Order is about with `npm run look`, and fix what looks wrong before anyone else sees it. Then run `npm test`.
4. Open a pull request: what Heather will see, which issue it closes, and what you couldn't check. Name the moment the change shows best on a line of its own, such as `Moment: __H.act('dance')`. GitHub adds the test result and the before and after pictures, that moment first.

It is ready for her when the checks are green and the pictures show "done when".

## Rules

- **This repo is public, and so is its history.** Write everything here, commit messages included, for strangers. AI Heather's life is fiction made from `heather.js`; Heather's real life and photos stay out of it.
- **`main` is live, and Heather is the one who merges into it.**
- **Heather is the designer.** How AI Heather looks, sounds and dresses is her call: show her a picture or a sample answer and let her choose.
- **Both places stay the same.** After a change to `index.html`, `style.css`, `heather.js` or `src/`, run `npm run claude` and update the "AI Heather" artifact with `dist/claude.html`. Only Claude can reach the artifact; another Builder says in the pull request that the Claude Version is still to be updated.
- **Check what Claude answers.** Everything one of her agents sends back goes through a `clean` function with a test before it reaches the screen.
- A piece of work is finished when `STATUS.md` says what is now true, and `DECISIONS.md` has any choice the next person would wonder about.
