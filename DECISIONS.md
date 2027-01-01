# Decisions

## 2027-01-02: She is her own doll

**Context:** Heather wanted the feeling of a big-eyed vintage fashion doll, based on herself.

**Decision:** The doll is an original design, drawn in code with Heather's copper hair, dark eyes, blush and black ribbon.

**Consequences:** No doll brand's face, name or packaging goes in here. The photo she was based on isn't in the repo.

## 2027-01-02: No server and no build step

**Context:** Heather wants to open her from a link, keep her as an app, and go on changing her without learning a toolchain first.

**Decision:** The App is plain files on GitHub Pages, and Chrome can install it. The same folder also opens with a double-click.

**Consequences:** Scripts share names instead of importing each other, so their order in `index.html` matters. Newest files are asked for first, and the saved copy is used only without internet, so a push reaches everyone the next time they open her.

## 2027-01-02: Her days are files

**Context:** The App can't ask Claude by itself. That needs a key, and a key inside a public page can be taken by anyone.

**Decision:** Claude writes Days ahead as files in `days/`. Without a file for the date, or when someone changed the Lists in their browser, the App makes the Day from the Lists.

**Consequences:** Everyone sees the same Day, and the history of the repo is also the history of her life. Talking to her and repainting the house in words work only in the Claude Version.

## 2027-01-02: Her life here is fiction

**Context:** Anyone with the link can read AI Heather's days, and a public repo shows everything behind them, old versions included.

**Decision:** Her days are made up from `heather.js`. They are not a record of Heather's.

**Consequences:** Nothing about Heather's real life, and no photo of her, goes into this repo, its days or its commit messages.

## 2027-01-02: Her mind is text Heather can edit

**Context:** Heather designs how AI Heather thinks and talks, and shouldn't need to read code to do it.

**Decision:** Each agent is one page in `agents/`, in Korean, the language AI Heather speaks. The code fills in the facts and checks the answers.

**Consequences:** A change of voice is an edit to one page. Claude's answers never reach the screen unchecked: what the doll can't do is dropped by a `clean` function with a test.

## 2027-01-02: A taste has to show

**Context:** Typing a style into a list felt like filling in a form.

**Decision:** Throwing in one taste makes one outfit and one or two new things to do, and she runs to the mirror to show it right away. Pictures hang in her bedroom.

**Consequences:** Every taste can be taken back in one tap, together with the clothes it brought. The closet keeps the newest 40.

## 2027-01-02: Any AI can build her

**Context:** Heather wants to work with more than one AI and with her own art programs, and she decides by looking, not by reading code.

**Decision:** GitHub is the workshop. Orders are issues, the rules are one page that every Builder reads (`AGENTS.md`), and work comes back as a pull request with tests and before and after pictures that GitHub makes itself.

**Consequences:** Builders can be swapped, or put on the same Order side by side. Nothing reaches `main` without Heather's merge. Pictures are kept under `refs/pictures/`, outside the branches, so a clone stays small.
