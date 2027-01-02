// Shared helpers for every page: data loading, lines, forecast, the game header,
// Head to Head and the team card.
let DATA = null;
// What the PDF buttons (packets.js) need from data.json: the week it is for, and whether it has the bye
// table. loadData() fills it from the copy it has just loaded, so packets.js doesn't download the
// file a second time (second review F40, Dec 29, 2026). Rejected if data.json can't be loaded.
let _dataReady, _dataFailed;
const DATA_READY = new Promise((ok, no) => { _dataReady = ok; _dataFailed = no; });
DATA_READY.catch(() => {});   // a page with no PDF buttons never reads it

// The week strip. data.json is always this week (stats and schedule). The board and the
// matchup page can show another week: its games come from data/weeks/<N>.json and replace
// DATA.schedule, while the teams stay as they are in data.json.
let SEASON = null;      // data/season.json: { season, weeks: [{ week, games, from, to }] }
let LIVE_WEEK = null;   // the week data.json is for
let VIEW_WEEK = null;   // the week this page is showing
let WEEK_MISSING = false;   // the chosen week's file couldn't be loaded

// "current", "past" (finished: scores and box scores) or "upcoming" (schedule only).
function weekMode() {
  return VIEW_WEEK == null || VIEW_WEEK === LIVE_WEEK ? "current" : VIEW_WEEK < LIVE_WEEK ? "past" : "upcoming";
}
function weekHref(week) {
  return week === LIVE_WEEK ? "index.html" : `index.html?week=${week}`;
}
// The playoffs are weeks 19-22, as nflverse and the value board number them
// (scripts/build_from_nflverse.py PLAYOFF_WEEKS). weekName gives the round's name, weekTab the
// short label on the week strip.
const PLAYOFF_NAMES = { 19: "Wild Card", 20: "Divisional", 21: "Conference", 22: "Super Bowl" };
const PLAYOFF_TABS = { 19: "WC", 20: "DIV", 21: "CONF", 22: "SB" };
function weekName(w) { return PLAYOFF_NAMES[w] || `Week ${w}`; }
function weekTab(w) { return PLAYOFF_TABS[w] ? PLAYOFF_TABS[w] : `<span class="wk-pre">Week </span>${w}`; }
// The round a playoff week waits on, for an empty week: "the Wild Card round" for the Divisional round
function playoffWaitText(w) {
  return w === 19 ? "the regular season" : PLAYOFF_NAMES[w - 1] ? `the ${PLAYOFF_NAMES[w - 1]} round` : "the round before";
}
// The week a link asks for: ?week=N on the board, or the week in a game id (2026_03_ATL_GB).
function wantedWeek() {
  const page = document.body.dataset.page, params = new URLSearchParams(location.search);
  let w = null;
  if (page === "week") w = parseInt(params.get("week"), 10);
  else if (page === "matchup") w = parseInt((/^\d{4}_(\d{1,2})_/.exec(params.get("game") || "") || [])[1], 10);
  return Number.isFinite(w) ? w : null;
}

async function loadData() {
  let res, season;
  try {
    [res, season] = await Promise.all([
      fetch("data/data.json", { cache: "no-store" }),
      fetch("data/season.json", { cache: "no-cache" }).then(r => (r.ok ? r.json() : null)).catch(() => null),
    ]);
    if (!res.ok) throw new Error("HTTP " + res.status);
    DATA = await res.json();
  } catch (e) { _dataFailed(e); throw e; }
  SEASON = season && season.season === DATA.season && Array.isArray(season.weeks) ? season : null;
  LIVE_WEEK = VIEW_WEEK = DATA.schedule ? DATA.schedule.week : null;
  _dataReady({ week: DATA.currentWeek != null ? DATA.currentWeek : LIVE_WEEK, byeTrends: !!DATA.byeTrends });
  DATA.liveSchedule = DATA.schedule;
  const want = wantedWeek();
  if (want != null && want !== LIVE_WEEK && SEASON && SEASON.weeks.some(w => w.week === want)) {
    VIEW_WEEK = want;
    try {
      const r = await fetch(`data/weeks/${want}.json`, { cache: "no-cache" });
      const wk = r.ok ? await r.json() : null;
      if (!wk || wk.season !== DATA.season || !wk.schedule) throw new Error("no week file");
      DATA.schedule = wk.schedule;
    } catch (e) {
      WEEK_MISSING = true;
      DATA.schedule = { week: want, games: [], byes: [] };
    }
  }
  // data/props.json is no longer downloaded (second review F40, Dec 29, 2026): it has been frozen on
  // week 8 since Oct 29, 2026, so every page fetched 181 KB and ignored it. PROPS stays null and the
  // header QB comes from the value board's feed (boardQb), as it has since the schedule was removed.
  await Promise.all([loadBoard(), loadAdjEpa(), loadCapped()]);
  await loadEspnInjuries();
  try { initPlayerSearch(); } catch (e) { /* search is optional */ }
  try { initWeekNav(); } catch (e) { /* so is the week strip */ }
  try { if (typeof phoneBarSearchReady === "function") phoneBarSearchReady(); } catch (e) { /* the search button is optional */ }
  return DATA;
}

/* ---------------- The value board (rhyman7/fb-value-board) ---------------- */
// The board publishes a small feed for this site (docs/feed/nfl.json): each game's projected
// line and total, the bets it flags, and each player's projection with the books' main prop line.
// Same site, so it loads directly. Missing or for another week: everything it feeds just hides.
// The board moves on to the next week before this week's last game, so its last feed for the week
// it left (nfl_prev.json) is tried second. That one is frozen at the board's last build of the
// week, so the bets it flagged then are dropped (their prices are old); the projections stay.
const VB_ROOT = "/fb-value-board/docs/";
let BOARD = null;
async function loadBoard() {
  for (const name of ["nfl.json", "nfl_prev.json"]) {
    try {
      const r = await fetch(VB_ROOT + "feed/" + name, { cache: "no-cache" });
      const b = r.ok ? await r.json() : null;
      if (!(b && b.season === DATA.season && b.week === LIVE_WEEK)) continue;
      if (name !== "nfl.json") {
        b.prev = true;
        Object.values(b.games || {}).forEach(g => { g.bets = []; });
      }
      BOARD = b;
      return;
    } catch (e) { /* the board is optional */ }
  }
}
function vbNorm(name) {
  return String(name).toLowerCase().replace(/-/g, " ").replace(/[^a-z ]/g, "").split(/\s+/)
    .filter(w => w && !["jr", "sr", "ii", "iii", "iv", "v"].includes(w)).join(" ");
}
function boardGame(g) { return BOARD && weekMode() === "current" && g ? BOARD.games[g.id] || null : null; }
function boardPlayer(abbr, name) { return BOARD ? BOARD.players[`${abbr}|${vbNorm(name)}`] || null : null; }
// The board's game page (how the spread is built, every book's price), not its copy of this matchup.
function boardGameUrl(g) { return `${VB_ROOT}#${encodeURIComponent(g.id)}`; }
const PARLAY_URL = VB_ROOT + "parlays.html";
// "DAL −7.6": the board's projected margin as a spread, favorite first.
function boardSpreadText(g, bg) {
  if (!bg || bg.margin == null) return "";
  if (Math.abs(bg.margin) < 0.05) return "Pick'em";
  const fav = bg.margin > 0 ? g.home : g.away;
  return `${abbrOf(fav)} ${MINUS}${Math.abs(bg.margin).toFixed(1)}`;
}
function boardBetText(b) {
  return `${b.pick.replace(/ -(?=\d)/, " " + MINUS)}${b.odds != null ? ` (${b.odds > 0 ? "+" : MINUS}${Math.abs(b.odds)})` : ""}`;
}
// What the board does with a side it flags (its feed's `stake` and `held`; Outstanding tracker L21): only a side with
// a stake is on the bet sheet. The words are the board's own; a feed built before those fields says neither.
function boardBetWord(b) {
  if (b.stake > 0) return "Bet sheet";
  return b.held ? "Tracked, no stake" : b.stake == null ? "Flagged on the board" : b.tier === "model" ? "Model lean, no stake" : "No stake";
}
function boardBetsHtml(bets) {
  return bets.map(b => `<span class="${b.stake > 0 ? "vb-bet" : "vb-none"}">${escapeHtml(boardBetWord(b))}: ${escapeHtml(boardBetText(b))}</span>`).join(" ");
}

// Big-play-capped yards (data/capped.json, scripts/capped.py): each player's yards with every
// completion, catch and run counted at no more than the league's 97.5th percentile, as a share of
// his actual yards. Shown under Yds/G on the team cards; amber when the drop is in the league's top 10%.
let CAPPED = null;
async function loadCapped() {
  try {
    const r = await fetch("data/capped.json", { cache: "no-cache" });
    const c = r.ok ? await r.json() : null;
    if (c && c.season === DATA.season && c.players) CAPPED = c;
  } catch (e) { /* the column is optional */ }
}
const CAP_KIND = { passing: "pass", rushing: "rush", receiving: "rec" };
function cappedCell(r, kind) {
  const k = CAP_KIND[kind], share = CAPPED && r.log && CAPPED.players[r.log] ? CAPPED.players[r.log][k] : null;
  if (share == null || typeof r.ydsG !== "number") return "";
  const v = Math.round(r.ydsG * share * 10) / 10, drop = 1 - share;
  const games = DATA.gameLogs && DATA.gameLogs[r.log] ? DATA.gameLogs[r.log].length : 0;
  const amber = games >= 4 && CAPPED.amber && CAPPED.amber[k] != null && drop >= CAPPED.amber[k] && drop > 0;
  const cut = k === "rush" ? CAPPED.cut.rush : CAPPED.cut.catch;
  const tip = `${v} yds/G with every ${k === "rush" ? "run" : k === "pass" ? "completion" : "catch"} counted at no more than ${cut} yards`
    + (drop > 0 ? ` (${Math.round(drop * 100)}% lower)` : " (no long plays to cap)")
    + (amber ? ". Amber: long plays carry more of his average than for 90% of regulars." : ".");
  return `<span class="capd${amber ? " amber" : ""}" title="${escapeHtml(tip)}">${dispNum(v.toFixed(1))}</span>`;
}

// Opponent-adjusted EPA (data/epa.json, the EPA page's ratings) for Head to Head.
async function loadAdjEpa() {
  try {
    const r = await fetch("data/epa.json", { cache: "no-cache" });
    const e = r.ok ? await r.json() : null;
    if (!e || e.season !== DATA.season || !e.teams) return;
    for (const [name, t] of Object.entries(DATA.teams)) if (e.teams[name]) t.adj = e.teams[name];
  } catch (e) { /* Head to Head falls back to raw EPA */ }
}

/* ---------------- Injury tags from ESPN (fetched in the viewer's browser) ---------------- */
// ESPN's public injuries feed (the data behind espn.com/nfl/injuries). Each listed player in the
// stat tables gets r.inj = { s, note }. The feed is unofficial: if it fails, is slow or looks
// different, the tables just show no injury tags.
const ESPN_INJURIES_URL = "https://site.api.espn.com/apis/site/v2/sports/football/nfl/injuries";
const ESPN_INJ_STATUS = { "out": "O", "doubtful": "D", "questionable": "Q", "injured reserve": "IR",
  "physically unable to perform": "PUP", "pup": "PUP", "suspension": "SUSP", "suspended": "SUSP" };
let INJ_SOURCE = null;   // "ESPN injury report" once the feed has loaded
// First choice is data/injuries.json, written every few hours by the "Fetch injuries" Action from
// ESPN's per-team lists (scripts/fetch_espn_injuries.py), same shape as ESPN's feed. If that file
// is missing or more than 2 days old, the page tries ESPN's league feed directly.
async function fetchInjuryFeed(url, opts) {
  try {
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), 5000) : null;
    const r = await fetch(url, Object.assign({ signal: ctl ? ctl.signal : undefined }, opts));
    if (timer) clearTimeout(timer);
    if (!r.ok) return null;
    const feed = await r.json();
    return feed && Array.isArray(feed.injuries) ? feed : null;
  } catch (e) { return null; }
}
async function loadEspnInjuries() {
  if (!DATA || !DATA.teams) return;
  let feed = await fetchInjuryFeed("data/injuries.json", { cache: "no-cache" });
  const age = feed && feed.generatedAt ? Date.now() - Date.parse(feed.generatedAt) : Infinity;
  if (!feed || !(age < 2 * 864e5)) feed = (await fetchInjuryFeed(ESPN_INJURIES_URL, { cache: "no-store" })) || feed;
  const groups = feed ? feed.injuries : null;
  if (!groups) return;
  const byTeam = {};   // full team name -> { normalized player name -> inj }
  const anyTeam = {};  // normalized name -> [inj, ...] for rows whose team can't be read
  const abbrToName = {};
  Object.values(DATA.teams).forEach(t => {
    abbrToName[String(t.abbr).toUpperCase()] = t.team;
    abbrToName[espnAbbrOf(t.team).toUpperCase()] = t.team;
  });
  const teamName = obj => {
    if (!obj) return null;
    if (obj.displayName && DATA.teams[obj.displayName]) return obj.displayName;
    const ab = String(obj.abbreviation || "").toUpperCase();
    return abbrToName[ab] || null;
  };
  let count = 0;
  groups.forEach(grp => {
    const gTeam = teamName(grp) || teamName(grp && grp.team);
    (Array.isArray(grp && grp.injuries) ? grp.injuries : []).forEach(it => {
      const a = (it && it.athlete) || {};
      const name = normName(a.displayName || [a.firstName, a.lastName].filter(Boolean).join(" "));
      const status = String(it.status || (it.type && it.type.description) || "").trim();
      const s = ESPN_INJ_STATUS[status.toLowerCase()];
      if (!name || !s) return;
      const what = it.details && typeof it.details.type === "string" ? it.details.type : "";
      const inj = { s, note: [what, status].filter(Boolean).join(" · ") };
      const team = gTeam || teamName(a.team);
      if (team) (byTeam[team] = byTeam[team] || {})[name] = inj;
      else (anyTeam[name] = anyTeam[name] || []).push(inj);
      count++;
    });
  });
  if (!count) return;
  Object.values(DATA.teams).forEach(t => {
    ["passing", "rushing", "receiving"].forEach(k => (t[k] || []).forEach(r => {
      const n = normName(r.player);
      const hit = (byTeam[t.team] || {})[n] || (anyTeam[n] && anyTeam[n].length === 1 ? anyTeam[n][0] : null);
      if (hit) r.inj = hit; else delete r.inj;
    }));
  });
  INJ_SOURCE = "ESPN injury report";
}
// "ESPN injury report" when the feed loaded, else the nflverse week (older data files), else null.
function injSource() {
  return INJ_SOURCE || (DATA && DATA.injuryWeek ? `Week ${DATA.injuryWeek} injury report` : null);
}
const INJ_OUT = ["O", "IR", "PUP", "SUSP"];   // won't play

/* ---------------- Player prop lines (data/props.json) ---------------- */
let PROPS = null;
function normName(n) {
  return String(n || "").toLowerCase().replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, "").replace(/[^a-z]/g, "");
}
// The quarterback the sportsbooks expect to start: of the team's players with a passing-yards
// prop for this game, the one with the highest line. Null when there are no props for the game
// (other weeks, games already played, or the books haven't posted QB props yet).
function bookQb(g, teamName) {
  const pg = g && PROPS && PROPS.games[g.id];
  const t = DATA.teams[teamName];
  if (!pg || !t) return null;
  const byName = {};
  for (const p of Object.values(playerIndex())) if (p.abbr) byName[normName(p.name)] = p.abbr;
  let best = null;
  for (const [n, m] of Object.entries(pg.players || {})) {
    const py = m.player_pass_yds;
    if (!py || py.line == null) continue;
    if (((pg.teams || {})[n] || byName[normName(n)]) !== t.abbr) continue;
    if (!best || py.line > best.line) best = { name: n, line: py.line };
  }
  return best ? best.name : null;
}
// Header QB: before kickoff, the books' expected starter when there is one; otherwise
// nflverse's (the actual starter once a game is played, the most recent starter before).
function heroQb(g, teamName, nflverseQb) {
  return (!isFinal(g) && (bookQb(g, teamName) || boardQb(g, teamName))) || nflverseQb;
}
// The value board's projected starter (its feed): the team's QB with the most projected attempts.
// Used before the books post QB props, so a starter on IR doesn't stay in the header all week.
function boardQb(g, teamName) {
  const t = DATA.teams[teamName];
  if (!boardGame(g) || !t) return null;
  let best = null;
  for (const [k, v] of Object.entries(BOARD.players)) {
    if (!k.startsWith(t.abbr + "|") || v.pos !== "QB" || !(v.p && v.p.pass_att > 0)) continue;
    if (!best || v.p.pass_att > best.p.pass_att) best = v;
  }
  return best ? best.n : null;
}

// A page on the shared frame (a #pageControls row under its title; rhyman7.github.io's DESIGN.md)
// has no header row of its own, so the week control is built into that row: on a computer a
// stepper (previous week, a list of every week, next week), on a phone the week strip.
function initWeekPicker(host) {
  if (!SEASON || LIVE_WEEK == null || host.querySelector(".weekbox")) return;
  const page = document.body.dataset.page;
  const shown = page === "week" || page === "matchup" ? VIEW_WEEK : null;
  const cur = shown != null ? shown : LIVE_WEEK;
  const weeks = SEASON.weeks.map(w => w.week);
  const day = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const what = w => (w === LIVE_WEEK ? "this week" : w < LIVE_WEEK ? "final scores" : "schedule");
  const at = weeks.indexOf(cur), prev = at > 0 ? weeks[at - 1] : null, next = at >= 0 && at < weeks.length - 1 ? weeks[at + 1] : null;
  const arrow = d => `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"></path></svg>`;
  const step = (w, label, d) => w == null
    ? `<span class="wp-step off" aria-hidden="true">${arrow(d)}</span>`
    : `<a class="wp-step" href="${weekHref(w)}" aria-label="${label} week, ${weekName(w)}" title="${weekName(w)}: ${what(w)}">${arrow(d)}</a>`;
  const box = document.createElement("div");
  box.className = "weekbox no-print";
  box.innerHTML = `<div class="weekpick" role="group" aria-label="Week">${step(prev, "Previous", "M15 5l-7 7 7 7")}<select class="wp-sel" aria-label="Week">${
    weeks.map(w => `<option value="${w}"${w === cur ? " selected" : ""}>${weekName(w)}${w === LIVE_WEEK ? " (now)" : ""}</option>`).join("")
  }</select>${step(next, "Next", "M9 5l7 7-7 7")}</div>` +
    `<div class="weeknav" role="navigation" aria-label="Weeks">` + SEASON.weeks.map(w => {
      const state = w.week === LIVE_WEEK ? "now" : w.week < LIVE_WEEK ? "past" : "next";
      const dates = w.from && w.to ? `, ${w.from === w.to ? day(w.from) : day(w.from) + " to " + day(w.to)}` : "";
      return `<a href="${weekHref(w.week)}" class="wk ${state}${PLAYOFF_TABS[w.week] ? " wk-post" : ""}${w.week === shown ? " sel" : ""}"${w.week === shown ? ' aria-current="page"' : ""} title="${escapeHtml(`${weekName(w.week)}${dates}: ${what(w.week)}`)}">${weekTab(w.week)}</a>`;
    }).join("") + `</div>`;
  // where it goes: the page's own slot, else after the back link, else first in the row
  const slot = host.querySelector(":scope > .week-slot"), back = host.querySelector(":scope > .back-link");
  if (slot) slot.replaceWith(box); else if (back) back.insertAdjacentElement("afterend", box); else host.insertAdjacentElement("afterbegin", box);
  const sel = box.querySelector(".wp-sel");
  sel.addEventListener("change", () => { location.href = weekHref(+sel.value); });
  window.addEventListener("pageshow", () => { sel.value = String(cur); });   // back from another week: show this one again
  // the phone strip scrolls sideways and starts on the week in view
  const strip = box.querySelector(".weeknav"), focus = strip.querySelector(".sel") || strip.querySelector(".now");
  const fit = () => { if (focus && strip.clientWidth) strip.scrollLeft = focus.offsetLeft - strip.offsetLeft - (strip.clientWidth - focus.offsetWidth) / 2; };
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener("resize", fit);
}

// The week strip in the top bar, just left of the player search: one link per week,
// ending at the season's last week. Finished weeks open their scores, later weeks their schedule.
function initWeekNav() {
  const host = document.getElementById("pageControls");
  if (host) { initWeekPicker(host); return; }
  const nav = document.querySelector(".topbar .topnav");
  if (!nav || !SEASON || LIVE_WEEK == null || nav.querySelector(".weeknav")) return;
  const page = document.body.dataset.page;
  const shown = page === "week" || page === "matchup" ? VIEW_WEEK : null;
  const day = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const el = document.createElement("div");
  el.className = "weeknav no-print";
  el.setAttribute("role", "navigation");
  el.setAttribute("aria-label", "Weeks");
  el.innerHTML = `<span class="wk-label">Week</span>` + SEASON.weeks.map(w => {
    const state = w.week === LIVE_WEEK ? "now" : w.week < LIVE_WEEK ? "past" : "next";
    const what = state === "now" ? "this week" : state === "past" ? "final scores" : "schedule";
    const dates = w.from && w.to ? `, ${w.from === w.to ? day(w.from) : day(w.from) + " to " + day(w.to)}` : "";
    return `<a href="${weekHref(w.week)}" class="wk ${state}${PLAYOFF_TABS[w.week] ? " wk-post" : ""}${w.week === shown ? " sel" : ""}"${w.week === shown ? ' aria-current="page"' : ""} title="${escapeHtml(`${weekName(w.week)}${dates}: ${what}`)}">${weekTab(w.week)}</a>`;
  }).join("");
  // the strip and the search box travel together, so the last week stays beside the search
  const tools = document.createElement("div");
  tools.className = "navtools";
  tools.appendChild(el);
  const search = nav.querySelector(".psearch");
  if (search) tools.appendChild(search);
  nav.appendChild(tools);
  // "This Week's Matchups" is only the page on screen when the board shows this week
  if (page === "week" && VIEW_WEEK !== LIVE_WEEK) nav.querySelectorAll(":scope > a.active").forEach(a => a.classList.remove("active"));

  // Keep everything on one row when it can be: if the strip had to drop to a second row,
  // try the short page names. On phones the strip scrolls sideways, starting on the week in view.
  const first = nav.querySelector(":scope > a");
  const dropped = () => !!first && tools.offsetTop > first.offsetTop + 8;
  const focus = el.querySelector(".sel") || el.querySelector(".now");
  const fit = () => {
    nav.classList.remove("nav-tight");
    if (dropped()) {
      nav.classList.add("nav-tight");
      if (dropped()) nav.classList.remove("nav-tight");
    }
    if (focus) el.scrollLeft = focus.offsetLeft - (el.clientWidth - focus.offsetWidth) / 2;
  };
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener("resize", fit);
  el.addEventListener("wheel", e => {
    if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    el.scrollLeft += e.deltaY;
    e.preventDefault();
  }, { passive: false });
}

function loadError(target) {
  target.innerHTML = `<div class="empty-note">Couldn't load the stats. Try refreshing in a minute.</div>`;
}

// Filled in after load: live game state from ESPN (live.js), ESPN's current
// betting line (live.js) and the kickoff forecast (weather.js). All keyed by game id.
const LIVE = {};    // { [id]: { state, detail, away, home, possession, ... } }
const LINES = {};   // { [id]: { details: "CLE -2.5", total: 38.5 } }
const WX = {};      // { [id]: { icon, text, temp, pop, wind } }
function liveFor(g) { return LIVE[g.id] || null; }

// nflverse abbreviations that ESPN writes differently.
const ESPN_ABBR = { LA: "LAR", WAS: "WSH" };
function abbrOf(name) {
  const t = DATA.teams[name];
  return t ? t.abbr : name;
}
function espnAbbrOf(name) {
  const a = abbrOf(name);
  return ESPN_ABBR[a] || a;
}

function scheduleGames() {
  return (DATA.schedule && DATA.schedule.games) || [];
}

function findGame(id) {
  return scheduleGames().find(g => g.id === id) || null;
}

// Kickoff as a Date. Uses `start` (UTC) when the data has it, otherwise gameday +
// gametime, which nflverse gives in US Eastern time.
function gameStart(g) {
  if (g.start) return new Date(g.start);
  if (!g.gametime) return new Date(g.gameday + "T12:00:00");
  const guess = new Date(`${g.gameday}T${g.gametime}:00Z`);
  // Eastern is UTC-4 in daylight time and UTC-5 otherwise; ask the browser which applies.
  const etHour = +new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", hourCycle: "h23" }).format(guess);
  const offset = (guess.getUTCHours() - etHour + 24) % 24;
  return new Date(guess.getTime() + offset * 3600 * 1000);
}

function isFinal(g) {
  return g.awayScore !== null && g.awayScore !== undefined && g.homeScore !== null && g.homeScore !== undefined;
}

function fmtRecord(t) {
  return `${t.record.w}-${t.record.l}${t.record.t ? "-" + t.record.t : ""}`;
}

// Current line for a game: ESPN's (live.js) when it names one of the two teams,
// otherwise the weekly nflverse line. spread = points the favorite gives;
// fav = "away" or "home". nflverse spread_line: positive = home team favored.
function lineFor(g) {
  let fav = null, spread = null, pick = false;
  const cur = LINES[g.id];
  if (cur && cur.details) {
    if (/^(even|pk|pick)/i.test(cur.details)) pick = true;
    else {
      const m = cur.details.match(/^(.+?)\s+-(\d+(?:\.\d+)?)$/);
      if (m) {
        const ab = m[1].trim().toUpperCase();
        if (ab === espnAbbrOf(g.away).toUpperCase() || ab === abbrOf(g.away).toUpperCase()) fav = "away";
        else if (ab === espnAbbrOf(g.home).toUpperCase() || ab === abbrOf(g.home).toUpperCase()) fav = "home";
        if (fav) spread = parseFloat(m[2]);
      }
    }
  }
  if (!pick && !fav && g.spread !== null && g.spread !== undefined) {
    if (g.spread === 0) pick = true;
    else { fav = g.spread > 0 ? "home" : "away"; spread = Math.abs(g.spread); }
  }
  const total = cur && cur.total != null ? cur.total : (g.total || null);
  if (!pick && !fav && total == null) return null;
  return { fav, spread, pick, total };
}

const MINUS = "\u2212";   // a real minus sign for the numbers on the page
function dispNum(v) { return String(v).replace("-", MINUS); }

// The current spread as "CLE −2.5" / "Pick'em", and the current total as "Total 38.5".
function spreadText(g) {
  const ln = lineFor(g);
  if (!ln) return "";
  return ln.pick ? "Pick'em" : ln.fav ? `${abbrOf(g[ln.fav])} ${MINUS}${ln.spread}` : "";
}
function heroTotalText(g) {
  const ln = lineFor(g);
  return ln && ln.total != null ? `Total ${ln.total}` : "";
}

// Implied team totals from the current spread and O/U: favorite = (total + spread) / 2.
function impliedTotals(g) {
  const ln = lineFor(g);
  if (!ln || ln.total == null) return null;
  const half = ln.pick || !ln.fav ? 0 : ln.spread / 2;
  const fav = ln.total / 2 + half, dog = ln.total / 2 - half;
  const away = ln.fav === "home" ? dog : fav, home = ln.fav === "home" ? fav : dog;
  return { away: +away.toFixed(1), home: +home.toFixed(1) };
}
function impliedText(g) {
  const it = impliedTotals(g);
  return it ? `Implied ${abbrOf(g.away)} ${it.away}, ${abbrOf(g.home)} ${it.home}` : "";
}

// Line movement since the opener (openFor: the board's first line, else g.lineOpen; + = home favored).
function spreadLabel(g, homeSpread) {
  if (homeSpread == null) return null;
  if (homeSpread === 0) return "PK";
  return homeSpread > 0 ? `${abbrOf(g.home)} ${MINUS}${homeSpread}` : `${abbrOf(g.away)} ${MINUS}${-homeSpread}`;
}
// What the line opened at, for whichever of the spread and total has moved since:
// { when: "Wed", spread: "LA −3" or null, total: 43.5 or null }. null when there is nothing to compare.
// The opener: the value board's first line for the game (its line history, often the week before)
// when it is older than this site's first price of the week (g.lineOpen); same sign (+ = home favored).
function openFor(g) {
  const bg = boardGame(g), o = bg && bg.open;
  if (o && o.at && (!g.lineOpen || !g.lineOpen.at || o.at < g.lineOpen.at)) return { spread: o.spread, total: o.total, at: o.at, board: true };
  return g.lineOpen;
}
function lineMove(g) {
  const o = openFor(g), ln = lineFor(g);
  if (!o || !ln || isFinal(g)) return null;
  const cur = ln.pick ? 0 : ln.fav === "home" ? ln.spread : ln.fav === "away" ? -ln.spread : null;
  const d = o.at ? new Date(o.at + "T12:00:00") : null;
  const when = !d ? "earlier" : d.toLocaleDateString(undefined, o.board ? { month: "short", day: "numeric" } : { weekday: "short" });
  return {
    when,
    spread: cur != null && o.spread != null && Math.abs(cur - o.spread) >= 0.5 ? spreadLabel(g, o.spread) : null,
    total: ln.total != null && o.total != null && Math.abs(ln.total - o.total) >= 0.5 ? o.total : null,
  };
}
function lineMoveBits(m) {
  return [m.spread ? `spread opened ${m.spread}` : null, m.total != null ? `total opened ${m.total}` : null].filter(Boolean);
}
function lineMoveText(g) {
  const m = lineMove(g);
  if (!m) return "";
  const bits = lineMoveBits(m);
  return bits.length ? `Since ${m.when}: ${bits.join(", ")}` : `No line move since ${m.when}`;
}

function refText(g) {
  const r = g.referee && DATA.referees ? DATA.referees[g.referee] : null;
  if (!g.referee) return "";
  if (!r) return `Referee ${g.referee}`;
  const n = r.o + r.u;
  return `Referee ${g.referee}. ${r.g} games ${DATA.refereeSeasons}, overs ${r.o}-${r.u}${r.p ? "-" + r.p : ""}${n ? ` (${Math.round((100 * r.o) / n)}%)` : ""}, ${r.ppg} pts/G`;
}

// The roof-or-forecast slot under the game header: an indoor game just names its roof
// ("Dome"); an outdoor game shows the kickoff forecast once it has loaded.
function heroWxText(g) {
  if (g.indoor === true) return roofLabel(g) || "Indoors";
  const w = isFinal(g) ? null : WX[g.id];
  if (!w) return roofLabel(g) || "";
  return [w.text, `${w.temp}° at kickoff`,
    w.pop != null ? `${w.pop}% chance of rain` : null, w.wind != null ? `wind ${w.wind} mph` : null]
    .filter(Boolean).join(", ");
}

function roofLabel(g) {
  if (g.indoor === true) return { dome: "Dome", closed: "Roof closed" }[g.roof] || "Indoors";
  if (g.indoor === false) return g.roof === "open" ? "Roof open" : "Outdoors";
  return { dome: "Dome", closed: "Roof closed", open: "Roof open", outdoors: "Outdoors" }[g.roof] || null;
}

/* ---------------- One game: header, Head to Head, team cards ---------------- */

// Used by the matchup page and Print all.
function renderMatchupParts(g) {
  const away = DATA.teams[g.away], home = DATA.teams[g.home];
  const edges = `
    <h3 class="section-title">Head to head</h3>
    <div class="edge-grid">
      ${edgePanel(away, home)}
      ${edgePanel(home, away)}
    </div>
    ${pacePanel(away, home)}
    <p class="edge-key">Longer bar, better rank. Ranks are out of 32. The edge goes to whichever side is better by at least one league standard deviation (so it counts how big the gap is, not just rank spots). Adj. rows are adjusted for the offenses and defenses each team has faced, as on the EPA page; the per-game rows are not, so a soft or hard schedule shows in them. Rush Yds / Att is yards per rush attempt, gained by the offense and allowed by the defense; INT compares interceptions thrown by the offense with interceptions made by the defense. EPA / play (expected points added) and Success % use every pass and run play from nflverse play-by-play; for a defense, lower is better.${hasSitu() ? "<span class=\"edge-key-x\"> A red zone trip is a drive that ran a play inside the 20: RZ trips / G is how many a team makes (or allows) per game, Red zone TD % is the share that ended in a touchdown, and Pts / RZ trip is the points per trip at 7 for a touchdown and 3 for a field goal. Explosive % counts passes of 20+ yards and runs of 10+ per play; Pass 20+ % and Rush 10+ % split it by play type. Sack and pressure rates are per dropback (pressures are Pro Football Reference's count); for an offense lower is better, for a defense higher.</span>" : ""}</p>`;
  const cards = `<h3 class="section-title">Full team stats</h3>` + renderTeamCard(away, heroQb(g, g.away, g.awayQb)) + renderTeamCard(home, heroQb(g, g.home, g.homeQb));
  return { head: renderHero(g, away, home), edges: edges + renderBetting(away, home), cards };
}

function renderHero(g, away, home) {
  const final = isFinal(g);
  const d = gameStart(g);
  const day = d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  const time = final ? "Final" : !g.gametime ? "Time TBD"
    : d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", timeZoneName: "short" });
  const facts = [
    `${day}, ${time}`,
    [g.stadium, g.city].filter(Boolean).join(", "),
  ].filter(Boolean).map(f => `<span>${escapeHtml(f)}</span>`);
  facts.push(`<span class="hero-wx" id="heroWx">${escapeHtml(heroWxText(g))}</span>`);
  if (g.neutral) facts.push(`<span>Neutral site</span>`);
  if (g.divisional) facts.push(`<span>Division game</span>`);
  const line = spreadText(g), total = heroTotalText(g), imp = impliedText(g), move = lineMoveText(g);

  return `
  <div class="mh-week">${g.round ? (g.round === "Super Bowl" ? "Super Bowl" : `${escapeHtml(g.round)} round`) : `Week ${DATA.schedule.week}`}</div>
  <div class="game-hero">
    ${heroTeam(away, g.neutral ? "Team 1" : "Away", final ? g.awayScore : null, final ? g.homeScore : null, "away", heroQb(g, g.away, g.awayQb), g.awayRecord)}
    <div class="hero-mid">
      <div class="hero-live" id="heroLive" hidden></div>
      <div class="hero-line" id="heroLine"${line ? "" : " hidden"}>${escapeHtml(line)}</div>
      <div class="hero-total" id="heroTotal"${total ? "" : " hidden"}>${escapeHtml(total)}</div>
      <div class="hero-info hero-implied" id="heroImplied"${imp ? "" : " hidden"}>${escapeHtml(imp)}</div>
      <div class="hero-info hero-move" id="heroMove"${move ? "" : " hidden"}>${escapeHtml(move)}</div>
    </div>
    ${heroTeam(home, g.neutral ? "Team 2" : "Home", final ? g.homeScore : null, final ? g.awayScore : null, "home", heroQb(g, g.home, g.homeQb), g.homeRecord)}
  </div>
  <div class="hero-facts">${facts.join("")}</div>
  ${refText(g) ? `<div class="hero-ref">${escapeHtml(refText(g))}</div>` : ""}
  ${heroBoard(g)}`;
}

// The value board's view of this game, under the header: its projected line and total next to
// the market's, any bet it flags, and links to the game on the board and to the parlay tool.
function heroBoard(g) {
  const bg = boardGame(g);
  if (!bg || isFinal(g)) return "";
  const gap = bg.mkt_spread != null ? bg.margin - bg.mkt_spread : null;
  const lean = gap == null || Math.abs(gap) < 0.5 ? "" : ` (${abbrOf(gap > 0 ? g.home : g.away)} side by ${Math.abs(gap).toFixed(1)})`;
  const bets = bg.bets.length
    ? (bg.bets.some(b => b.stake > 0) ? "" : `<span class="vb-none">No bet.</span> `) + boardBetsHtml(bg.bets)
    : `<span class="vb-none">Not on the bet sheet</span>`;
  return `<div class="hero-board">
    <span class="vb-lbl">Value board</span>
    <span>Line <b>${escapeHtml(boardSpreadText(g, bg))}</b>${escapeHtml(lean)}</span>
    <span>Total <b>${bg.total.toFixed(1)}</b></span>
    ${bets}
    <span class="vb-links"><a href="${boardGameUrl(g)}">Open on the value board</a> · <a href="${PARLAY_URL}">Parlay tool</a></span>
  </div>`;
}

// Fill the current line and the forecast into a header that is already on the page.
function refreshHero(g) {
  for (const [id, fn] of [["heroLine", spreadText], ["heroTotal", heroTotalText], ["heroImplied", impliedText], ["heroMove", lineMoveText]]) {
    const el = document.getElementById(id);
    if (el) { const t = fn(g); el.textContent = t || ""; el.hidden = !t; }
  }
  const wx = document.getElementById("heroWx");
  if (wx) wx.textContent = heroWxText(g);
}

// weekRecord: the team's record going into another week's game (week files only); the
// header then leaves out the rating, which is this week's.
function heroTeam(t, side, score, otherScore, sideKey, qb, weekRecord) {
  const rec = (weekMode() !== "current" && weekRecord != null ? weekRecord : `${fmtRecord(t)}, SRS ${dispNum(t.record.srs)}`)
    + (qb ? `. ${qb} at QB` : "");
  const lost = score !== null && otherScore !== null && score < otherScore;
  return `
    <div class="hero-team" data-side="${sideKey}" style="${teamVars(t.abbr)}">
      <div class="hero-side">${side}</div>
      <div class="hero-name">${teamLink(t)}</div>
      <div class="hero-score${lost ? " lost" : ""}"${score === null ? " hidden" : ""}>${score === null ? "" : score}</div>
      <div class="hero-rec">${escapeHtml(rec)}</div>
    </div>`;
}

// Rank a value among all 32 teams. higherIsBetter decides direction; ties share the lower rank.
function leagueRank(getter, value, higherIsBetter) {
  const all = Object.values(DATA.teams).map(getter);
  return 1 + all.filter(v => (higherIsBetter ? v > value : v < value)).length;
}

const EDGE_ROWS = [
  // label, offense getter, defense getter, offense higher-better, defense higher-better, number format (optional)
  ["Points / G", t => t.offense.ppg, t => t.defense.papg, true, false],
  ["Rush Yds / G", t => t.offense.rushYdsG, t => t.defense.rushYdsG, true, false],
  ["Pass Yds / G", t => t.offense.passYdsG, t => t.defense.passYdsG, true, false],
  ["INT / G", t => t.offense.int, t => t.defense.int, false, true],
];
// Touchdowns per game: few per game, so noisy; on screen only, under their own label.
const TD_GROUP = ["Touchdowns (per game)", [
  ["Rush TD / G", t => t.offense.rushTdG, t => t.defense.rushTdG, true, false],
  ["Pass TD / G", t => t.offense.passTdG, t => t.defense.passTdG, true, false],
]];

// Yards per rush attempt, on the row under Rush Yds / G (left out if the data file predates it).
const PASS_COMP_ROW = ["Pass Yds / Comp", t => t.offense.passYdsComp, t => t.defense.passYdsComp, true, false, v => v.toFixed(2)];
const YPA_ROW = ["Rush Yds / Att", t => t.offense.rushYdsAtt, t => t.defense.rushYdsAtt, true, false, v => v.toFixed(2)];

const EFF_ROWS = [
  ["EPA / play", t => t.eff.off.epa, t => t.eff.def.epa, true, false],
  ["Success %", t => t.eff.off.sr, t => t.eff.def.sr, true, false],
];
// The same, adjusted for the offenses and defenses each team has faced (data/epa.json).
const f3 = v => (v >= 0 ? "+" : "") + v.toFixed(3);
const ADJ_ROWS = [
  ["EPA / play, adj.", t => t.adj.off.adj, t => t.adj.def.adj, true, false, f3],
  ["Pass EPA, adj.", t => t.adj.off.pass, t => t.adj.def.pass, true, false, f3],
  ["Rush EPA, adj.", t => t.adj.off.rush, t => t.adj.def.rush, true, false, f3],
  ["Success %", t => t.eff.off.sr, t => t.eff.def.sr, true, false],
];
function hasAdj() { return Object.values(DATA.teams).every(t => t.adj && t.adj.off && t.adj.def && t.eff); }
// Red zone, 3rd down, big plays and pass rush (t.situ, from scripts/situational.py), in labeled groups
// under the rows above. A row is shown only when every team has the number.
const sv = (side, key) => t => t.situ && t.situ[side][key] ? t.situ[side][key].v : null;
const SITU_GROUPS = [
  ["Finishing drives", [
    ["RZ trips / G", sv("off", "rzTripsG"), sv("def", "rzTripsG"), true, false, v => v.toFixed(1)],
    ["Red zone TD %", sv("off", "rzTd"), sv("def", "rzTd"), true, false, v => v.toFixed(1)],
    ["Pts / RZ trip", sv("off", "rzPts"), sv("def", "rzPts"), true, false, v => v.toFixed(2)],
    ["3rd down %", sv("off", "third"), sv("def", "third"), true, false, v => v.toFixed(1)],
  ]],
  ["Big plays", [
    ["Explosive %", sv("off", "explosive"), sv("def", "explosive"), true, false, v => v.toFixed(1)],
    ["Pass 20+ %", sv("off", "expPass"), sv("def", "expPass"), true, false, v => v.toFixed(1)],
    ["Rush 10+ %", sv("off", "expRush"), sv("def", "expRush"), true, false, v => v.toFixed(1)],
  ]],
  ["Pass rush vs protection", [
    ["Sack rate %", sv("off", "sackRate"), sv("def", "sackRate"), false, true, v => v.toFixed(1)],
    ["Pressure %", sv("off", "pressureRate"), sv("def", "pressureRate"), false, true, v => v.toFixed(1)],
  ]],
];
function hasSitu() { return Object.values(DATA.teams).every(t => t.situ); }
function edgeRows() {
  const teams = Object.values(DATA.teams);
  const rows = EDGE_ROWS.slice();
  if (teams.every(t => typeof t.offense.rushYdsAtt === "number" && typeof t.defense.rushYdsAtt === "number")) rows.splice(2, 0, YPA_ROW);
  if (teams.every(t => typeof t.offense.passYdsComp === "number" && typeof t.defense.passYdsComp === "number")) rows.splice(rows.findIndex(r => r[0] === "Pass Yds / G") + 1, 0, PASS_COMP_ROW);
  if (hasAdj()) rows.splice(1, 0, ...ADJ_ROWS);
  else if (teams.every(t => t.eff)) rows.splice(1, 0, ...EFF_ROWS);
  rows.push(TD_GROUP[0], ...TD_GROUP[1]);
  if (hasSitu()) {
    for (const [group, list] of SITU_GROUPS) {
      const ok = list.filter(([, og, dg]) => teams.every(t => og(t) != null && dg(t) != null));
      if (ok.length) rows.push(group, ...ok);
    }
  }
  return rows;
}

// How far a value sits from the league average, in standard deviations, signed so better is positive.
// Head to Head names the side with the better league rank on every row (Even only when the two
// ranks are equal). The bar turns team color only when that side is also at least EDGE_SD better
// after this scaling, so a big edge still stands out by the size of the gap, not just rank spots.
// Same rule on the NFL and CFB sites.
const EDGE_SD = 1.0;
function zScore(getter, value, higherIsBetter) {
  const all = Object.values(DATA.teams).map(getter).filter(v => typeof v === "number");
  const m = all.reduce((a, b) => a + b, 0) / all.length;
  const sd = Math.sqrt(all.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, all.length - 1)) || 1;
  return (higherIsBetter ? 1 : -1) * (value - m) / sd;
}

// One offense against the other defense, stat by stat. Each side's bar grows from the
// middle with its league rank (longer = better); a side with a big edge shows in its color.
function edgePanel(offTeam, defTeam) {
  const n = Object.keys(DATA.teams).length;
  const ov = teamVars(offTeam.abbr), dv = teamVars(defTeam.abbr);
  const oa = escapeHtml(offTeam.abbr), da = escapeHtml(defTeam.abbr);
  let extra = false;  // rows after the first group label are the newer ones; print leaves them out
  const rows = edgeRows().map(row => {
    if (typeof row === "string") { extra = true; return `<div class="tape-group">${escapeHtml(row)}</div>`; }
    const [label, offGet, defGet, offHi, defHi, fmt] = row;
    const show = v => dispNum(fmt ? fmt(v) : v);
    const o = offGet(offTeam), d = defGet(defTeam);
    const or = leagueRank(offGet, o, offHi), dr = leagueRank(defGet, d, defHi);
    const gap = zScore(offGet, o, offHi) - zScore(defGet, d, defHi);
    const side = or < dr ? "off" : dr < or ? "def" : "";   // better rank gets the edge; Even only on a tie
    const big = gap >= EDGE_SD ? "off" : gap <= -EDGE_SD ? "def" : "";   // colored bar: big edges only
    const w = r => Math.round(((n + 1 - r) / n) * 100);
    const edge = side === "off" ? `<b class="tc" style="${ov}">${oa}</b>`
      : side === "def" ? `<b class="tc" style="${dv}">${da}</b>` : `<span class="even">Even</span>`;
    return `<div class="tape${extra ? " tape-x" : ""}">
      <span class="lbl">${label}</span>
      <span class="num"><b>${show(o)}</b> <span class="rk">#${or}</span></span>
      <span class="tl"><i class="tb${side === "off" && big === "off" ? " on" : ""}" style="width:${w(or)}%;${ov}"></i></span>
      <span class="tr"><i class="tb${side === "def" && big === "def" ? " on" : ""}" style="width:${w(dr)}%;${dv}"></i></span>
      <span><b>${show(d)}</b> <span class="rk">#${dr}</span></span>
      <span class="num edge">${edge}</span>
    </div>`;
  }).join("");

  return `
  <div class="edge-panel">
    <h4><span class="tc" style="${ov}">${oa} offense</span> against <span class="tc" style="${dv}">${da} defense</span></h4>
    <div class="tape tape-h"><span></span><span class="num">${oa} offense</span><span></span><span></span><span>${da} defense</span><span class="num">Edge</span></div>
    ${rows}
  </div>`;
}

// Pace and tendency for both teams (t.pace): plays per game, seconds between snaps in neutral
// situations and early-down pass rate over expected. Combined plays are compared with the league.
function pacePanel(a, h) {
  if (!a || !h || !a.pace || !h.pace || !a.pace.ppg || !h.pace.ppg) return "";
  const teams = Object.values(DATA.teams).filter(t => t.pace && t.pace.ppg);
  const lg = 2 * teams.reduce((s, t) => s + t.pace.ppg.v, 0) / teams.length;
  const both = a.pace.ppg.v + h.pace.ppg.v;
  const cell = (x, unit) => x ? `<b>${dispNum(x.v.toFixed(1))}${unit || ""}</b> <span class="rk">#${x.rank}</span>` : "—";
  const proe = x => x ? `<b>${x.v > 0 ? "+" : ""}${dispNum(x.v.toFixed(1))}%</b> <span class="rk">#${x.rank}</span>` : "—";
  const row = t => `<tr>
      <td><span class="pace-team">${slabHtml(t.abbr, t.abbr)} ${teamLink(t)}</span></td>
      <td class="num">${cell(t.pace.ppg)}</td>
      <td class="num">${cell(t.pace.spp)}</td>
      <td class="num">${proe(t.pace.proe)}</td>
    </tr>`;
  return `<div class="pace-panel">
    <div class="pace-head">
      <h4>Pace and tendency</h4>
      <span class="pace-sum">Both teams combined: <b>${both.toFixed(1)} plays per game</b> (league average ${lg.toFixed(1)})</span>
    </div>
    <div class="pace-scroll"><table>
      <thead><tr><th>Team</th><th class="num">Plays / G</th><th class="num">Seconds / play (neutral)</th><th class="num">Pass rate over expected</th></tr></thead>
      <tbody>${row(a)}${row(h)}</tbody>
    </table></div>
    <p class="bet-note">Neutral = one-score games, first three quarters. Pass rate over expected is early downs, from nflverse's play-by-play model. Rank 1 = most plays, fastest pace, most pass-heavy.</p>
  </div>`;
}

// Usage block in a team card (t.usage): snap %, target and air-yards share, last three games.
function usageBlock(t) {
  const u = t.usage;
  if (!u || !u.targets || !u.targets.length) return "";
  const hasSnap = u.targets.some(r => r.snap != null);
  const name = (r, kind) => r.log && DATA.gameLogs && DATA.gameLogs[r.log]
    ? `<button type="button" class="plink" data-log="${escapeHtml(r.log)}" data-kind="${kind}" data-pos="${escapeHtml(r.pos || "")}" data-name="${escapeHtml(r.player)}">${escapeHtml(r.player)}</button>`
    : escapeHtml(r.player);
  const trend = r => {
    const d = r.ts3 - r.ts;
    const cls = d >= 2 ? "up" : d <= -2 ? "down" : "";
    return `<span class="trend ${cls}">${cls === "up" ? "↑ " : cls === "down" ? "↓ " : ""}${r.ts3.toFixed(1)}%</span>`;
  };
  const rows = u.targets.map(r => `<tr>
      <td>${name(r, "receiving")}</td>
      <td class="pos-cell">${escapeHtml(r.pos || "")}</td>
      ${hasSnap ? `<td class="num">${r.snap == null ? "—" : r.snap + "%"}</td>` : ""}
      <td class="num"><span class="share"><i style="width:${Math.min(100, Math.round(r.ts / 40 * 100))}%"></i></span><b>${r.ts.toFixed(1)}%</b></td>
      <td class="num">${r.as.toFixed(1)}%</td>
      <td class="num">${trend(r)}</td>
    </tr>`).join("");
  const carries = (u.carries || []).map(c => `<span class="usage-chip">${name(c, "rushing")} <b>${c.cs.toFixed(1)}%</b></span>`).join("");
  return `<div class="usage-block">
    <h4>Usage</h4>
    <div class="table-block"><table>
      <thead><tr><th>Player</th><th>Pos</th>${hasSnap ? `<th class="num">Snap %</th>` : ""}<th class="num">Target share</th><th class="num">Air yds</th><th class="num" title="Target share over the team's last three games">Last 3</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${carries ? `<div class="usage-carries"><span class="lbl">Carry share</span>${carries}</div>` : ""}
    <p class="bet-note">Target share = share of team targets; Air yds = share of the team's air yards; Last 3 = target share over the last three games (arrow when it moved 2 points or more).${hasSnap ? " Snap % = offensive snaps played." : ""}</p>
  </div>`;
}

/* ---------------- Betting trends (ATS and over/under) ---------------- */
// t.betting = { ats, fav, dog, home, away: {w,l,p}, ou: {o,u,p}, games: [{ w, opp, at, line, score, ats, total, ou }] }
// line is the team's own closing spread from nflverse (negative = favored).

// Collapsed by default: a team's record against the spread over a few games doesn't predict the
// next one (the closing line already prices what's behind it), so it's there to look up, not lead.
function renderBetting(a, b) {
  if (!a || !b || !a.betting || !b.betting) return "";
  return `<details class="bet-section bet-fold no-print">
    <summary><h3 class="section-title">Betting trends</h3><span class="bet-fold-note">ATS and over/under records, game by game. Show</span></summary>
    <p class="edge-key bet-caution">A record against the spread over a handful of games doesn't predict the next one: the closing line already prices what's behind it. Use these to look up results, not to pick sides.</p>
    <div class="edge-grid">${bettingPanel(a)}${bettingPanel(b)}</div>
    <p class="edge-key">Against the spread (ATS) and over/under records use each game's closing line from nflverse. W-L-P = wins, losses and pushes.</p>
  </details>`;
}

function fmtLine(x) {
  if (x === null || x === undefined) return "—";
  return x === 0 ? "PK" : x > 0 ? `+${x}` : `${x}`;
}
function wlp(r) { return `${r.w}-${r.l}${r.p ? "-" + r.p : ""}`; }
function pct(n, d, what) { return `<span class="rk">${d ? Math.round((100 * n) / d) + "%" + (what || "") : ""}</span>`; }

function bettingPanel(t) {
  const b = t.betting;
  const chip = (label, r) => `<div class="bet-chip"><span class="lbl">${label}</span><b>${wlp(r)}</b>${pct(r.w, r.w + r.l)}</div>`;
  const ouChip = `<div class="bet-chip"><span class="lbl">Over/under</span><b>${b.ou.o}-${b.ou.u}${b.ou.p ? "-" + b.ou.p : ""}</b>${pct(b.ou.o, b.ou.o + b.ou.u, " over")}</div>`;
  const rows = b.games.slice().reverse().map(g => `<tr>
    <td>${g.w}</td><td>${g.at ? "@" : "vs"} ${escapeHtml(g.opp)}</td><td class="num">${dispNum(fmtLine(g.line))}</td>
    <td class="num">${escapeHtml(g.score)}</td><td class="num"><span class="tag ${g.ats}">${g.ats}</span></td>
    <td class="num">${g.total != null ? g.total : "—"}</td><td class="num">${g.ou ? `<span class="tag ${g.ou === "O" ? "W" : g.ou === "U" ? "L" : "P"}">${g.ou}</span>` : "—"}</td></tr>`).join("");
  return `<div class="edge-panel bet-panel" style="${teamVars(t.abbr)}">
    <h4>${escapeHtml(t.team)}</h4>
    <div class="bet-chips">${chip("ATS", b.ats)}${chip("Favorite", b.fav)}${chip("Underdog", b.dog)}${chip("Home", b.home)}${chip("Away", b.away)}${ouChip}</div>
    ${b.games.length ? `<table class="edge-table">
      <thead><tr><th>Wk</th><th>Opp</th><th class="num">Line</th><th class="num">Score</th><th class="num">ATS</th><th class="num">Total</th><th class="num">O/U</th></tr></thead>
      <tbody>${rows}</tbody></table>` : `<div class="empty-note">No games with a line yet.</div>`}
  </div>`;
}

/* ---------------- Team card ---------------- */

// A starter who joined mid-season (a trade or signing) has no stats in his new team's tables, so the
// matchup card adds his rows from his old team's tables, tagged "with ARI" (Nov 16, 2026).
function newQbRows(t, qb) {
  const out = { passing: null, rushing: null };
  if (!qb || (t.passing || []).some(r => normName(r.player) === normName(qb))) return out;
  for (const o of Object.values(DATA.teams)) {
    if (o === t) continue;
    for (const k of ["passing", "rushing"]) {
      const r = (o[k] || []).find(x => normName(x.player) === normName(qb));
      if (r && !out[k]) out[k] = { ...r, from: o.abbr };
    }
  }
  return out;
}

function renderTeamCard(t, qb) {
  if (!t) return "";
  const nq = newQbRows(t, qb);
  const addQb = (rows, r) => r ? [r, ...(rows || [])] : rows;
  const avg = DATA.leagueAverage;
  const gr = DATA.gaugeRanges;
  const pop = kind => (dpHas(t) ? { team: t.team, kind } : null);

  return `
  <div class="team-card" data-team="${escapeHtml(t.team)}" style="${teamVars(t.abbr)}">
    <div class="team-card-header">
      <div class="team-name-block">
        ${slabHtml(t.abbr, t.abbr)}
        <h2>${teamLink(t)}</h2>
        <div class="record"><b>${t.record.w}-${t.record.l}${t.record.t ? "-" + t.record.t : ""}</b></div>
      </div>
      <div class="rating-badges">
        ${badge("SoS", t.record.sos)}
        ${badge("OSRS", t.record.osrs)}
        ${badge("DSRS", t.record.dsrs)}
        ${badge("SRS", t.record.srs)}
      </div>
      <button class="print-btn print-btn-single no-print" type="button" onclick="printOneTeam('${escapeHtml(t.team).replace(/'/g, "\\'")}')">Print</button>
    </div>

    <div class="stat-columns">
      <div class="stat-col offense">
        <h3>Offense</h3>
        <div class="gauges">
          ${gaugeBlock("Rush Yds/G", t.offense.rushYdsG, gr.offRushYdsG, t.offense.rushYdsGRank)}
          ${gaugeBlock("Pass Yds/G", t.offense.passYdsG, gr.offPassYdsG, t.offense.passYdsGRank)}
        </div>
        <div class="mini-stats">
          ${miniStat("Rush TD/G", t.offense.rushTdG, avg.rushTdG)}
          ${miniStat("Pass TD/G", t.offense.passTdG, avg.passTdG)}
          ${miniStat("PPG", t.offense.ppg, avg.ppg)}
        </div>
      </div>

      <div class="center-col">
        <div class="rank-line">
          <div class="lbl">Run game</div>
          <div class="val">${fmtRank(t.offense.rushYdsGRank)} <span>off</span> / ${fmtRank(t.defense.rushYdsGRank)} <span>def</span></div>
        </div>
        <div class="rank-line">
          <div class="lbl">Pass game</div>
          <div class="val">${fmtRank(t.offense.passYdsGRank)} <span>off</span> / ${fmtRank(t.defense.passYdsGRank)} <span>def</span></div>
        </div>
      </div>

      <div class="stat-col defense">
        <h3>Defense</h3>
        <div class="gauges">
          ${gaugeBlock("Rush Yds/G", t.defense.rushYdsG, gr.defRushYdsG, t.defense.rushYdsGRank, pop("rush"))}
          ${gaugeBlock("Pass Yds/G", t.defense.passYdsG, gr.defPassYdsG, t.defense.passYdsGRank, pop("pass"))}
        </div>
        <div class="mini-stats">
          ${miniStat("Rush TD/G", t.defense.rushTdG, avg.rushTdG)}
          ${miniStat("Pass TD/G", t.defense.passTdG, avg.passTdG)}
          ${miniStat("PA/G", t.defense.papg, avg.ppg)}
        </div>
      </div>
    </div>

    <div class="tables-row">
      ${playerTable("Passing", withAvgC(addQb(t.passing, nq.passing)), [
        ["Player", "player", "text"],
        ["Yds/G", "ydsG", "num"],
        ["TD", "td", "num"],
        ["Int", "int", "num"],
        ["Cmp/G", "cmp", "num"],
        ["Pass<br>Yds /<br>Comp", "ypc", "num"],
      ], t.abbr)}
      ${playerTable("Rushing", addQb(t.rushing, nq.rushing), [
        ["Player", "player", "text"],
        ["Yds/G", "ydsG", "num"],
        ["TD", "td", "num"],
        ["Y/A", "ya", "num"],
        ["A/G", "ag", "num"],
      ], t.abbr)}
      ${playerTable("Receiving", t.receiving, [
        ["Player", "player", "text"],
        ["Yds/G", "ydsG", "num"],
        ["TD", "td", "num"],
        ["Y/R", "yr", "num"],
        ["Rec/G", "rec", "num"],
      ], t.abbr)}
    </div>

    ${usageBlock(t)}

    <div class="defpos-row">
      ${defPosBlock("Defense vs RB", t.defVsPosition.rb, dpPosHas(t) ? { team: t.team, kind: "rb" } : null)}
      ${defPosBlock("Defense vs receiving RB", t.defVsPosition.recRb, dpPosHas(t) ? { team: t.team, kind: "recRb" } : null)}
      ${defPosBlock("Defense vs TE", t.defVsPosition.te, dpPosHas(t) ? { team: t.team, kind: "te" } : null)}
      ${defPosBlock("Defense vs WR", t.defVsPosition.wr, dpPosHas(t) ? { team: t.team, kind: "wr" } : null)}
    </div>
  </div>`;
}

function badge(label, value) {
  const cls = value > 0 ? "pos" : value < 0 ? "neg" : "";
  return `<div class="badge"><span class="label">${label}</span><span class="value ${cls}">${dispNum(value)}</span></div>`;
}

function miniStat(label, value, avg) {
  return `<div class="mini-stat">
    <div class="val">${value}</div>
    <div class="lbl">${label}</div>
    <div class="avg">avg ${avg}</div>
  </div>`;
}

function fmtRank(r) {
  if (r === null || r === undefined) return "—";
  return "#" + r;
}

// pop = { team, kind: "rb" | "recRb" | "te" | "wr" } makes the block open its game-by-game popup (dpPosHtml)
function defPosBlock(title, d, pop) {
  if (!d) return `<div class="defpos-block"><h4>${title}</h4><div class="empty-note">No data</div></div>`;
  const open = pop ? ` dpop" data-team="${escapeHtml(pop.team)}" data-kind="${pop.kind}" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-label="${title}, ${d.yds} yards a game: show it game by game` : "";
  return `<div class="defpos-block${open}">
    <h4>${title}</h4>
    <div class="defpos-stats">
      <div class="item"><div class="val">${fmtRank(d.rank)}</div><div class="lbl">rank</div></div>
      <div class="item"><div class="val">${d.yds}</div><div class="lbl">yds/G</div></div>
      <div class="item"><div class="val">${d.td}</div><div class="lbl">TD/G</div></div>
    </div>
  </div>`;
}

// Pass Yds / Comp = passing yards per completion: the data's ypc, or season yards ÷ completions
// worked out from the per-game numbers (data built before ypc was added)
function withAvgC(rows) {
  return (rows || []).map(r => r.ypc != null ? r : { ...r, ypc: r.cmp > 0 ? Math.round((10 * r.ydsG) / r.cmp) / 10 : null });
}

// Position after the player's name in the Rushing and Receiving tables (Passing is all QBs)
const posTag = (r, kind) => (kind !== "passing" && r.pos ? ` <span class="pt-pos">${escapeHtml(r.pos)}</span>` : "")
  + (r.from ? ` <span class="pt-pos pt-from" title="Season stats with ${escapeHtml(r.from)}; starting here">with ${escapeHtml(r.from)}</span>` : "");

// Typical (the value board's feed, `t`): the model's 50/50 yardage for the player this week. Shown
// after Yds/G in the current week when the board has it for anyone in the table; otherwise the
// column is left out. Display only (Nov 18, 2026).
const TYPICAL_STAT = { passing: "pass_yds", rushing: "rush_yds", receiving: "rec_yds" };
const TYPICAL_TITLE = "The value board's 50/50 number for him this week: he is as likely to finish above it as below it. Its projection is an average and sits a little higher.";
function typicalOf(abbr, r, kind) {
  if (!abbr || !BOARD || weekMode() !== "current" || !TYPICAL_STAT[kind]) return null;
  const bp = boardPlayer(abbr, r.player);
  const v = bp && bp.t ? bp.t[TYPICAL_STAT[kind]] : null;
  return v == null ? null : v;
}

function playerTable(title, rows, cols, abbr) {
  if (!rows || rows.length === 0) {
    return `<div class="table-block"><h4>${title}</h4><div class="empty-note">No data</div></div>`;
  }
  const kind = title.toLowerCase();
  const capOn = !!CAPPED && kind in CAP_KIND;
  const hasTyp = rows.some(r => typicalOf(abbr, r, kind) != null);
  if (hasTyp) {
    const i = cols.findIndex(c => c[1] === "ydsG");
    cols = [...cols.slice(0, i + 1), [`<span title="${escapeHtml(TYPICAL_TITLE)}">Typical</span>`, "__typical", "num"], ...cols.slice(i + 1)];
  }
  const head = cols.map(([label, key, type]) => `<th class="${type === "num" ? "num" : ""}">${label}${capOn && key === "ydsG" ? `<span class="capd-h" title="Yards per game with every long play counted at no more than the league's 97.5th percentile">Capped</span>` : ""}</th>`).join("");
  const body = rows.map(r => {
    const cells = cols.map(([, key, type]) => {
      if (key === "__typical") { const v = typicalOf(abbr, r, kind); return `<td class="num typ">${v == null ? "—" : Math.round(v)}</td>`; }
      const txt = escapeHtml(type === "num" ? dispNum(r[key] ?? "—") : String(r[key] ?? "—"));
      const val = key === "player" && r.log && DATA.gameLogs && DATA.gameLogs[r.log]
        ? `<button type="button" class="plink" data-log="${escapeHtml(r.log)}" data-kind="${kind}" data-pos="${escapeHtml(r.pos || "")}" data-name="${txt}">${txt}</button>${posTag(r, kind)}${injTag(r.inj)}`
        : txt + (key === "player" ? posTag(r, kind) + injTag(r.inj) : "");
      return `<td class="${type === "num" ? "num" : ""}">${val}${capOn && key === "ydsG" ? cappedCell(r, kind) : ""}</td>`;
    }).join("");
    return `<tr>${cells}</tr>`;
  }).join("");
  return `<div class="table-block${hasTyp ? " has-typ" : ""}">
    <h4>${title}</h4>
    <table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
  </div>`;
}

// --- Gauge (SVG semicircle) ---
// pop = { team, kind: "pass" | "rush" } makes the dial open the Defense game popup (dpPassHtml / dpRushHtml)
function gaugeBlock(label, value, range, rank, pop) {
  const svg = gaugeSvg(value, range.min, range.max);
  const open = pop ? ` dpop" data-team="${escapeHtml(pop.team)}" data-kind="${pop.kind}" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-label="${label} allowed, ${value}: show it game by game` : "";
  return `<div class="gauge-block${open}">
    ${svg}
    <div class="gauge-value">${value}</div>
    <div class="gauge-label">${label}</div>
    <div class="gauge-rank">${fmtRank(rank)} in NFL</div>
  </div>`;
}

function gaugeSvg(value, min, max) {
  const clamped = Math.max(min, Math.min(max, value));
  const pct = (clamped - min) / (max - min || 1);
  const angle = 180 * pct; // 0 = left (min), 180 = right (max)

  const cx = 60, cy = 58, r = 46;
  const startAngle = 180; // left
  const endAngle = 180 - angle; // sweep toward right as pct increases

  const toXY = (deg) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
  };

  const [sx, sy] = toXY(180);
  const [ex, ey] = toXY(180 - angle);
  const largeArc = angle > 180 ? 1 : 0;

  const arcPath = `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;

  // needle
  const needleAngleDeg = 180 - angle;
  const needleRad = (needleAngleDeg * Math.PI) / 180;
  const nx = cx + (r - 6) * Math.cos(needleRad);
  const ny = cy - (r - 6) * Math.sin(needleRad);

  return `
  <svg viewBox="0 0 120 66" width="120" height="66" aria-hidden="true">
    <path class="g-track" d="M ${cx - r} ${cy} A ${r} ${r} 0 1 1 ${cx + r} ${cy}" fill="none" stroke-width="8"/>
    <path class="g-arc" d="${arcPath}" fill="none" stroke-width="8"/>
    <line class="g-needle" x1="${cx}" y1="${cy}" x2="${nx.toFixed(2)}" y2="${ny.toFixed(2)}" stroke-width="2"/>
    <circle class="g-hub" cx="${cx}" cy="${cy}" r="3.5"/>
  </svg>`;
}

function printOneTeam(teamName) {
  document.body.classList.add("print-single");
  const cards = document.querySelectorAll(".team-card");
  cards.forEach(c => {
    if (c.dataset.team !== teamName) c.classList.add("print-hide");
  });
  window.print();
}

window.addEventListener("afterprint", () => {
  document.querySelectorAll(".team-card.print-hide").forEach(c => c.classList.remove("print-hide"));
  document.body.classList.remove("print-single");
});

/* ---------------- Injury tags + player index ---------------- */
// r.inj = { s: "O" | "D" | "Q" | "IR" | "PUP" | "SUSP", note } from ESPN's injury report (loadEspnInjuries).
// DNP and LP are practice tags that older nflverse-built data files carry.
const INJ_LABEL = { O: "Out", D: "Doubtful", Q: "Questionable", IR: "Injured reserve", PUP: "Physically unable to perform",
  SUSP: "Suspended", DNP: "Did not practice", LP: "Limited practice" };
function injTag(inj) {
  if (!inj || !inj.s) return "";
  const title = `${injSource() || "Injury report"}: ${INJ_LABEL[inj.s] || inj.s}${inj.note ? " (" + inj.note + ")" : ""}`;
  return ` <span class="inj inj-${inj.s}" title="${escapeHtml(title)}">${escapeHtml(inj.s)}</span>`;
}

let PLAYER_INDEX = null;  // log key -> { key, name, pos, team, abbr, inj, kind }
function playerIndex() {
  if (PLAYER_INDEX) return PLAYER_INDEX;
  PLAYER_INDEX = {};
  for (const t of Object.values(DATA.teams)) {
    for (const kind of ["passing", "rushing", "receiving"]) {
      for (const r of t[kind] || []) {
        if (!r.log || PLAYER_INDEX[r.log]) continue;
        PLAYER_INDEX[r.log] = { key: r.log, name: r.player, pos: r.pos || "", team: t.team, abbr: t.abbr, inj: r.inj || null, kind };
      }
    }
  }
  return PLAYER_INDEX;
}

// Search box in the top bar (or the controls row of a page on the shared frame): type a name, pick a player, and his game log opens.
function initPlayerSearch() {
  const host = document.getElementById("pageControls");   // a page on the shared frame: the controls row under its title
  const bar = host || document.querySelector(".topbar");
  if (!bar || bar.querySelector(".psearch") || !DATA.gameLogs) return;
  const wrap = document.createElement("div");
  wrap.className = "psearch no-print";
  wrap.innerHTML = `<input type="search" placeholder="Search players" aria-label="Search players" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="psearchList">
    <ul class="psearch-list" id="psearchList" role="listbox" hidden></ul>`;
  const spacer = host && host.querySelector(":scope > .wgb-spacer");
  if (spacer) spacer.insertAdjacentElement("beforebegin", wrap);
  else (bar.querySelector(".topnav") || bar).appendChild(wrap);
  const input = wrap.querySelector("input"), list = wrap.querySelector("ul");
  let hits = [], active = -1;
  const norm = x => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[.'’-]/g, "");
  const close = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); active = -1; };
  const render = () => {
    list.innerHTML = hits.map((p, i) => `<li role="option" data-i="${i}" class="${i === active ? "active" : ""}" aria-selected="${i === active}">
      <span class="ps-name">${escapeHtml(p.name)}${injTag(p.inj)}</span><span class="ps-meta">${escapeHtml([p.pos, p.abbr].filter(Boolean).join(", "))}</span></li>`).join("")
      || `<li class="ps-empty">No players found</li>`;
    list.hidden = false; input.setAttribute("aria-expanded", "true");
  };
  const pick = i => {
    const p = hits[i];
    if (!p) return;
    close(); input.value = "";
    if (window.openPlayerLog) window.openPlayerLog(p, input);
  };
  input.addEventListener("input", () => {
    const q = norm(input.value.trim());
    if (q.length < 2) { close(); return; }
    const all = Object.values(playerIndex());
    hits = all.filter(p => norm(p.name).split(" ").some(w => w.startsWith(q)) || norm(p.name).startsWith(q) || norm(p.name).includes(q))
      .sort((a, b) => (norm(a.name).startsWith(q) ? 0 : 1) - (norm(b.name).startsWith(q) ? 0 : 1) || a.name.localeCompare(b.name)).slice(0, 8);
    active = hits.length ? 0 : -1;
    render();
  });
  input.addEventListener("keydown", e => {
    if (list.hidden) return;
    if (e.key === "ArrowDown") { active = Math.min(hits.length - 1, active + 1); render(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { active = Math.max(0, active - 1); render(); e.preventDefault(); }
    else if (e.key === "Enter") { pick(active); e.preventDefault(); }
    else if (e.key === "Escape") { close(); }
  });
  list.addEventListener("mousedown", e => { const li = e.target.closest("li[data-i]"); if (li) { e.preventDefault(); pick(+li.dataset.i); } });
  input.addEventListener("blur", () => setTimeout(close, 100));
}

/* ---------------- Player game logs: hover tooltip + click panel ---------------- */
// DATA.gameLogs["ABBR|player_id"] = [{ w, opp, at, res, cmp, att, pYds, pTd, int, car, rYds,
// rTd, tgt, rec, recYds, recTd, fl, fp }], one entry per game; stats left out are 0.
// fp = full-PPR fantasy points from nflverse.

const LOG_GROUPS = {
  passing: [["C/Att", e => `${e.cmp || 0}/${e.att || 0}`], ["Yds", e => e.pYds || 0], ["TD", e => e.pTd || 0], ["Int", e => e.int || 0]],
  rushing: [["Att", e => e.car || 0], ["Yds", e => e.rYds || 0], ["TD", e => e.rTd || 0],
    ["Y/A", e => e.car ? ((e.rYds || 0) / e.car).toFixed(1) : "—"]],
  receiving: [["Tgt", e => e.tgt || 0], ["Rec", e => e.rec || 0], ["Yds", e => e.recYds || 0], ["TD", e => e.recTd || 0],
    ["Y/R", e => e.rec ? ((e.recYds || 0) / e.rec).toFixed(1) : "—"]],
};
const GROUP_LABEL = { passing: "Passing", rushing: "Rushing", receiving: "Receiving" };
const hasGroup = { passing: e => e.att > 0, rushing: e => e.car > 0, receiving: e => e.tgt > 0 || e.rec > 0 };

function oppText(e) { return `${e.at ? "@" : "vs"} ${e.opp}`; }
function fpAvg(log) { return log.length ? (log.reduce((a, e) => a + (e.fp || 0), 0) / log.length).toFixed(1) : "—"; }
function teamOfLog(key) {
  const abbr = key.split("|")[0];
  return Object.values(DATA.teams).find(t => t.abbr === abbr) || null;
}

// Rnk column in the hover popup: where the opponent's defense ranked against the player's position
// COMING INTO that week (yds/G allowed in its games before week w), not where it ranks now.
// Passing popups get the pass defense rank (allowed.pass, the Pass Yds/G dial's number).
// Same per-game lines and the same ranking rule as defVsPosition (ties share the lower number),
// so with every game counted it gives the blocks' ranks. No rank before a defense's first game.
const RANK_INTO = {};
function logRankKind(kind, pos) {
  const P = (pos || "").toUpperCase(), rb = P === "RB" || P === "FB";
  if (kind === "passing") return "pass";   // pass defense rank (pass yds/G allowed, the Defense dial's number)
  if (kind === "rushing") return rb ? "rb" : null;
  if (kind === "receiving") return P === "TE" ? "te" : rb ? "recRb" : P === "WR" ? "wr" : null;
  return null;
}
function rankInto(oppAbbr, week, rk) {
  const id = rk + "|" + week;
  if (!RANK_INTO[id]) {
    const c = DP_POS[rk], rows = [];
    for (const t of Object.values(DATA.teams)) {
      const gs = dpGames(t).filter(e => e.w < week);
      if (!gs.length || gs.some(e => !e.allowed || (c && !e.allowed[c.list]))) continue;
      rows.push([t.abbr, gs.reduce((s, e) => s + (c ? dpSum(dpPosLines(e, c), "yds") : e.allowed.pass || 0), 0) / gs.length]);
    }
    const m = RANK_INTO[id] = {};
    for (const [a, v] of rows) m[a] = 1 + rows.filter(x => x[1] < v - 1e-9).length;
  }
  return RANK_INTO[id][oppAbbr] || null;
}
const RANK_WHO = { pass: "pass defense rank (pass yds/G)", rb: "rank vs RBs (rush yds/G)", recRb: "rank vs RBs (rec yds/G)", te: "rank vs TEs (rec yds/G)", wr: "rank vs WRs (rec yds/G)" };

// This week's game for a team (by abbr), for the popup's last row: { w, at, opp } or null on a bye.
function nextGameOf(abbr) {
  const team = Object.values(DATA.teams).find(t => t.abbr === abbr);
  const sch = DATA.liveSchedule || DATA.schedule;
  const g = team && sch && (sch.games || []).find(x => x.away === team.team || x.home === team.team);
  if (!g) return null;
  const away = g.away === team.team, opp = DATA.teams[away ? g.home : g.away];
  return opp ? { w: sch.week, at: away && !g.neutral, opp: opp.abbr } : null;
}
// The popup's "this week" row: the coming opponent and its rank coming into this week (the number
// the Defense vs position block shows now). Left out once the game is in the player's log.
function nextRowHtml(nx, rk, log, span) {
  if (!nx || !rk || !nx.w || log.some(e => e.w >= nx.w)) return "";
  return `<tr class="ptip-next"><td>${nx.w}</td><td>${escapeHtml(oppText(nx))}</td><td class="num rnk">${rankInto(nx.opp, nx.w, rk) || "—"}</td><td colspan="${span}" class="ptip-next-note">This week</td></tr>`;
}

// Long column in the hover popup only (not the full game log): the longest catch for WRs and TEs in
// receiving popups, the longest rush for RBs and FBs in rushing popups. rLng / recLng come from the
// build; a game with carries or catches but no number had a long of 0 (zeros are left out of the
// file). Data built before the field existed shows a dash.
let HAS_LONG = null;
function popupLongCol(kind, pos) {
  if (HAS_LONG === null) HAS_LONG = !!(DATA.gameLogs && Object.values(DATA.gameLogs).some(l => l.some(e => "rLng" in e || "recLng" in e)));
  const P = (pos || "").toUpperCase();
  if (kind === "receiving" && (P === "WR" || P === "TE"))
    return ["Long", e => e.rec && HAS_LONG ? (e.recLng || 0) : "—", "Longest reception that game"];
  if (kind === "rushing" && (P === "RB" || P === "FB"))
    return ["Long", e => e.car && HAS_LONG ? (e.rLng || 0) : "—", "Longest rush that game"];
  return null;
}
function tooltipHtml(name, kind, log, inj, pos, abbr) {
  const lc = popupLongCol(kind, pos);
  const cols = (LOG_GROUPS[kind] || []).concat(lc ? [lc] : []);
  const rk = logRankKind(kind, pos);
  const head = `<th>Wk</th><th>Opp</th>${rk ? `<th class="num" title="Opponent's ${RANK_WHO[rk]} coming into that week">Rnk</th>` : ""}${cols.map(([l, , t]) => `<th class="num"${t ? ` title="${t}"` : ""}>${l}</th>`).join("")}<th class="num">FPts</th>`;
  const body = log.map(e => `<tr><td>${e.w}</td><td>${escapeHtml(oppText(e))}</td>${rk ? `<td class="num rnk">${rankInto(e.opp, e.w, rk) || "—"}</td>` : ""}${cols.map(([, f]) => `<td class="num">${f(e)}</td>`).join("")}<td class="num fp">${(e.fp || 0).toFixed(1)}</td></tr>`).join("")
    + nextRowHtml(abbr ? nextGameOf(abbr) : null, rk, log, cols.length + 1);
  return `<div class="ptip-head"><b>${name}${inj ? injTag(inj) : ""}</b><span>${fpAvg(log)} FPts/G</span></div>
    ${inj && inj.note ? `<div class="ptip-inj">${escapeHtml(injSource() || "Injury report")}: ${escapeHtml(inj.note)}</div>` : ""}
    <table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
    ${rk ? `<div class="ptip-foot ptip-rnk">Rnk = the opponent's ${RANK_WHO[rk]} coming into that week. #1 allows the fewest.</div>` : ""}
    <div class="ptip-foot">Click for full game log and prop check</div>`;
}

// Stats the prop tool can check, by group. get(e) returns that game's number.
const PROP_STATS = [
  ["pYds", "Pass Yds", "passing", e => e.pYds || 0],
  ["pTd", "Pass TD", "passing", e => e.pTd || 0],
  ["cmp", "Completions", "passing", e => e.cmp || 0],
  ["att", "Pass Attempts", "passing", e => e.att || 0],
  ["int", "Interceptions", "passing", e => e.int || 0],
  ["rYds", "Rush Yds", "rushing", e => e.rYds || 0],
  ["car", "Carries", "rushing", e => e.car || 0],
  ["rTd", "Rush TD", "rushing", e => e.rTd || 0],
  ["recYds", "Rec Yds", "receiving", e => e.recYds || 0],
  ["rec", "Receptions", "receiving", e => e.rec || 0],
  ["tgt", "Targets", "receiving", e => e.tgt || 0],
  ["rrYds", "Rush + Rec Yds", "rushrec", e => (e.rYds || 0) + (e.recYds || 0)],
  ["prYds", "Pass + Rush Yds", "passrush", e => (e.pYds || 0) + (e.rYds || 0)],
  ["tds", "Any TD (rush/rec)", "rushrec", e => (e.rTd || 0) + (e.recTd || 0)],
  ["fp", "Fantasy Pts (PPR)", "all", e => e.fp || 0],
];
const DEFAULT_PROP = { passing: "pYds", rushing: "rYds", receiving: "recYds" };

function propOptions(groups) {
  const has = g => groups.includes(g);
  return PROP_STATS.filter(([, , grp]) => grp === "all" || has(grp)
    || (grp === "rushrec" && has("rushing") && has("receiving"))
    || (grp === "passrush" && has("passing") && has("rushing")));
}

// What the next opponent allows for this stat, from the team cards' data.
function oppContext(teamAbbr, statKey, pos) {
  const team = Object.values(DATA.teams).find(t => t.abbr === teamAbbr);
  if (!team) return "";
  const live = (DATA.liveSchedule && DATA.liveSchedule.games) || scheduleGames();
  const g = live.find(x => x.away === team.team || x.home === team.team);
  if (!g) return `${escapeHtml(teamAbbr)} is on a bye this week.`;
  const isAway = g.away === team.team;
  const opp = DATA.teams[isAway ? g.home : g.away];
  if (!opp) return "";
  const where = `${isAway && !g.neutral ? "@" : "vs"} ${escapeHtml(opp.abbr)}`;
  const d = opp.defense, dv = opp.defVsPosition;
  const P = (pos || "").toUpperCase();
  let what;
  if (["pYds", "pTd", "cmp", "att", "int", "prYds"].includes(statKey) || (statKey === "fp" && P === "QB"))
    what = `${d.passYdsG} pass yds/G (#${d.passYdsGRank})`;
  else if (["rYds", "car", "rTd"].includes(statKey))
    what = P === "RB" || P === "FB" ? `${dv.rb.yds} rush yds/G to RBs (#${dv.rb.rank})` : `${d.rushYdsG} rush yds/G (#${d.rushYdsGRank})`;
  else {
    const k = P === "TE" ? "te" : P === "RB" || P === "FB" ? "recRb" : "wr";
    const lbl = { te: "TEs", recRb: "RBs", wr: "WRs" }[k];
    what = `${dv[k].yds} rec yds/G to ${lbl} (#${dv[k].rank})`;
    if (statKey === "rrYds" && (P === "RB" || P === "FB")) what = `${dv.rb.yds} rush + ${dv.recRb.yds} rec yds/G to RBs (#${dv.rb.rank} / #${dv.recRb.rank})`;
  }
  return `Next: ${where}. ${escapeHtml(opp.abbr)} allows ${what}. Ranks out of 32; #1 = allows the fewest.`;
}

function propToolHtml(groups, kind) {
  const opts = propOptions(groups);
  const def = DEFAULT_PROP[kind] && opts.some(o => o[0] === DEFAULT_PROP[kind]) ? DEFAULT_PROP[kind] : opts[0][0];
  return `<div class="prop-tool">
    <div class="prop-inputs">
      <label>Prop <select class="prop-stat">${opts.map(([k, l]) => `<option value="${k}"${k === def ? " selected" : ""}>${l}</option>`).join("")}</select></label>
      <label>Line <input class="prop-line" type="number" inputmode="decimal" step="0.5" min="0"></label>
    </div>
    <div class="prop-result" aria-live="polite"></div>
    <div class="prop-ctx"></div>
  </div>`;
}

function updateProp(card, log) {
  const key = card.querySelector(".prop-stat").value;
  const stat = PROP_STATS.find(s => s[0] === key);
  const lineEl = card.querySelector(".prop-line");
  const vals = log.map(stat[3]);
  const avg = vals.reduce((a, v) => a + v, 0) / (vals.length || 1);
  if (lineEl.dataset.stat !== key) {  // new stat: a line just under the season average
    lineEl.value = Math.max(0.5, Math.floor(avg) + 0.5);
    lineEl.dataset.stat = key;
  }
  const line = parseFloat(lineEl.value);
  const rows = card.querySelectorAll("tbody tr");
  let over = 0, under = 0, push = 0;
  vals.forEach((v, i) => {
    const r = isNaN(line) ? "" : v > line ? "O" : v < line ? "U" : "P";
    if (r === "O") over++; else if (r === "U") under++; else if (r === "P") push++;
    const cell = rows[i] && rows[i].querySelector(".prop-cell");
    if (cell) cell.innerHTML = `${Number.isInteger(v) ? v : v.toFixed(1)}${r ? ` <span class="tag ${r === "O" ? "W" : r === "U" ? "L" : "P"}">${r}</span>` : ""}`;
    if (rows[i]) { rows[i].classList.toggle("prop-over", r === "O"); rows[i].classList.toggle("prop-under", r === "U"); }
  });
  card.querySelector(".prop-head").textContent = stat[1];
  const res = card.querySelector(".prop-result");
  if (isNaN(line)) { res.textContent = "Enter a line to see how often he's cleared it."; return; }
  const n = over + under;
  const last3 = vals.slice(-3).map(v => (v > line ? "O" : v < line ? "U" : "P")).join(" ");
  res.innerHTML = `Over ${line}: <b>${over} of ${vals.length} games</b>${n ? ` (${Math.round((100 * over) / n)}%)` : ""}${push ? `, ${push} push` : ""}. Avg ${avg.toFixed(1)}. Last ${Math.min(3, vals.length)}: ${last3}`;
}

function panelHtml(name, key, log, kind) {
  const t = teamOfLog(key);
  const pinfo = playerIndex()[key];
  const groups = ["passing", "rushing", "receiving"].filter(g => log.some(hasGroup[g]));
  if (kind && !groups.includes(kind)) groups.push(kind);
  const anyFl = log.some(e => e.fl);
  const gh = groups.map(g => `<th colspan="${LOG_GROUPS[g].length}" class="grp">${GROUP_LABEL[g]}</th>`).join("");
  const sub = groups.map(g => LOG_GROUPS[g].map(([l], i) => `<th class="num${i === 0 ? " gstart" : ""}">${l}</th>`).join("")).join("");
  const body = log.map(e => `<tr>
    <td>${e.w}</td><td>${escapeHtml(oppText(e))}</td><td class="res ${e.res && e.res[0] === "W" ? "pos" : e.res && e.res[0] === "L" ? "neg" : ""}">${escapeHtml(e.res || "")}</td>
    ${groups.map(g => LOG_GROUPS[g].map(([, f], i) => `<td class="num${i === 0 ? " gstart" : ""}">${f(e)}</td>`).join("")).join("")}
    ${anyFl ? `<td class="num gstart">${e.fl || 0}</td>` : ""}
    <td class="num fp gstart">${(e.fp || 0).toFixed(1)}</td><td class="num prop-cell gstart"></td></tr>`).join("");
  const total = log.reduce((a, e) => a + (e.fp || 0), 0);
  return `<div class="plog-card" role="dialog" aria-modal="true" aria-labelledby="plogTitle" data-player="${name}">
    <div class="plog-top">
      <div>
        <h3 id="plogTitle">${name}${pinfo && pinfo.inj ? injTag(pinfo.inj) : ""}</h3>
        ${pinfo && pinfo.inj && pinfo.inj.note ? `<div class="plog-inj">${escapeHtml(injSource() || "Injury report")}: ${escapeHtml(pinfo.inj.note)}</div>` : ""}
        <div class="plog-sub">${pinfo && pinfo.pos ? escapeHtml(pinfo.pos) + ", " : ""}${t ? escapeHtml(t.team) + ", " : ""}${log.length} game${log.length === 1 ? "" : "s"}, ${total.toFixed(1)} FPts (${fpAvg(log)}/G)</div>
      </div>
      <button type="button" class="plog-close" aria-label="Close">✕</button>
    </div>
    <div class="plog-scroll">
      <table>
        <thead>
          <tr><th colspan="3"></th>${gh}${anyFl ? `<th></th>` : ""}<th></th><th class="grp">Prop</th></tr>
          <tr><th>Wk</th><th>Opp</th><th>Result</th>${sub}${anyFl ? `<th class="num gstart" title="Fumbles lost">FL</th>` : ""}<th class="num gstart">FPts</th><th class="num gstart prop-head"></th></tr>
        </thead>
        <tbody>${body}</tbody>
      </table>
    </div>
    ${propToolHtml(groups, kind)}
    <div class="plog-note">Fantasy points use full-PPR scoring. Games played for ${t ? escapeHtml(t.abbr) : "this team"} only.</div>
  </div>`;
}

(function setupPlayerLogs() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let tip = null, panel = null, lastFocus = null, quiet = false;

  function hideTip() { if (tip) tip.hidden = true; }
  function showTip(btn) {
    const log = DATA && DATA.gameLogs && DATA.gameLogs[btn.dataset.log];
    if (!log) return;
    if (!tip) { tip = document.createElement("div"); tip.className = "ptip no-print"; document.body.appendChild(tip); }
    const pi = playerIndex()[btn.dataset.log];
    tip.innerHTML = tooltipHtml(escapeHtml(btn.dataset.name), btn.dataset.kind, log, pi && pi.inj, pi && pi.pos, btn.dataset.log.split("|")[0]);
    tip.hidden = false;
    const r = btn.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    let left = r.left, top = r.bottom + 6;
    if (left + w > window.innerWidth - 8) left = window.innerWidth - w - 8;
    if (top + h > window.innerHeight - 8) top = r.top - h - 6;
    tip.style.left = Math.max(8, left) + "px";
    tip.style.top = Math.max(8, top) + "px";
  }
  function closePanel() {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("plog-open");
    if (lastFocus) { quiet = true; lastFocus.focus(); quiet = false; }
  }
  function openPanel(btn) {
    const log = DATA && DATA.gameLogs && DATA.gameLogs[btn.dataset.log];
    if (!log) return;
    hideTip();
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "plog no-print";
      panel.addEventListener("click", e => { if (e.target === panel || e.target.closest(".plog-close")) closePanel(); });
      document.body.appendChild(panel);
    }
    lastFocus = btn;
    panel.innerHTML = panelHtml(escapeHtml(btn.dataset.name), btn.dataset.log, log, btn.dataset.kind);
    const card = panel.querySelector(".plog-card");
    const ctx = card.querySelector(".prop-ctx");
    const refresh = () => { updateProp(card, log); ctx.textContent = ""; ctx.innerHTML = oppContext(btn.dataset.log.split("|")[0], card.querySelector(".prop-stat").value, btn.dataset.pos); };
    card.querySelector(".prop-stat").addEventListener("change", refresh);
    card.querySelector(".prop-line").addEventListener("input", () => updateProp(card, log));
    refresh();
    panel.hidden = false;
    document.body.classList.add("plog-open");
    panel.querySelector(".plog-close").focus();
  }

  window.openPlayerLog = (p, returnFocus) => openPanel({
    dataset: { log: p.key, name: p.name, kind: p.kind, pos: p.pos },
    focus: () => returnFocus && returnFocus.focus(),
  });

  document.addEventListener("click", e => {
    const btn = e.target.closest(".plink");
    if (btn) openPanel(btn);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closePanel(); hideTip(); } });
  if (canHover) {
    document.addEventListener("mouseover", e => {
      const btn = e.target.closest(".plink");
      if (btn) showTip(btn);
    });
    document.addEventListener("mouseout", e => {
      const btn = e.target.closest(".plink");
      if (btn && !btn.contains(e.relatedTarget)) hideTip();
    });
    document.addEventListener("focusin", e => { const b = e.target.closest && e.target.closest(".plink"); if (b && !quiet) showTip(b); });
    document.addEventListener("focusout", e => { if (e.target.closest && e.target.closest(".plink")) hideTip(); });
  }
  window.addEventListener("scroll", hideTip, { passive: true });
})();

/* ---------------- Team games: hover tooltip + click panel with box scores ---------------- */
// t.games = [{ w, opp, at, res, espnId, pass: { n, yds, td, cmp, att }, rush: { n, yds, td, car },
// rec: { n, yds, td, rec } }], one entry per completed game. pass / rush / rec are that
// team's leaders by yards in the game. The box score comes from ESPN (pastBoxScore in live.js).

// A team name that opens the team's game list. Plain text when the data has no games.
function teamLink(t) {
  const name = escapeHtml(t.team);
  return t.games && t.games.length ? `<button type="button" class="tlink" data-team="${name}">${name}</button>` : name;
}

function shortName(n) {
  const p = String(n).trim().split(/\s+/);
  return p.length > 1 ? `${p[0][0]}. ${p.slice(1).join(" ")}` : String(n);
}
const TG_LEADERS = [
  ["pass", "High passer", "Pass", l => `${l.cmp}/${l.att}`],
  ["rush", "High rusher", "Rush", l => `${l.car} car`],
  ["rec", "High receiver", "Rec", l => `${l.rec} rec`],
];
function resClass(res) { return res && res[0] === "W" ? "pos" : res && res[0] === "L" ? "neg" : ""; }

function teamTipHtml(t) {
  const body = t.games.map(e => `<tr><td>${e.w}</td><td>${escapeHtml(oppText(e))}</td>
    <td class="res ${resClass(e.res)}">${escapeHtml(e.res || "")}</td>
    ${TG_LEADERS.map(([k]) => `<td>${e[k] ? `${escapeHtml(shortName(e[k].n))} <b>${e[k].yds}</b>` : "—"}</td>`).join("")}</tr>`).join("");
  return `<div class="ptip-head"><b>${escapeHtml(t.team)}</b><span>${fmtRecord(t)}</span></div>
    <table><thead><tr><th>Wk</th><th>Opp</th><th>Result</th>${TG_LEADERS.map(([, , l]) => `<th>${l}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table>
    <div class="ptip-foot">Click for all games and box scores</div>`;
}

function teamGamesHtml(t) {
  const cell = (e, [k, label, , extra]) => {
    const l = e[k];
    if (!l) return `<td class="gstart tg-lead" data-label="${label}">—</td>`;
    return `<td class="gstart tg-lead" data-label="${label}"><div class="tg-name">${escapeHtml(l.n)}</div>
      <div class="tg-line">${extra(l)}, <b>${l.yds}</b> yds${l.td ? `, ${l.td} TD` : ""}</div></td>`;
  };
  const body = t.games.map((e, i) => `<tr class="tg-row" data-i="${i}">
    <td>${e.w}</td><td>${escapeHtml(oppText(e))}</td><td class="res ${resClass(e.res)}">${escapeHtml(e.res || "")}</td>
    ${TG_LEADERS.map(c => cell(e, c)).join("")}
    <td class="gstart tg-go"><button type="button" class="tg-open" data-i="${i}" aria-label="Box score, week ${e.w} ${escapeHtml(oppText(e))}">Box score</button></td></tr>`).join("");
  return `<table class="tg-table">
    <thead><tr><th>Wk</th><th>Opp</th><th>Result</th>${TG_LEADERS.map(([, l]) => `<th class="gstart">${l}</th>`).join("")}<th class="gstart"></th></tr></thead>
    <tbody>${body}</tbody></table>`;
}

(function setupTeamGames() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let tip = null, panel = null, lastFocus = null, quiet = false, team = null, showing = 0;

  const teamOf = btn => (DATA && DATA.teams && DATA.teams[btn.dataset.team]) || null;
  function hideTip() { if (tip) tip.hidden = true; }
  function showTip(btn) {
    const t = teamOf(btn);
    if (!t || !t.games || !t.games.length || (panel && !panel.hidden)) return;
    if (!tip) { tip = document.createElement("div"); tip.className = "ptip ttip no-print"; document.body.appendChild(tip); }
    tip.innerHTML = teamTipHtml(t);
    tip.hidden = false;
    const r = btn.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    let left = r.left + r.width / 2 - w / 2, top = r.bottom + 6;
    if (left + w > window.innerWidth - 8) left = window.innerWidth - w - 8;
    if (top + h > window.innerHeight - 8) top = r.top - h - 6;
    tip.style.left = Math.max(8, left) + "px";
    tip.style.top = Math.max(8, top) + "px";
  }
  function closePanel() {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    showing++;
    document.body.classList.remove("plog-open");
    if (lastFocus) { quiet = true; lastFocus.focus(); quiet = false; }
  }
  function frame(title, sub, back, body, note) {
    panel.innerHTML = `<div class="plog-card tg-card" role="dialog" aria-modal="true" aria-labelledby="tgTitle">
      <div class="plog-top">
        <div>
          ${back ? `<button type="button" class="tg-back">All ${escapeHtml(team.team)} games</button>` : ""}
          <h3 id="tgTitle">${title}</h3>
          <div class="plog-sub">${sub}</div>
        </div>
        <button type="button" class="plog-close" aria-label="Close">✕</button>
      </div>
      <div class="plog-scroll tg-body">${body}</div>
      <div class="plog-note">${note}</div>
    </div>`;
    panel.querySelector(".tg-body").scrollTop = 0;
  }
  function showList(focusRow) {
    showing++;
    const n = team.games.length;
    frame(escapeHtml(team.team), `${fmtRecord(team)}, ${n} game${n === 1 ? "" : "s"}. Pick a game to see its box score`, false,
      teamGamesHtml(team),
      `High passer, rusher and receiver are ${escapeHtml(team.abbr)}'s leaders by yards in each game. Completed games through Week ${DATA.throughWeek}.`);
    const target = focusRow != null && panel.querySelector(`.tg-open[data-i="${focusRow}"]`);
    (target || panel.querySelector(".plog-close")).focus();
  }
  function showBox(i) {
    const e = team.games[i];
    if (!e) return;
    const mine = ++showing;
    const espn = e.espnId && typeof espnGameUrl === "function"
      ? ` <a href="${espnGameUrl(e.espnId)}" target="_blank" rel="noopener">Open this game on ESPN</a>` : "";
    frame(`Week ${e.w}, ${escapeHtml(team.abbr)} ${escapeHtml(oppText(e))}`,
      `<span class="res ${resClass(e.res)}">${escapeHtml(e.res || "")}</span>, ${escapeHtml(team.team)}`, true,
      `<div class="empty-note tg-wait">Loading the box score…</div>`, `Box score from ESPN.${espn}`);
    panel.querySelector(".tg-back").dataset.i = i;
    panel.querySelector(".tg-back").focus();
    const body = panel.querySelector(".tg-body");
    const fail = () => {
      if (mine !== showing) return;
      const leaders = TG_LEADERS.filter(([k]) => e[k]).map(([k, label, , extra]) =>
        `<li>${label}: <b>${escapeHtml(e[k].n)}</b>, ${extra(e[k])}, ${e[k].yds} yds${e[k].td ? `, ${e[k].td} TD` : ""}</li>`).join("");
      body.innerHTML = `<div class="empty-note">The box score for this game isn't available right now.${espn}</div>
        ${leaders ? `<ul class="tg-fallback">${leaders}</ul>` : ""}`;
    };
    if (!e.espnId || typeof pastBoxScore !== "function") { fail(); return; }
    pastBoxScore(e.espnId).then(html => { if (mine === showing) body.innerHTML = html; }, fail);
  }
  function openPanel(btn) {
    const t = teamOf(btn);
    if (!t || !t.games || !t.games.length) return;
    hideTip();
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "plog tgames no-print";
      panel.addEventListener("click", e => {
        if (e.target === panel || e.target.closest(".plog-close")) { closePanel(); return; }
        const back = e.target.closest(".tg-back");
        if (back) { showList(back.dataset.i); return; }
        const row = e.target.closest(".tg-row");
        if (row) showBox(+row.dataset.i);
      });
      document.body.appendChild(panel);
    }
    lastFocus = btn;
    team = t;
    panel.hidden = false;
    document.body.classList.add("plog-open");
    showList();
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest(".tlink");
    if (btn) openPanel(btn);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closePanel(); hideTip(); } });
  if (canHover) {
    document.addEventListener("mouseover", e => {
      const btn = e.target.closest(".tlink");
      if (btn) showTip(btn);
    });
    document.addEventListener("mouseout", e => {
      const btn = e.target.closest(".tlink");
      if (btn && !btn.contains(e.relatedTarget)) hideTip();
    });
    document.addEventListener("focusin", e => { const b = e.target.closest && e.target.closest(".tlink"); if (b && !quiet) showTip(b); });
    document.addEventListener("focusout", e => { if (e.target.closest && e.target.closest(".tlink")) hideTip(); });
  }
  window.addEventListener("scroll", hideTip, { passive: true });
})();

/* ---------------- Defense dial popups ---------------- */
// Hover (tap on a phone, or Enter on the focused dial) the Defense "Pass Yds/G" or
// "Rush Yds/G" dial on a team card for every game this season. Passing: the quarterbacks the
// defense faced, their passing yards and the team total. Rushing: the rushing yards allowed
// in each game; hover (or tap) a game for a second popup with the opponent's running backs,
// then everyone else who ran, so the lines add up to the game's total. Reads e.allowed =
// { pass, rush, passers: [{ n, pos, yds, cmp, att }], rushers: [{ n, pos, yds, car }] } on each
// of the team's games (team_game_list in the data build). Without it the dials stay plain.
const DP_LEAGUE = "NFL";
function dpGames(t) { return (t && t.games) || []; }
const DP_PASS_NOTE = "Team = the opponent's passing yards in the game, the number the dial averages. C/Att = completions/attempts.";
const DP_RUSH_NOTE = "Rush yds = the opponent's rushing yards in the game, the number the dial averages.";
const DP_DIFF_LABEL = "Team runs";

function dpHas(t) { return dpGames(t).some(e => e.allowed); }
const dpIsRb = x => /^(RB|FB|HB)$/i.test(x.pos || "");
const dpName = x => `${escapeHtml(x.n)}${x.pos && x.pos !== "QB" ? ` <span class="dp-pos">${escapeHtml(x.pos)}</span>` : ""}`;
const dpAvg = (t, k) => { const a = dpGames(t).filter(e => e.allowed); return a.length ? (a.reduce((s, e) => s + e.allowed[k], 0) / a.length).toFixed(1) : "—"; };

function dpPassHtml(t) {
  const body = dpGames(t).map(e => {
    const a = e.allowed, opp = escapeHtml(oppText(e));
    if (!a) return `<tr class="dp-g"><td>${e.w}</td><td>${opp}</td><td colspan="4" class="dp-dim">No box score</td></tr>`;
    const ps = a.passers.length ? a.passers : [null];
    const n = ps.length;
    return ps.map((p, i) => `<tr class="${i === 0 ? "dp-g" : "dp-more"}">
      ${i === 0 ? `<td rowspan="${n}">${e.w}</td><td rowspan="${n}">${opp}</td>` : ""}
      <td>${p ? dpName(p) : "—"}</td><td class="num dp-dim">${p ? `${p.cmp}/${p.att}` : ""}</td><td class="num">${p ? dispNum(p.yds) : ""}</td>
      ${i === 0 ? `<td rowspan="${n}" class="num"><b>${dispNum(a.pass)}</b></td>` : ""}</tr>`).join("");
  }).join("");
  return `<div class="ptip-head"><b>${escapeHtml(t.team)} pass defense</b><span>${dispNum(t.defense.passYdsG)} yds/G allowed, ${fmtRank(t.defense.passYdsGRank)} in ${DP_LEAGUE}</span></div>
    <table><thead><tr><th>Wk</th><th>Opp</th><th>Quarterback</th><th class="num">C/Att</th><th class="num">Yds</th><th class="num">Team</th></tr></thead>
    <tbody>${body}</tbody>
    <tfoot><tr><td colspan="5">Average per game</td><td class="num"><b>${dispNum(dpAvg(t, "pass"))}</b></td></tr></tfoot></table>
    <div class="ptip-foot">${DP_PASS_NOTE}</div>`;
}

function dpRushHtml(t, canHover) {
  const body = dpGames(t).map((e, i) => {
    const a = e.allowed, opp = escapeHtml(oppText(e));
    if (!a) return `<tr><td>${e.w}</td><td>${opp}</td><td colspan="2" class="dp-dim">No box score</td></tr>`;
    const rb = a.rushers.filter(dpIsRb)[0];
    return `<tr class="dp-row" data-i="${i}" tabindex="0" aria-label="Week ${e.w} ${opp}: ${a.rush} rushing yards allowed. Show running backs">
      <td>${e.w}</td><td>${opp}</td><td class="num"><b>${dispNum(a.rush)}</b></td>
      <td class="dp-dim">${rb ? `${escapeHtml(shortName(rb.n))} ${dispNum(rb.yds)}` : "—"}</td></tr>`;
  }).join("");
  return `<div class="ptip-head"><b>${escapeHtml(t.team)} run defense</b><span>${dispNum(t.defense.rushYdsG)} yds/G allowed, ${fmtRank(t.defense.rushYdsGRank)} in ${DP_LEAGUE}</span></div>
    <table><thead><tr><th>Wk</th><th>Opp</th><th class="num">Rush yds</th><th>Top RB</th></tr></thead>
    <tbody>${body}</tbody>
    <tfoot><tr><td colspan="2">Average per game</td><td class="num"><b>${dispNum(dpAvg(t, "rush"))}</b></td><td></td></tr></tfoot></table>
    <div class="ptip-foot">${canHover ? "Hover" : "Tap"} a game for the running backs. ${DP_RUSH_NOTE}</div>`;
}

function dpBacksHtml(t, e) {
  const a = e.allowed;
  const rbs = a.rushers.filter(dpIsRb), rest = a.rushers.filter(x => !dpIsRb(x));
  const row = x => `<tr><td>${dpName(x)}</td><td class="num">${x.car}</td><td class="num">${dispNum(x.yds)}</td></tr>`;
  const diff = a.rush - a.rushers.reduce((s, x) => s + x.yds, 0);
  return `<div class="ptip-head"><b>Week ${e.w}, ${escapeHtml(oppText(e))}</b><span>${dispNum(a.rush)} rush yds allowed</span></div>
    <table><thead><tr><th>Running back</th><th class="num">Car</th><th class="num">Yds</th></tr></thead>
    <tbody>${rbs.length ? rbs.map(row).join("") : `<tr><td colspan="3" class="dp-dim">No running back carries</td></tr>`}
    ${rest.length ? `<tr class="dp-sub"><td colspan="3">Other rushers</td></tr>${rest.map(row).join("")}` : ""}
    ${diff ? `<tr class="dp-more"><td class="dp-dim">${DP_DIFF_LABEL}</td><td></td><td class="num">${dispNum(diff)}</td></tr>` : ""}</tbody>
    <tfoot><tr><td colspan="2">Total</td><td class="num"><b>${dispNum(a.rush)}</b></td></tr></tfoot></table>`;
}

// Defense vs position blocks (Defense vs RB, vs receiving RB, vs TE, vs WR): the same popup,
// one row per game with what that position group did against this defense, and a second popup
// with the players. Reads allowed.rushers / allowed.receivers, where g ("RB", "TE", "WR") marks
// the group a line counts toward; the build sets g with the same positions it uses for
// defVsPosition, so the footer averages are the block's yds/G and TD/G.
const DP_POS = {
  rb:    { list: "rushers",   g: "RB", n: "car", nLabel: "Car", title: "vs running backs (rushing)", who: "Running back", plural: "running backs", stat: "rushing" },
  recRb: { list: "receivers", g: "RB", n: "rec", nLabel: "Rec", title: "vs running backs (receiving)", who: "Running back", plural: "running backs", stat: "receiving" },
  te:    { list: "receivers", g: "TE", n: "rec", nLabel: "Rec", title: "vs tight ends", who: "Tight end", plural: "tight ends", stat: "receiving" },
  wr:    { list: "receivers", g: "WR", n: "rec", nLabel: "Rec", title: "vs wide receivers", who: "Wide receiver", plural: "wide receivers", stat: "receiving" },
};
function dpPosHas(t) { return dpGames(t).some(e => e.allowed && e.allowed.receivers); }
function dpPosLines(e, c) { return ((e.allowed && e.allowed[c.list]) || []).filter(x => x.g === c.g); }
const dpSum = (xs, k) => xs.reduce((s, x) => s + (x[k] || 0), 0);

function dpPosHtml(t, kind, canHover) {
  const c = DP_POS[kind], d = t.defVsPosition[kind];
  const games = dpGames(t);
  let yds = 0, td = 0;
  const body = games.map((e, i) => {
    const opp = escapeHtml(oppText(e));
    if (!e.allowed || !e.allowed[c.list]) return `<tr><td>${e.w}</td><td>${opp}</td><td colspan="4" class="dp-dim">No box score</td></tr>`;
    const xs = dpPosLines(e, c), y = dpSum(xs, "yds"), tds = dpSum(xs, "td"), top = xs[0];
    yds += y; td += tds;
    return `<tr class="dp-row" data-i="${i}" tabindex="0" aria-label="Week ${e.w} ${opp}: ${y} ${c.stat} yards and ${tds} touchdowns by ${c.plural}. Show the players">
      <td>${e.w}</td><td>${opp}</td><td class="num dp-dim">${dpSum(xs, c.n)}</td><td class="num"><b>${dispNum(y)}</b></td><td class="num">${tds}</td>
      <td class="dp-dim">${top ? `${escapeHtml(shortName(top.n))} ${dispNum(top.yds)}` : "—"}</td></tr>`;
  }).join("");
  const n = games.length || 1;
  // the build and the browser can round a .x5 differently; show the block's own number when they agree
  const near = (a, b, tol) => Math.abs(a - b) < tol;
  return `<div class="ptip-head"><b>${escapeHtml(t.team)} defense ${c.title}</b><span>${dispNum(d.yds)} yds/G and ${d.td} TD/G allowed, ${fmtRank(d.rank)} in ${DP_LEAGUE}</span></div>
    <table><thead><tr><th>Wk</th><th>Opp</th><th class="num">${c.nLabel}</th><th class="num">Yds</th><th class="num">TD</th><th>Top ${kind === "te" ? "TE" : kind === "wr" ? "WR" : "RB"}</th></tr></thead>
    <tbody>${body}</tbody>
    <tfoot><tr><td colspan="3">Average per game</td><td class="num"><b>${dispNum(near(yds / n, d.yds, 0.06) ? d.yds : (yds / n).toFixed(1))}</b></td><td class="num"><b>${near(td / n, d.td, 0.006) ? d.td : (td / n).toFixed(2)}</b></td><td></td></tr></tfoot></table>
    <div class="ptip-foot">${canHover ? "Hover" : "Tap"} a game for the players. Yds and TD = ${c.stat} yards and touchdowns by the opponent's ${c.plural} in the game, the numbers the block averages.</div>`;
}

function dpPosPlayersHtml(t, e, kind) {
  const c = DP_POS[kind], xs = dpPosLines(e, c);
  const row = x => `<tr><td>${dpName(x)}</td><td class="num">${x[c.n]}</td><td class="num">${dispNum(x.yds)}</td><td class="num">${x.td || 0}</td></tr>`;
  return `<div class="ptip-head"><b>Week ${e.w}, ${escapeHtml(oppText(e))}</b><span>${dispNum(dpSum(xs, "yds"))} ${c.stat} yds by ${c.plural}</span></div>
    <table><thead><tr><th>${c.who}</th><th class="num">${c.nLabel}</th><th class="num">Yds</th><th class="num">TD</th></tr></thead>
    <tbody>${xs.length ? xs.map(row).join("") : `<tr><td colspan="4" class="dp-dim">None with a ${c.n === "car" ? "carry" : "catch"}</td></tr>`}</tbody>
    <tfoot><tr><td>Total</td><td class="num"><b>${dpSum(xs, c.n)}</b></td><td class="num"><b>${dispNum(dpSum(xs, "yds"))}</b></td><td class="num"><b>${dpSum(xs, "td")}</b></td></tr></tfoot></table>`;
}

(function setupDefensePops() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let tip = null, tip2 = null, dial = null, team = null, kind = null, timer = 0, pinned = false, quiet = false, row = null;

  const dialTeam = d => (DATA && DATA.teams && DATA.teams[d.dataset.team]) || null;
  function make(cls) {
    const el = document.createElement("div");
    el.className = "ptip dtip no-print " + cls;
    el.hidden = true;
    document.body.appendChild(el);
    return el;
  }
  function place(el, r, side) {
    const w = el.offsetWidth, h = el.offsetHeight, W = window.innerWidth, Hh = window.innerHeight;
    let left, top;
    if (side) {                                   // beside the first popup, level with the row
      left = r.box.right + 6;
      if (left + w > W - 8) left = r.box.left - w - 6;
      top = r.row.top - 10;
      if (left < 8) { left = r.row.left; top = r.row.bottom + 4; if (top + h > Hh - 8) top = r.row.top - h - 4; }
    } else {
      left = r.left + r.width / 2 - w / 2;
      top = r.bottom + 6;
      if (top + h > Hh - 8) top = r.top - h - 6;
    }
    left = Math.min(left, W - w - 8);
    top = Math.min(top, Hh - h - 8);
    el.style.left = Math.max(8, left) + "px";
    el.style.top = Math.max(8, top) + "px";
  }
  function hideBacks() { row = null; if (tip2) tip2.hidden = true; if (tip) tip.querySelectorAll(".dp-row.on").forEach(r => r.classList.remove("on")); }
  // keep the popups next to the dial while the page scrolls; close them once it's off screen
  function follow() {
    if (!tip || tip.hidden || !dial) return;
    const r = dial.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) { hide(); return; }
    place(tip, r);
    if (row && tip2 && !tip2.hidden) place(tip2, { box: tip.getBoundingClientRect(), row: row.getBoundingClientRect() }, true);
  }
  function hide() {
    clearTimeout(timer);
    hideBacks();
    if (tip) tip.hidden = true;
    if (dial) dial.setAttribute("aria-expanded", "false");
    dial = null; team = null; pinned = false;
  }
  function later() { clearTimeout(timer); if (!pinned) timer = setTimeout(hide, 220); }
  function show(d, pin) {
    const t = dialTeam(d);
    if (!t || !(DP_POS[d.dataset.kind] ? dpPosHas(t) && t.defVsPosition && t.defVsPosition[d.dataset.kind] : dpHas(t))) return;
    clearTimeout(timer);
    if (d === dial && !tip.hidden) { pinned = pinned || pin; return; }
    hide();
    if (!tip) {
      tip = make("dtip-games");
      tip.addEventListener("mouseover", () => clearTimeout(timer));
      tip.addEventListener("mouseout", e => { if (!tip.contains(e.relatedTarget) && !(dial && dial.contains(e.relatedTarget))) later(); });
      tip.addEventListener("click", e => { const r = e.target.closest(".dp-row"); if (r) { pinned = true; showBacks(r); } });
      tip.addEventListener("keydown", e => {
        const r = e.target.closest(".dp-row");
        if (!r) return;
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showBacks(r); }
        else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const rows = [...tip.querySelectorAll(".dp-row")], i = rows.indexOf(r) + (e.key === "ArrowDown" ? 1 : -1);
          if (rows[i]) rows[i].focus();
        }
      });
      if (canHover) {
        tip.addEventListener("mouseover", e => { const r = e.target.closest(".dp-row"); if (r) showBacks(r); });
        tip.addEventListener("mouseleave", () => { if (!pinned) hideBacks(); });
      }
      tip.addEventListener("focusin", e => { const r = e.target.closest(".dp-row"); if (r) showBacks(r); });
    }
    dial = d; team = t; kind = d.dataset.kind; pinned = !!pin;
    tip.innerHTML = DP_POS[kind] ? dpPosHtml(t, kind, canHover) : kind === "rush" ? dpRushHtml(t, canHover) : dpPassHtml(t);
    tip.hidden = false;
    d.setAttribute("aria-expanded", "true");
    place(tip, d.getBoundingClientRect());
  }
  function showBacks(r) {
    const e = team && dpGames(team)[+r.dataset.i];
    if (!e || !e.allowed) return;
    if (!tip2) tip2 = make("dtip-backs");
    if (r === row && !tip2.hidden) return;
    row = r;
    tip.querySelectorAll(".dp-row.on").forEach(x => x.classList.remove("on"));
    r.classList.add("on");
    tip2.innerHTML = DP_POS[kind] ? dpPosPlayersHtml(team, e, kind) : dpBacksHtml(team, e);
    tip2.hidden = false;
    place(tip2, { box: tip.getBoundingClientRect(), row: r.getBoundingClientRect() }, true);
  }

  document.addEventListener("click", e => {
    const d = e.target.closest(".dpop");
    if (d) {
      if (d === dial && pinned) hide(); else show(d, true);
      return;
    }
    if (tip && !tip.hidden && !tip.contains(e.target)) hide();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && tip && !tip.hidden) { const d = dial; hide(); if (d) { quiet = true; d.focus(); quiet = false; } return; }
    const d = e.target.closest && e.target.closest(".dpop");
    if (d && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      show(d, true);
      const first = tip && !tip.hidden && tip.querySelector(".dp-row");
      if (first) first.focus();
    }
  });
  if (canHover) {
    document.addEventListener("mouseover", e => { const d = e.target.closest(".dpop"); if (d) show(d, false); });
    document.addEventListener("mouseout", e => {
      const d = e.target.closest(".dpop");
      if (d && d === dial && !d.contains(e.relatedTarget) && !(tip && tip.contains(e.relatedTarget))) later();
    });
  }
  document.addEventListener("focusin", e => {
    const d = e.target.closest && e.target.closest(".dpop");
    if (d) { if (!quiet && d.matches(":focus-visible")) show(d, false); return; }   // keyboard focus; a tap opens on click
    if (tip && !tip.hidden && !tip.contains(e.target) && !pinned) hide();
  });
  window.addEventListener("scroll", follow, { passive: true });
  window.addEventListener("resize", () => { if (tip && !tip.hidden) hide(); });
})();

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---------- PDF downloads ----------
// PDFs are built by .github/workflows/build-pdfs.yml (scripts/build_pdfs.py) with
// headless Chrome whenever data.json changes. pdf/manifest.json says which week they
// are for; a link only shows when its PDF matches the week on the page.
let _pdfManifest;
function pdfManifest() {
  if (_pdfManifest === undefined) {
    _pdfManifest = fetch("pdf/manifest.json", { cache: "no-cache" })
      .then(r => (r.ok ? r.json() : null)).catch(() => null);
  }
  return _pdfManifest;
}
// el: an <a>. gameId: one game, or falsy for every game this week.
async function showPdfLink(el, gameId) {
  if (!el) return;
  const m = await pdfManifest();
  if (!m || !DATA || !DATA.schedule || weekMode() !== "current" || m.week !== DATA.schedule.week || m.season !== DATA.season) return;
  if (gameId) {
    if (!(m.games || []).includes(gameId)) return;
    el.href = `pdf/games/${encodeURIComponent(gameId)}.pdf?v=${encodeURIComponent(m.generatedAt)}`;
    el.setAttribute("download", `${gameId}.pdf`);
  } else {
    el.href = `pdf/matchups.pdf?v=${encodeURIComponent(m.generatedAt)}`;
    el.setAttribute("download", `NFL_${m.season}_week_${m.week}_matchups.pdf`);
  }
  el.title = `PDF built ${new Date(m.generatedAt).toLocaleString()}`;
  el.hidden = false;
}
