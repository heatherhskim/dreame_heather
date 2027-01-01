# Her agents

AI Heather's mind is four pages of plain text. Each page is one agent: one job for Claude, with what it knows, what it may do and how it must answer.

| Agent | Its job | When it runs | What it can change |
| :- | :- | :- | :- |
| [`day.md`](day.md) | Plans her whole day, dresses her, and leaves Heather a note | Once a day, or when asked | Today's plan, outfit, diary and note |
| [`talk.md`](talk.md) | Answers Heather and acts on what was said | Every message | What she remembers, what she wears and does now, the rest of today, the house |
| [`taste.md`](taste.md) | Turns one taste, in words or a picture, into clothes and things to do | When Heather throws something in, or when `talk` hands it over | The moodboard, the closet, new things to do |
| [`house.md`](house.md) | Paints the house from a description | When asked | Colours and wallpaper |

They share one memory: the moodboard, the last three diaries, and the notes `talk` chose to keep. So a taste thrown in today is in tomorrow's plan, and something said at night can come back a week later.

## How one works

1. Heather does something, such as sending a message.
2. `src/mind.js` fills the `{{blanks}}` on that agent's page with what is true right now.
3. Claude reads the page and answers in a fixed form: words, and a short list of things to do.
4. `src/mind.js` checks the answer. Anything the doll can't do or wear is dropped.
5. `src/main.js` does the rest: she walks, changes, remembers.

## Changing one

Edit the text under the line of dashes and the agent changes. Above the line are notes for people. Leave the `{{blanks}}` as they are; `npm test` fails if one can't be filled.

The agents run in the Claude Version. The App has no Claude in it, so there tastes are sorted by simple rules and days come from `days/`.
