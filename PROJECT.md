# How AI Heather is built

## One code, two places

- **The App** is this repo on GitHub Pages. There is no server and no build step: what is on `main` is what runs. It reads Written Days from `days/`, and what someone changes in it stays in their own browser.
- **The Claude Version** is the same code packed into one file by `npm run claude`. It lives in Claude as the "AI Heather" artifact, where she can plan a new day, talk back and repaint her house from a description. It saves to that page's own database.

`inClaude` in `src/main.js` is the switch between them.

## Where things are

- `heather.js`: who she is. Personality, Lists, house and city.
- `days/`: one file per Written Day. `days/README.md` says how to write one.
- `src/life.js`: Activities, Looks, cities, how a day is made from the Lists, and the questions the Claude Version asks.
- `src/house.js`: the four House Styles, the rooms and the Spots she can be in.
- `src/doll.js`: her face, hair, clothes, poses and the things she holds.
- `src/main.js`: light, sky, camera, walking, the panels and saving.
- `src/util.js`: fabric patterns and shapes the others share.
- `sw.js` and `manifest.webmanifest`: what makes the App installable and able to open without internet.
- `vendor/` and `fonts/`: three.js and the fonts, with their licences.

## Changing something

- **Her personality, Lists, house or city:** edit `heather.js`.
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
