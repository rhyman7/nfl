# Conventions: NFL Matchup Dashboard

Read this before changing anything in this repo, and update it in the same pull request
whenever a convention changes. The sister site, [rhyman7/cfb](https://github.com/rhyman7/cfb),
has its own CONVENTIONS.md; the shared rules below are the same in both files.

- Live site: https://rhyman7.github.io/nfl/ (GitHub Pages, branch `main`, repo root)
- Landing page: https://rhyman7.github.io/ (+EDGE, repo
  [rhyman7/rhyman7.github.io](https://github.com/rhyman7/rhyman7.github.io)), which links to both dashboards
- README.md describes every page and feature in detail; this file is the rules.

## How changes get made

- **Pull requests, merged by Ryan (Dec 18, 2026).** Don't push hand edits straight to `main`:
  `main` is the live site. Open a pull request (one topic per PR), run the checks in "Testing a
  change", and leave it for Ryan to merge: his merge is the approval. Tell him in a line or two
  what it changes, with the PR link, and say so if a check fails. The one exception is a
  scheduled task, which merges its own data-file pull requests under its task file once the
  checks pass. Until Dec 18, 2026 this bullet said "merge it yourself"; in practice Ryan merged,
  and bb-value-board's rule already said so.
- **Branches.** The repo deletes a pull request's branch when it merges (Settings, Nov 3,
  2026). For leftovers, run the **Delete merged branches** Action (`delete-merged-branches.yml`)
  by hand: dry run first (the default), then untick it. It only deletes branches with nothing
  that isn't on `main`, never one with an open pull request.
- **After merging**, confirm the Pages deploy for the merge commit succeeded and load the
  live pages you changed. If something broke, revert right away (a revert PR, merged the same
  way) and tell Ryan.
- **Both dashboards.** Design and feature changes go to both this site and the CFB site
  unless Ryan says otherwise. Open the matching PR in `rhyman7/cfb` too, and don't call
  the change finished until Ryan has merged both (wording fixed Dec 18, 2026, review item B4; it
  said "open and merge").
- **Ask first** if anything is unclear or a change could break the live site.
- **Keep the landing page in step.** If the look or the page names change, check that
  rhyman7.github.io still matches (same graphite palette, Archivo, same page names and order).
- **Out of scope here:** prediction and betting-model work belongs in rhyman7/fb-value-board (football) and
  rhyman7/bb-value-board (basketball); one claude.ai Project, "CFB/NFL Model", covers every repo.
  Not in this repo.
- **What does commit straight to `main`** (automated, not hand edits): the weekly data
  update (`data/` and `UPDATE_LOG.md`), the **Build matchup PDFs** Action (`pdf/`), the **Fetch player props**
  Action (`data/props.json`), the **Fetch injuries** Action (`data/injuries.json`) and the **Fetch officials**
  Action (`data/officials.json`). Everything else goes through a PR.
- **Task merges are pre-approved (scheduled tasks only, Dec 18, 2026).** `.claude/settings.json` lets a
  scheduled task merge its own data-file PRs (`gh api -X PUT repos/rhyman7/nfl/pulls/<n>/merge`)
  without stopping to ask. A chat session does not use it: Ryan merges those. The checks above still decide whether a PR is merged. Keep it in
  step with the same file in `rhyman7/cfb` and `rhyman7/fb-value-board`.
- **Page not found (`404.html`, second review F48, Dec 30, 2026; Ryan's OK).** A copy of the home repo's `404.html` (rhyman7/rhyman7.github.io), word for word. GitHub Pages serves a project site's own copy for a wrong address under this site, and GitHub's plain page without one. Every path in it starts at the site root. Change the home repo's file first, then copy it to nfl, cfb, nba, cbb, fb-value-board, bb-value-board and prop-ladder (`docs/404.html` there). The smoke test loads it.

## Site structure

- Static site, no build step for the pages. Plain HTML, CSS and JavaScript; no framework,
  no bundler. Every page fetches `data/data.json` in the browser.
- Pages and their scripts:

  | Page | File | Page script | `data-page` |
  |---|---|---|---|
  | This Week's Matchups | `index.html` | `matchups.js` | `week` |
  | How to Read Matchups | `how-to-read.html` | `how-to-read.js` | `learn` |
  | EPA | `epa.html` | `epa.js` | `epa` |
  | EPA Explained | `epa-explained.html` | (inline script) | `epaexplained` |
  | Weekly Edges | `edges.html` | `edges.js` | `edges` |
  | Ratings Explained | `ratings.html` | (inline script) | `ratings` |
  | Matchup (one game) | `matchup.html?game=<nflverse id>` | `matchup.js` | `matchup` |
  | Print all | `print.html` | `print.js` | `printall` |

- Shared by every page: `style.css`, `teamcolors.js`, `common.js` (data loading, lines,
  forecast, game header, Head to Head, team cards, game logs, search, week strip) and
  `live.js` (ESPN live scores and current lines). `weather.js` loads on the
  pages that show a forecast. Put shared logic in `common.js`, not in a page script.
- Load order at the bottom of each page: `teamcolors.js`, `common.js`, `live.js`,
  `weather.js` (if used), then the page script.
- Each page has `<body data-page="…">`; scripts branch on it.
- Escape anything from data before putting it in HTML (`escapeHtml()` in `common.js`).
- Wrap `localStorage` reads and writes in try/catch; the page has to work without it.
- Live scores, current lines (ESPN) and forecasts (Open-Meteo) are fetched in the viewer's
  browser. If either service fails, the page leaves that part out or shows a short note and
  falls back to the weekly data. Never let a failed fetch break a page.

## Nav and page names

- **The menu is the site bar's** (rhyman7.github.io's `site-bar.js`; since Nov 28, 2026 its
  sections are Matchups, Value Boards, Picks, Results, Learn). This site's pages sit under
  **Matchups** (This week | EPA | Weekly edges) and **Learn** (How to read matchups |
  EPA explained | Ratings explained). The links in each page's own top bar are only the fallback
  for when the site bar can't load; they keep the older order (This Week's Matchups | How to Read
  Matchups | EPA | EPA Explained | Weekly Edges | Ratings Explained).
- **Compare Any Two Teams was removed (Nov 29, 2026, Ryan's call).** `compare.html` and its
  script `app.js` are gone, along with every link to them; don't add it back. The site bar's
  Matchups row no longer has Compare. `phonematchup.js` still has its Compare branch (no `#edges`
  on the page) and `style.css` its `body.m-compare` rules; nothing uses them now.
- Each link has a full and a short label (`nav-full` / `nav-short`); the short ones show when
  the bar is narrow. The current page's link gets `class="active"`.
- **Site bar (Nov 20, 2026).** Every page loads +EDGE's site bar as the first
  thing in `<body>`: `<script src="/site-bar.js"></script>`. The script lives in
  rhyman7/rhyman7.github.io and writes the strip that links the hub, both matchup dashboards,
  both value boards, Parlays and the Weekly Review (Basketball as a side link). Change the bar
  there, not here; a new page gets the same line. It is hidden in print, and a page opened from
  disk or a local server simply has no bar.
  It replaced the top bar's own link to the other dashboard (`league-link`), whose CSS is still in
  `style.css` unused.
- The CFB site uses the same order and labels. Change both together.
- **The one-site bar (Nov 25, 2026).** Every page now loads the site bar as
  `<script src="/site-bar.js" data-shell="2"></script>`. Its second row carries this site's page
  links (in the order above, with a College / NFL switch), so the links in this site's own top bar
  are hidden once the shared bar is on the page (`html.wgb-shell-on`, last block of `style.css`).
  On a page not yet on the shared frame (see "The shared page frame") the site name, the week
  strip and the player search stay in the top bar. **The links stay in
  each page's markup** as the fallback when the shared bar can't load, and `class="active"` is
  still set on them. A new or renamed page is added here and to `SECTIONS` in rhyman7.github.io's
  `site-bar.js`. On a phone the shared bar's menu replaces this bar's menu button, except on This
  Week's Matchups, where the button stays as the way to the packets, with a print icon.
- **Phone top bar (Nov 25, 2026).** At 760px and under the page links fold into a menu button
  and the player search opens from a search button; the week strip stays on screen.
  `phonebar.js` builds the two buttons and is loaded on every page with a top bar, right after
  `</header>` (it does not need `common.js`); a new page gets the same line. The links are
  hidden only once it has run (`.has-phone-bar` on the top bar), so a page where it fails keeps
  its links. The menu always shows the full labels.

## This Week's Matchups filters

- Same spot as CFB, left of the packet buttons: **Find a team** (`#teamSearch`, matches a
  name or an exact abbreviation) and the **Conferences** dropdown (`#confFilter`): Conferences
  (every game), then AFC, AFC East, AFC South, AFC North, AFC West, NFC and its four divisions
  in the same order. A game shows when either team matches. Divisions are the `DIVISIONS` map
  in `matchups.js` (by `abbr`); update it if a team's abbreviation changes.

## Weather watch (Jan 1, 2027)

Ryan's call. A panel (`#weatherWatch`, `weather-watch.js`) under the controls row on This Week's Matchups listing the games with wind or
rain in the forecast, each row opening its matchup:

- **Wind:** 10+ mph at the hour nearest kickoff, as the value boards count wind, strongest first, with
  gusts; 15+ mph in amber. The number is rounded first, so it agrees with the game's card.
- **Rain or snow:** a 50%+ chance in any hour from kickoff through three hours later (Ryan's cutoff),
  or 2+ mm of rain or any snow over those four hours (the value board's wet game). It shows the highest
  hourly chance, so it can be above the card's, which is the kickoff hour's.
- Every outdoor game on the page that hasn't started, whatever the filters.
- Six rows a column, then "Show N more". No games to come: no panel. Nothing found, or no forecast: it says so.
- **Information only:** it never feeds the model, a pick or a stake. Screen only, never printed.
- `weather-watch.js` is the same file in rhyman7/nfl, rhyman7/cfb and rhyman7.github.io: change all
  three together. `weather.js` asks Open-Meteo for the extra fields in the call it already makes.

## Game order: finished games last (Dec 20, 2026)

- This Week's Matchups shows live games first ("Live now"), then the games still to play by
  kickoff, then a **Final** group with every finished game (by kickoff). A game is finished when
  ESPN's live feed says so (`state === "post"`) or the data file has its final score. It moves
  down as soon as the live feed marks it over. When every game shown is over (a past week), there
  is no Final group and the week keeps its day and time groups. The +EDGE cards and the printed
  rows use the same order. Ryan's call, Dec 20, 2026. Same rule on the CFB site (its Playoff tab
  too) and on both basketball sites: change all four together.

## The shared page frame (Nov 28, 2026)

Step 3 of the one-page-frame plan (CFB/NFL Model project doc `claude/plan-one-page-frame-2026-11-28.md`).
The rules and the styles are rhyman7.github.io's `DESIGN.md` and `/site.css`; read `DESIGN.md`
before changing a page's layout. **Every page is on the frame** (Nov 28, 2026: This Week's
Matchups and the matchup page first, then EPA, Weekly edges, How to read matchups, EPA
explained and Ratings explained). `print.html` is not: it is only the PDFs' source.

- **Markup of a page on the frame:** `<body data-frame="1">`; `<link rel="stylesheet"
  href="/site.css?v=…">` right after `style.css` (the site bar would add it anyway; the link stops
  the title showing unstyled for a moment, and its `?v=` is the one in `site-bar.js`);
  `<main id="app" class="wgb-page">`; first the title block (`wgb-title`: `wgb-eyebrow`
  "Stats · NFL" (Learn pages: "Learn · NFL"; Dec 12, 2026, the two-part site), the page's `h1.wgb-h1` such as "NFL matchups, Week 12", one sentence in `wgb-lede`; no "New here?"
  link, since the bar's Learn tab holds How to read matchups (Ryan's call, Dec 12, 2026)); then **one controls row**,
  `<div id="pageControls" class="wgb-controls page-controls no-print">`, holding everything that
  used to sit in the top bar's third row or beside the title.
- **No header row of its own on screen.** The page keeps its `<header class="topbar">` in the
  markup, hidden on screen once the site bar is on the page
  (`html.wgb-shell-on body[data-frame] .topbar`). **It still prints exactly as before**, so the
  packets, the two-page matchup print and the PDFs are unchanged. Don't remove it.
- **Week picker and player search** are built into `#pageControls` by `common.js`
  (`initWeekPicker()`, `initPlayerSearch()`) whenever the page has that row; a page without it
  gets the old week strip and search in its top bar. On a computer the week picker is a stepper
  (previous week, a list of every week, next week: `.weekpick`); on a phone it is the week strip
  Ryan approved on Nov 25 (`.weeknav`), now under the title. The search goes just before the row's
  `wgb-spacer`, so a page's buttons stay on the right.
- **On a phone** `phonebar.js` (`initPhoneControls()`) puts the search button, and on This Week's
  Matchups the print button for the packets, in the same row. On these pages `phonebar.js` is
  loaded **after `</main>`** (the row has to exist when it runs), not after `</header>`.
- **Titles:** sentence case, naming the page: "NFL matchups, Week 12"; a matchup is named by its teams and week.
  The matchup page's own "Week N" line above the header is hidden on screen (the title has it) and
  still prints. The matchup page's title block is `no-print`.
- **The site's own text size and line height are kept** inside the frame
  (`main.wgb-page { font-size: inherit; line-height: inherit }`), on screen and on paper.
- The frame's rules are the block "The shared page frame" at the end of `style.css`, identical
  on both sites. Buttons keep the `print-btn` class (the packets and print code look for it) and
  are sized to the design guide's 40px (44px on a phone) inside the row.
- **What goes in each page's controls row.** EPA: week picker, search, the status text, Print all
  and Download PDF (the row is also `.matchup-bar`). Weekly edges: its filters where it has them,
  week picker, search.
  How to read matchups: the game list, Pick another game, Open this matchup, week picker, search.
  EPA explained and Ratings explained have no row (they never had the week strip or the search).
  A `<span class="week-slot"></span>` in the row says where the week picker goes; without one it
  goes after the back link, or first.
- **Titles on the other pages:** "NFL EPA, Week N" and "NFL weekly edges, Week N" (set by the page
  script), "How to read matchups", "EPA explained", "Ratings
  explained". The explainers' title block took the article's heading and opening paragraph, and
  the article sits in the reading width (760px), left aligned.
- **EPA page:** the old "EPA" heading and paragraph in `.ep-intro` are hidden on screen (the title
  block says it) and **still print**. The title block on EPA is `no-print`, so Print all and the EPA PDF are
  unchanged.
- **Checks for a frame change:** before and after screenshots at 1280px and 390px; the printed
  matchup, `print.html` and the EPA print compared page by page against `main` (they must be
  identical); the phone week strip and matchup tabs; the smoke test (`smoke.json` looks for the
  title and the controls on every page).

## Look

- Graphite dark theme. Colors are CSS custom properties on `:root` in `style.css`
  (`--bg`, `--panel`, `--text`, …); use them rather than new hex values.
- Type is Archivo from Google Fonts, falling back to Helvetica Neue / Arial.
- Team colors carry the color. `TEAM_COLORS[abbr] = [primary, secondary]` in
  `teamcolors.js`; `teamColors()` / `teamVars()` derive the readable versions and set
  `--tc`, `--tc-on`, `--tc-on2`, `--tc-on2s`, `--tc-ink`, `--tc-inkp` on the team's element.
- **Team-color blocks** (the matchup header scorebug, the team stats header, the week
  board's abbreviation blocks) are the primary color lettered in the team's **secondary**
  color (`--tc-on2` for the big lettering, `--tc-on2s` for the small lines), **never black**.
  Don't swap in `--tc-on` or a fixed color. `tcLetter()` in `teamcolors.js` decides it:
  the listed secondary when it reads (3:1 for big lettering, 4.5:1 for small lines and
  grays); a lighter secondary that falls short moves lighter in the same hue; a black
  secondary, or one darker than the block that can't be read on it, becomes **white**.
  **Exceptions (Ryan's call, Nov 28, 2026):** a team whose lettering still measures under 3 to 1
  on its block is listed in `TC_EXCEPT` in `teamcolors.js` as `[block, lettering]`: the pair
  swapped where the secondary is the dark one (a gold block whose black secondary left white
  letters becomes a black block with gold letters), otherwise the block a shade darker in its own
  hue under white letters. Never black lettering. The exceptions are **for the screen**: on paper
  a team keeps its listed pair (`--tcp…` from `teamVars()` and the last print rule in
  `style.css`), so printed pages did not change. Measure a new team's pair before adding it;
  DESIGN.md in rhyman7.github.io has the rule.
- Team color as text, bars and dials on the dark page uses `--tc-ink`; in print, `--tc-inkp`.
- Pages must work from phone width up: nothing cut off or overlapping, wide tables scroll
  sideways inside their container.
- **Phone layout (Nov 25, 2026).** Phone-only rules live in the last block of `style.css`,
  `@media screen and (max-width: 760px)`. They must not change the desktop or printed page:
  compare both before and after (see "Testing a change"). On This Week's Matchups each game is
  a card (team blocks and names, Spread and Total labelled on the right, implied score and
  venue below), and Print packets / Save packets start from the print button; the two buttons come back
  on the page while games are being picked. The matchup page's phone layout is under "Matchup page".
- **Favicon:** the +E mark from the +EDGE logo as `favicon.ico` and `favicon-192.png` (browser tabs), and the full +EDGE tile as `apple-touch-icon.png` (the phone home-screen icon), all at the repo root. Ryan's call, Nov 28, 2026; they replaced the RH monogram. The drawings they are rendered from are in rhyman7.github.io `img/` (`edge-icon.svg`, `edge-app-icon*.svg`); redraw from those, never by enlarging a PNG. These are (the same three files in rhyman7/nfl, rhyman7/cfb, rhyman7.github.io and rhyman7/fb-value-board). Every page links all three in `<head>`, right after the viewport meta; a new page gets the same three lines.

## Other pages on a phone (Nov 25, 2026; 760px and under)

- **Wide tables as cards.** Weekly Edges' Game board and prop tables and EPA's "EPA line vs.
  the market" table show one card per row (`table.m-cards`). `phonebar.js` labels each cell
  from the table's header, so a new column is labelled automatically; the first column is the
  card's title. To give another table the same treatment, add its selector to `CARD_TABLES` in
  `phonebar.js`. More than 20 rows: the first 12 show, then a "Show all N" button.
- **EPA's all-teams table on a phone (Nov 26, 2026).** `#epaLeague` is in `CARD_TABLES`: one card
  per team, rank and team on the first line, the nine numbers under it. Its column headings
  stay as a strip of sort buttons. The rules are the last block of `style.css`.
- **Narrow phones (380px and under).** The matchup tabs' labels shrink a step so "Head to head"
  stays inside its tab.
- **Weekly Edges' prop tables** show one at a time, picked from chips built from each table's
  heading. **EPA's Head to head** shows one panel at a time with a switch.
- Phone-only; desktop and print must stay pixel-identical (see "Testing a change"). A very long
  page (EPA in print) has to be compared screen by screen, because a full-page capture shrinks
  the window to 1px and trips the phone code.

## Matchup page

- **A side the value board flags is a bet only when it has a stake (Jan 2, 2027; Outstanding tracker L21, mockup approved
  by Ryan).** The board's feed lists every flagged side with its `stake` and `held`. `boardBetWord()` in `common.js` gives the
  word, and the week list, the game header, the Overview panel and the +EDGE prices verdict all use it: "Bet sheet" (highlighted)
  with a stake; "Tracked, no stake" when a release rule holds it; "Model lean, no stake" for the model's opinion alone; "Flagged on
  the board" on a feed built before those fields. Never call a $0 side a bet or highlight it. On the +EDGE prices cards EV per $1 is
  the board's record-adjusted value (`ev_rec`), with the model's own number under it as "Model claims". The NFL and CFB sites
  change together.
- **Stat radars (Dec 17, 2026; Master tracker M40, mockup approved by Ryan).** `radar.js` (the
  same file on the NFL and CFB sites; every data difference is picked by which field exists, never
  by a site flag) draws `<section id="eg-radar">` in the +EDGE look, between Matchup and Players,
  with a **Radars** jump chip (`EG_SECTIONS` and `initEdgeGame()` in `edge.js`). Two cards, each
  Radar or Table:
  - **Matchup:** one team's offense (switch) against the other's defense, Passing or Rushing, as
    percentile ranks among every team in `DATA.teams` (100 = 1st; a defense ranked by what it allows,
    so higher is better; sack rate flipped for the offense). Spokes: `RADAR_SETS`.
  - **Player:** a pick list of both teams' top QB, two backs, three WRs and a TE; per-game
    percentiles among the same position in every team's Passing, Rushing or Receiving table
    (`RADAR_PLAYER`; interceptions flipped). The radar needs 3+ games in his game log
    (`RADAR_MIN_GAMES`), otherwise the table only. Percentile tags: 75+, 26-74, 25 and under.
  - The tap text takes the series in the order they are drawn: the defense is 0, the offense 1 (it had them swapped
    until Jan 2, 2027, Outstanding tracker L21).
  - Screen only (`no-print` wrap and a print rule in `edge.css`): printed matchups, packets and PDFs
    are unchanged. Display only: it reads `data.json`, no model or betting logic. A failure hides
    the section and never breaks the page.

- **Game breakdown (Nov 28, 2026).** `breakdown.js` and `breakdown.css` build the plain-English
  breakdown in `<section id="breakdown">`, above Head to Head (the first tab, **Breakdown**, on a
  phone, where the page now opens; the plain-English read and the line panel start open and the
  other panels fold to a row showing their headline). Eight panels, each a `<details data-bk>`:
  the game in plain English (only what stands out; a quarterback change goes first), ratings line
  vs the market (the EPA page's projection from `data/epa.json`, win chance from the spread, the
  value board's line), where the game is decided ("expected" = the offense's number + what the
  defense allows − the average, edge in standard deviations), luck check (record against the
  Pythagorean record, one-score games, turnover margin from `epa.json`, fumbles recovered, red
  zone TD %), recent form (game rating = margin + opponent SRS with home field taken out; season,
  last 5, last 3), schedule spot, season series, model and injuries. Rules:
  - **Both files are identical on the NFL and CFB sites except the `LG` block at the top of
    `breakdown.js`** (thresholds and the few places the two sites' data differ). Change both sites
    together.
  - **Screen only.** The section is `no-print`: printed matchups, packets and PDFs don't have it.
  - **Display only.** It reads `data.json`, `epa.json`, the value board's feed and the injury tags
    already on the page. No model or betting logic lives here.
  - It draws when the page does and again when the line, the EPA file, the board's feed or the
    injury tags arrive (`drawBreakdown()` redraws only when its output changes). A failure in it
    never breaks the page: the section just stays hidden.
  - A panel or row is left out when its numbers are missing (no `epa.json`, a team outside the
    data); the Fumbles recovered column shows once the data has `situ.fum`.
  - Every panel's note says how much weight it deserves, and nothing here is presented as a
    pick. How to Read Matchups has a "Game breakdown" section (`#breakdown`) explaining each
    panel; keep the two in step.
  - On a phone the luck and form tables show one block per team, each number labelled from its
    cell's `data-label`; a new column needs that attribute.
- **Fumbles recovered (`situ.fum`, Nov 28, 2026).** `scripts/situational.py` writes
  `situ.fum = {n, rec}` per team: `n` is every fumble on a run or pass play in the team's games,
  by either side, and `rec` is how many the team came away with (its own fumbles it kept plus
  the opponent's it took). Across all teams `rec` is half of `n`.

- **On a phone, added Nov 25, 2026 (later the same day).** A **Box score** tab appears first in
  the row, and the page opens on it, once the page is showing a box score (`live.js` un-hides
  `#boxscore` when the game is on or over); Trends keeps pace and betting trends. A player's
  game log shows the line tool first, then one block per game: week, opponent, result and the
  chosen stat against the line on the first row, every other number labelled under it.
  `phonebar.js` labels the log's cells when it opens, from the log's own two header rows, so a
  new log column is labelled automatically; the first three columns must stay Wk, Opp, Result
  and the last the prop cell.

- **On a phone (Nov 25, 2026; 760px and under).** The header puts the two team blocks side by
  side with the line in one strip under them. The rest of the page sits behind four tabs:
  **Head to head** (one offense-vs-defense panel at a time, with a switch), **Players** (one
  team; Passing, Rushing or Receiving), **Team stats** (one team: ratings, dials, usage,
  defense vs position) and **Trends** (box score, pace and tendency, betting trends). Print
  matchup, Download PDF and the packet buttons fold behind one button in the page's top row.
  `phonematchup.js` (the same file on both sites) does it: `matchup.js` calls `initPhoneMatchup()`
  after drawing this week's matchup; it builds the controls only at phone width, tags the
  sections the page already drew and sets `data-mtab` / `data-mside` / `data-mteam` on
  `<body>`; the last block of `style.css` shows one tab's sections. Nothing is re-rendered,
  so a new section added to the page must be given a tab in that CSS block or it shows on
  every tab. The sections are hidden only once the script has run (`body.m-phone-tabs`). A
  past or later week's game page has no tabs. On the Players tab each table row shows as a card (the script labels
  every cell from the table's own header, so a new column gets its label automatically; the
  first two columns must stay player, then yards per game) under a note of what the other
  team's defense allows to that position, read from the other team's card. On Team stats each
  dial shows as its number with a rank bar, and the Usage table drops its Pos column so it
  fits. A player's game log fills the screen. Plan and status: CFB/NFL Model project doc
  `claude/plan-phone-layout-matchups-2026-11-25.md`.

- Game header is a scorebug: each team's name on its block, the current line between them.
- **Info bar under the header:** kickoff, venue, then one slot (`heroWxText()` in `common.js`):
  - indoor games show only the roof, `Dome` (or `Roof closed` for a closed retractable roof);
  - outdoor games show the kickoff forecast itself (conditions, temperature, rain chance,
    wind), with **no "Forecast" label**.
- Head to Head's **Finishing drives** group (Nov 23, 2026): **RZ trips / G**, Red zone TD %, **Pts / RZ trip**, 3rd down %
  (`rzTripsG`, `rzTd`, `rzPts`, `third` in `situ.off` / `situ.def`, from `scripts/situational.py`). A red zone trip is a
  drive that ran a play inside the 20; trips are per game played (defense: trips allowed, fewer is better) and points
  are 7 for a touchdown and 3 for a field goal, missed kicks and everything else 0. Labels stay short
  enough for one line in the 104px label column. The CFB site has the same four rows. Each row
  is hidden until every team has the number. In print, Head to Head is sized (`.m-edges` zoom 0.62, 1px row padding)
  so the first page still holds it with these rows; recheck the two-page count if a row is added.
- Head to Head has a **Pass Yds / Comp** row under Pass Yds / G (`passYdsComp` on `offense` and `defense`: season passing yards before sacks ÷ completions, 2 decimals; hidden until every team has it).
- Head to Head (matchup page and the EPA page's Head to head): league rank bars. The **Edge**
  column names the side with the **better league rank** on every row and says **Even only when
  the two ranks are tied**. The bar turns team color only for a big edge: that side is also at
  least 1 league standard deviation better (`EDGE_SD` in `common.js`). How to read and EPA
  Explained describe the same rule; keep them in step. Same rule on the CFB site.
- Betting trends and the live box score are screen-only (left out of print).
- **Defense dial popups.** On every team card, the Defense **Pass Yds/G** and **Rush Yds/G**
  dials open a popup of this season's games (hover on a computer, tap on a phone, Enter from
  the keyboard). Passing: week, opponent, each quarterback faced with C/Att and yards, and the
  team total. Rushing: week, opponent, rushing yards allowed and the top running back;
  hovering or tapping a game opens a second popup with every running back, then the other
  rushers, so the lines add up to the game's total. Data: `allowed` on each game in
  each team's `games` (`team_game_list()` in the build). The game totals must stay the same numbers the
  dials average; change both together. Popups are screen-only (`no-print`).
- **Defense vs position popups.** The four blocks under each team card (**Defense vs RB**,
  **vs receiving RB**, **vs TE**, **vs WR**) open the same kind of popup as the Defense dials
  (hover, tap or Enter): one row per completed game with week, opponent, carries or catches,
  yards, TDs and the top player at that position; hovering or tapping a game opens a second
  popup with every player at the position. Code: `DP_POS`, `dpPosHtml()` and
  `dpPosPlayersHtml()` in `common.js`, sharing `setupDefensePops()` with the dials. Data:
  `allowed.rushers` (`td`) and `allowed.receivers` (`n, pos, yds, rec, td`) on each game, where
  `g` ("RB", "TE", "WR") marks the group a line counts toward. The build sets `g` from the same
  positions it uses for `defVsPosition`, so the popup's per-game lines must keep adding up to
  the block's yds/G and TD/G; change both together. Screen-only (`no-print`).
- **Passing table columns:** Player, Yds/G, TD, Int, Cmp/G, **Pass Yds / Comp** (season passing yards
  per completion, the row's `ypc`; `withAvgC()` works it out for data built without it).
- **Rnk column in the player hover popup** (Nov 23, 2026): right of Opp, the opponent's league rank against the
  player's position **coming into that week** (yds/G allowed in its games before that week), never its rank now.
  Receiving popups: WR = vs WR, TE = vs TE, RB/FB = vs receiving RB; rushing popups: RB/FB = vs RB. Passing
  popups: the opponent's pass defense rank (pass yds/G allowed, `allowed.pass`, the Pass Yds/G dial's rank). Other
  positions have no column. A dash = no games yet. Code: `logRankKind()` and `rankInto()` in
  `common.js`, worked out in the browser from the same `allowed` lines and ranking rule as `defVsPosition`, so with
  every game counted it equals the blocks' ranks; change both together. Same column on the CFB site.
- **Long column in the player hover popup** (Nov 28, 2026): the last stat column (before FPts) is the longest
  play that game: **longest reception** in WR and TE receiving popups, **longest rush** in RB and FB rushing popups.
  Hover popup only; the click-through full game log and the other positions' popups don't have it. Data: `recLng`
  and `rLng` on each `gameLogs` entry, from play-by-play in `build_from_nflverse.py` (the most yards on one
  completed catch or one carry that game; two-point tries and penalty-erased plays don't count; with one catch or
  carry it is that game's yards). A long of 0 is left out of the file like other zeros. Code: `popupLongCol()` in
  `common.js`; data built before the field existed shows a dash. Same column on the CFB site.
- **This week's row in the player hover popup** (Nov 23, 2026): the popup's last row is the current week's game:
  week, opponent, that defense's Rnk coming into this week (the same number its Defense block shows now, bold) and
  "This week" across the stat columns. Left out on a bye, when the popup has no Rnk column, and once the game is in
  the player's log. Code: `nextGameOf()` and `nextRowHtml()`. Same row on the CFB site.
- **Position tags:** in the Rushing and Receiving tables each player's name is followed by his
  position (`posTag()`, class `pt-pos`, small and gray, from the row's `pos`). Passing has none
  (every row is a QB).
- **Players who have left a team** (Nov 19, 2026): once a player has played for another team (a trade, or a
  release and signing), `build_from_nflverse.py` leaves him out of his old team's Passing, Rushing and
  Receiving tables and its usage tables (`gone`, also passed to `situational.build`). Team totals, shares'
  denominators, game logs and each game's top-player lines still count what he did there. A player cut
  and not yet signed elsewhere still shows until he plays for someone else.
- **A starter new to the team** (Nov 16, 2026): when the header's QB (`heroQb()`) has no row in his
  team's Passing table (a mid-season trade or signing), `newQbRows()` finds his rows in another
  team's Passing and Rushing tables and puts them first, tagged "with ARI" (`r.from`, class
  `pt-from`; season stats with his old team). Matchup page and print only.
  Same on the CFB site, using the header's `qb`.

## Printing and PDFs

- **Kickoff forecast in the PDFs** (Nov 16, 2026): outdoor games show the kickoff-hour forecast
  (Open-Meteo, same wording as the site: "Partly cloudy, 45° at kickoff, 15% chance of rain, wind 11 mph")
  in the Weekly Matchup Report's game header (under the venue; `kickoff_wx()` in the shared
  `build_report.py`, fetched at build time, coordinates from `lat`/`lon`) and in the printed matchup's info bar
  (`print.html` loads `weather.js`; `print.js` waits up to 8 seconds for `startWeather()`, which now returns a
  promise). Best-effort: a failed lookup leaves the forecast out, never fails the build. Every browser lookup
  in `weather.js` goes through `wxFetch()`, which gives up after 6 seconds, so a slow service can't stall
  the build's wait for the network to go quiet.
- Anything screen-only gets `class="no-print"`; print rules live in `@media print` blocks in
  `style.css`.
- A matchup prints on **two landscape pages** (header, Head to Head and pace; then both team
  cards with usage). `print.html` is every game this week, two pages each (`?game=<id>` /
  `?games=<ids>` for some). **It has no button anymore, but don't remove it**: the Build
  matchup PDFs Action renders it into `pdf/matchups.pdf`, the packets' "Printed matchup".
- The **EPA page's quarterback line is this week's starter**, not the team's dropbacks leader
  (Nov 25, 2026): `SITE.qb` in `epa.js` takes the header's quarterback (`heroQb`: the books'
  props, then the value board's feed, then nflverse) and looks him up in the team's `qbs` list in
  `data/epa.json` (every passer, written by `scripts/epa_ratings.py`). Under 100 dropbacks the
  count is shown; a starter with none reads "no dropbacks this season". The CFB build writes the
  starter into its `data/epa.json` itself, so the CFB `SITE` has no `qb`.
- The **EPA page always has both "Print all" and "Download PDF"** buttons (`epaPrintBtn`,
  `epaPdfBtn`). Print all is every game (one landscape page each), then the board and the
  ratings; Download PDF is `pdf/epa.pdf`.
- Each matchup page also has Download PDF. This Week's Matchups has only the packet buttons.
- PDFs are built by `scripts/build_pdfs.py` (headless Chromium via Playwright; the page runs in
  `America/New_York` with locale en-US, since GitHub's runners are on UTC, so kickoff times print in ET) in the
  **Build matchup PDFs** Action, which runs when the data, the print layout or the EPA page
  change. `pdf/manifest.json` says which week the PDFs are for; the Download PDF links only
  show when it matches the week on the page. Don't hand-edit anything in `pdf/`. The build serves the
  workflow's `_value-board` checkout at `/fb-value-board/` so the pages see the board's feed (the
  header QB, the board panel) as they do on the site. The same
  Action also builds the game packets below, and runs daily after the NFL value board updates.
- **Bowl and playoff reports are separate (Ryan, Dec 18, 2026).** The college postseason (week 20)
  is two Weekly Matchup Reports, like the site's two tabs: **Bowls** and **Playoff**. Each holds only
  its own games and only its own teams' players, in the game pages and in Best Overall Matchups,
  Likeliest TD Scorers and Highest Floors; nothing is shared. A Playoff game joins once both teams
  are set. Playoff reports (the college Playoff report and the NFL's Wild Card to Super Bowl weeks)
  **leave out the season-record pages** (Best Overall record, Best Overall on the ladder, Touchdown
  tracker), which list every team's past picks; the Bowls report and regular-season reports keep
  them. Stats stay regular season only. Code: `PARTS`, `part_games()`, `report_parts()` and
  `is_playoff()` in `scripts/build_report.py`. `build_packets.py` writes the first report with games
  as `pdf/report.pdf` and the second as `pdf/report-playoff.pdf`, and `packets.json` lists them
  under `sets` (title, report file, `slate` pages) with each game's `set`; `packets.js` takes a
  game's report page and the whole-week pages from its own set, so a packet printed from the Playoff
  tab holds only Playoff pages. Other weeks have one report and no `sets`. Tested in
  `tests/test_report_parts.py` (the same file in rhyman7/nfl and rhyman7/cfb).
- **Game packets** (`packets.js`, `scripts/build_report.py`, `scripts/build_packets.py`,
  `scripts/report.css`, `vendor/pdf-lib.min.js`). For every game, four parts back to back:
  the Weekly Matchup Report page, the printed matchup, the EPA matchup page and the value
  board's matchup. Each matchup page has **Print packet / Save packet** (that game's four parts).
  When the week has no unplayed games, `build_packets.py` logs it and exits cleanly, leaving the
  last packets as they are (Dec 14, 2026; same guard as the cfb repo, added after the college
  build failed on its empty post-Army–Navy slate).
- This Week's Matchups has only **Print packets / Save packets** (no Print all, Download PDF or
  report buttons). Pressing one puts a checkbox to the left of every game that has a packet
  (all unticked), **Select all** above the list (it ticks the games the filters show) and a
  **Print / Save** button at the bottom left, under the checkboxes. Ticks survive filtering
  and live redraws. That button opens a dialog listing eight reports, all unticked: the four
  per-game parts, then the report's four whole-week pages, **Best Overall Matchups**,
  **Likeliest TD Scorers** ("Most Likely to Score a TD" in the report, with the TD tracker after it),
  **Highest Floors** (Nov 7, 2026) and **Coming Off a Bye** (Nov 13, 2026), added once at the end.
  **Print / Save** builds the ticked reports for the ticked games; **Print All / Save All**
  builds all eight (leaving out any whole-week page that isn't in the week's files).
  `build_packets.py` records those pages in `packets.json` under `slate` (`best`, `td`, `floors`,
  `bye`), finding each by its heading; until a build has written one, its row is disabled.
  `build_packets.py` writes `pdf/report.pdf`, `pdf/matchups.pdf`, `pdf/value-board.pdf` and
  `pdf/packets.json` (which pages of each file belong to each game); `packets.js` assembles the
  packet in the browser with pdf-lib, so each week's pages are stored once. The buttons only
  show when `packets.json` is for the week on the page. A part with no page for a game is left
  out of that packet and listed under `missing`.
- **Highest Floors** (two pages after the TD tracker, Nov 7, 2026): the 15 highest every-game floors
  at each position among the week's games, read from the value board's `players[].floor` in
  `docs/data.json` / `docs/cfb/data.json` (a checkout next to this repo, as for the feed): QB
  passing, QB rushing, RB rushing, RB rushing + receiving, WR receiving, TE receiving, each with
  player, team, floor and games. Quarterbacks are each team's projected starter (most projected
  pass attempts); players the board has ruled out are left out. Without the board's floors for
  the week the pages are skipped and the packet row stays disabled.
- **Coming Off a Bye** (the report's last page, after Highest Floors; Nov 13, 2026): one landscape
  page on teams playing their first game after a bye week. Cards for this week's post-bye teams
  (line, the opponent's rest, and the record since 2002 of post-bye teams in the same spot:
  favorite/underdog × home/road), a records table (straight up and against the spread, with
  winning percentage) for this season, the last 10 seasons and since 2002, split by opponent also
  off a bye, favorite/underdog and home/road, and this season's post-bye games with line, score and
  cover. Data: `byeTrends` in `data.json`, written by the data build from `games.csv`
  (`scripts/bye_trends.py`: regular season only, nflverse closing lines, "off a bye" = the team's
  previous game was two or more weeks earlier). The page is left out (and the packet row disabled)
  when no team is coming off a bye or `byeTrends` isn't for this week. **NFL only**: Ryan
  decided on Nov 13, 2026 to leave it off the CFB report. The CFB data has no `byeTrends`, so the
  shared `build_report.py` skips the page there, and `packets.js` hides the dialog row on any
  site whose `data.json` has no `byeTrends` (the row's `needs`), so the CFB dialog is unchanged.
- **Best Overall record** (the page after Best Overall Matchups, Nov 14, 2026; it travels with the
  Best Overall Matchups packet row). `build_report.py` keeps `data/best_overall.json`: each week's
  list as it stood at each team's kickoff (a team that has kicked off keeps its pick; teams yet to
  play are rewritten on every build), with the version that made it (`board` = value board lift,
  `rank` = the fallback by defense rank). Once a pick's game is in `data.json` it is graded on his
  main yardage stat (QB passing, backs rushing + receiving, WR/TE receiving) against his per-game
  average going in, taken from his own game log, and the result is frozen. The page shows the last
  graded week's list and the season; the bar it quotes (other regulars beat their own average
  about 41% of the time) is `BEST_BAR`, from the Project doc
  `claude/best-overall-matchups-analysis-2026-11-14.md`. The **Build PDFs** Action commits the file
  with `pdf/`; don't hand-edit it. **The records check (Outstanding tracker F34, Jan 2, 2027):** Build PDFs runs
  `scripts/records_check.py` right before it pushes, and the **Records check** Action on pull requests: a graded pick
  may not change or go, and its grade must fit the yards and average saved with it. If it stops, nothing is pushed
  and the run ends red. An approved correction (Ryan's dated decision) adds `data/corrections/<name>.json` in the same
  commit, with `files`, `decision` and `date`. Rules: `scripts/records_rules.py`; `records_check.py` is the same file
  in rhyman7/fb-value-board, bb-value-board, prop-ladder, nfl and cfb: change all five. Weeks before Nov 14, 2026 were read back from the printed
  reports, then on Nov 14, 2026 **rebuilt with the rules as they stand after the running-back fix**
  (`"source": "rebuilt"`): today's `build_report.py` run on `data/` and the value board's
  projections as they stood before each kickoff (the board's last same-week projections for a late
  game it had already moved past). The lists printed at the time are kept under each week's
  `printed`. A week holds more picks than the list's length because the list is redrawn as games
  finish and projections move, and each team's pick is taken at its own kickoff; the page's table
  shows the first `BEST_ROWS` (32). A new season starts a new file.
- **College postseason picks: per game, graded from the value board, bowls never count (Dec 20, 2026;
  Ryan; Project doc `claude/plan-bowls-out-of-record-2026-12-20.md`).** In week 20 a pick is kept per
  game, keyed `TEAM|ESPN game id`, so a Playoff team's later round no longer overwrites its earlier
  pick; each carries `gid` and `round`, and a bowl pick `bowl: 1`. Picks logged before (keyed by team)
  get the team's first week-20 game kicking off after the pick was written (`_post_rekey`). The
  dashboard's game logs stop at the regular season, so these picks grade from the value board's
  frozen week-20 box scores (`load_post_box`: `docs/cfb/archive/<season>_w20.json` "actuals", read from
  the value-board checkout the Build PDFs Action already makes). College bowls are graded but left out
  of every Best Overall record (`counts`: the track page, the record page, the ladder page); Playoff
  picks count, every round. A Playoff pick written over by its team's next round before this change
  was not recovered. `build_data.postseason_round` names a game a Playoff game when its note contains
  "College Football Playoff", "CFP" or "Semifinal" (the 4-team era's semifinals carry bowl names), not
  only when it starts "College Football Playoff". The NFL is unaffected (`postseason()` is college week
  20 only). Tests: `tests/test_postseason_picks.py` (same file in both repos).
- **Ladders on Best Overall** (Nov 14, 2026). The value board's feed carries each player's
  yardage ladders (`R`: per book the main line and the next three alternate overs below it).
  Under each Best Overall pick the report prints his ladder at DraftKings and FanDuel
  (`ladder_row`): passing yards for a quarterback, receiving yards for a WR/TE, and **rushing
  yards for a back**, since the books post no rushing + receiving ladder (`LADDER_STAT`). The
  record keeps the ladder with the pick (`lad`) and, once graded, his yards on that stat (`ly`).
  The **Best Overall on the ladder** page (after the record, same packet row) shows the live
  record by rung (picks, hit rate, break-even rate, flat return on overs; a pick's two books are
  averaged) next to the fixed backtest table `LADDER_BACKTEST` (Project doc
  `claude/best-overall-lower-rungs-check-2026-11-14.md`). Both sides also show the same bets with a
  **profit boost** (return at 30% and 50%, and the boost that brings the return to zero; a boost
  multiplies the profit on a win; backtest figures from
  `claude/best-overall-boosts-on-rungs-2026-11-14.md`). Ladders for NFL Weeks 8-10 and college
  Weeks 10-11 were added from the board's prop logs (latest pull before kickoff).
- **How this week's picks did when they made the list** (the page right after the list, same
  packet row; Nov 14, 2026). One row per pick on this week's list, from `data/best_overall.json`:
  the weeks he was listed, and in **those weeks only** how often he beat his average, beat the
  board's projection, and went over the main line and each of the three rungs below it. A week he
  was not on the list never counts (Ryan's rule). A player with no graded listing reads "First
  time on the list this season".
- **Green names for Best Overall picks** (Nov 15, 2026). A player on this week's Best Overall
  Matchups list has his name highlighted in green (`.bo`, the Good spots label's green) wherever
  he appears in the report: Good spots (with a **Best Overall #N** chip), Long plays,
  the TD list and Highest Floors (matched on name and team). The list is worked out before
  the game pages are written so they can mark it. The cover's How to read this explains it.
  **Touchdown watch is the exception**: there green marks players on the Most Likely to Score a
  TD list, with a **TD List #N** chip (`td_rank`), and Best Overall picks aren't marked unless
  they are on that list too.
- When the value board's feed isn't there at build time, Best Overall Matchups prints a
  **Fallback version** note (ranked by defense rank, which has little record of predicting who
  beats his average).
- **A back's receiving comes from his game log when he isn't in the receiving table** (Nov 14, 2026).
  The dashboard's receiving table lists only each team's top seven by yards, so most backs aren't
  in it. `build_report.py`'s `roster()` fills in his catches and receiving yards per game from his
  log, so "scrimmage yds/G" (and the catches part of his production) counts both, as the value
  board's projection does. Before this a back's lift was overstated by his receiving yards.
- **A quarterback's passing average in the report counts his starts only** (Nov 14, 2026): the
  games in which he threw at least half his team's passes (`roster()`, `team_att()`). The value
  board projects a start, so relief appearances overstated a new starter's lift. Shown as
  "156.3 pass yds/G in 6 starts" when it differs from his games played. Used for the lift and the
  Best Overall record; the production score still uses the passing table.
- **Late games read the board's previous-week feed** (Nov 14, 2026). The value board moves on to
  the next week before this week's last game, so `load_feed` tries `docs/feed/<league>.json`, then
  `docs/feed/<league>_prev.json` (the board's last feed for the week it left, written by
  `nflmodel/dashfeed.py`). The site's pages do the same (`loadBoard` in `common.js`), and drop the bets
  the old feed flagged, since their prices are from the board's last build of that week.
- The **Weekly Matchup Report** is rule-based and built from `data/data.json` plus the injury
  tags in `data/injuries.json` (good and tough spots per game, Best Overall Matchups, Most Likely
  to Score a TD). Players listed out, doubtful, IR, PUP or suspended are left out of the picks and
  named in the game read; questionable players stay in with a Q tag. It reads both files' shapes
  (NFL: ESPN's; CFB: `scripts/injuries.py`'s), and without the file it says there's no injury data. `build_report.py`,
  `build_packets.py` and `report.css` are **identical in both repos**; change them in both.
- The value board's pages come from a checkout of rhyman7/fb-value-board (its Matchups view,
  Print all). If that board's print layout or game ids change, check the packets still map
  every game (the Action log prints the counts and any missing parts).
- If you change the print layout, check the page count still comes out right.

## Cache busting

- After changing a CSS or JS file, bump its `?v=` value on the `<link>` / `<script>` tag in
  **every** HTML page that loads it. The value is the change time, `YYYYMMDDHHMM`
  (e.g. `style.css?v=202610162300`). Only bump the files you changed.

## Data

- **The playoffs (Dec 14, 2026).** The stats are regular season only, but the schedule also has
  the playoff games nflverse lists (games.csv `game_type` WC, DIV, CON, SB), as **weeks 19–22**,
  the numbers the value board uses too. Each schedule game has `round` ("Wild Card",
  "Divisional", "Conference", "Super Bowl"; null in the regular season). A playoff week lists no
  byes, and its records are each team's final regular-season record. Once the schedule reaches
  Week 18, rounds not yet listed go in `data/season.json` with 0 games (and an empty week file),
  so the strip shows them and the slate says "The Divisional matchups are set after the Wild Card
  round". Pages name the week with `weekName()` ("Wild Card" … or "Week N"); the strip shows WC,
  DIV, CONF, SB (`weekTab()`); the report uses `week_label()` in `scripts/build_report.py`. Live
  scores ask ESPN for season type 3, weeks 1, 2, 3 and 5 (week 4 is the Pro Bowl). Code:
  `PLAYOFF_ROUNDS`/`sched_games` in `scripts/build_from_nflverse.py`, `PLAYOFF_NAMES` in
  `common.js`, `weekScoreboard()` in `live.js`.
- **Sources:** nflverse (player and team stats, schedule, play-by-play, snap
  counts, advanced stats) and **Pro-Football-Reference.com** (standings, SoS / SRS / OSRS / DSRS,
  and pressure rate via nflverse advanced stats). When the PFR page can't be fetched, leave
  `standings.json` out of the download folder: the build then computes SoS / SRS / OSRS / DSRS
  from the final scores (`scripts/srs.py`, PFR's method) instead of reusing stale values. Lines: ESPN in the browser, nflverse in the
  weekly data.
- **PFR fetch route (Dec 3, 2026, fix C6).** The standings fetch failed in 44 of 60 daily runs
  (Oct 23 – Nov 30): WebFetch refused (client error), an approval prompt nobody answered, or no
  WebFetch tool in the run. The daily task now fetches PFR with the Exa page reader first and
  WebFetch once as backup, never waits on an approval, and falls back to the computed ratings.
  The computed ratings matched PFR's within 0.3 (mean 0.1) for every team on the Dec 3 data,
  so a fallback day costs almost nothing. `data.json` records which was used in
  `sources.ratings` (`pfr` or `computed`); the site status page shows it.
- **Referees (Dec 3, 2026, fix C6).** nflverse's `games.csv` stopped filling `referee` after
  Week 5 of 2026 (65 of 180 finished games had one on Dec 3). The **Fetch officials** Action
  (`.github/workflows/fetch-officials.yml`, twice a day Sep–Feb, or by hand; playoff games included and February added on Dec 29, 2026, second review F48) runs
  `scripts/fetch_espn_officials.py`, which asks ESPN for the referee of every game nflverse
  leaves blank (finished, or within the next 8 days) and adds it to `data/officials.json`
  (entries are only added or corrected, never dropped). The build fills blank referees from
  that file, in nflverse's spelling of the name; nflverse wins wherever it has one. Counts are
  in `data.json`'s `sources.referees` and the build's `referees:` NOTE; the status page shows
  them. Only the Action writes `data/officials.json`. **Save fix (Dec 19, 2026, review item B19):**
  from Dec 4 to Dec 19 the script found referees (29 on the Dec 19 run) but never wrote them: its
  "no change" check compared the file's games with themselves, because `known` was the same dict.
  It now copies the dict; `tests/test_officials_save.py` holds it. The first Fetch officials run after
  the merge writes the missing referees, and the next daily update shows them.
- **Build:** `python scripts/build_from_nflverse.py --season 2026 --src <download folder>`
  writes `data/data.json`, `data/epa.json` (via `scripts/epa_ratings.py`),
  `data/season.json` and the `data/weeks/<N>.json` that changed. `scripts/situational.py`
  is called from it.
- **Injury tags** come only from ESPN: the **Fetch injuries** Action writes
  `data/injuries.json` from ESPN's per-team injury lists every 3 hours, plus game-day runs just after inactives post (Sunday ~11:40 am, 2:55 and 6:55 pm ET; Monday and Thursday ~6:55 pm ET; Dec 9, 2026). GitHub drops most of these scheduled runs (Dec 9-15, 2026: 1-3 runs a day; none of the Dec 13 game-day runs fired), so two Claude scheduled tasks back them up (Dec 15, 2026, open item D6): "NFL injuries backup (Sunday game days)" at 11:50 am, 2:50 and 6:50 pm ET and "NFL injuries backup (Monday and Thursday nights)" at 6:50 pm ET, September to February. Each starts Fetch injuries by hand only if no run is in progress or succeeded in the last 15 minutes; they never edit files or spend credits (`scripts/fetch_espn_injuries.py`);
  the pages fall back to ESPN's league feed in the browser when that file is missing or over
  2 days old. The data update never builds injury data (no nflverse injury file, no `inj` keys).
  **Hand overrides: `data/injury_overrides.json`** (Nov 12, 2026). When ESPN is behind the news (a
  player listed Out who is confirmed to play), add `{team, name, until, source}` to `clear`: the fetch
  drops that player's tag through `until` (ET date, inclusive), then the row lapses by itself. `team`
  is ESPN's abbreviation and `name` ESPN's spelling. Edits go through a PR; delete stale rows.
  **Game-day results: the `gameday` list in the same file** (Dec 6, 2026). ESPN keeps a player's
  Questionable / Doubtful tag through the game even when he plays, so once a game's official inactives
  are out, the fb-value-board "NFL late availability" Claude tasks
  (`scripts/tasks/nfl_late_availability.md` there) write `{team, name, status, until, source}` rows:
  `status` "Active" drops the tag, "Inactive" turns it into O with "inactive" in the hover note.
  Only Q and D tags change; O, IR and the rest never do. `until` is the game's ET date, so rows
  lapse the next day. The task merges its own PR here and then starts Fetch injuries by hand (the
  3-hourly schedule only fires 1-2 times a day). CFB needs no equivalent: its tags come from the
  conferences' Game Day availability reports.
- **The data update is manual and done together**, not fully automated: a scheduled task
  runs daily at 10:50 AM ET, September through February (widened from September–January on
  Dec 15, 2026 so it covers the playoffs through the Super Bowl, Sun Feb 14, 2027) (new-week update after the week's last game, otherwise a refresh
  of referees and lines). The README's "Weekly update (current)" section has the steps.
- **The daily task's instructions are `scripts/tasks/daily_update.md`** (Nov 25, 2026). The
  scheduled task's own prompt is a few lines: attach the repo, read that file, follow it. So a
  change to what the task does is an ordinary pull request on that file; nobody retypes the
  task. The task's prompt changes only when one of the three addresses it fetches changes
  (Pro-Football-Reference's standings and passing pages, and the live `data/data.json`): in
  scheduled runs WebFetch only opens an address written out in the task's prompt or returned
  by a search, so those three are repeated there. The file's first lines say the same.
  Each run writes a dated entry at the top of **`UPDATE_LOG.md`** (newest first: which run,
  the commit, through-week and schedule week, fallbacks, line moves, and the week's opening
  lines on a new-week update) and commits it with the data. The log is the record a later
  run reads for a week's opening lines when an earlier run built but couldn't push. Before
  Nov 5, 2026 it was a Claude project doc (`claude/weekly-update-log.md`); don't write there.
- **When a change touches the scheduled data-update tasks** (new or renamed pages, data
  files or keys), update `scripts/tasks/daily_update.md` in the same PR (its page list,
  "data.json shape" and checks).
- `data.json` keys are read by the pages. Adding a key is fine; renaming or removing one
  needs the pages (and the scheduled task's checks) updated in the same PR.
- `lineOpen` is the line from the week's first build and is kept on reruns in the same week;
  run the build with the default `--out` so it can.
- Stadiums and roof types live in `STADIUMS` at the top of `build_from_nflverse.py`. A new or
  international venue needs a row there, or that game has no forecast.
- `byeTrends` (the Coming Off a Bye page) is the one `data.json` key built from every season in
  `games.csv` since 2002, not just this one; a failure there is a NOTE, never a failed build.
- `scripts/epa_ratings.py` is **identical in both repos**. Change it in both, or not at all.
- The legacy Excel pipeline (`data/raw/*.xlsx`, `scripts/build_data.py`,
  `.github/workflows/rebuild-data.yml`) is no longer used. Leave it alone unless asked.

## Player props (NFL first)

- Player prop odds come from **The Odds API**, and are being tested on this site first; the
  CFB site gets them later. The account (and the key) is shared with rhyman7/fb-value-board:
  5,000,000 credits a month from Nov 29, 2026 (the 5M plan; 20,000 before), also shared with
  Prop Ladder. This site's pull is small (about 105 credits a week).
- `scripts/fetch_props.py` runs in the **Fetch player props** Action, **by hand only**. Its Thursday
  schedule was removed in Nov 2026 (last scheduled run Oct 29, 2026; confirmed Dec 15, 2026, open
  item A5, Ryan's call to keep it off): the value board (rhyman7/fb-value-board) pulls the same props
  many times a week, and this site's only use of the file was naming the header QB. So
  `data/props.json` stays on the last week pulled (week 8). **The pages no longer download it
  (second review F40, Dec 29, 2026):** every page fetched 181 KB and ignored it. A hand run of the
  Action still writes the file, but nothing reads it; to use the books' QB again, put the fetch
  back in `loadData()` (`common.js`) in the same change. The key is the
  `ODDS_API_KEY` repository secret; never put it in a file or a page.
- A run costs about 105 credits (7 markets × ~15 games); the script skips games already under way
  and stops before the last 25 credits. Check the credit math before adding markets, books
  or runs. `--dry-run` shows the cost without spending credits.
- DraftKings and FanDuel only. The lines aren't displayed on any page (no book buttons, no
  prop-line columns); `data/props.json` was only ever read for the header QB below, and is not
  read at all since F40 (Dec 29, 2026).
- The matchup header's "X at QB" before kickoff (`heroQb()` in `common.js`) is, in order: the team's
  player with the highest passing-yards prop in `PROPS` (always empty since F40, so this step is
  skipped; `bookQb()` is kept for the day the fetch comes back), else the value board's projected starter (its feed's QB with the most projected
  pass attempts, `boardQb()`); once the game is final, and when neither has one, it is nflverse's
  starter.

## Typical (Nov 18, 2026)

- **Typical** is the value board's 50/50 yardage for a player this week (its feed, `t`; built by
  `nflmodel/typical.py` in rhyman7/fb-value-board): he is as likely to finish above it as below
  it, and the board's projection, an average, sits a little higher. The label is "Typical"
  (Ryan's choice).
- **On screen:** the team card's Passing, Rushing and Receiving tables get a Typical column after
  Yds/G (`typicalOf` and `playerTable` in `common.js`) in the current week, whenever the board has it
  for anyone in the table. No feed, another week, or nobody with a number: the column is left
  out. The same tables print in the matchup PDFs and packets.
- **Weekly report:** wherever a player line says "board N", it reads "board N, typical M" (a
  back's is his rushing and receiving typicals added, like his projection).
- Display only. Same change on both dashboards.

## Testing a change

- **Report spread test (Dec 15, 2026, open item D12).** `python -m pytest tests -q` builds the
  matchup report (`scripts/build_report.py`) from a copy of this repo, with no network, and checks
  that every upcoming game's Spread cell names the favored team: the NFL file stores spreads
  + = home favored, the college file - = home favored, and the report prints "<favored> -<points>".
  It also flips one stored sign and checks the favorite flips. The Smoke test Action runs it first.
  `tests/test_report_spread.py` is the same file in rhyman7/nfl and rhyman7/cfb: change both.
- **Report lines from the value board (Dec 16, 2026).** When this site's data file has no spread or total
  for a game (cfbfastR posts none for bowls), `scripts/build_report.py` takes the value board feed's
  market line (`mkt_spread`, + = home favored, flipped; `mkt_total`) for the matchup report and the
  packets. A line the data file has is never replaced. The live pages are unchanged (they fill lines
  from ESPN). Tested in `tests/test_report_spread.py`.
- **One download of `data/data.json` (second review F40, Dec 29, 2026).** The PDF buttons
  (`packets.js`) need only the week `data.json` is for and whether it has the bye table. They take
  both from `DATA_READY`, a promise the page's loader (``loadData()` in `common.js``) fills from the copy it has just
  loaded; until F40 `packets.js` downloaded the whole file a second time on the slate and every
  matchup page. A script that needs something from `data.json` waits for the loader, it does not
  fetch the file again. `packets.js` is the same file in rhyman7/nfl and rhyman7/cfb.
- **Smoke test (added Nov 25, 2026).** `python scripts/smoke.py` loads the pages listed in
  `smoke.json` in headless Chromium, from this checkout, and fails on a script error, a missing
  script or stylesheet, a table with too few rows, or "undefined"/"NaN" showing on a page. The
  **Smoke test** Action (`smoke.yml`) runs it on every pull request and on `main` when a merge
  changes page code; data-only commits don't start it. A red run on a pull request means don't
  merge. If a page is added, renamed or removed, or an element it checks is renamed, update
  `smoke.json` in the same change. The counts are set for the season; out of season, lower any
  that an empty schedule would trip. The Weekly Edges prop tables pass with 1 row or their
  "feed isn't available" note (Dec 14, 2026): late in a week the value board's feed holds only
  the players still to play, and a playoff week has few games. `scripts/smoke.py` is the same file in rhyman7/nfl, rhyman7/cfb, rhyman7/nba, rhyman7/cbb, rhyman7/fb-value-board, rhyman7/bb-value-board and rhyman7.github.io: change it in all seven (second review F36, Dec 29, 2026: the three basketball repos added, and a `follow` may carry its own `follow` and be `optional`).
- Serve the repo root locally (`python -m http.server 8000`, or `start-local-server.bat` on
  Windows) and load the pages you touched at desktop and phone widths with no console errors.
  ESPN and Open-Meteo may be unreachable in a sandbox; the pages should still load.
- For a phone-layout change: screenshot the pages at 390px wide, and confirm the desktop (1280px)
  and print renderings are pixel-identical to `main`. How to Read opens a random game, so its
  height differs between loads on its own.
- For anything touching print: print a matchup and the EPA page to PDF and check the page count.
- Do the same check on the CFB site for the matching change.

- **Value board link (Nov 26, 2026).** "Open on the value board" on a matchup opens the board's
  game page for that game (`#<board game id>`: how the spread is built and every book's price), not
  the board's copy of the matchup. The board's game page links back with "Full matchup on the
  dashboard".

## Browser tab titles (Nov 28, 2026)

One pattern on every page (one-page-frame step 7): "Page · League · +EDGE", in sentence
case, with the league's own home page as "League matchups · +EDGE". The titles set in
script (the week or day in view, a matchup's teams) follow it too. The printable pages
(`print.html` and the print title set in script) and the PDF report keep their own titles, so
nothing printed changes.

## The sweep, round 2 (Nov 28, 2026)

Ryan's choices (step 7 of the one-page-frame plan): labels and notes up to 13px, buttons and
controls to 44px on a phone, a Back to top button, and filters that stay in view. The rules are
the block "The sweep, round 2" near the end of `style.css`, identical on both dashboards, and
**screen only: every printed page was compared and is unchanged**.

- **No label or note under 13px.** The block lists the classes (the line under each game, flag
  text, key lines, captions, column heads, chart labels) with `!important`, because their own
  rules are spread through the file. A new label class under 13px should be added to that list.
  Numbers in dense tables (rank chips, W/L tags, capped values, trend arrows) keep their size.
- **On a phone, buttons and controls are 44px tall** (EPA game buttons and picker, sort buttons,
  Print). Player and team names inside tables are not changed.
- **On a computer the controls row under the title stays in view** while the page scrolls
  (`position: sticky`), except on How to read.
- **Back to top** comes from the shared `site-bar.js` (rhyman7/rhyman7.github.io), not this repo.

## The +EDGE look (Nov 29, 2026)

Step 3 of the +EDGE redesign (Ryan approved the mockup "+EDGE look and feel" on Nov 29). The
rules and shared pieces are rhyman7.github.io's `DESIGN.md` ("The +EDGE look") and `/site.css`.
This Week's Matchups, the matchup page, EPA and Weekly edges are in the look: their `site-bar.js`
tag has `data-look="edge"`, which puts `edge-look` on `<html>`. The other pages move later, one at
a time.

- **Files:** `edge.css` and `edge.js`, the same on the NFL and CFB sites except the `EG_LG` block at
  the top of `edge.js`. Both are **screen only and display only**: they read `data.json`, the value
  board's feed and its `docs/data.json` (each game's win chance, its prices and its alternate-line
  table). Nothing is computed beyond averages, ranks across the teams and fair odds from a
  probability.
- **Paper is unchanged.** `edge.css` turns `style.css`'s colours navy for screen only and repaints
  the page white for print; the new sections are `no-print`. This Week's Matchups draws the old
  rows as well as the cards (`.eg-print-only`): the rows print, and they come back on screen while
  games are being picked for packets (`packets.js` ticks `.game-row`). Check any change by printing
  a matchup and This Week's Matchups to PDF against `main` (they must match pixel for pixel).
- **This Week's Matchups:** one card per game (`egGameCard()`), grouped by day only (the card has the
  kickoff time), live games first, finished games last (see "Game order"). A card shows each side's spread or score, then before kickoff
  the +EDGE win chance (the board's `win.adj`), the +EDGE line (the board's feed, as the old row's
  "Board") and the total, then the stadium, the forecast (temperature, chance of rain
  and wind at kickoff; rain added Jan 1, 2027) or Indoors, and Division game.
- **The matchup page** (this week only; other weeks are as before) gets, under the header and box
  score: sticky jump chips (Overview, Matchup, Players, Usage, +EDGE prices, More), the game
  breakdown (its panels fold at every width in the look; `bkFolds()` in `breakdown.js`), then:
  - **Offense vs defense:** Season (the team cards' numbers and ranks) or L3, L5, L10 (points and
    rushing and passing yards, averaged from each game's score and the `allowed` lines, ranked across
    every team's same last N games), with a swap button.
  - **Players:** the expected starting QB (the header's), the top RB and the top three WR/TE per
    team, players tagged Out left off. The coloured line is the other defense's rank against the
    position (`defVsPosition`; pass yards for a QB): Great, Good, Neutral, Tough by quarter of the
    league. A tap opens the game log, where `edge.js` adds a bar chart whose line can be dragged;
    the line is the log's own Line box, so the hit rate and rows follow it.
  - **Usage:** target share or carry share donuts, season.
  - **+EDGE prices:** moneyline, spread and total cards with Model chance (called "True prob" until Dec 29, 2026; second review F48, the boards' word since B16), Fair odds, the posted price
    and EV per $1, from the board's bet list; other lines from its alternate-line table's
    market-adjusted projection (`*_proj`, which equals the bet list at the posted line). The line
    buttons step through it. EV per $1 is the board's record-adjusted one (`ev_rec`), green only when it is
    positive, with the model's own number under it in grey as "Model claims", as the board does
    (Outstanding tracker L21, Jan 2, 2027; before, the raw claim showed in green). The verdict line is the
    board's bet sheet (its feed), so it always matches the header. Hidden when the board has no game for it.
  - **More on this game:** Head to head (with pace and betting trends) and Full team stats fold
    behind two headers. They stay in place in the page (they print); only the screen hides them.
- **EPA** (Nov 30; mockup "EPA and Weekly edges" approved): `epa.js` calls `egEpaDraw()` at the end
  of `drawGame()`. On screen the page gets three tiles, jump chips, chip game pickers, a header
  with the EPA line and total against the market as two tracks, Offense vs defense as bars (rows
  from `epaEdgeRows()`, the same z-score edges the old panel used), "EPA line vs the market" (each
  game's gap, Sides or Totals, biggest first) and a map of every team (offense right, defense up).
  The 16-game table and the ratings fold behind headers (`.eg-shut`, screen only).
- **Weekly edges:** `edges.js` builds a plain model for each game and each prop board and hands it
  to `egEdgeBoard()` and `egEdgeProps()`; they draw game cards and player cards (season average,
  books' line and the board's projection on one track; the matchup rank is the defense's, so a
  low number is a soft spot). The game board and prop tables fold behind headers, with
  `phonebar.js`'s table chips. No book links.
- Both hooks are wrapped in `try` and check that the function exists, so a page without `edge.js`
  or with an error in it draws as before. Print both pages to PDF against `main` after a change.
- **No phone tabs in the look.** `matchup.js` calls `initEdgeGame()` instead of
  `initPhoneMatchup()`; the page is one scroll with the jump chips.
- Team colours: chips use the block colour lettered in the secondary (`teamVars()`); bars on navy
  use the readable ink (`teamColors().ink`), so a near-black team still shows.

## The +EDGE look on the Learn pages (Nov 30, 2026)

Ryan approved the Learn mockup on Nov 30. How to read matchups, EPA explained and Ratings explained
load the bar with `data-look="edge"`. Everything added is **screen only and display only**: every word
of each page stays in it, and print is pixel-identical to before (checked against main at Letter size).

- **Files:** `learn-edge.css` (identical on both sites; its `@media print` block hides the new pieces and
  keeps the page white), `learn-edge.js` (How to read; identical on both sites) and `learn-explain.js`
  (EPA explained and Ratings explained; identical except the `LX_LG` block at the top). Change them on
  both sites together.
- **How to read matchups** walks through the matchup page as it looks in the +EDGE look, in seven steps
  (Game header, Overview, Matchup, Players, Usage, +EDGE prices, More on this game), with numbered pins
  and notes beside each. The pictures are drawn by the matchup page's own code (`edge.js`, and
  `renderBreakdown` from `breakdown.js`), so they change when it does; `how-to-read.html` now loads
  `edge.css`, `breakdown.css`, `edge.js` and `breakdown.js` for that. The header step reuses the old
  walkthrough's header picture and notes; the Overview notes are the Game breakdown notes. The old
  section-by-section walkthrough stays in the page and prints as before; on screen it folds behind
  "The full walkthrough". `how-to-read.js` calls `lsDraw(g)` after it draws a game. The Game breakdown
  notes section's id is now `learn-breakdown`. If a matchup section is added, renamed or changes its
  classes, update the steps and pin selectors in `lsSteps()`.
- **EPA explained** gets jump chips (the page's own contents list, plus One play and This week), the
  worked play drawn on a field (from the numbers in the page), the Why list as cards, "Where every
  team sits this week" from `data/epa.json` (offenses or defenses), and folds for "adjusted", Reading a
  game, and the routine and limits. A link to a folded section opens it.
- **Ratings explained** gets the four definitions as cards, the example team's SRS drawn as offense plus
  defense, every team on one SRS line, a two-team picker for the rough point spread (from
  `data/data.json`), and the last section folded.

## The two-part site (Dec 12, 2026)

The site is split into Stats and Value Boards (rhyman7.github.io CONVENTIONS.md, "The two-part bar").
This dashboard is on the Stats side: its pages' eyebrows read "Stats · NFL" ("Learn · NFL" on the
explainers) and carry no "New here?" link. On This week's game cards the two sides of the +EDGE
win-chance bar must be told apart: `egBars()` in `edge.js` gives the home side its other colour (or
grey) when the two teams' bar colours are too close (`egClose`, RGB distance under 90). The cards'
numbers are unchanged.
