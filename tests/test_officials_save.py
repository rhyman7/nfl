"""Review item B19 (Dec 19, 2026): a referee found on a run is written to data/officials.json."""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("feo", ROOT / "scripts" / "fetch_espn_officials.py")
feo = importlib.util.module_from_spec(spec)
spec.loader.exec_module(feo)

GAMES = ("game_id,season,game_type,week,gameday,home_score,referee,espn\n"
         "2026_15_AAA_BBB,2026,REG,15,2026-12-13,24,,401111111\n"
         "2026_05_CCC_DDD,2026,REG,5,2026-10-05,17,,401000000\n")


def test_new_referee_is_saved(tmp_path, monkeypatch):
    games, out = tmp_path / "games.csv", tmp_path / "officials.json"
    games.write_text(GAMES)
    out.write_text(json.dumps({"season": 2026, "games": {"2026_05_CCC_DDD": {"espnId": "401000000", "referee": "Old Ref",
                               "week": 5, "gameday": "2026-10-05"}}, "lastRun": {"asked": 1, "found": 1, "failed": []}}))
    monkeypatch.setattr(feo, "fetch_referee", lambda espn_id: ("New Ref", None))
    monkeypatch.setattr(sys, "argv", ["x", "--season", "2026", "--games", str(games), "--out", str(out)])
    assert feo.main() == 0
    saved = json.loads(out.read_text())["games"]
    assert saved["2026_15_AAA_BBB"]["referee"] == "New Ref"
    assert saved["2026_05_CCC_DDD"]["referee"] == "Old Ref"


def test_quiet_run_writes_nothing(tmp_path, monkeypatch):
    games, out = tmp_path / "games.csv", tmp_path / "officials.json"
    games.write_text(GAMES)
    body = json.dumps({"season": 2026, "games": {
        "2026_05_CCC_DDD": {"espnId": "401000000", "referee": "Old Ref", "week": 5, "gameday": "2026-10-05"},
        "2026_15_AAA_BBB": {"espnId": "401111111", "referee": "New Ref", "week": 15, "gameday": "2026-12-13"}},
        "lastRun": {"asked": 0, "found": 0, "failed": []}})
    out.write_text(body)
    monkeypatch.setattr(feo, "fetch_referee", lambda espn_id: ("New Ref", None))
    monkeypatch.setattr(sys, "argv", ["x", "--season", "2026", "--games", str(games), "--out", str(out)])
    assert feo.main() == 0
    assert out.read_text() == body
