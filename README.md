# AI Heather

AI Heather is a doll version of me who lives in a dollhouse, in real time. Whenever I open the app she is in the middle of her own day: making coffee, cutting a collage, throwing a techno party for one. She isn't very different from me. She's just another me.

![AI Heather's house at sunset](images/house.jpg)

## How she lives

- **On her own clock.** She lives in Paris for now, so the time, the light and the sky outside her windows are Paris's.
- **From my lists.** What I like, what I make, what I do at home and what I would do in my dream home are written in [`heather.js`](heather.js). Her days come from there.
- **In a new outfit every day.** She picks it from the styles I like and says why.
- **In days written by Claude.** Each file in [`days/`](days) is one day: what she does, what she mutters while doing it, what she wears, and the diary she writes at night. On a date without a file, the app puts a day together from the lists.

![AI Heather trying a projection on her studio wall](images/night.jpg)

## Open her

Download this repo and open `index.html`. There is nothing to install or build.

From a web link she can also be kept as an app: open the link in Chrome and choose the install icon in the address bar. After the first visit she works without internet.

## Made with

[three.js](https://threejs.org). Every room, outfit, wallpaper and face is drawn in code, so there are no 3D model files. The fonts are [Galmuri](https://galmuri.quiple.dev) and [Gowun Dodum](https://github.com/yangheeryu/Gowun-Dodum). I build her with Claude.
