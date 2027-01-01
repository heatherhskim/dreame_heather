# AI Heather

## What she is for

AI Heather is the Heather that Heather wants to become: a moodboard that lives. She has three jobs.

1. **Show the life.** Whatever Heather throws in, a style, a picture, a goal, turns into something you can see her wear, do or hang on her wall.
2. **Cheer Heather on.** She talks like someone who already got there. She names one small thing to do today instead of saying "you can do it", and she never scolds.
3. **Be fun to look in on,** like the dollhouse games Heather grew up playing.

She is made for one person first. When she works for Heather, other people could bring their own tastes, goals and picture and get theirs.

## One code, two places

- **The App** is this repo on GitHub Pages. There is no server and no build step: what is on `main` is what runs. It reads Written Days from `days/`, and what someone changes in it stays in their own browser.
- **The Claude Version** is the same code packed into one file by `npm run claude`. It lives in Claude as the "AI Heather" artifact, where her agents run: she plans her own day, talks back, and turns new tastes into clothes. It saves to that page's own database.

`inClaude` in `src/main.js` is the switch between them.

## How work moves

1. **Order.** Heather writes an issue with the form: what, reference, done when, leave alone.
2. **Build.** A Builder takes it on its own branch and follows `AGENTS.md`. Several can work at the same time, or two can try the same Order.
3. **Show.** It comes back as a pull request. GitHub tests it and adds before and after pictures: the moment the change is about, the house at noon, her at night, and a phone.
4. **Choose.** Heather merges it or writes in a comment what to change. What is merged is live.

## Where things are

- `heather.js`: who she is. Personality, Lists, house and city.
- `agents/`: her mind, one page per agent. `agents/README.md` says how they work together.
- `days/`: one file per Written Day. `days/README.md` says how to write one.
- `src/life.js`: Activities, Looks, cities, and how a day is made from the Lists.
- `src/mind.js`: fills in the agents' pages and checks their answers.
- `src/house.js`: the four House Styles, the rooms and the Spots she can be in.
- `src/doll.js`: her face, hair, clothes, poses and the things she holds.
- `src/main.js`: light, sky, camera, walking, the panels and saving.
- `src/util.js`: fabric patterns and shapes the others share.
- `sw.js` and `manifest.webmanifest`: what makes the App installable and able to open without internet.
- `vendor/` and `fonts/`: three.js and the fonts, with their licences.
- `.github/`: the Order form, and the check that runs on every pull request. `tools/show.cjs` takes its pictures.

## Changing something

- **Her personality, Lists, house or city:** edit `heather.js`.
- **How she talks, plans or dresses:** edit her agent's page in `agents/`.
- **An outfit in her closet:** add to `LOOKS` in `src/life.js`. The words in `tags` decide which style it belongs to.
- **Something new to do:** add it to `ACTS` and `LINES` in `src/life.js`, and to `MATCH` so a word in the Lists can lead to it. It needs a Spot in `src/house.js` and a pose in `src/doll.js`.
- **A file the page loads:** add it to `index.html` and to the list in `sw.js`. A test fails if the two disagree.

## Checking it

```
npm test            # the rules of her life, every Written Day, and the files the App needs
npm start           # runs it at http://localhost:8080/ai-heather/
npm run look -- out.png 1400 900 "__H.at(20*60, true)"    # a picture of her at 8 pm
```

`npm test` needs Node.js 22 or newer. `npm run look` also needs Playwright.
