// Landing page: every game in the current week, grouped by day, with live
// scores (live.js), the current line and the kickoff forecast (weather.js).
// index.html?week=N shows another week from the week strip: a finished week's final
// scores (each row opens that game's box score) or a later week's schedule (plain rows).
const gameList = document.getElementById("gameList");

init();

async function init() {
  try {
    await loadData();
  } catch (err) {
    loadError(gameList);
    return;
  }

  const sched = DATA.schedule;
  const games = (sched && sched.games) || [];
  const mode = weekMode();
  if (mode !== "current") {
    document.getElementById("weekTitle").textContent = `NFL matchups, ${weekName(sched.week)}`;
    document.title = `NFL matchups, ${weekName(sched.week)} · +EDGE`;
  }
  if (!games.length) {
    gameList.innerHTML = mode === "current"
      ? `<div class="empty-note">This week's schedule shows up after the next weekly update.</div>`
      : PLAYOFF_NAMES[sched.week] && !WEEK_MISSING
      ? `<div class="empty-note">The ${weekName(sched.week)} matchups are set after ${playoffWaitText(sched.week)}. <a href="index.html">See this week's matchups</a>.</div>`
      : `<div class="empty-note">${weekName(sched.week)} isn't available right now. <a href="index.html">See this week's matchups</a>.</div>`;
    return;
  }

  const count = `${games.length} game${games.length === 1 ? "" : "s"}`;
  document.getElementById("weekTitle").textContent = `NFL matchups, ${weekName(sched.week)}`;
  document.getElementById("weekSub").textContent =
    mode === "past" ? `${count}, final scores. Pick a game for its box score.`
    : mode === "upcoming" ? `${count} on the schedule. Full matchups open when ${weekName(sched.week)} is the current week.`
    : `${count}. Pick a game to see both teams' stats, injuries and the betting line. Stats run through Week ${DATA.throughWeek}.`;

  const confSel = document.getElementById("confFilter");
  confSel.innerHTML = `<option value="">Conferences</option>` + ["AFC", "NFC"].map(c =>
    `<option value="${c}">${c}</option>` +
    ["East", "South", "North", "West"].map(d => `<option value="${c} ${d}">\u00a0\u00a0\u00a0${c} ${d}</option>`).join("")).join("");
  const rerender = () => renderWeek(games);
  [confSel, document.getElementById("teamSearch")].forEach(el => el.addEventListener("input", rerender));
  rerender();
  // the +EDGE cards show the value board's win chance: draw again once its file is in
  if (typeof EDGE !== "undefined" && EDGE && typeof egLoadSlate === "function") egLoadSlate().then(rerender);
  // Weather watch: every game of the week, whatever the filters; drawn once the forecast is in
  let wxIn = false;
  const watch = () => {
    if (!wxIn || typeof wwDraw !== "function") return;
    wwDraw(document.getElementById("weatherWatch"), games.filter(g => !isFinal(g) && !["in", "post"].includes((liveFor(g) || {}).state)).map(g => ({
      label: `${abbrOf(g.away)} ${g.neutral ? "vs" : "at"} ${abbrOf(g.home)}`, start: gameStart(g), tbd: !g.gametime, outdoor: g.indoor !== true,
      href: mode === "upcoming" ? null : `matchup.html?game=${encodeURIComponent(g.id)}`, w: WATCH[g.id] || null })));
  };
  if (typeof startLiveWeek === "function") startLiveWeek(games, () => { rerender(); watch(); });
  if (typeof startWeather === "function") startWeather(games, rerender).then(() => { wxIn = true; watch(); });
}

// Games are grouped by day and kickoff hour. A group whose games all start at the same
// time is labeled with that time (1:00 PM); one that mixes times within the hour
// (4:05 and 4:25) is labeled with the hour (4:00 PM).
// The conference / division dropdown and Find a team: a game shows when either team matches.
const DIVISIONS = {
  "AFC East": ["BUF", "MIA", "NE", "NYJ"], "AFC North": ["BAL", "CIN", "CLE", "PIT"],
  "AFC South": ["HOU", "IND", "JAX", "TEN"], "AFC West": ["DEN", "KC", "LAC", "LV"],
  "NFC East": ["DAL", "NYG", "PHI", "WAS"], "NFC North": ["CHI", "DET", "GB", "MIN"],
  "NFC South": ["ATL", "CAR", "NO", "TB"], "NFC West": ["ARI", "LA", "SEA", "SF"],
};
function teamInGroup(abbr, group) {
  return Object.keys(DIVISIONS).some(d => (d === group || d.startsWith(group + " ")) && DIVISIONS[d].includes(abbr));
}

function filterGames(games) {
  const conf = document.getElementById("confFilter").value;
  const q = document.getElementById("teamSearch").value.trim().toLowerCase();
  return games.filter(g => {
    const sides = [g.away, g.home];
    if (conf && !sides.some(n => teamInGroup(abbrOf(n), conf))) return false;
    if (q && !sides.some(n => n.toLowerCase().includes(q) || abbrOf(n).toLowerCase() === q)) return false;
    return true;
  });
}

function renderWeek(allGames) {
  const games = filterGames(allGames);
  if (!games.length) {
    gameList.innerHTML = `<div class="empty-note">No games match those filters.</div>`;
    return;
  }
  // live games get their own group at the top
  const groups = [];
  const live = games.filter(g => (liveFor(g) || {}).state === "in");
  if (live.length) groups.push({ label: "Live now", live: true, games: live });
  // finished games go to a Final group at the bottom, so the next games are on top
  // (not when every game is over: then the week keeps its day and time groups)
  let finals = games.filter(g => !live.includes(g) && (isFinal(g) || (liveFor(g) || {}).state === "post"));
  if (finals.length === games.length - live.length) finals = [];
  const fmtTime = d => d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  games.filter(g => !live.includes(g) && !finals.includes(g))
    .slice().sort((a, b) => gameStart(a) - gameStart(b))
    .forEach(g => {
      const d = gameStart(g);
      const day = d.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
      const key = day + (g.gametime ? " " + d.getHours() : "");
      let grp = groups[groups.length - 1];
      if (!grp || grp.live || grp.key !== key) groups.push(grp = { key, day, timed: !!g.gametime, games: [] });
      grp.games.push(g);
    });
  groups.filter(grp => !grp.live).forEach(grp => {
    if (!grp.timed) { grp.label = grp.day; return; }
    const starts = grp.games.map(gameStart);
    const same = starts.every(s => s.getTime() === starts[0].getTime());
    const hour = new Date(starts[0]); hour.setMinutes(0, 0, 0);
    grp.exact = same;   // every game kicks off at the time in the label
    grp.label = `${grp.day}, ${fmtTime(same ? starts[0] : hour)}`;
  });
  if (finals.length) groups.push({ label: "Final", final: true, games: finals.slice().sort((a, b) => gameStart(a) - gameStart(b)) });

  if (typeof EDGE !== "undefined" && EDGE && typeof egGameCard === "function") {
    // the +EDGE look (edge.js): one card per game, in the same day and time groups
    // one group per day (each card shows its own kickoff time), live games still first, finals last
    const days = [];
    groups.forEach(grp => {
      const last = days[days.length - 1];
      if (!grp.live && !grp.final && last && !last.live && !last.final && last.day === grp.day) last.games = last.games.concat(grp.games);
      else days.push({ live: grp.live, final: grp.final, day: grp.day, label: grp.live || grp.final ? grp.label : grp.day, games: grp.games.slice() });
    });
    // the cards are screen only; the old rows below still print, so paper is unchanged
    gameList.innerHTML = `<div class="eg-cards-wrap">` + days.map(grp => `
    <section class="day-group">
      <h2 class="day-label">${grp.live ? '<span class="live-dot"></span>' : ""}${escapeHtml(grp.label)}${grp.games.length > 1 ? ` <span class="day-count">${grp.games.length} games</span>` : ""}</h2>
      <div class="eg-cards">${grp.games.map(g => egGameCard(g)).join("")}</div>
    </section>`).join("") + byeNote(DATA.schedule.byes) + `</div><div class="eg-print-only">` + boardRows(groups) + `</div>`;
    return;
  }
  gameList.innerHTML = boardRows(groups);
}

// The board's rows (before the +EDGE look, and still what prints).
function boardRows(groups) {
  return `
    <div class="board-cols" aria-hidden="true"><span>Away</span><span></span><span>Home</span><span>Spread</span><span>Total</span><span>Implied score</span><span>Where</span></div>`
    + groups.map(grp => `
    <section class="day-group">
      <h2 class="day-label">${grp.live ? '<span class="live-dot"></span>' : ""}${escapeHtml(grp.label)}${grp.games.length > 1 ? ` <span class="day-count">${grp.games.length} games</span>` : ""}</h2>
      ${grp.games.map(g => gameRow(g, grp)).join("")}
    </section>`).join("") + byeNote(DATA.schedule.byes);
}

function kickoff(g) {
  const L = liveFor(g);
  if (L && L.state === "in") return L.detail || "Live";
  if (L && L.state === "post") return L.detail || "Final";
  if (isFinal(g)) return "Final";
  if (!g.gametime) return "TBD";
  return gameStart(g).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

// One team in a board row: its block, name and record, and its score once the game is on.
function rowTeam(g, sideKey) {
  const name = g[sideKey];
  const t = DATA.teams[name];
  const otherKey = sideKey === "away" ? "home" : "away";
  const L = liveFor(g);
  let score = isFinal(g) ? g[sideKey + "Score"] : null, otherScore = isFinal(g) ? g[otherKey + "Score"] : null, done = isFinal(g);
  if (L && (L.state === "in" || L.state === "post") && L[sideKey]) {
    score = L[sideKey].score; otherScore = L[otherKey] ? L[otherKey].score : null; done = L.state === "post";
  }
  const lost = done && score != null && otherScore != null && score < otherScore;
  const poss = L && L.state === "in" && L.possession === sideKey ? `<span class="poss" title="Has the ball">●</span>` : "";
  // once there's a score the row has no room for the season averages
  // another week's row shows the record going into that week, and leaves this week's averages out
  const weekRec = weekMode() !== "current" ? g[sideKey + "Record"] : null;
  const sub = !t ? "" : weekRec != null ? weekRec : score != null || weekMode() !== "current" ? fmtRecord(t)
    : `${fmtRecord(t)}, ${t.offense.ppg} PPG, ${t.defense.papg} PA/G`;
  return `<div class="gr-team ${sideKey}${lost ? " lost" : ""}">
    ${t ? slabHtml(t.abbr, t.abbr) : ""}
    <div class="gr-tx"><div class="gr-name">${escapeHtml(name)}${poss}</div><div class="gr-sub">${escapeHtml(sub)}</div></div>
    ${score != null ? `<span class="gr-score">${score}</span>` : ""}
  </div>`;
}

// One game on the board: both teams, the current spread and total (with what they opened
// at when they have moved), implied team totals, and where it is played. Once the game
// starts, scores join the teams and the implied column shows the game's status.
function gameRow(g, grp) {
  const L = liveFor(g);
  const isLive = !!L && L.state === "in";
  const done = isFinal(g) || (!!L && L.state === "post");
  const started = isLive || done;
  const mode = weekMode();
  const ln = lineFor(g), it = impliedTotals(g), mv = started || mode !== "current" ? null : lineMove(g);
  const spread = spreadText(g) || "—";
  const total = ln && ln.total != null ? ln.total : "—";

  let status;
  if (isLive) {
    status = `<div class="gr-big"><span class="live-badge">Live</span> ${escapeHtml(L.detail || "")}</div>` +
      (L.downDistance ? `<div class="gr-sub game-sit">${escapeHtml(L.downDistance)}</div>` : "");
  } else if (done) {
    status = `<div class="gr-big">${escapeHtml((L && L.state === "post" && L.detail) || "Final")}</div>`;
  } else {
    status = it ? `<span class="imp-pre">Implied </span>${escapeHtml(abbrOf(g.away))} ${it.away}, ${escapeHtml(abbrOf(g.home))} ${it.home}` : "";
    const bg = boardGame(g);   // the value board's projected line and any bet it flags
    if (bg) status += `<div class="gr-board">Board <b>${escapeHtml(boardSpreadText(g, bg))}</b>, ${bg.total.toFixed(1)}`
      + bg.bets.map(b => ` <span class="vb-bet">${escapeHtml(boardBetText(b))}</span>`).join("") + `</div>`;
  }

  // second line under the stadium: kickoff time when the group's label doesn't give it,
  // the city, then the forecast (outdoor games, before kickoff) or "Indoors"
  const bits = [];
  if (!started && !(grp && grp.exact)) bits.push(kickoff(g));
  bits.push([g.city, g.neutral ? "neutral site" : null].filter(Boolean).join(", "));
  if (g.indoor === true) bits.push("Indoors");
  else if (!started && WX[g.id]) {
    const w = WX[g.id];
    bits.push([`${w.temp}°`, w.pop != null ? `${w.pop}% rain` : null, w.wind != null ? `${w.wind} mph wind` : null].filter(Boolean).join(", "));
  }
  if (g.divisional) bits.push("Division game");

  // a later week's games are just listed; this week's and finished ones open the game
  const open = mode === "upcoming" && !started ? `<div class="game-row upcoming">`
    : `<a class="game-row${isLive ? " live" : ""}${done ? " done" : ""}" href="matchup.html?game=${encodeURIComponent(g.id)}">`;
  return `${open}
    ${rowTeam(g, "away")}
    <div class="gr-at">${g.neutral ? "vs" : "at"}</div>
    ${rowTeam(g, "home")}
    <div class="gr-spread"><div class="gr-big">${escapeHtml(spread)}</div>${mv && mv.spread ? `<div class="gr-sub gr-move">opened ${escapeHtml(mv.spread)}</div>` : ""}</div>
    <div class="gr-total"><div class="gr-big"><span class="ou-pre">O/U </span>${total}</div>${mv && mv.total != null ? `<div class="gr-sub gr-move">opened ${mv.total}</div>` : ""}</div>
    <div class="gr-implied">${status}</div>
    <div class="gr-where"><div>${escapeHtml(g.stadium || "")}</div><div class="gr-sub">${escapeHtml(bits.filter(Boolean).join(". "))}</div></div>
  </${open.startsWith("<a") ? "a" : "div"}>`;
}

function byeNote(byes) {
  if (!byes || byes.length === 0) return "";
  return `<p class="bye-note">On bye: ${byes.map(escapeHtml).join(", ")}</p>`;
}
