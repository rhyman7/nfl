// Weekly Edges: a game board (lines, implied totals, line moves, efficiency, referee)
// and position-by-position prop matchups for this week's games.
init();

async function init() {
  try {
    await loadData();
  } catch (err) {
    loadError(document.getElementById("gameBoard"));
    return;
  }
  const games = scheduleGames().filter(g => DATA.teams[g.away] && DATA.teams[g.home])
    .slice().sort((a, b) => gameStart(a) - gameStart(b));
  document.getElementById("edgesTitle").textContent = `NFL weekly edges, ${weekName(DATA.schedule.week)}`;
  document.getElementById("edgesSub").textContent =
    `Every game's line, pace and matchup numbers on one board, then the players projected above their average. ${games.length} games. Stats through Week ${DATA.throughWeek}.` + (injSource() ? ` ${injSource()}.` : "");
  const draw = () => {
    document.getElementById("gameBoard").innerHTML = gameBoard(games);
    document.getElementById("propBoards").innerHTML = propBoards(games);
  };
  draw();
  if (typeof refreshLines === "function") refreshLines(games, () => { document.getElementById("gameBoard").innerHTML = gameBoard(games); });
}

function netEpa(t) {
  return t.eff ? t.eff.off.epa - t.eff.def.epa : null;
}

function gameBoard(games) {
  if (!games.length) return `<div class="empty-note">No games this week.</div>`;
  // Referees are only in the data once a game is played, so the column is left out until one is known.
  // (A crew's over/under record also predicted nothing against the closing total in testing.)
  const showRef = games.some(g => g.referee);
  const model = [];   // the same numbers for the +EDGE look's game cards (edge.js)
  const rows = games.map(g => {
    const a = DATA.teams[g.away], h = DATA.teams[g.home];
    const ln = lineFor(g), it = impliedTotals(g);
    const spread = !ln ? "—" : ln.pick ? "PK" : ln.fav ? `${abbrOf(g[ln.fav])} ${MINUS}${ln.spread}` : "—";
    const m = lineMove(g);
    const move = (m && lineMoveBits(m).join(", ")) || "—";
    const na = netEpa(a), nh = netEpa(h);
    let epa = "—";
    if (na != null && nh != null) {
      const better = na >= nh ? a : h, gap = Math.abs(na - nh);
      epa = `${escapeHtml(better.abbr)} +${gap.toFixed(2)}`;
    }
    const r = g.referee && DATA.referees ? DATA.referees[g.referee] : null;
    const ref = !showRef ? "" : `<td>${!g.referee ? `<span class="rk">TBA</span>`
      : r ? `${escapeHtml(g.referee)} <span class="rk">O ${r.o}-${r.u}, ${r.ppg} pts</span>` : escapeHtml(g.referee)}</td>`;
    const pace = paceCells(a, h);
    const d = gameStart(g);
    const when = isFinal(g) ? "Final" : d.toLocaleDateString(undefined, { weekday: "short" }) + " " + (g.gametime ? d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) : "TBD");
    const both = hasPace() ? a.pace.ppg.v + h.pace.ppg.v : null;
    const proe = t => t.pace && t.pace.proe ? `${t.pace.proe.v > 0 ? "+" : ""}${dispNum(t.pace.proe.v.toFixed(1))}%` : "—";
    model.push({ id: g.id, url: `matchup.html?game=${encodeURIComponent(g.id)}`, when, final: isFinal(g),
      day: isFinal(g) ? "Final" : d.toLocaleDateString(undefined, { weekday: "long" }), at: g.neutral ? "vs" : "@",
      away: { abbr: a.abbr, ck: a.abbr, name: String(a.team).split(" ").pop(), rec: fmtRecord(a), rank: null, pts: it ? it.away : null, pr: hasPace() ? proe(a) : null },
      home: { abbr: h.abbr, ck: h.abbr, name: String(h.team).split(" ").pop(), rec: fmtRecord(h), rank: null, pts: it ? it.home : null, pr: hasPace() ? proe(h) : null },
      spread, total: ln && ln.total != null ? ln.total : null, move: move === "—" ? "" : move,
      epa: na != null && nh != null ? { abbr: (na >= nh ? a : h).abbr, gap: Math.abs(na - nh) } : null,
      pace: both == null ? null : { v: both, d: both - leaguePlays() }, prLabel: "Pass o/e",
      ref: g.referee ? (DATA.referees && DATA.referees[g.referee] ? `${g.referee} (O ${DATA.referees[g.referee].o}-${DATA.referees[g.referee].u})` : g.referee) : "" });
    return `<tr>
      <td>${escapeHtml(when)}</td>
      <td><a class="board-link" href="matchup.html?game=${encodeURIComponent(g.id)}">${slabHtml(a.abbr, a.abbr)} <span class="board-at">${g.neutral ? "vs" : "at"}</span> ${slabHtml(h.abbr, h.abbr)}</a></td>
      <td class="num">${escapeHtml(spread)}</td>
      <td class="num">${ln && ln.total != null ? ln.total : "—"}</td>
      <td class="num">${it ? `${escapeHtml(a.abbr)} ${it.away}, ${escapeHtml(h.abbr)} ${it.home}` : "—"}</td>
      <td class="num move">${escapeHtml(move)}</td>
      <td class="num">${epa}</td>
      ${pace}
      ${ref}
    </tr>`;
  }).join("");
  if (typeof egEdgeBoard === "function") { try { egEdgeBoard(model); } catch (e) { /* the table still shows */ } }
  return `<table>
    <thead><tr><th>Kickoff</th><th>Game</th><th class="num">Spread</th><th class="num">O/U</th><th class="num">Implied</th><th class="num">Line move</th><th class="num">Net EPA edge</th>${hasPace() ? `<th class="num" title="Both teams' plays per game added together; the colored figure is the difference from the league average of ${leaguePlays().toFixed(1)}">Plays / G</th><th class="num" title="Early-down pass rate over expected, neutral situations">Pass o/e</th>` : ""}${showRef ? `<th>Referee (${escapeHtml(DATA.refereeSeasons || "")})</th>` : ""}</tr></thead>
    <tbody>${rows}</tbody></table>`;
}

// Pace (t.pace from the build): combined plays per game against the league, and each team's
// early-down pass rate over expected. Left out when the data predates it.
function hasPace() { return Object.values(DATA.teams).every(t => t.pace && t.pace.ppg); }
function leaguePlays() {
  const ts = Object.values(DATA.teams);
  return 2 * ts.reduce((s, t) => s + t.pace.ppg.v, 0) / ts.length;
}
function paceCells(a, h) {
  if (!hasPace()) return "";
  const both = a.pace.ppg.v + h.pace.ppg.v, d = both - leaguePlays();
  const pr = t => t.pace.proe ? `${t.pace.proe.v > 0 ? "+" : ""}${dispNum(t.pace.proe.v.toFixed(1))}%` : "—";
  return `<td class="num">${both.toFixed(1)} <span class="trend ${d >= 0 ? "up" : "down"}">${d >= 0 ? "+" : MINUS}${Math.abs(d).toFixed(1)}</span></td>
      <td class="num proe-cell"><span class="rk">${escapeHtml(a.abbr)}</span> ${pr(a)}<br><span class="rk">${escapeHtml(h.abbr)}</span> ${pr(h)}</td>`;
}

// Target or carry share for a player in the prop tables, from the team's usage block.
function shareFor(t, r, kind) {
  if (kind === "rushing") return typeof r.cs === "number" ? { s: r.cs } : null;
  return typeof r.ts === "number" ? { s: r.ts, l3: r.ts3 } : null;
}
function shareCells(t, r, kind) {
  const x = shareFor(t, r, kind);
  if (kind === "rushing") return `<td class="num">${x ? x.s.toFixed(1) + "%" : "—"}</td>`;
  if (!x) return `<td class="num">—</td>`;
  const d = x.l3 - x.s, cls = d >= 2 ? "up" : d <= -2 ? "down" : "";
  return `<td class="num share-cell"><b>${x.s.toFixed(1)}%</b><span class="trend ${cls}">${cls === "up" ? "↑" : cls === "down" ? "↓" : "L3"} ${x.l3.toFixed(1)}</span></td>`;
}

// board: [title, player table, positions, min avg, opponent-allowed getter, rank getter, label, board stat]
const PROP_BOARDS = [
  ["QB pass yds", "passing", ["QB"], 150, d => d.defense.passYdsG, d => d.defense.passYdsGRank, "pass yds/G", "pass_yds"],
  ["RB rush yds", "rushing", ["RB", "FB"], 30, d => d.defVsPosition.rb.yds, d => d.defVsPosition.rb.rank, "RB rush yds/G", "rush_yds"],
  ["WR rec yds", "receiving", ["WR"], 30, d => d.defVsPosition.wr.yds, d => d.defVsPosition.wr.rank, "WR rec yds/G", "rec_yds"],
  ["TE rec yds", "receiving", ["TE"], 20, d => d.defVsPosition.te.yds, d => d.defVsPosition.te.rank, "TE rec yds/G", "rec_yds"],
  ["RB rec yds", "receiving", ["RB", "FB"], 15, d => d.defVsPosition.recRb.yds, d => d.defVsPosition.recRb.rank, "RB rec yds/G", "rec_yds"],
];

// Each table lists the players the value board projects above their season average this week,
// biggest projection first. The board's projection already counts the opponent, at the size that has
// held up in testing: a defense's position split is mostly noise (about a quarter of a WR split
// and a tenth of a TE split carries into the next game), so the raw "allowed" figure stays only as
// context. Line is the books' main line; vs line is the board's projection minus it.
function propBoards(games) {
  if (!BOARD) return `<div class="empty-note">The value board's projections aren't available right now, so the prop tables are hidden. They come back once its feed for ${escapeHtml(weekName(LIVE_WEEK))} loads.</div>`;
  const opp = {};  // team name -> { opp team, at }
  for (const g of games) {
    opp[g.away] = { t: DATA.teams[g.home], at: !g.neutral };
    opp[g.home] = { t: DATA.teams[g.away], at: false };
  }
  const teams = Object.values(DATA.teams);
  const model = [];   // the same rows for the +EDGE look's player cards (edge.js)
  const html = PROP_BOARDS.map(([title, table, positions, minAvg, allowed, allowedRank, what, stat]) => {
    const rows = [];
    for (const t of teams) {
      const o = opp[t.team];
      if (!o || isFinalFor(t.team, games)) continue;
      for (const r of t[table] || []) {
        if (!positions.includes((r.pos || "").toUpperCase()) || r.ydsG < minAvg || (r.inj && INJ_OUT.includes(r.inj.s))) continue;
        const bp = boardPlayer(t.abbr, r.player);
        const proj = bp && bp.p ? bp.p[stat] : null;
        if (proj == null || proj <= r.ydsG) continue;   // the board has him at or under his average, or not playing
        rows.push({ r, t, o, proj, d: proj - r.ydsG, ln: bp.L ? bp.L[stat] : null, kind: table });
      }
    }
    rows.sort((x, y) => y.proj - x.proj);   // biggest projections first; "vs avg" says how unusual the week is
    model.push({ title, what, n: teams.length, rows: rows.slice(0, 10).map(({ r, t, o, proj, ln, kind }) => ({
      name: r.player, log: r.log, kind, pos: r.pos || "", inj: injTag(r.inj), team: { abbr: t.abbr, ck: t.abbr }, opp: { abbr: o.t.abbr, ck: o.t.abbr },
      at: o.at, avg: r.ydsG, allowed: allowed(o.t), rank: allowedRank(o.t), proj, line: ln ? ln.L : null,
      share: kind === "passing" ? null : shareFor(t, r, kind), shareKind: kind === "rushing" ? "carries" : "targets" })) });
    const body = rows.slice(0, 10).map(({ r, t, o, proj, d, ln, kind }) => `<tr>
      <td><button type="button" class="plink" data-log="${escapeHtml(r.log)}" data-kind="${kind}" data-pos="${escapeHtml(r.pos || "")}" data-name="${escapeHtml(r.player)}">${escapeHtml(r.player)}</button>${injTag(r.inj)}</td>
      <td>${escapeHtml(t.abbr)} ${o.at ? "@" : "vs"} ${escapeHtml(o.t.abbr)}</td>
      <td class="num">${r.ydsG}</td>
      <td class="num">${allowed(o.t)} <span class="rk">#${allowedRank(o.t)}</span></td>
      <td class="num"><b>${proj.toFixed(1)}</b></td>
      <td class="num"><span class="tag W">+${d.toFixed(1)}</span>${proj >= 1.5 * r.ydsG ? `<div class="rk" title="Projected at 1.5 times his season average or more: usually a new starter or a bigger role">new role</div>` : ""}</td>
      <td class="num">${ln ? ln.L : "—"}</td>
      <td class="num">${ln ? `${proj - ln.L >= 0 ? "+" : MINUS}${Math.abs(proj - ln.L).toFixed(1)}` : "—"}</td>
      ${kind === "passing" ? "" : shareCells(t, r, kind)}
    </tr>`).join("");
    const shareHead = table === "passing" ? "" : table === "rushing" ? `<th class="num" title="Share of the team's carries">Carry %</th>`
      : `<th class="num" title="Share of the team's targets this season, with the last three games under it (arrow when it moved 2 points or more)">Tgt %</th>`;
    return `<div class="table-block">
      <h4>${escapeHtml(title)}</h4>
      ${body ? `<table><thead><tr><th>Player</th><th>Game</th><th class="num">Avg</th><th class="num" title="${escapeHtml("Opponent allows " + what + ", not adjusted for schedule; rank out of 32, #1 = fewest")}">Opp allows</th><th class="num" title="The value board's projection for this game">Board</th><th class="num" title="Board projection minus his season average">vs avg</th><th class="num" title="The books' main line (DraftKings and FanDuel)">Line</th><th class="num" title="Board projection minus the line">vs line</th>${shareHead}</tr></thead><tbody>${body}</tbody></table>`
        : `<div class="empty-note">The board has nobody above his average here this week.</div>`}
    </div>`;
  }).join("");
  if (typeof egEdgeProps === "function") { try { egEdgeProps(model, true); } catch (e) { /* the tables still show */ } }
  return html;
}

function isFinalFor(teamName, games) {
  const g = games.find(x => x.away === teamName || x.home === teamName);
  return g ? isFinal(g) : false;
}
