"""Write data/officials.json: the referee for each NFL game, from ESPN, where nflverse has none.

nflverse's games.csv stopped filling the `referee` column after Week 5 of 2026 (65 of 180 finished
games had one on Dec 3), so the dashboard showed no referee and the referee history stopped
counting this season. ESPN lists each game's officiating crew once it's assigned (usually a few
days before kickoff) and keeps it after the game. This script asks ESPN for every regular-season
and playoff game (second review F48, Dec 29, 2026; it was regular season only) of the season that nflverse leaves blank and that is finished or kicks off within the next
8 days, and records the referee (the crew chief). The build (scripts/build_from_nflverse.py) fills
blank referees from this file; nflverse wins wherever it has a name.

It runs in the "Fetch officials" Action (GitHub's runners can reach ESPN; the Claude workspace
can't). Standard library only.

    python scripts/fetch_espn_officials.py [--season 2026] [--games games.csv] [--out data/officials.json]

Output: { "generatedAt", "source", "season",
          "games": { "<nflverse game_id>": { "espnId", "referee", "week", "gameday" } },
          "lastRun": { "asked", "found", "failed": [game ids ESPN didn't answer for] } }
Entries are only added or corrected, never dropped, so a later ESPN outage can't blank a referee
the file already has.
"""
import argparse
import csv
import io
import json
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAMES_URL = "https://raw.githubusercontent.com/nflverse/nfldata/master/data/games.csv"
SUMMARY = "https://site.api.espn.com/apis/site/v2/sports/football/nfl/summary?event={id}"
CORE = ("https://sports.core.api.espn.com/v2/sports/football/leagues/nfl/events/{id}"
        "/competitions/{id}/officials")
AHEAD_DAYS = 8


# Regular season and every playoff round (F48): a playoff game shows its referee on the dashboard too.
# The referee history itself still counts regular-season games only (build_from_nflverse.py).
GAME_TYPES = ("REG", "WC", "DIV", "CON", "SB")

def get_json(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (rhyman7/nfl officials)"})
            with urllib.request.urlopen(req, timeout=20) as r:
                return json.load(r)
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(2 * (i + 1))


def referee_of(officials):
    """The crew chief's name from ESPN's officials list (position 'Referee'), else None."""
    for o in officials or []:
        pos = o.get("position") or {}
        if str(pos.get("name") or pos.get("displayName") or "").strip().lower() == "referee":
            name = (o.get("displayName") or o.get("fullName") or "").strip()
            if name:
                return name
    return None


def fetch_referee(espn_id):
    """(referee or None, error or None) for one ESPN event id: the summary API, then the core API."""
    err = None
    try:
        info = (get_json(SUMMARY.format(id=espn_id)).get("gameInfo") or {})
        name = referee_of(info.get("officials"))
        if name:
            return name, None
    except Exception as e:
        err = f"summary: {e}"
    try:
        core = get_json(CORE.format(id=espn_id))
        items = core.get("items") or []
        if items and "$ref" in items[0] and "position" not in items[0]:
            items = [get_json(x["$ref"]) for x in items]
        name = referee_of(items)
        return name, None if name else err
    except Exception as e:
        return None, f"{err + '; ' if err else ''}core: {e}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--season", type=int, default=None, help="default: the season in games.csv with games this year")
    ap.add_argument("--games", default=None, help="a local games.csv (default: download nflverse's)")
    ap.add_argument("--out", default=str(ROOT / "data" / "officials.json"))
    args = ap.parse_args()

    text = Path(args.games).read_text() if args.games else urllib.request.urlopen(GAMES_URL, timeout=60).read().decode()
    rows = [r for r in csv.DictReader(io.StringIO(text)) if r["game_type"] in GAME_TYPES]
    today = (datetime.now(timezone.utc) - timedelta(hours=5)).date()
    season = args.season or max(int(r["season"]) for r in rows if r["gameday"] and date.fromisoformat(r["gameday"]) <= today)
    rows = [r for r in rows if int(r["season"]) == season]

    out_path = Path(args.out)
    old = json.loads(out_path.read_text()) if out_path.exists() else {}
    # a copy: `known` gains this run's referees, and the "no change" check below compares it with
    # the file as read. Until Dec 19, 2026 (review item B19) it was the same dict as old["games"], so
    # the check always matched and nothing found after the first run (Dec 4) was ever saved.
    known = dict(old.get("games", {})) if old.get("season") == season else {}

    want = []
    for r in rows:
        if r["referee"].strip() or not r["espn"].strip():
            continue                                   # nflverse has it, or there's no ESPN id to ask
        day = date.fromisoformat(r["gameday"])
        finished = r["home_score"].strip() != ""
        if r["game_id"] in known and finished:
            continue                                   # already have the crew chief of a played game
        if finished or day <= today + timedelta(days=AHEAD_DAYS):
            want.append(r)

    with ThreadPoolExecutor(max_workers=6) as pool:
        got = list(pool.map(lambda r: fetch_referee(r["espn"].strip().split(".")[0]), want))

    found, failed = 0, []
    for r, (name, err) in zip(want, got):
        if name:
            found += 1
            known[r["game_id"]] = {"espnId": r["espn"].strip().split(".")[0], "referee": name,
                                   "week": int(r["week"]), "gameday": r["gameday"]}
        elif err:
            failed.append(r["game_id"])

    data = {"generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "source": "ESPN game officials (site summary API, core API as backup); only games nflverse leaves blank",
            "season": season,
            "games": dict(sorted(known.items())),
            "lastRun": {"asked": len(want), "found": found, "failed": failed}}
    # only rewrite the file when a referee changed, so the Action commits nothing on quiet days
    if old.get("games") == data["games"] and old.get("season") == season and old.get("lastRun", {}).get("failed") == failed:
        print(f"officials: no change ({len(known)} games on file; asked {len(want)}, found {found})")
    else:
        out_path.write_text(json.dumps(data, indent=1) + "\n")
        print(f"officials: wrote {out_path} ({len(known)} games on file; asked {len(want)}, found {found}, "
              f"{len(failed)} failed)")
    if want and failed and len(failed) == len(want):
        print("ERROR: ESPN answered for none of the games asked", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
