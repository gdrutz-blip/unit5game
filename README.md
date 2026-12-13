# Rio's Skate Park: Unit 5 practice games

Practice games for Grade 8 math, Unit 5: Geometry and Measurement (Ontario: E1.1 to E1.4, E2.2, E2.4).
Students help Rio build a new skate park. There is one game for each of the 9 lessons, plus a mid-unit boss and a unit review boss.
It is built the same way as the Unit 4 games (gdrutz-blip/unit4game).

- Plain HTML, CSS and JavaScript. No frameworks, no build step, no backend.
- No logins and no student data. Stars are saved in `localStorage` on the device only.
  The Content-Security-Policy (`connect-src 'none'`) stops the pages from sending anything anywhere.
- Calculator-free, like the unit: every game has a 📐 Toolkit panel instead of a calculator.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Home screen: the park map, one tile per game. A tile gets a star once that game is completed. |
| `rail-rider/` | Lesson 1: Rail Rider. Angles on intersecting and parallel lines (F, Z and C). |
| `deck-builder/` | Lesson 2: Deck Builder. Angles in polygons, regular polygons and exterior angles. |
| `plaza-tiles/` | Lesson 3: Plaza Tiles. Tessellations: do the angles at a point make 360°? |
| `grid-moves/` | Lesson 4: Grid Moves. Translations, reflections and rotations on the grid. |
| `poster-zoom/` | Lesson 5: Poster Zoom. Dilations: (kx, ky), lengths × k, area × k². |
| `halfway-boss/` | Mid-unit · Boss: Halfway Boss. Mixed review of Lessons 1 to 5, with a “Which tool?” question. |
| `blueprint/` | Lesson 6: Blueprint. Scale drawings: real lengths, plan lengths, real area, new scales. |
| `bleacher-views/` | Lesson 7: Bleacher Views. Mat plans and front, side and top views. |
| `square-up/` | Lesson 8: Square Up. The Pythagorean relationship with squares on the sides. |
| `shortcut-run/` | Lesson 9: Shortcut Run. Using the Pythagorean theorem: hypotenuse, legs, diagonals, shortcuts. |
| `grand-opening/` | Unit review · Boss: Grand Opening Boss. All 9 lessons in the order of the test; pick the tool first. |
| `teacher/` | Teacher page: how to use the site, games by lesson and expectation, privacy notes. |
| `assets/js/common.js` | Shared code: name list, answer checking (numbers, points and choices), saved stars, and the round engine (hint after one wrong try, worked solution after two). |
| `assets/js/figures.js` | The diagrams, drawn as SVG with text descriptions: parallel rails, polygons, grids, mat plans, views, right triangles. |
| `assets/js/toolkit.js` | The 📐 Toolkit panel on every game page (closed by default). |
| `assets/js/lessons/l1.js` to `l9.js` | Each lesson's question generators, hints and worked solutions. |
| `assets/js/lessons/boss.js` | The two boss rounds, built from the lesson questions plus “Which tool?” questions. |
| `assets/js/play.js` | Starts the round for the game named on the page. |
| `assets/css/style.css` | All styles. |
| `tests/check-questions.js` | Builds thousands of random questions and checks every answer passes its own checker. |

## Put it online with GitHub Pages

1. Merge the pull request into `main`.
2. In the repo, open **Settings → Pages**. Under **Build and deployment**, pick **Deploy from a branch**, then branch `main` and folder `/ (root)`, and press **Save**.
3. After a few minutes the site is at https://gdrutz-blip.github.io/unit5game/.

The empty `.nojekyll` file tells GitHub Pages to serve the files as they are.

## Check the questions

```bash
node tests/check-questions.js        # 400 random questions per question type
node tests/check-questions.js 2000   # more
```

## Run it on your computer

Run a tiny local server from this folder (opening the file directly will not follow the game links):

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Adding or changing a question

Each lesson file registers `U5.BANK.lN = make(index, nextName)`, which returns question `index` (0 to 5) of the round.
Most questions are a `new U.Q({ ... })` with a prompt, an optional diagram from `U.fig`, the answer fields (`num`, `point` or `choice`), common mistakes with their feedback, a hint and a worked solution. See the comment above `Q` in `common.js`.
Run the test after any change.
