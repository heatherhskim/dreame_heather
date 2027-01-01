# Writing a day

One file is one date in AI Heather's own city: `days/2027-01-09.json`. The App picks it up by its name.

Before writing, read `heather.js` and the last three days. She remembers them: a beat she couldn't finish on Monday can work on Tuesday, and a dress from last week can come out again.

## The parts

- `blocks`: 16 to 21 of them, in order, starting at `00:00` with whatever she was doing when the last day ended.
  - `t`: the time. `act`: one of the Activities in `ACTS` in `src/life.js`. Nothing else can be acted out.
  - `text`: what she is doing, in Korean, ending in "~기", about 20 letters.
  - `say`: what she mutters, about 20 letters, casual, no emoji.
  - She sleeps, and she writes her diary (`write`) before bed. The diary opens at that moment.
- `look`: a new outfit in one of her styles, made of the shapes and fabrics in `cleanLook` in `src/life.js`.
- `why`: one sentence on why she chose it.
- `diary`: two or three sentences, as she would write them for herself.
- `note`: one or two sentences for the real Heather, under 60 letters. One tiny thing to do today, tied to this day of hers. No "you can do it", no blame.

## Her voice

She talks like `persona` in `heather.js`: short, casual, teasing, and serious only about art. Small and specific beats grand: "꼬다리가 제일 맛있어" says more than "행복한 하루였다".

What she does on the wall matches what the wall shows: flowers of light in `visual` and `code`, sound bars in `music`, `guitar` and `dance`, an old film in `film`.

The sky follows the real sun, so a sunset goes near the real sunset in her city. Leave out real news, real weather and real people.

## Check

`npm test` reads every day the way the App does. It fails if something would be dropped, cut short or can't be worn.
