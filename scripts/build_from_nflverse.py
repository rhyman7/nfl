#!/usr/bin/env python3
"""
Builds data/data.json for the NFL Matchup Dashboard from nflverse data.

Inputs (downloaded each week into a working folder, not committed):
    stats_player_week_<season>.csv  github.com/nflverse/nflverse-data releases (stats_player)
    stats_team_week_<season>.csv    github.com/nflverse/nflverse-data releases (stats_team)
    games.csv                       raw.githubusercontent.com/nflverse/nfldata/master/data/games.csv
    standings.json                  list of {Tm, W, L, T, SoS, SRS, OSRS, DSRS} from
                                    pro-football-reference.com/years/<season>/ (optional; without
                                    it SoS/SRS/OSRS/DSRS are computed from the scores, scripts/srs.py)
    play_by_play_<season>.csv.gz    github.com/nflverse/nflverse-data releases (pbp) -- EPA and
                                    success rate, and data/epa.json for the EPA page (optional;
                                    left out if missing)
    injuries_<season>.csv           github.com/nflverse/nflverse-data releases (injuries) -- injury
                                    tags (optional; left out if missing)
    snap_counts_<season>.csv,       snap %, pressure rate (scripts/situational.py); downloaded
    advstats_week_pass_<season>.csv, into --src automatically when they aren't there
    advstats_week_def_<season>.csv

Usage:
    python scripts/build_from_nflverse.py --season 2026 --src <folder> [--out data/data.json]

Only the given season's regular-season games feed the stats, with two exceptions: referee
tendencies (over/under record, points per game) use the given season plus the three
before it, because a single season gives each crew only a handful of games. The site
labels them that way; and the Coming Off a Bye records (data.json's byeTrends,
scripts/bye_trends.py) use every season since 2002. The Wednesday line for this week's games (lineOpen) is kept from
the file already at --out when it covers the same week, so line movement is measured
from the first update of the week.

Next to data.json the build also writes the files behind the site's week strip:
    data/season.json      every week of the season: game count and first/last game day; the
                          playoffs are weeks 19-22 (Wild Card, Divisional, Conference, Super Bowl),
                          listed empty until nflverse has the round's games
    data/epa.json         opponent-adjusted EPA ratings for the EPA page (scripts/epa_ratings.py),
                          through the same week as data.json
    data/weeks/<N>.json   that week's games, in the same shape as data.json's schedule,
                          plus each team's record going into the week. Finished weeks carry
                          the final scores; later weeks are the schedule so far.
"""
import argparse
import copy
import json
import math
import sys
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

import numpy as np
import pandas as pd

from epa_ratings import build_epa
import situational
import srs
from bye_trends import bye_trends

TEAM_NAMES = {
    "ARI": "Arizona Cardinals", "ATL": "Atlanta Falcons", "BAL": "Baltimore Ravens",
    "BUF": "Buffalo Bills", "CAR": "Carolina Panthers", "CHI": "Chicago Bears",
    "CIN": "Cincinnati Bengals", "CLE": "Cleveland Browns", "DAL": "Dallas Cowboys",
    "DEN": "Denver Broncos", "DET": "Detroit Lions", "GB": "Green Bay Packers",
    "HOU": "Houston Texans", "IND": "Indianapolis Colts", "JAX": "Jacksonville Jaguars",
    "KC": "Kansas City Chiefs", "LA": "Los Angeles Rams", "LAC": "Los Angeles Chargers",
    "LV": "Las Vegas Raiders", "MIA": "Miami Dolphins", "MIN": "Minnesota Vikings",
    "NE": "New England Patriots", "NO": "New Orleans Saints", "NYG": "New York Giants",
    "NYJ": "New York Jets", "PHI": "Philadelphia Eagles", "PIT": "Pittsburgh Steelers",
    "SEA": "Seattle Seahawks", "SF": "San Francisco 49ers", "TB": "Tampa Bay Buccaneers",
    "TEN": "Tennessee Titans", "WAS": "Washington Commanders",
}


# nflverse stadium_id -> (city, lat, lon, roof type). The site uses the location for the
# kickoff forecast (Open-Meteo) and the roof type when nflverse leaves `roof` blank for
# an upcoming game. "retractable" roofs count as indoors unless nflverse says "open".
# Add a row when a new stadium shows up; unknown stadiums just get no forecast.
STADIUMS = {
    "PHO00": ("Glendale, AZ", 33.528, -112.263, "retractable"),
    "ATL97": ("Atlanta, GA", 33.755, -84.401, "retractable"),
    "BAL00": ("Baltimore, MD", 39.278, -76.623, "outdoors"),
    "BUF00": ("Orchard Park, NY", 42.774, -78.787, "outdoors"),
    "BUF01": ("Orchard Park, NY", 42.774, -78.787, "outdoors"),
    "CAR00": ("Charlotte, NC", 35.226, -80.853, "outdoors"),
    "CHI98": ("Chicago, IL", 41.862, -87.617, "outdoors"),
    "CIN00": ("Cincinnati, OH", 39.095, -84.516, "outdoors"),
    "CLE00": ("Cleveland, OH", 41.506, -81.700, "outdoors"),
    "DAL00": ("Arlington, TX", 32.748, -97.093, "retractable"),
    "DEN00": ("Denver, CO", 39.744, -105.020, "outdoors"),
    "DET00": ("Detroit, MI", 42.340, -83.046, "dome"),
    "GNB00": ("Green Bay, WI", 44.501, -88.062, "outdoors"),
    "HOU00": ("Houston, TX", 29.685, -95.411, "retractable"),
    "IND00": ("Indianapolis, IN", 39.760, -86.164, "retractable"),
    "JAX00": ("Jacksonville, FL", 30.324, -81.637, "outdoors"),
    "KAN00": ("Kansas City, MO", 39.049, -94.484, "outdoors"),
    "LAX01": ("Inglewood, CA", 33.953, -118.339, "dome"),
    "VEG00": ("Las Vegas, NV", 36.091, -115.184, "dome"),
    "MIA00": ("Miami Gardens, FL", 25.958, -80.239, "outdoors"),
    "MIN01": ("Minneapolis, MN", 44.974, -93.258, "dome"),
    "BOS00": ("Foxborough, MA", 42.091, -71.264, "outdoors"),
    "NOR00": ("New Orleans, LA", 29.951, -90.081, "dome"),
    "NYC01": ("East Rutherford, NJ", 40.813, -74.074, "outdoors"),
    "PHI00": ("Philadelphia, PA", 39.901, -75.168, "outdoors"),
    "PIT00": ("Pittsburgh, PA", 40.447, -80.016, "outdoors"),
    "SEA00": ("Seattle, WA", 47.595, -122.332, "outdoors"),
    "SFO01": ("Santa Clara, CA", 37.403, -121.970, "outdoors"),
    "TAM00": ("Tampa, FL", 27.976, -82.503, "outdoors"),
    "NAS00": ("Nashville, TN", 36.166, -86.771, "outdoors"),
    "WAS00": ("Landover, MD", 38.908, -76.864, "outdoors"),
    # international and neutral sites (open-air unless noted)
    "LON00": ("London, England", 51.556, -0.280, "outdoors"),
    "LON02": ("London, England", 51.604, -0.066, "outdoors"),
    "MEL00": ("Melbourne, Australia", -37.820, 144.983, "outdoors"),
    "RIO00": ("Rio de Janeiro, Brazil", -22.912, -43.230, "outdoors"),
    "PAR00": ("Saint-Denis, France", 48.924, 2.360, "outdoors"),
    "MAD01": ("Madrid, Spain", 40.453, -3.688, "retractable"),
    "MUN01": ("Munich, Germany", 48.219, 11.625, "outdoors"),
    "FRA00": ("Frankfurt, Germany", 50.069, 8.646, "retractable"),
    "BER00": ("Berlin, Germany", 52.515, 13.239, "outdoors"),
    "MEX00": ("Mexico City, Mexico", 19.303, -99.150, "outdoors"),
    "SAO00": ("São Paulo, Brazil", -23.545, -46.474, "outdoors"),
    "DUB00": ("Dublin, Ireland", 53.361, -6.251, "outdoors"),
}


# The playoffs (Dec 14, 2026): nflverse's postseason weeks, as the value board numbers them too
# (nflmodel/data.py keeps every game type). They are on the schedule and the week strip; the stats
# stay regular season only. nflverse lists a round's games once its teams are set.
PLAYOFF_ROUNDS = {"WC": "Wild Card", "DIV": "Divisional", "CON": "Conference", "SB": "Super Bowl"}
PLAYOFF_WEEKS = {19: "WC", 20: "DIV", 21: "CON", 22: "SB"}
GAME_TYPES = ("REG",) + tuple(PLAYOFF_ROUNDS)
LAST_REG_WEEK = 18


def schedule_extras(g):
    """ESPN id, UTC kickoff, neutral site and venue location for one games.csv row."""
    out = {"espnId": None if pd.isna(g.espn) else str(int(g.espn)),
           "start": None, "neutral": str(g.location) == "Neutral",
           "city": None, "lat": None, "lon": None, "indoor": None}
    if not pd.isna(g.gametime):
        et = datetime.strptime(f"{g.gameday} {g.gametime}", "%Y-%m-%d %H:%M").replace(tzinfo=ZoneInfo("America/New_York"))
        out["start"] = et.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
    st = STADIUMS.get(None if pd.isna(g.stadium_id) else str(g.stadium_id))
    roof = None if pd.isna(g.roof) else str(g.roof)
    if st:
        out["city"], out["lat"], out["lon"] = st[0], st[1], st[2]
        kind = st[3]
        if kind == "dome":
            out["indoor"] = True
        elif kind == "outdoors":
            out["indoor"] = False
        else:  # retractable: closed unless nflverse says it's open
            out["indoor"] = roof != "open"
    elif roof:
        out["indoor"] = roof in ("dome", "closed")
    return out


def num(x):
    return None if pd.isna(x) else float(x)


def txt(x):
    return None if pd.isna(x) else str(x)


def schedule_week(games, week):
    """One week's games in kickoff order, plus the teams on a bye."""
    wk = games[games.week == week].sort_values(["gameday", "gametime", "game_id"])
    rows = []
    for _, g in wk.iterrows():
        rows.append({
            "id": g.game_id, "gameday": g.gameday, "weekday": g.weekday, "gametime": txt(g.gametime),
            "away": TEAM_NAMES[g.away_team], "home": TEAM_NAMES[g.home_team],
            "awayScore": None if pd.isna(g.away_score) else int(g.away_score),
            "homeScore": None if pd.isna(g.home_score) else int(g.home_score),
            "spread": num(g.spread_line),  # positive = home team favored by that many points
            "total": num(g.total_line), "stadium": txt(g.stadium), "roof": txt(g.roof),
            "divisional": bool(g.div_game) if not pd.isna(g.div_game) else False,
            "awayQb": txt(g.away_qb_name), "homeQb": txt(g.home_qb_name),
            "referee": txt(g.referee), "awayRest": None if pd.isna(g.away_rest) else int(g.away_rest),
            "homeRest": None if pd.isna(g.home_rest) else int(g.home_rest),
            # null in the regular season; "Wild Card", "Divisional", "Conference" or "Super Bowl"
            "round": PLAYOFF_ROUNDS.get(str(g.game_type)),
            **schedule_extras(g),
        })
    playing = {x for g in rows for x in (g["away"], g["home"])}
    # a playoff week has no byes in the usual sense (most teams are out), so none are listed
    byes = [] if int(week) > LAST_REG_WEEK else sorted(n for n in TEAM_NAMES.values() if n not in playing)
    return {"week": int(week), "games": rows, "byes": byes}


def records_before(games, week):
    """Each team's W-L(-T) from the finished games before `week`: {team name: "2-1"}."""
    rec = {name: [0, 0, 0] for name in TEAM_NAMES.values()}
    for g in games[(games.week < week) & games.home_score.notna() & games.away_score.notna()].itertuples():
        h, a = rec[TEAM_NAMES[g.home_team]], rec[TEAM_NAMES[g.away_team]]
        if g.home_score > g.away_score:
            h[0] += 1; a[1] += 1
        elif g.home_score < g.away_score:
            a[0] += 1; h[1] += 1
        else:
            h[2] += 1; a[2] += 1
    return {name: f"{w}-{l}" + (f"-{t}" if t else "") for name, (w, l, t) in rec.items()}


def write_if_changed(path, data, **dump):
    """Write JSON unless the file already holds the same thing (ignoring generatedAt),
    so a rerun only touches the weeks that changed."""
    def strip(x):
        return {k: v for k, v in x.items() if k != "generatedAt"}
    try:
        if strip(json.loads(path.read_text(encoding="utf-8"))) == strip(json.loads(json.dumps(data))):
            return False
    except (OSError, ValueError):
        pass
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, **dump) + "\n", encoding="utf-8")
    return True


def write_weeks(games, season, data, out, reg=None):
    """data/season.json and data/weeks/<N>.json for the site's week strip. This week's file
    is data.json's own schedule (so it keeps lineOpen); the others are built from games.csv.
    `games` has the playoffs too; records come from `reg` (the regular season), so a playoff
    week shows each team's final regular-season record. Once the schedule reaches Week 18, the
    playoff rounds nflverse hasn't listed yet are added as empty weeks, so the strip shows them."""
    reg = games if reg is None else reg
    cur, weeks, wrote = data["schedule"]["week"], [], []
    listed = {int(w) for w in games.week.unique()}
    empty = [w for w in PLAYOFF_WEEKS if w not in listed] if cur >= LAST_REG_WEEK else []
    for week, grp in list(games.groupby("week")) + [(w, games.iloc[0:0]) for w in empty]:
        week = int(week)
        if grp.empty:
            weeks.append({"week": week, "games": 0, "from": None, "to": None})
            doc = {"season": season, "week": week, "generatedAt": data["generatedAt"],
                   "schedule": {"week": week, "games": [], "byes": []}}
            if write_if_changed(out.parent / "weeks" / f"{week}.json", doc, separators=(",", ":")):
                wrote.append(week)
            continue
        weeks.append({"week": week, "games": int(len(grp)), "from": str(grp.gameday.min()), "to": str(grp.gameday.max())})
        sched = copy.deepcopy(data["schedule"]) if week == cur else schedule_week(games, week)
        before = records_before(reg, week)
        for g in sched["games"]:
            g["awayRecord"], g["homeRecord"] = before[g["away"]], before[g["home"]]
        doc = {"season": season, "week": week, "generatedAt": data["generatedAt"], "schedule": sched}
        if write_if_changed(out.parent / "weeks" / f"{week}.json", doc, separators=(",", ":")):
            wrote.append(week)
    write_if_changed(out.parent / "season.json", {"season": season, "weeks": weeks}, indent=1)
    return wrote


def r1(x):
    return None if x is None or (isinstance(x, float) and math.isnan(x)) else round(float(x), 1)


def r2(x):
    return None if x is None or (isinstance(x, float) and math.isnan(x)) else round(float(x), 2)


def rank(series, ascending):
    """Rank 1..32; ties share the lower number."""
    return series.rank(method="min", ascending=ascending).astype(int)


def gauge_range(series):
    lo, hi = float(series.min()), float(series.max())
    pad = (hi - lo) * 0.05
    return {"min": 0, "max": int(math.ceil((hi + pad) / 5) * 5)}


# Defense vs position groups (vs_pos() in main and the per-game lines in team_game_list)
POS_GROUP = {"RB": "RB", "FB": "RB", "TE": "TE", "WR": "WR"}


def team_game_list(done, ps, ts=None):
    """Each team's completed games in order: opponent, result, the ESPN id (for the box
    score the site fetches) and that team's top passer, rusher and receiver by yards.

    Returns {abbr: [{w, opp, at, res, espnId, pass, rush, rec, allowed}]}. pass = {n, yds, td, cmp,
    att}, rush = {n, yds, td, car}, rec = {n, yds, td, rec}; a leader is left out when the
    team has no player with an attempt, carry or catch in that game's stats. allowed is what the
    team's defense gave up that game (see faced() below; the Defense dial popups read it)."""
    def n0(x):
        return 0 if pd.isna(x) else int(x)

    def leader(rows, need, yds, td, extra):
        rows = rows[rows[need] > 0]
        if rows.empty:
            return None
        r = rows.sort_values([yds, td], ascending=False).iloc[0]
        return {"n": r.player_display_name, "yds": n0(r[yds]), "td": n0(r[td]),
                **{k: n0(r[col]) for k, col in extra.items()}}

    def faced(rows, team_row):
        """What this team's defense allowed in one game, from the opponent's stats:
        pass and rush = the opponent's team passing and rushing yards (the same totals as the
        Defense dials), passers = [{n, pos, yds, cmp, att}] with a pass attempt, rushers =
        [{n, pos, yds, car, td}] with a carry, receivers = [{n, pos, yds, rec, td}] with a catch,
        most yards first. g on a rusher or receiver is the Defense vs position group it counts
        toward ("RB", "TE" or "WR", the same positions as vs_pos() in main); the Defense vs
        position popups add those lines up per game."""
        if rows is None:
            return None
        p = rows[rows.attempts.fillna(0) > 0].sort_values("passing_yards", ascending=False)
        r = rows[rows.carries.fillna(0) > 0].sort_values(["rushing_yards", "carries"], ascending=False)
        c = rows[(rows.receptions.fillna(0) > 0) | (rows.receiving_yards.fillna(0) != 0)
                 | (rows.receiving_tds.fillna(0) > 0)].sort_values(["receiving_yards", "receptions"], ascending=False)
        pos = lambda x: "" if pd.isna(x.position) else x.position
        grp = lambda x: ({"g": POS_GROUP[pos(x)]} if pos(x) in POS_GROUP else {})
        tot = lambda col: n0(team_row[col].iloc[0]) if team_row is not None and len(team_row) else n0(rows[col].sum())
        return {
            "pass": tot("passing_yards"), "rush": tot("rushing_yards"),
            "passers": [{"n": x.player_display_name, "pos": "" if pd.isna(x.position) else x.position,
                         "yds": n0(x.passing_yards), "cmp": n0(x.completions), "att": n0(x.attempts)}
                        for x in p.itertuples()],
            "rushers": [{"n": x.player_display_name, "pos": pos(x), "yds": n0(x.rushing_yards),
                         "car": n0(x.carries), "td": n0(x.rushing_tds), **grp(x)} for x in r.itertuples()],
            "receivers": [{"n": x.player_display_name, "pos": pos(x), "yds": n0(x.receiving_yards),
                           "rec": n0(x.receptions), "td": n0(x.receiving_tds), **grp(x)} for x in c.itertuples()],
        }

    by_team_week = {k: v for k, v in ps.groupby(["team", "week"])}
    ts_by_team_week = {k: v for k, v in ts.groupby(["team", "week"])} if ts is not None else {}
    out = {}
    for _, g in done.sort_values(["week", "gameday", "game_id"]).iterrows():
        for side, other in (("home", "away"), ("away", "home")):
            team = g[f"{side}_team"]
            us, them = int(g[f"{side}_score"]), int(g[f"{other}_score"])
            res = "W" if us > them else "L" if us < them else "T"
            entry = {"w": int(g.week), "opp": g[f"{other}_team"],
                     "at": side == "away" and str(g.location) != "Neutral",
                     "res": f"{res} {us}-{them}",
                     "espnId": None if pd.isna(g.espn) else str(int(g.espn))}
            allowed = faced(by_team_week.get((g[f"{other}_team"], int(g.week))),
                            ts_by_team_week.get((g[f"{other}_team"], int(g.week))))
            if allowed:
                entry["allowed"] = allowed
            rows = by_team_week.get((team, int(g.week)))
            if rows is not None:
                for key, args in (
                    ("pass", ("attempts", "passing_yards", "passing_tds", {"cmp": "completions", "att": "attempts"})),
                    ("rush", ("carries", "rushing_yards", "rushing_tds", {"car": "carries"})),
                    ("rec", ("receptions", "receiving_yards", "receiving_tds", {"rec": "receptions"})),
                ):
                    top = leader(rows, *args)
                    if top:
                        entry[key] = top
            out.setdefault(team, []).append(entry)
    return out


def write_epa(pfile, done, season, through_week, sched_week, out_dir):
    """data/epa.json: opponent-adjusted EPA ratings (scripts/epa_ratings.py) for the EPA page."""
    cols = ["game_id", "season_type", "week", "posteam", "defteam", "home_team", "pass", "rush", "epa",
            "success", "down", "wp", "qb_kneel", "qb_spike", "interception", "fumble_lost", "qb_dropback",
            "passer_player_name", "cpoe"]
    p = pd.read_csv(pfile, low_memory=False, usecols=cols)
    p = p[(p.season_type == "REG") & (p.week <= through_week) & ((p["pass"] == 1) | (p["rush"] == 1))
          & (p.qb_kneel != 1) & (p.qb_spike != 1) & p.epa.notna() & p.posteam.notna()]
    neutral_ids = set(done.loc[done.location == "Neutral", "game_id"]) if "location" in done else set()
    name = lambda a: TEAM_NAMES.get(a, a)
    plays = pd.DataFrame({
        "game_id": p.game_id, "week": p.week, "off": p.posteam.map(name), "def": p.defteam.map(name),
        "home": ((p.posteam == p.home_team) & ~p.game_id.isin(neutral_ids)).astype(int),
        "epa": p.epa, "success": p.success.fillna(0), "pass": p["pass"].astype(int), "rush": p["rush"].astype(int),
        "down": p.down, "wp": p.wp, "to_lost": p.interception.fillna(0) + p.fumble_lost.fillna(0),
        "passer": p.passer_player_name.where(p.qb_dropback == 1), "cpoe": p.cpoe,
    })
    games = pd.DataFrame({
        "game_id": done.game_id, "week": done.week, "home": done.home_team.map(name), "away": done.away_team.map(name),
        "hs": done.home_score, "as_": done.away_score, "neutral": done.game_id.isin(neutral_ids),
        # nflverse spread_line: + = home favored; the site's convention is negative = home favored
        "spread": -done.spread_line, "total": done.total_line,
    })
    epa = build_epa(plays, games, sorted(set(plays.off)), hfa=1.5, alpha=150.0, k_margin=0.35, k_total=0.30)
    epa = {"generatedAt": datetime.now(timezone.utc).isoformat(), "season": season, "throughWeek": through_week,
           "week": sched_week, **epa}
    (out_dir / "epa.json").write_text(json.dumps(epa, separators=(",", ":"), allow_nan=False) + "\n")
    bt = epa["backtest"]
    print(f"Wrote data/epa.json: {epa['teamCount']} teams, {epa['playsUsed']} of {epa['playsAll']} plays"
          + (f"; walk-forward miss on {bt['games']} games: line {bt['lineM']}, EPA {bt['modelM']}" if bt else ""))


def write_capped(pfile, season, through_week, out_dir):
    """data/capped.json: each player's big-play-capped share of his yards (scripts/capped.py)."""
    import capped
    cols = ["season_type", "week", "game_id", "posteam", "complete_pass", "two_point_attempt", "passing_yards",
            "rushing_yards", "receiving_yards", "passer_player_id", "rusher_player_id", "receiver_player_id"]
    p = pd.read_csv(pfile, low_memory=False, usecols=cols)
    p = p[(p.season_type == "REG") & (p.week <= through_week) & (p.two_point_attempt != 1) & p.posteam.notna()]
    comp = p[p.complete_pass == 1]
    rush = p[p.rusher_player_id.notna() & p.rushing_yards.notna()]
    frame = lambda d, pid, yds, kind: pd.DataFrame({"key": d.posteam + "|" + d[pid], "kind": kind, "game": d.game_id, "yds": d[yds]})
    plays = pd.concat([frame(comp[comp.passer_player_id.notna()], "passer_player_id", "passing_yards", "pass"),
                       frame(comp[comp.receiver_player_id.notna()], "receiver_player_id", "receiving_yards", "rec"),
                       frame(rush, "rusher_player_id", "rushing_yards", "rush")], ignore_index=True)
    capped.write(plays, season, through_week, out_dir / "capped.json")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--season", type=int, required=True)
    ap.add_argument("--src", required=True)
    ap.add_argument("--out", default=str(Path(__file__).resolve().parent.parent / "data" / "data.json"))
    args = ap.parse_args()
    src, season = Path(args.src), args.season

    all_games = pd.read_csv(src / "games.csv")
    notes = []
    # nflverse stopped filling `referee` after Week 5 of 2026; fill blanks from ESPN's officials
    # (data/officials.json, written by the Fetch officials Action). nflverse wins where it has a name.
    ref_from_espn = 0
    ofile = Path(args.out).parent / "officials.json"
    if ofile.exists():
        off = json.loads(ofile.read_text())
        # use nflverse's spelling of a referee's name when ESPN writes it differently (periods, "Jr.")
        def key(n):
            return " ".join(w for w in str(n).lower().replace(".", "").replace(",", "").split() if w not in ("jr", "sr", "ii", "iii"))
        spelled = {key(n): n for n in all_games.referee.dropna().unique()}
        espn_ref = {k: spelled.get(key(v["referee"]), v["referee"])
                    for k, v in off.get("games", {}).items() if v.get("referee")}
        blank = all_games.referee.isna() & all_games.game_id.isin(espn_ref.keys())
        all_games.loc[blank, "referee"] = all_games.loc[blank, "game_id"].map(espn_ref)
        ref_from_espn = int(blank.sum())
    else:
        notes.append(f"no {ofile.name}; referees come from nflverse only")
    games = all_games[(all_games.season == season) & (all_games.game_type == "REG")].copy()
    # the schedule (this week, the week strip): the regular season plus the playoff games listed so far
    sched_games = all_games[(all_games.season == season) & all_games.game_type.isin(GAME_TYPES)].copy()
    sched_done = sched_games.groupby("week").apply(lambda g: g.home_score.notna().all())
    done = games.dropna(subset=["home_score", "away_score"])
    if done.empty:
        sys.exit("No completed regular-season games for this season yet.")
    # Weeks where every game is final count as completed.
    week_done = games.groupby("week").apply(lambda g: g.home_score.notna().all())
    completed_weeks = [int(w) for w, ok in week_done.items() if ok]
    through_week = max(completed_weeks) if completed_weeks else 0
    if through_week == 0:
        sys.exit("Week 1 isn't finished yet.")
    done = done[done.week <= through_week]

    ps = pd.read_csv(src / f"stats_player_week_{season}.csv")
    ts = pd.read_csv(src / f"stats_team_week_{season}.csv")
    ps = ps[(ps.season == season) & (ps.season_type == "REG") & (ps.week <= through_week)]
    ts = ts[(ts.season == season) & (ts.season_type == "REG") & (ts.week <= through_week)]

    # Players who have since played for another team (a trade or release and signing) are left out of
    # their old team's player and usage tables (Nov 19, 2026): only a team's last week counts. Team totals,
    # game logs and the games' top-player lines still include what they did there.
    last_wk = ps.groupby(["player_id", "team"]).week.max().reset_index()
    newest = last_wk.groupby("player_id").week.transform("max")
    gone = set(zip(last_wk[last_wk.week < newest].team, last_wk[last_wk.week < newest].player_id))
    for t_, pid_ in sorted(gone):
        r_ = ps[ps.player_id == pid_].iloc[-1]
        if r_.position not in ("QB", "RB", "FB", "WR", "TE"):
            continue
        nm = r_.player_display_name
        notes.append(f"{nm} has since played for another team; left out of {t_}'s player tables")

    # ---- points for / against per team (from game results) ----
    rows = []
    for _, g in done.iterrows():
        rows.append({"team": g.home_team, "pf": g.home_score, "pa": g.away_score, "res": np.sign(g.home_score - g.away_score)})
        rows.append({"team": g.away_team, "pf": g.away_score, "pa": g.home_score, "res": np.sign(g.away_score - g.home_score)})
    pts = pd.DataFrame(rows)
    rec = pts.groupby("team").agg(
        gp=("pf", "size"), pf=("pf", "sum"), pa=("pa", "sum"),
        w=("res", lambda s: int((s > 0).sum())), l=("res", lambda s: int((s < 0).sum())),
        t=("res", lambda s: int((s == 0).sum())),
    )

    # ---- offense / defense yardage per game ----
    ts = ts.copy()
    ts["pass_yds"] = ts["passing_yards"]
    off = ts.groupby("team").agg(
        gp=("week", "nunique"), rush_yds=("rushing_yards", "sum"), rush_td=("rushing_tds", "sum"),
        rush_att=("carries", "sum"), pass_yds=("pass_yds", "sum"), pass_td=("passing_tds", "sum"),
        pass_cmp=("completions", "sum"), int_thrown=("passing_interceptions", "sum"), int_made=("def_interceptions", "sum"),
    )
    allowed = ts.groupby("opponent_team").agg(
        rush_yds=("rushing_yards", "sum"), rush_td=("rushing_tds", "sum"), rush_att=("carries", "sum"),
        pass_yds=("pass_yds", "sum"), pass_td=("passing_tds", "sum"), pass_cmp=("completions", "sum"),
    )
    teams = sorted(off.index)
    if len(teams) != 32:
        sys.exit(f"Expected 32 teams in team stats, found {len(teams)}")

    gp = off["gp"]
    o = pd.DataFrame({
        "rushYdsG": off.rush_yds / gp, "rushTdG": off.rush_td / gp, "rushYdsAtt": off.rush_yds / off.rush_att,
        "passYdsG": off.pass_yds / gp, "passYdsComp": off.pass_yds / off.pass_cmp, "passTdG": off.pass_td / gp,
        "int": off.int_thrown / gp, "ppg": rec.pf / rec.gp,
    })
    d = pd.DataFrame({
        "rushYdsG": allowed.rush_yds / gp, "rushTdG": allowed.rush_td / gp,
        "rushYdsAtt": allowed.rush_yds / allowed.rush_att,
        "passYdsG": allowed.pass_yds / gp, "passYdsComp": allowed.pass_yds / allowed.pass_cmp, "passTdG": allowed.pass_td / gp,
        "int": off.int_made / gp, "papg": rec.pa / rec.gp,
    })
    o["rushRk"], o["passRk"] = rank(o.rushYdsG, False), rank(o.passYdsG, False)
    d["rushRk"], d["passRk"] = rank(d.rushYdsG, True), rank(d.passYdsG, True)

    # ---- defense vs position ----
    def vs_pos(positions, yds_col, td_col):
        sub = ps[ps.position.isin(positions)]
        agg = sub.groupby("opponent_team").agg(yds=(yds_col, "sum"), td=(td_col, "sum")).reindex(teams, fill_value=0)
        out = pd.DataFrame({"yds": agg.yds / gp, "td": agg.td / gp})
        out["rank"] = rank(out.yds, True)
        return out

    dvp = {
        "rb": vs_pos([p for p, g in POS_GROUP.items() if g == "RB"], "rushing_yards", "rushing_tds"),
        "recRb": vs_pos([p for p, g in POS_GROUP.items() if g == "RB"], "receiving_yards", "receiving_tds"),
        "te": vs_pos([p for p, g in POS_GROUP.items() if g == "TE"], "receiving_yards", "receiving_tds"),
        "wr": vs_pos([p for p, g in POS_GROUP.items() if g == "WR"], "receiving_yards", "receiving_tds"),
    }

    # ---- efficiency from play-by-play: EPA per play and success rate (pass and run plays) ----
    eff = {}
    longs = {}  # (week, team, player_id) -> {"rLng", "recLng"}; empty without the play-by-play file
    pfile = src / f"play_by_play_{season}.csv.gz"
    if pfile.exists():
        pbp = pd.read_csv(pfile, low_memory=False,
                          usecols=["season_type", "week", "posteam", "defteam", "pass", "rush", "epa", "success",
                                   "rusher_player_id", "rushing_yards", "receiver_player_id", "receiving_yards",
                                   "complete_pass"])
        # longest rush and longest catch per player per game, for the hover popup's Long column.
        # rushing_yards / receiving_yards are empty on two-point tries and plays wiped out by a penalty.
        reg = pbp[(pbp.season_type == "REG") & (pbp.week <= through_week) & pbp.posteam.notna()]
        ru = reg[reg.rusher_player_id.notna() & reg.rushing_yards.notna()]
        for (w, t, pid), v in ru.groupby(["week", "posteam", "rusher_player_id"]).rushing_yards.max().items():
            longs.setdefault((int(w), t, pid), {})["rLng"] = int(v)
        ca = reg[reg.receiver_player_id.notna() & reg.receiving_yards.notna() & (reg.complete_pass == 1)]
        for (w, t, pid), v in ca.groupby(["week", "posteam", "receiver_player_id"]).receiving_yards.max().items():
            longs.setdefault((int(w), t, pid), {})["recLng"] = int(v)
        pbp = pbp[(pbp.season_type == "REG") & (pbp.week <= through_week) & ((pbp["pass"] == 1) | (pbp["rush"] == 1))
                  & pbp.epa.notna() & pbp.posteam.notna()]

        def side(col):
            gb = pbp.groupby(col)
            out = pd.DataFrame({
                "epa": gb.epa.mean(), "sr": gb.success.mean() * 100, "plays": gb.size(),
                "passEpa": pbp[pbp["pass"] == 1].groupby(col).epa.mean(),
                "rushEpa": pbp[pbp["rush"] == 1].groupby(col).epa.mean(),
            })
            return out

        o_eff, d_eff = side("posteam"), side("defteam")
        o_eff["epaRank"], o_eff["srRank"] = rank(o_eff.epa, False), rank(o_eff.sr, False)
        d_eff["epaRank"], d_eff["srRank"] = rank(d_eff.epa, True), rank(d_eff.sr, True)
        r3 = lambda x: None if pd.isna(x) else round(float(x), 3)
        for t in o_eff.index:
            eff[t] = {k: {"epa": r3(df.epa[t]), "sr": r1(df.sr[t]), "passEpa": r3(df.passEpa[t]),
                          "rushEpa": r3(df.rushEpa[t]), "plays": int(df.plays[t]),
                          "epaRank": int(df.epaRank[t]), "srRank": int(df.srRank[t])}
                      for k, df in (("off", o_eff), ("def", d_eff))}
    else:
        notes.append(f"no {pfile.name}; EPA and success rate left out")

    # ---- injury report: latest report for the schedule week (or the latest before it) ----
    injuries, injury_week = {}, None
    ifile = src / f"injuries_{season}.csv"
    remaining_weeks = [int(w) for w, ok in sched_done.items() if not ok]
    sched_week_guess = min(remaining_weeks) if remaining_weeks else int(sched_games.week.max())
    if ifile.exists():
        inj = pd.read_csv(ifile)
        inj = inj[(inj.season == season) & inj.season_type.isin(["REG", "POST"]) & (inj.week <= sched_week_guess)]
        if not inj.empty:
            injury_week = int(inj.week.max())
            REPORT = {"Out": "O", "Doubtful": "D", "Questionable": "Q"}
            for _, r in inj[inj.week == injury_week].iterrows():
                rep = None if pd.isna(r.report_status) else str(r.report_status)
                prac = "" if pd.isna(r.practice_status) else str(r.practice_status)
                tag = REPORT.get(rep) or ("DNP" if prac.startswith("Did Not") else "LP" if prac.startswith("Limited") else None)
                if not tag:
                    continue
                what = next((str(x) for x in (r.report_primary_injury, r.practice_primary_injury) if not pd.isna(x)), "")
                injuries[(r.team, r.gsis_id)] = {"s": tag, "note": " · ".join(x for x in (what, rep or prac) if x)}
    else:
        notes.append(f"no {ifile.name}; injury tags left out")

    # ---- referees: over/under record and scoring over this season and the three before ----
    ref_games = all_games[(all_games.season.between(season - 3, season)) & (all_games.game_type == "REG")
                          & all_games.referee.notna() & all_games.home_score.notna()].copy()
    ref_games["pts"] = ref_games.home_score + ref_games.away_score
    referees = {}
    for name, grp in ref_games.groupby("referee"):
        lined = grp[grp.total_line.notna()]
        referees[str(name)] = {
            "g": int(len(grp)), "ppg": r1(grp.pts.mean()),
            "o": int((lined.pts > lined.total_line).sum()), "u": int((lined.pts < lined.total_line).sum()),
            "p": int((lined.pts == lined.total_line).sum()),
            "homeWinPct": r1(100 * (grp.home_score > grp.away_score).mean()),
            "cur": int((grp.season == season).sum()),
        }

    # ---- betting trends: record against the spread and over/under, from nflverse closing lines ----
    # spread_line is positive when the home team is favored; a team's own line is negative when favored.
    def tally():
        return {"w": 0, "l": 0, "p": 0}

    bet = {t: {"ats": tally(), "fav": tally(), "dog": tally(), "home": tally(), "away": tally(),
               "ou": {"o": 0, "u": 0, "p": 0}, "games": []} for t in games.home_team.unique()}
    for _, g in done.sort_values(["week", "gameday"]).iterrows():
        if pd.isna(g.spread_line):
            continue
        for side, other in (("home", "away"), ("away", "home")):
            team = g[f"{side}_team"]
            us, them = int(g[f"{side}_score"]), int(g[f"{other}_score"])
            line = -float(g.spread_line) if side == "home" else float(g.spread_line)
            cover = us - them + line
            res = "W" if cover > 0 else "L" if cover < 0 else "P"
            b = bet[team]
            key = {"W": "w", "L": "l", "P": "p"}[res]
            b["ats"][key] += 1
            if line < 0:
                b["fav"][key] += 1
            elif line > 0:
                b["dog"][key] += 1
            if str(g.location) != "Neutral":
                b[side][key] += 1
            entry = {"w": int(g.week), "opp": g[f"{other}_team"], "at": side == "away" and str(g.location) != "Neutral",
                     "line": line, "score": f"{us}-{them}", "ats": res}
            if not pd.isna(g.total_line):
                pts = us + them
                ou = "O" if pts > g.total_line else "U" if pts < g.total_line else "P"
                b["ou"][ou.lower()] += 1
                entry.update({"total": float(g.total_line), "ou": ou})
            b["games"].append(entry)

    # ---- game results by (week, team): home/away and final score, for game logs ----
    results = {}
    for _, g in done.iterrows():
        for side, other in (("home", "away"), ("away", "home")):
            us, them = int(g[f"{side}_score"]), int(g[f"{other}_score"])
            res = "W" if us > them else "L" if us < them else "T"
            results[(int(g.week), g[f"{side}_team"])] = {
                "at": side == "away" and str(g.location) != "Neutral", "res": f"{res} {us}-{them}"}

    # ---- per-game logs for every player shown in a table (keyed "ABBR|player_id") ----
    game_logs = {}

    def n0(x):
        return 0 if pd.isna(x) else x

    def add_log(team, pid):
        key = f"{team}|{pid}"
        if key in game_logs:
            return key
        rows = ps[(ps.team == team) & (ps.player_id == pid)].sort_values("week")
        log = []
        for _, r in rows.iterrows():
            gr = results.get((int(r.week), team), {})
            fl = n0(r.sack_fumbles_lost) + n0(r.rushing_fumbles_lost) + n0(r.receiving_fumbles_lost)
            log.append({
                "w": int(r.week), "opp": r.opponent_team, "at": gr.get("at", False), "res": gr.get("res"),
                "cmp": int(n0(r.completions)), "att": int(n0(r.attempts)), "pYds": int(n0(r.passing_yards)),
                "pTd": int(n0(r.passing_tds)), "int": int(n0(r.passing_interceptions)),
                "car": int(n0(r.carries)), "rYds": int(n0(r.rushing_yards)), "rTd": int(n0(r.rushing_tds)),
                "tgt": int(n0(r.targets)), "rec": int(n0(r.receptions)), "recYds": int(n0(r.receiving_yards)),
                "recTd": int(n0(r.receiving_tds)), "fl": int(fl), "fp": r1(n0(r.fantasy_points_ppr)),
                **longs.get((int(r.week), team, pid), {}),
            })
        for e in log:  # one carry or catch: the long is that game's yards (the box score wins over play-by-play)
            if e["car"] == 1 and "rLng" in e:
                e["rLng"] = e["rYds"]
            if e["rec"] == 1 and "recLng" in e:
                e["recLng"] = e["recYds"]
        # stat fields that are 0 are left out to keep the file small; the site reads them as 0
        game_logs[key] = [{k: v for k, v in e.items() if v or k in ("w", "opp", "at", "fp")} for e in log]
        return key

    # ---- player tables ----
    def players(team, kind):
        sub = ps[ps.team == team]
        sub = sub[[(team, x) not in gone for x in sub.player_id]]
        ids = sub.groupby("player_display_name").player_id.first()
        pos = sub.groupby("player_display_name").position.agg(lambda x: x.mode().iat[0] if x.notna().any() else "")
        if kind == "passing":
            sub = sub[sub.attempts > 0]
            agg = sub.groupby("player_display_name").agg(g=("week", "nunique"), yds=("passing_yards", "sum"),
                                                        td=("passing_tds", "sum"), i=("passing_interceptions", "sum"),
                                                        cmp=("completions", "sum"))
            rows = [{"player": n, "ydsG": r1(a.yds / a.g), "td": r2(a.td / a.g), "int": r2(a.i / a.g),
                     "cmp": r1(a.cmp / a.g), "ypc": r1(a.yds / a.cmp) if a.cmp else None} for n, a in agg.iterrows()]
            n = 6
        elif kind == "rushing":
            sub = sub[sub.carries > 0]
            agg = sub.groupby("player_display_name").agg(g=("week", "nunique"), yds=("rushing_yards", "sum"),
                                                        td=("rushing_tds", "sum"), att=("carries", "sum"))
            rows = [{"player": n, "ydsG": r1(a.yds / a.g), "td": r2(a.td / a.g), "ya": r1(a.yds / a.att),
                     "ag": r1(a.att / a.g)} for n, a in agg.iterrows()]
            n = 6
        else:
            sub = sub[sub.targets > 0]
            agg = sub.groupby("player_display_name").agg(g=("week", "nunique"), yds=("receiving_yards", "sum"),
                                                        td=("receiving_tds", "sum"), rec=("receptions", "sum"))
            rows = [{"player": n, "ydsG": r1(a.yds / a.g), "td": r2(a.td / a.g),
                     "yr": r1(a.yds / a.rec) if a.rec else 0.0, "rec": r2(a.rec / a.g)} for n, a in agg.iterrows()]
            n = 7
        top = sorted(rows, key=lambda r: r["ydsG"], reverse=True)[:n]
        for r in top:
            r["pos"] = pos[r["player"]]
            if (team, ids[r["player"]]) in injuries:
                r["inj"] = injuries[(team, ids[r["player"]])]
            r["log"] = add_log(team, ids[r["player"]])
        return top

    # ---- standings / ratings from PFR (optional) ----
    ratings = {}
    sfile = src / "standings.json"
    ratings_source = "pfr" if sfile.exists() else "computed"
    if sfile.exists():
        for row in json.loads(sfile.read_text()):
            ratings[row["Tm"]] = row
    else:
        # no PFR standings: same SRS method, computed from this season's final scores
        calc = srs.compute([(g.away_team, g.home_team, int(g.away_score), int(g.home_score))
                            for g in done.itertuples()])
        for abbr, v in calc.items():
            ratings[TEAM_NAMES[abbr]] = {"Tm": TEAM_NAMES[abbr], "W": rec.w[abbr], "L": rec.l[abbr],
                                         "T": rec.t[abbr], "SoS": v["sos"], "SRS": v["srs"],
                                         "OSRS": v["osrs"], "DSRS": v["dsrs"]}
        notes.append(f"no standings.json; SoS/SRS/OSRS/DSRS computed from game results through Week {through_week}")
    for abbr in teams:
        name = TEAM_NAMES[abbr]
        s = ratings.get(name)
        if s is None:
            notes.append(f"no PFR ratings for {name}; set to 0.0")
            continue
        if (int(s["W"]), int(s["L"]), int(s.get("T", 0))) != (rec.w[abbr], rec.l[abbr], rec.t[abbr]):
            notes.append(f"PFR record for {name} ({s['W']}-{s['L']}) differs from game results; using game results")
        if abs(float(s["SRS"]) - (float(s["OSRS"]) + float(s["DSRS"]))) > 0.25:
            notes.append(f"PFR SRS for {name} isn't OSRS+DSRS; check it")

    def rating(name, key):
        s = ratings.get(name)
        return r1(s[key]) if s else 0.0

    # ---- each team's games so far, with the game's top passer, rusher and receiver ----
    team_games = team_game_list(done, ps, ts)

    # ---- red zone, 3rd down, big plays, pressure, pace and usage (scripts/situational.py) ----
    extra = situational.build(src, season, through_week, ps, teams, notes, gone)
    for t, x in extra.items():
        u = x.get("usage")
        if u:
            for row in u["targets"] + u["carries"]:
                row["log"] = add_log(t, row.pop("pid"))

    teams_out = {}
    for abbr in teams:
        name = TEAM_NAMES[abbr]
        teams_out[name] = {
            "team": name,
            "abbr": abbr,
            "record": {"w": int(rec.w[abbr]), "l": int(rec.l[abbr]), "t": int(rec.t[abbr]),
                       "sos": rating(name, "SoS"), "srs": rating(name, "SRS"),
                       "osrs": rating(name, "OSRS"), "dsrs": rating(name, "DSRS")},
            "offense": {"ppg": r1(o.ppg[abbr]), "rushYdsG": r1(o.rushYdsG[abbr]), "rushYdsGRank": int(o.rushRk[abbr]),
                        "rushYdsAtt": r2(o.rushYdsAtt[abbr]), "rushTdG": r2(o.rushTdG[abbr]), "passYdsG": r1(o.passYdsG[abbr]),
                        "passYdsGRank": int(o.passRk[abbr]), "passYdsComp": r2(o.passYdsComp[abbr]), "passTdG": r2(o.passTdG[abbr]), "int": r2(o["int"][abbr])},
            "defense": {"papg": r1(d.papg[abbr]), "rushYdsG": r1(d.rushYdsG[abbr]), "rushYdsGRank": int(d.rushRk[abbr]),
                        "rushYdsAtt": r2(d.rushYdsAtt[abbr]), "rushTdG": r2(d.rushTdG[abbr]), "passYdsG": r1(d.passYdsG[abbr]),
                        "passYdsGRank": int(d.passRk[abbr]), "passYdsComp": r2(d.passYdsComp[abbr]), "passTdG": r2(d.passTdG[abbr]), "int": r2(d["int"][abbr])},
            "passing": players(abbr, "passing"),
            "rushing": players(abbr, "rushing"),
            "receiving": players(abbr, "receiving"),
            "defVsPosition": {k: {"rank": int(v["rank"][abbr]), "yds": r1(v.yds[abbr]), "td": r2(v.td[abbr])}
                              for k, v in dvp.items()},
            "betting": bet.get(abbr),
            "eff": eff.get(abbr),
            "games": team_games.get(abbr, []),
            "situ": extra[abbr].get("situ"),
            "pace": extra[abbr].get("pace"),
            "usage": extra[abbr].get("usage"),
        }

    # target share (receiving rows) and carry share (rushing rows) for every player in a table
    for abbr in teams:
        sh = extra[abbr].get("shares") or {}
        t = teams_out[TEAM_NAMES[abbr]]
        for r in t["receiving"]:
            x = sh.get(r["log"].split("|", 1)[1])
            if x:
                r["ts"], r["ts3"] = x["ts"], x["ts3"]
        for r in t["rushing"]:
            x = sh.get(r["log"].split("|", 1)[1])
            if x:
                r["cs"] = x["cs"]

    # ---- this week's schedule: the first week that isn't finished (a playoff week once the
    # regular season is over and nflverse has listed the round's games) ----
    remaining = [int(w) for w, ok in sched_done.items() if not ok]
    sched_week = min(remaining) if remaining else int(sched_games.week.max())
    schedule_games = schedule_week(sched_games, sched_week)["games"]
    # Line movement baseline: the line from this week's first update, kept across rebuilds of the same week.
    prev_open = {}
    try:
        prev = json.loads(Path(args.out).read_text())
        if prev.get("season") == season and prev.get("schedule", {}).get("week") == sched_week:
            prev_open = {x["id"]: x.get("lineOpen") for x in prev["schedule"]["games"] if x.get("lineOpen")}
    except (OSError, ValueError, KeyError):
        pass
    for x in schedule_games:
        x["lineOpen"] = prev_open.get(x["id"]) or {"spread": x["spread"], "total": x["total"],
                                                    "at": datetime.now(timezone.utc).strftime("%Y-%m-%d")}
    playing = {x for g in schedule_games for x in (g["away"], g["home"])}
    for g in schedule_games:
        if not g["city"]:
            notes.append(f"{g['id']}: stadium not in STADIUMS, so no forecast; add a row for it")
        if not g["espnId"]:
            notes.append(f"{g['id']}: no ESPN id in games.csv; live scores will match it by team")
    byes = [] if sched_week > LAST_REG_WEEK else sorted(n for n in teams_out if n not in playing)

    # Where the strength ratings and referees came from, for the status page and the run log
    fin = games[games.home_score.notna()]
    wk = [g for g in schedule_games if g["start"] and g["start"] <= datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ")]
    sources = {
        "ratings": ratings_source,                     # "pfr" = PFR's standings page; "computed" = scripts/srs.py
        "ratingsThroughWeek": through_week,
        "referees": {
            "finishedGames": int(len(fin)),
            "finishedWithReferee": int(fin.referee.notna().sum()),
            "fromEspn": ref_from_espn,                 # blanks filled from data/officials.json (all seasons)
            "weekGames": len(schedule_games),
            "weekAssigned": sum(1 for g in schedule_games if g["referee"]),
            "weekStarted": len(wk),
            "weekStartedAssigned": sum(1 for g in wk if g["referee"]),
        },
    }
    miss = sources["referees"]["finishedGames"] - sources["referees"]["finishedWithReferee"]
    notes.append(f"referees: {ref_from_espn} filled from ESPN (data/officials.json); "
                 f"{miss} of {len(fin)} finished {season} games still have none; "
                 f"{sources['referees']['weekAssigned']} of {len(schedule_games)} Week {sched_week} games assigned")

    data = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "season": season,
        "throughWeek": through_week,
        "schedule": {"week": sched_week, "games": schedule_games, "byes": byes},
        "teams": teams_out,
        "teamNames": sorted(teams_out),
        "gameLogs": game_logs,
        "injuryWeek": injury_week,
        "referees": referees,
        "refereeSeasons": f"{season - 3}–{season}",
        "sources": sources,
        "leagueAverage": {"rushTdG": r1(o.rushTdG.mean()), "passTdG": r1(o.passTdG.mean()), "ppg": r1(o.ppg.mean())},
        "gaugeRanges": {"offRushYdsG": gauge_range(o.rushYdsG), "offPassYdsG": gauge_range(o.passYdsG),
                        "defRushYdsG": gauge_range(d.rushYdsG), "defPassYdsG": gauge_range(d.passYdsG)},
    }
    # Coming Off a Bye records for the Weekly Matchup Report (scripts/bye_trends.py); every season in games.csv
    try:
        data["byeTrends"] = bye_trends(all_games, season, sched_week)
    except Exception as e:  # the report leaves the page out without it; never fail the data build over it
        notes.append(f"byeTrends left out: {e}")
    Path(args.out).write_text(json.dumps(data, indent=2))
    print(f"Wrote {args.out}: season {season}, through Week {through_week}, schedule Week {sched_week} "
          f"({len(schedule_games)} games, {len(byes)} byes)")
    wrote = write_weeks(sched_games, season, data, Path(args.out), reg=games)
    print("Week files (data/season.json, data/weeks/): "
          + ("updated " + ", ".join(f"Week {w}" for w in wrote) if wrote else "no changes"))
    if pfile.exists():
        write_epa(pfile, done, season, through_week, sched_week, Path(args.out).parent)
        write_capped(pfile, season, through_week, Path(args.out).parent)
    for n in notes:
        print("NOTE:", n)


if __name__ == "__main__":
    main()
