# AI Heather

Start with `STATUS.md`: what works, what was never checked, and what comes next. Then, when you need it:

- `PROJECT.md` before changing code: where each thing lives and how to check it.
- `days/README.md` before writing a Day.
- `agents/README.md` before touching how she thinks or talks.
- `CONTEXT.md` for the names of things, in code, docs and commits.
- `DECISIONS.md` before undoing something that looks odd.

## Rules

- **This repo is public, and so is its history.** Write everything here, commit messages included, for strangers. AI Heather's life is fiction made from `heather.js`; Heather's real life and photos stay out of it.
- **`main` is live.** Push once `npm test` passes and you have looked at the change yourself with `npm run look`.
- **Both places stay the same.** After a change to `index.html`, `style.css`, `heather.js` or `src/`, run `npm run claude` and update the "AI Heather" artifact with `dist/claude.html`.
- **Heather is the designer.** How AI Heather looks, sounds and dresses is her call: show her a picture or a sample answer and let her choose.
- **Check what Claude answers.** Everything an agent sends back goes through a `clean` function with a test before it reaches the screen.
- A piece of work is finished when `STATUS.md` says what is now true, and `DECISIONS.md` has any choice the next person would wonder about.
