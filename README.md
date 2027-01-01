# dreame_heather
cus manifest it til u make it

AI Heather is the me I want to become, as a doll who lives in a dollhouse in real time. Whenever I open the app she is in the middle of her own day: making coffee, cutting a collage, throwing a techno party for one. She is my moodboard, she cheers me on, and she is fun to look in on, like the dollhouse games I grew up playing.

![AI Heather's house at sunset](images/house.jpg)

## How she lives

- **On her own clock.** She lives in Paris for now, so the time, the light and the sky outside her windows are Paris's.
- **From my moodboard.** I throw in a style, a picture or something I want to become, and she wears it, does it or hangs it on her wall. It starts from [`heather.js`](heather.js).
- **In a new outfit every day.** She picks it from the styles I like and says why.
- **With a mind made of four agents.** One plans her day, one talks with me, one turns my tastes into clothes, one paints the house. Each is a page of plain text in [`agents/`](agents).
- **In days written by Claude.** Each file in [`days/`](days) is one day: what she does, what she mutters while doing it, what she wears, the diary she writes at night, and a note for me. On a date without a file, the app puts a day together from the lists.

![AI Heather trying a projection on her studio wall](images/night.jpg)

## Open her

Download this repo and open `index.html`. There is nothing to install or build.

From a web link she can also be kept as an app: open the link in Chrome and choose the install icon in the address bar. After the first visit she works without internet.

## Made with

[three.js](https://threejs.org). Every room, outfit, wallpaper and face is drawn in code, so there are no 3D model files. The fonts are [Galmuri](https://galmuri.quiple.dev) and [Gowun Dodum](https://github.com/yangheeryu/Gowun-Dodum). I build her with Claude.
