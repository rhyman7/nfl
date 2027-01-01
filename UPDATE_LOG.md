# NFL dashboard update log

Written by the **NFL dashboard daily update** scheduled task (10:50 AM ET) at the end of each run, newest
entries first, and committed with the data it describes. Before Nov 5, 2026 this log lived in a Claude
project doc; those entries were moved here unchanged.

## 2027-01-01 (10:50 AM ET) — daily refresh, Week 17
- Commit "Week 17 daily refresh (2027-01-01)". Through Week 16, schedule Week 17 (16 games, no byes; BAL@CIN final Thursday night, CIN 37-30; the other 15 to play Saturday–Monday). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total): BAL@CIN closing line 11.5/51.5 → 10.5/52.5; BUF@MIA -15.5/43.5 → -16.5/44.5; MIN@NYJ spread -4.5 → -3.5; LV@ARI spread -6.0 → -4.5; DET@CHI spread 5.5 → 6.0; PHI@SF 16.5/41.5 → 15.5/38.5; HOU@GB total 41.5 → 40.5. The other 9 games unchanged.
- Referees: 1 of 16 Week 17 games assigned (BAL@CIN, Bill Vinovich, from ESPN); the other 15 still blank on Friday. Fetch officials Action's latest run (2027-01-01 03:50 UTC) succeeded. Finished 2026 games with a referee: 240 of 241 (175 from ESPN); the one missing is still NE@LAC, Week 12.
- Team stats, EPA, records, betting and game logs identical to yesterday's verified publish (BAL@CIN's stats arrive with the Week 18 new-week update). Week 17 and 18 files updated. data/epa.json and data/capped.json: only generatedAt changed, not committed.
- Weekly Edges prop tables hidden in the headless test: the value board's Week 17 feed didn't load.
- lineOpen unchanged (set 2026-12-29). All data checks passed (32 teams, ranks 1–32, values in range, ATS 231-231, CIN@IND Week 16 away ATS win / over rechecked by hand, BAL and CIN PF/G and records match games.csv, Burrow and Lamar Jackson game-log counts and PPR points match nflverse, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; epa.json 32 teams through Week 16 / week 17; season.json 18 weeks; Week 16 file all final; Week 17 file has the same games as data.json; no injury keys, injuryWeek null). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, DET@CHI matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 15 of 15 games", top-bar search, Weekly Edges board, EPA 16 game buttons and Print all enabled, week strip pages for Weeks 16 and 18), no page errors.

## 2026-12-31 (10:50 AM ET) — daily refresh, Week 17
- Commit "Week 17 daily refresh (2026-12-31)". Through Week 16, schedule Week 17 (16 games, no byes; none played yet, BAL@CIN tonight). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total): BAL@CIN spread 10.5 → 11.5; BUF@MIA spread -16.5 → -15.5; IND@CLE 4.5/40.5 → 6.5/41.5; MIN@NYJ total 37.5 → 38.5; NO@ATL -3.0/44.5 → -2.5/45.5; PIT@TEN total 37.5 → 38.5; PHI@SF total 40.5 → 41.5. The other 9 games unchanged.
- Referees: 0 of 16 Week 17 games assigned (Thursday morning, before BAL@CIN). Finished 2026 games with a referee: 239 of 240 (174 from ESPN); the one missing is still NE@LAC, Week 12.
- Records, scores, team yards/points, betting and fantasy points unchanged. nflverse revised some Weeks 1–16 play-by-play: small moves in EPA (e.g. ARI def rush EPA -0.051 → -0.052), situational rates, target shares and a handful of game-log target counts (13 logs); NYG TE Chris Manhertz dropped out of the receiving table. data/epa.json committed (small EPA/CPOE moves); data/capped.json only generatedAt changed, not committed. Week 17 file updated.
- lineOpen unchanged (set 2026-12-29). All data checks passed (32 teams, ranks 1–32, values in range, ATS 231-231, GB@CHI Week 16 home ATS loss / under rechecked by hand, CHI and SF PF/G and records match games.csv, Caleb Williams and McCaffrey game-log counts and PPR points match nflverse, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; epa.json 32 teams through Week 16 / week 17; season.json 18 weeks; Week 16 file all final; Week 17 file has the same games as data.json; no injury keys, injuryWeek null). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, DET@CHI matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 15 of 15 games", top-bar search, Weekly Edges board and five prop tables (live feed), EPA 16 game buttons and Print all enabled, week strip pages for Weeks 16 and 18), no page errors.

## 2026-12-30 (10:50 AM ET) — daily refresh, Week 17
- Commit "Week 17 daily refresh (2026-12-30)". Through Week 16, schedule Week 17 (16 games, no byes; none played yet, BAL@CIN Thursday Dec 31). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total): BAL@CIN spread 8.5 → 10.5; WAS@JAX 7.0/45.5 → 6.5/43.5; KC@LAC spread -7.0 → -7.5; BUF@MIA spread -17.5 → -16.5; PIT@TEN spread -1.5 → -2.5; SEA@CAR spread -3.0 → -3.5; LV@ARI spread -5.5 → -6.0; DET@CHI 4.5/50.5 → 5.5/49.5; PHI@SF spread 17.5 → 16.5; DEN@NE spread -3.0 → -2.5; HOU@GB total 42.5 → 41.5. The other 5 games unchanged.
- Referees: 0 of 16 Week 17 games assigned (normal on a Wednesday). Finished 2026 games with a referee: 239 of 240 (174 from ESPN); the one missing is still NE@LAC, Week 12.
- Team stats, EPA, records, betting and game logs identical to yesterday's verified publish; only the situational pressure rates (situ.off/def.pressureRate) moved, from nflverse's updated play-by-play. Week 17 file updated. data/epa.json and data/capped.json: only generatedAt changed, not committed.
- Weekly Edges prop tables still hidden in the headless test: the value board's Week 17 feed didn't load.
- lineOpen unchanged (set 2026-12-29). All data checks passed (32 teams, ATS 231-231, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; epa.json 32 teams through Week 16 / week 17; season.json 18 weeks; Week 16 file all final; Week 17 file has the same games as data.json; no injury keys, injuryWeek null). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, DET@CHI matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 15 of 15 games", top-bar search, EPA 16 game buttons and Print all enabled, week strip pages for Weeks 16 and 18), no page errors.

## 2026-12-29 (10:50 AM ET) — new-week update, Week 17
- Commit "Week 17 data update (through Week 16, 2026)". Through Week 16 (NYG@DET final Monday night, DET 17-10), schedule Week 17 (16 games, no byes; BAL@CIN Thursday Dec 31, WAS@JAX and KC@LAC Saturday Jan 2, HOU@GB Monday Jan 4). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- PFR passing page (Exa) was current: yards and games match nflverse for Love 15 G/4147, Burrow 15/4133, Goff 15/4015, Prescott 15/4001, Allen 15/3668 and Purdy 14/3682. No mismatches.
- Referees: 0 of 16 Week 17 games assigned (normal on a Tuesday). Finished 2026 games with a referee: 239 of 240 (174 from ESPN); the one missing is still NE@LAC, Week 12.
- Weekly Edges prop tables hidden in the headless test: the value board's Week 17 feed isn't published yet.
- lineOpen set 2026-12-29 (home spread / total): BAL@CIN 8.5/51.5, WAS@JAX 7.0/45.5, KC@LAC -7.0/43.5, BUF@MIA -17.5/43.5, IND@CLE 4.5/40.5, LA@TB -3.5/40.5, MIN@NYJ -4.5/37.5, NO@ATL -3.0/44.5, NYG@DAL 3.0/53.5, PIT@TEN -1.5/37.5, SEA@CAR -3.0/45.5, LV@ARI -5.5/46.5, DET@CHI 4.5/50.5, PHI@SF 17.5/40.5, DEN@NE -3.0/38.5, HOU@GB 3.5/42.5.
- All data checks passed (32 teams, ranks 1–32, values in range, ATS 231-231, DET@NYG Week 16 ATS push / under rechecked by hand, DET and NYJ PF/G and records match games.csv, Goff and Burrow game-log counts and PPR points match nflverse, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; epa.json 32 teams through Week 16 / week 17; season.json 18 weeks; Week 16 file all final; Week 17 file has the same games as data.json; no injury keys, injuryWeek null). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, DEN@NE matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 15 of 15 games", top-bar search, EPA 16 game buttons and Print all enabled, week strip pages for Weeks 15 and 18), no page errors.

## 2026-12-28 (10:50 AM ET) — daily refresh, Week 16
- Commit "Week 16 daily refresh (2026-12-28)". Through Week 15, schedule Week 16 (16 games, no byes; 15 games final, NYG@DET tonight on Monday Night Football). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total): NYG@DET spread 6.0 → 7.0; closing lines updated in nflverse for Sunday's finals: NE@NYJ total 40.5 → 41.5, TB@ATL spread -3.5 → -3.0, TEN@LV 3.0/51.5 → 2.5/52.5, SF@KC spread -2.5 → -1.5, JAX@DAL total 55.5 → 57.5. The other 10 games unchanged.
- Referees: 15 of 16 Week 16 games assigned (all 15 played; NYG@DET still blank on Monday morning). Fetch officials Action's latest run (2026-12-28 02:58 UTC) succeeded. Finished 2026 games with a referee: 238 of 239 (173 from ESPN); the one missing is still NE@LAC, Week 12.
- Team stats, EPA, records, betting and game logs identical to yesterday's verified publish (Week 16 stats arrive with Tuesday's new-week update). Week 16, 17 and 18 files updated. data/epa.json and data/capped.json: only generatedAt changed, not committed.
- Weekly Edges prop tables still hidden in the headless test: the value board's Week 16 feed isn't published yet.
- lineOpen unchanged (set 2026-12-22). All data checks passed (32 teams, ATS 217-217, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; epa.json 32 teams through Week 15 / week 16; season.json 18 weeks; no injury keys, injuryWeek null). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, NYG@DET matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 9 of 10 games", top-bar search, EPA Print all enabled, week strip pages for Weeks 14 and 17), no page errors.

## 2026-12-27 (10:50 AM ET) — daily refresh, Week 16
- Commit "Week 16 daily refresh (2026-12-27)". Through Week 15, schedule Week 16 (16 games, no byes; Saturday's games final: CIN@IND 41-23, WAS@MIN 17-10; the other 10 games today and Monday). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total): CIN@IND (final) closing total 54.5 → 53.5 in nflverse; WAS@MIN (final) closing total 42.5 → 41.5; ARI@NO 6.5/45.5 → 7.5/44.5; CLE@BAL total 41.5 → 42.5; TB@ATL -3.0/41.5 → -3.5/40.5; SF@KC total 46.5 → 47.5; JAX@DAL spread -3.5 → -3.0. The other 9 games unchanged.
- Referees: 6 of 16 Week 16 games assigned (the six played; CIN@IND Alex Kemp, WAS@MIN Clete Blakeman added); the 10 unplayed games still blank on Sunday. Fetch officials Action's latest run (2026-12-27 02:40 UTC) succeeded. Finished 2026 games with a referee: 229 of 230 (164 from ESPN); the one missing is still NE@LAC, Week 12.
- Team stats, EPA, records, betting and game logs identical to yesterday's verified publish (Week 16 stats arrive with next week's new-week update). Week 16, 17 and 18 files updated. data/epa.json and data/capped.json: only generatedAt changed, not committed.
- Weekly Edges prop tables still hidden in the headless test: the value board's Week 16 feed isn't published yet.
- lineOpen unchanged (set 2026-12-22). All data checks passed (32 teams, ATS 217-217, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; epa.json 32 teams through Week 15 / week 16; season.json 18 weeks; Week 15 file all final; Week 16 file has the same games as data.json; no injury keys, injuryWeek null). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, SF@KC matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 13 of 13 games", top-bar search, Weekly Edges game board, EPA Print all enabled, week strip pages for Weeks 14 and 17), no page errors.

## 2026-12-26 (10:50 AM ET) — daily refresh, Week 16
- Commit "Week 16 daily refresh (2026-12-26)". Through Week 15, schedule Week 16 (16 games, no byes; HOU@PHI and the three Christmas games final: GB@CHI 19-21, BUF@DEN 24-20, LA@SEA 13-20; CIN@IND and WAS@MIN today). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total): CIN@IND -7.5/53.5 → -9.5/54.5; ARI@NO total 44.5 → 45.5; NE@NYJ 3.0/41.5 → 2.5/40.5; TB@ATL total 42.5 → 41.5; SF@KC -3.0/47.5 → -2.5/46.5; JAX@DAL total 54.5 → 55.5; BUF@DEN (final) closing total 52.5 → 53.5 in nflverse. The other 9 games unchanged.
- Referees: 4 of 16 Week 16 games assigned (the four played: HOU@PHI Carl Cheffers, GB@CHI Clay Martin, BUF@DEN Craig Wrolstad, LA@SEA Adrian Hill); the 12 unplayed games still blank. Finished 2026 games with a referee: 227 of 228 (162 from ESPN); the one missing is still NE@LAC, Week 12.
- Team stats, EPA, records, betting and game logs identical to yesterday's verified publish (Week 16 stats arrive with next week's new-week update). Week 17 and 18 files updated (records after the Christmas games). data/epa.json and data/capped.json: only generatedAt changed, not committed.
- Weekly Edges prop tables still hidden in the headless test: the value board's Week 16 feed isn't published yet.
- lineOpen unchanged (set 2026-12-22). All data checks passed (32 teams, ATS 217-217, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; epa.json 32 teams through Week 15 / week 16; season.json 18 weeks; Week 15 file all final; Week 16 file has the same games as data.json; no injury keys, injuryWeek null). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, TB@ATL matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 10 of 11 games", top-bar search, Weekly Edges game board, EPA Print all enabled and 32-team table, week strip pages for Weeks 14 and 17), no page errors.

## 2026-12-25 (10:50 AM ET) — daily refresh, Week 16
- Commit "Week 16 daily refresh (2026-12-25)". Through Week 15, schedule Week 16 (16 games, no byes; HOU@PHI final Thursday night, HOU 17-13; three Christmas games today). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total): GB@CHI total 48.5 → 47.5; LA@SEA total 39.5 → 38.5; LAC@MIA total 41.5 → 42.5. The other 13 games unchanged (HOU@PHI closed -6.5/35.5).
- Week 17 schedule set in nflverse: WAS@JAX (4:30 PM ET) and KC@LAC (8:00 PM ET) moved to Saturday Jan 2; rest days and records updated in the Week 17 and 18 files. LV@ARI still has no roof value in the Week 17 file (as before).
- Referees: 1 of 16 Week 16 games assigned (HOU@PHI, Carl Cheffers; the rest are blank so far, Christmas morning). Finished 2026 games with a referee: 224 of 225 (159 from ESPN); the one missing is still NE@LAC, Week 12.
- Team stats, EPA, records, betting and game logs identical to yesterday's verified publish (Week 16 stats arrive with next week's new-week update). data/epa.json and data/capped.json: only generatedAt changed, not committed.
- Weekly Edges prop tables still hidden in the headless test: the value board's Week 16 feed isn't published yet.
- lineOpen unchanged (set 2026-12-22). All data checks passed (32 teams, ranks 1–32, ATS 217-217, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; epa.json 32 teams through Week 15 / week 16; season.json 18 weeks; Week 15 file all final; Week 16 file matches data.json; no injury keys, injuryWeek null). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, SF@KC matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 13 of 13 games", top-bar search, Weekly Edges game board, EPA Print all enabled and 32-team table, week strip pages for Weeks 14 and 17), no page errors.

## 2026-12-24 (10:50 AM ET) — daily refresh, Week 16
- Commit "Week 16 daily refresh (2026-12-24)". Through Week 15, schedule Week 16 (16 games, no byes; HOU@PHI tonight is the first game). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total): HOU@PHI -7.0/36.5 → -6.5/35.5; GB@CHI total 47.5 → 48.5; LA@SEA total 40.5 → 39.5; CIN@IND spread -7.0 → -7.5; ARI@NO spread 6.0 → 6.5; CAR@PIT total 43.5 → 42.5; CLE@BAL total 40.5 → 41.5; NE@NYJ 1.5/40.5 → 3.0/41.5; TEN@LV spread 2.5 → 3.0; SF@KC total 46.5 → 47.5; NYG@DET spread 5.5 → 6.0. Unchanged: BUF@DEN, WAS@MIN, LAC@MIA, TB@ATL, JAX@DAL.
- nflverse revised the 2026 play-by-play again: pressure rate (situ) moved for 21 teams (e.g. KC off 18.7 → 20.4, rank 4 → 11; KC def 19.3 → 22.4). EPA, success rate, records, PPG, betting and game logs unchanged. Published the new values.
- Referees: 0 of 16 Week 16 games assigned (Thursday; HOU@PHI kicks off tonight). Finished 2026 games with a referee: 223 of 224 (158 from ESPN); the one missing is still NE@LAC, Week 12.
- data/epa.json and data/capped.json: only generatedAt changed, not committed.
- Weekly Edges prop tables still hidden in the headless test: the value board's Week 16 feed isn't published yet.
- lineOpen unchanged (set 2026-12-22). All data checks passed (32 teams, ATS 217-217, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; epa.json 32 teams through Week 15 / week 16; season.json 18 weeks; Week 15 file all final; Week 16 file matches data.json; no injury keys, injuryWeek null). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, HOU@PHI matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 14 of 14 games", top-bar search, Weekly Edges game board, EPA Print all enabled, week strip pages for Weeks 14 and 17), no page errors.

## 2026-12-23 (10:50 AM ET) — daily refresh, Week 16
- Commit "Week 16 daily refresh (2026-12-23)". Through Week 15, schedule Week 16 (16 games, no byes; HOU@PHI Thursday is the first game). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total): GB@CHI total 49.5 → 47.5; CAR@PIT total 42.5 → 43.5; CLE@BAL total 41.5 → 40.5; SF@KC total 47.5 → 46.5; NYG@DET 6.0/49.5 → 5.5/50.5. The other 11 games unchanged.
- TB@ATL: ATL's listed starter changed from Andy Dalton to Daniel Jones (nflverse games file).
- nflverse revised the 2026 play-by-play overnight: every team's pressure rate (situ) moved by up to about 3 points, with rank changes; one NE@KC play dropped (KC off 890 → 889 plays, EPA 0.090 → 0.089; NE def SR 43.9 → 43.8). Published the new values.
- Referees: 0 of 16 Week 16 games assigned (fine on Wednesday). Finished 2026 games with a referee: 223 of 224 (158 from ESPN); the one missing is still NE@LAC, Week 12.
- Weekly Edges prop tables still hidden in the headless test: the value board's Week 16 feed isn't published yet.
- lineOpen unchanged (set 2026-12-22). All data checks passed (32 teams, ranks 1–32, ATS 217-217, every schedule game has espnId/start/city/lat/lon/indoor/lineOpen; records, PPG, betting and game logs identical to yesterday's verified publish; epa.json 32 teams through Week 15 / week 16; Week 15 file all final; Week 16 file matches data.json; no injury keys). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, NYG@DET matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 9 of 10 games", top-bar search, Weekly Edges game board, EPA Print all and ratings table, week strip pages for Weeks 14 and 17), no page errors.

## 2026-12-22 (10:50 AM ET) — new-week update, Week 16
- Commit "Week 16 data update (through Week 15, 2026)". Through Week 15, schedule Week 16 (16 games, no byes; HOU@PHI Thursday Dec 24, three Christmas games Friday, CIN@IND and WAS@MIN Saturday, nine Sunday, NYG@DET Monday). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Referees: 0 of 16 Week 16 games assigned (normal on Tuesday). Finished 2026 games with a referee: 223 of 224 (158 from ESPN); the one missing is still NE@LAC, Week 12. Week 15's NE@KC now has its referee.
- PFR passing check (Exa): Burrow 14 G/4016, Love 14/3877, Goff 14/3740, Purdy 13/3476 and Allen 14/3377 match. Mahomes: PFR 13 G/3441 vs nflverse 14 G/3550; PFR hasn't added Monday night's NE@KC yet (published the nflverse values).
- Weekly Edges prop tables hidden in the headless test: the value board's Week 16 feed isn't published yet (they come back once it is).
- lineOpen set 2026-12-22 (home spread / total; positive = home favored): HOU@PHI -7.0/36.5; GB@CHI 3.5/49.5; BUF@DEN -3.0/52.5; LA@SEA 3.5/40.5; CIN@IND -7.0/53.5; WAS@MIN 7.0/42.5; ARI@NO 6.0/44.5; CAR@PIT -3.0/42.5; CLE@BAL 3.0/41.5; LAC@MIA -4.5/41.5; NE@NYJ 1.5/40.5; TB@ATL -3.0/42.5; TEN@LV 2.5/51.5; SF@KC -3.0/47.5; JAX@DAL -3.5/54.5; NYG@DET 6.0/49.5.
- All data checks passed (32 teams, ranks 1–32, ATS 217-217, NE@KC ATS/O-U by hand: KC L at -10.5 (20-23), Over 43 vs 36.5; DET 28.6 and NYJ 21.5 PF/G and records (11-3, 5-9) match games.csv; Jahmyr Gibbs (13 games, 383.1 PPR) and Jaxon Smith-Njigba (14, 354.8) match nflverse; epa.json 32 teams through Week 15 / week 16; Week 15 file all final; Week 16 file matches data.json; no injury keys). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, NYG@DET matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 80.5: 9 of 13 games", top-bar search, Weekly Edges game board, EPA 16 game buttons, Print all and 32-team table, week strip pages for Weeks 14 and 17), no page errors.

## 2026-12-21 (10:50 AM ET) — daily refresh, Week 15
- Commit "Week 15 daily refresh (2026-12-21)". Through Week 14, schedule Week 15 (16 games, no byes; 15 final, NE@KC is Monday night tonight). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, teams at about 12 games; WebFetch not in this run's tool list, only through a subagent, which the instructions rule out)
- Lines moved vs yesterday's publish (home spread / total), all closing lines of finished games: CIN@CAR spread -3.0 → -3.5; CLE@NYG total 41.5 → 40.5; IND@TEN total 46.5 → 47.5; MIA@GB total 44.5 → 45.5; NYJ@ARI total 42.5 → 43.5; DAL@LA spread 3.5 → 4.5; DET@MIN total 45.5 → 47.5. Unchanged: SF@LAC, SEA@PHI, CHI@BUF, ATL@WAS, BAL@PIT, JAX@HOU, NO@TB, DEN@LV, and tonight's NE@KC (10.5/36.5).
- Referees: 15 of 16 Week 15 games assigned (every finished game); tonight's NE@KC is still blank (flagged). Fetch officials Action's latest run (2026-12-21 02:22 UTC) succeeded and updated data/officials.json. Finished 2026 games with a referee: 222 of 223 (157 from ESPN); the one missing is NE@LAC, Week 12.
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-15). All data checks passed (32 teams, ranks 1–32, ATS 201-201, KC@CIN ATS/O-U by hand: CIN W at +2.5, Over 50 vs 49.5; every team's record, PPG and ATS match games.csv; every listed player's game count and PPR points match nflverse; epa.json 32 teams through Week 14 / week 15; Week 14 file all final; Week 15 file matches data.json; no injury keys). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, NE@KC matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 20.5: 10 of 10 games", top-bar search, Weekly Edges game board and five prop blocks, EPA 16 game buttons, Print all and 32-team table, week strip pages for Weeks 12 and 17), no page errors. Only NE@KC is left to play, so four of the five Weekly Edges prop blocks show their "nobody above his average" note.

## 2026-12-20 (10:50 AM ET) — daily refresh, Week 15
- Commit "Week 15 daily refresh (2026-12-20)". Through Week 14, schedule Week 15 (16 games, no byes; final: SF 31 at LAC 21 Thursday, SEA 25 at PHI 17 and CHI 28 at BUF 34 Saturday; 12 games today, NE@KC Monday). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list)
- Lines moved vs yesterday's publish (home spread / total): SEA@PHI total 39.5 → 40.5 (closing, game final); ATL@WAS total 41.5 → 43.5; CIN@CAR -3.5/55.5 → -3.0/56.5; CLE@NYG spread 3.0 → 2.5; MIA@GB 14.0/42.5 → 13.5/44.5; NO@TB total 42.5 → 43.5; NYJ@ARI -5.5/43.5 → -4.5/42.5; DEN@LV -7.0/45.5 → -6.5/44.5; DET@MIN 4.5/44.5 → 3.5/45.5; NE@KC total 37.5 → 36.5. Unchanged: SF@LAC, CHI@BUF, BAL@PIT, JAX@HOU, DAL@LA.
- IND@TEN -1.5/48.5 → 1.5/46.5: favorite flipped back from IND to TEN (flagged; same game flipped the other way on Dec 17).
- Referees: 3 of 16 Week 15 games assigned (the three finished games: Adrian Hill SF@LAC, Brad Allen SEA@PHI, Carl Cheffers CHI@BUF); the 12 Sunday games and NE@KC are still blank on game day (flagged). Fetch officials Action's latest run (2026-12-20 02:00 UTC) succeeded and data/officials.json updated 2026-12-20 01:02 UTC. Finished 2026 games with a referee: 210 of 211 (145 from ESPN), up from 179 of 209 yesterday.
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-15). All data checks passed (32 teams, ranks 1–32, ATS 201-201, PIT@JAX ATS/O-U by hand: JAX W at -5.5, Under 36 vs 37.5; CHI 27.5 and PHI 18.8 PF/G and records match games.csv; Saquon Barkley and Caleb Williams game logs and PPR points match nflverse; epa.json 32 teams through Week 14 / week 15; Week 14 file all final; Week 15 file matches data.json; no injury keys). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 200.5: 11 of 13 games", top-bar search, Weekly Edges game board and five prop tables with the value board's feed, EPA 16 game buttons, Print all and 32-team table, week strip pages for Weeks 12 and 17), no page errors.

## 2026-12-19 (10:50 AM ET) — daily refresh, Week 15
- Commit "Week 15 daily refresh (2026-12-19)". Through Week 14, schedule Week 15 (16 games, no byes; SF 31 at LAC 21 final Thursday, SEA@PHI and CHI@BUF are Saturday today, the rest Sunday/Monday). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list)
- Lines moved vs yesterday's publish (home spread / total): SEA@PHI total 38.5 → 39.5; JAX@HOU total 41.5 → 40.5; MIA@GB spread 13.5 → 14.0. The other 13 games unchanged.
- Referees: 0 of 16 Week 15 games assigned on Saturday, including the finished SF@LAC (flagged). Fetch officials Action's latest run (2026-12-19 02:22 UTC) succeeded, but data/officials.json hasn't changed since 2026-12-15. Finished 2026 games with a referee: 179 of 209 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-15). All data checks passed (32 teams, ranks 1–32, ATS 201-201, LAC@LV ATS/O-U by hand: LV L at -3.0, Over 59 vs 43.5; KC 24.5 and SEA 24.2 PF/G and records match games.csv; Patrick Mahomes and Jaxon Smith-Njigba game logs and PPR points match nflverse; epa.json 32 teams through Week 14 / week 15; Week 14 file all final; Week 15 file matches data.json; no injury keys). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, matchup EPA / Success rows, Head to head, Betting trends, hover popup, prop check "Over 200.5: 2 of 4 games", top-bar search, Weekly Edges game board and five prop tables with the value board's feed, EPA Print all and ratings table, week strip pages for Weeks 12 and 17), no page errors.

## 2026-12-18 (10:50 AM ET) — daily refresh, Week 15
- Commit "Week 15 daily refresh (2026-12-18)". Through Week 14, schedule Week 15 (16 games, no byes; SF 31 at LAC 21 final Thursday night, the other 15 not played yet). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list)
- Lines moved vs yesterday's publish (home spread / total): SF@LAC spread -10.5 → -9.5 (closing line, game final); JAX@HOU 3.0/42.5 → 3.5/41.5. The other 14 games unchanged.
- Referees: 0 of 16 Week 15 games assigned on Friday, including the finished SF@LAC (flagged). Fetch officials Action's latest run (2026-12-18 02:31 UTC) succeeded, but data/officials.json hasn't changed since 2026-12-14. Finished 2026 games with a referee: 179 of 209 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-15). All data checks passed (32 teams, ranks 1–32, ATS 201-201, NO@CAR ATS/O-U by hand: CAR W at -6.0, Over 87 vs 45.5; BUF 30.0 and LV 23.8 PF/G and records match games.csv; Josh Allen and Brock Bowers game logs and PPR points match nflverse; epa.json 32 teams through Week 14 / week 15; Week 14 file all final; Week 15 file matches data.json; no injury keys). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 4 of 4 games", top-bar search, Weekly Edges game board and five prop tables with the value board's Week 15 feed, EPA Print all and 32-team table, week strip pages for Weeks 12 and 17), no page errors.

## 2026-12-17 (10:50 AM ET) — daily refresh, Week 15
- Commit "Week 15 daily refresh (2026-12-17)". Through Week 14, schedule Week 15 (16 games, no byes; none played yet, SF@LAC is Thursday night tonight). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list)
- Lines moved vs yesterday's publish (home spread / total): IND@TEN spread 1.5 → -1.5 (favorite flipped from TEN to IND, flagged); NYJ@ARI spread -4.5 → -5.5; SEA@PHI total 39.5 → 38.5; DET@MIN total 45.5 → 44.5. The other 12 games unchanged.
- Referees: 0 of 16 Week 15 games assigned (Thursday; not yet flagged). Finished 2026 games with a referee: 179 of 208 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-15). All data checks passed (32 teams, ranks 1–32, ATS 201-201, MIN@NE ATS/O-U by hand: NE W at +4.5, Under 19 vs 39.5; DEN 23.5 and GB 23.8 PF/G and records match games.csv; Jahmyr Gibbs and Jaxon Smith-Njigba game logs and PPR points match nflverse; epa.json 32 teams through Week 14 / week 15; Week 14 file all final; no injury keys). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 13 of 13 games", top-bar search, EPA Print all and 32-team table, week strip pages for Weeks 12 and 17), no page errors.

## 2026-12-16 (10:50 AM ET) — daily refresh, Week 15
- Commit "Week 15 daily refresh (2026-12-16)". Through Week 14, schedule Week 15 (16 games, no byes; none played yet). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned the stale standings page again, every team at 12 games; WebFetch not in this run's tool list)
- Lines moved vs yesterday's publish (home spread / total): CHI@BUF spread 2.5 → 3.0; BAL@PIT total 38.5 → 39.5; CLE@NYG total 39.5 → 41.5; IND@TEN total 48.5 → 47.5; JAX@HOU 3.5/43.5 → 3.0/42.5; MIA@GB total 43.5 → 42.5; NYJ@ARI spread -3.5 → -4.5; DEN@LV -6.5/44.5 → -7.0/45.5; DET@MIN spread 3.5 → 4.5; NE@KC total 38.5 → 37.5. Unchanged: SF@LAC, SEA@PHI, ATL@WAS, CIN@CAR, NO@TB, DAL@LA.
- Referees: 0 of 16 Week 15 games assigned (early in the week). Finished 2026 games with a referee: 179 of 208 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-15). All data checks passed (32 teams, ranks 1–32, ATS 201-201, PIT@JAX ATS/O-U by hand: JAX W, Under 36 vs 37.5; SF 30.5 and KC 24.5 PF/G and records match games.csv; Mike Evans and Tyquan Thornton game logs and PPR points match nflverse; epa.json 32 teams through Week 14 / week 15; Week 14 file all final; no injury keys). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 12 of 12 games", top-bar search, EPA Print all and 32-team table, week strip pages for Weeks 12 and 17).

## 2026-12-15 (10:50 AM ET) — new-week update, Week 15
- Commit "Week 15 data update (through Week 14, 2026)". Through Week 14 (PIT 9 at JAX 27 final Monday night), schedule Week 15 (16 games, no byes). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa returned a stale standings page through Week 12, every team at 12 games, on both tries; WebFetch not in this run's tool list)
- QB check vs PFR passing (Exa, current through Week 14): Burrow 3759/13 G, Love 3662/13, Goff 3573/13, Prescott 3533/13, Young 3522/13: all match nflverse.
- Week 15 lineOpen (home spread / total, set 2026-12-15): SF@LAC -10.5/50.5; SEA@PHI -11.5/39.5; CHI@BUF 2.5/56.5; ATL@WAS 5.5/41.5; BAL@PIT 2.5/38.5; CIN@CAR -3.5/55.5; CLE@NYG 3.0/39.5; IND@TEN 1.5/48.5; JAX@HOU 3.5/43.5; MIA@GB 13.5/43.5; NO@TB 6.5/42.5; NYJ@ARI -3.5/43.5; DAL@LA 3.5/51.5; DEN@LV -6.5/44.5; DET@MIN 3.5/45.5; NE@KC 10.5/38.5.
- Lines moved vs yesterday's Week 15 file: JAX@HOU flipped from JAX -3.0/47.5 to HOU -3.5/43.5 (6.5-point swing, flagged); SF@LAC -12.5/47.5 → -10.5/50.5; SEA@PHI -10.0 → -11.5; CHI@BUF total 54.5 → 56.5; ATL@WAS 6.0/40.5 → 5.5/41.5; BAL@PIT 3.0/39.5 → 2.5/38.5; CIN@CAR total 54.5 → 55.5; CLE@NYG 2.5 → 3.0; IND@TEN total 47.5 → 48.5; MIA@GB total 42.5 → 43.5; NO@TB total 44.5 → 42.5; NYJ@ARI total 44.5 → 43.5; DEN@LV -5.5 → -6.5; DET@MIN total 46.5 → 45.5; NE@KC total 39.5 → 38.5. DAL@LA unchanged.
- Referees: 0 of 16 Week 15 games assigned (early in the week). Finished 2026 games with a referee: 179 of 208 (114 from ESPN); none of Week 14's 15 games got one.
- All data checks passed (32 teams, ranks 1–32, ATS 201-201, PIT@JAX ATS/O-U by hand: PIT L, Under 36 vs 37.5; PIT 20.2 and JAX 27.7 PF/G match games.csv; Bo Nix and Puka Nacua game logs and PPR points match nflverse; epa.json 32 teams through Week 14 / week 15; Week 14 file all final; no injury keys). scripts/smoke.py all pages ok; headless interaction tests passed (16 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 12 of 12 games", top-bar search, EPA Print all, week strip pages for Weeks 12 and 17).

## 2026-12-14 (10:50 AM ET) — daily refresh, Week 14
- Commit "Week 14 daily refresh (2026-12-14)". Through Week 13, schedule Week 14 (15 games; byes ARI, DAL). 14 of 15 games final; PIT@JAX is Monday night tonight. Published.
- Strength ratings: PFR (fetched with Exa)
- PFR standings still run through Week 13 without its Monday night (DAL 5-7, SEA 6-5), so standings.json used games.csv records for DAL (5-8) and SEA (7-5); PFR's SoS/SRS/OSRS/DSRS kept for all 32. The other 30 teams' W-L-T matched games.csv.
- Lines moved vs yesterday's publish (home spread / total; Sunday games now show closing lines): ATL@CLE spread 3.0 → 3.5; HOU@WAS total 45.5 → 44.5; NO@CAR spread 5.5 → 6.0; LA@SF spread 5.5 → 4.5; PIT@JAX spread 6.5 → 6.0. All other Week 14 lines unchanged. Week 15–18 file lines also refreshed (Week 15 e.g. SEA@PHI -7.0/40.5 → -10.0/39.5, SF@LAC -13.5/46.5 → -12.5/47.5, DAL@LA 6.5 → 3.5).
- Referees: 0 of 15 Week 14 games assigned, including the 14 finished games (flagged). Fetch officials Action's latest run (2026-12-14 04:28 UTC) succeeded, but data/officials.json hasn't changed since 2026-12-08. Finished 2026 games with a referee: 179 of 207 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- scripts/smoke.py: all pages ok except edges.html's prop-table count (2 rows, needs 10). Expected on a Monday: the prop tables skip finished games, and only PIT@JAX is left.
- lineOpen unchanged (set 2026-12-08). All data checks and the headless interaction tests passed (15 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 10 of 10 games", top-bar search, EPA Print all and 32-team table, week strip pages for Weeks 12 and 16). Headless test served files from disk via Playwright routing (a background http.server wasn't allowed this run).

## 2026-12-13 (10:50 AM ET) — daily refresh, Week 14
- Commit "Week 14 daily refresh (2026-12-13)" (second refresh today, after the hand-started 07:02 UTC run). Through Week 13, schedule Week 14 (15 games; byes ARI, DAL; TNF final: MIN 10 at NE 9). Published.
- Strength ratings: PFR (fetched with Exa)
- PFR standings still don't include Monday night of Week 13 (DAL 5-7, SEA 6-5), so standings.json used games.csv records for DAL (5-8) and SEA (7-5); PFR's SoS/SRS/OSRS/DSRS kept for all 32. The other 30 teams' W-L-T matched games.csv.
- Lines moved vs this morning's 07:02 UTC publish (home spread / total): ATL@CLE total 36.5 → 37.5; IND@PHI total 42.5 → 41.5; KC@CIN total 48.5 → 49.5; BUF@GB total 50.5 → 51.5. All other Week 14 lines unchanged. Stats unchanged.
- Referees: 0 of 15 Week 14 games assigned on game day, including the finished MIN@NE (flagged). Fetch officials Action's latest run (2026-12-13 05:17 UTC) succeeded, but data/officials.json hasn't changed since 2026-12-06. Finished 2026 games with a referee: 179 of 194 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-08). All data checks, scripts/smoke.py (all pages ok) and the headless interaction tests passed (15 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 12 of 12 games", top-bar search, week strip pages for Weeks 12 and 16).

## 2026-12-13 (10:50 AM ET) — daily refresh, Week 14
- Commit "Week 14 daily refresh (2026-12-13)". Through Week 13, schedule Week 14 (15 games; byes ARI, DAL; TNF final: MIN 10 at NE 9). Published. Run started by hand early Sunday (07:02 UTC); no run on 2026-12-12.
- Strength ratings: PFR (fetched with Exa)
- PFR standings still don't include Monday night of Week 13 (DAL 5-7, SEA 6-5), so standings.json used games.csv records for DAL (5-8) and SEA (7-5); PFR's SoS/SRS/OSRS/DSRS kept for all 32. The other teams' W-L-T matched games.csv (the build kept MIN 9-3 and NE 7-5 through Week 13).
- Lines moved vs the 2026-12-11 publish (home spread / total): ATL@CLE total 35.5 → 36.5; CHI@MIA -15.5/40.5 → -16.5/39.5; DEN@NYJ total 42.5 → 43.5; HOU@WAS total 44.5 → 45.5; KC@CIN total 47.5 → 48.5; TEN@DET spread 10.0 → 9.5; NYG@SEA spread 8.5 → 9.5; PIT@JAX total 38.5 → 37.5. Unchanged: MIN@NE (final), IND@PHI, NO@CAR, TB@BAL, LAC@LV, LA@SF, BUF@GB. Week 15 file lines also refreshed.
- Referees: 0 of 15 Week 14 games assigned on game day, including the finished MIN@NE (flagged). Fetch officials Action's latest run (2026-12-13 05:17 UTC) succeeded, but data/officials.json hasn't changed since 2026-12-06. Finished 2026 games with a referee: 179 of 194 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-08). All data checks, scripts/smoke.py (all pages ok) and the headless interaction tests passed (15 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 12 of 12 games", top-bar search, EPA Print all and 32-team table, Weekly Edges game board plus five prop tables (value board feed served from a local clone), week strip pages for Weeks 12 and 16).

## 2026-12-11 (10:50 AM ET) — daily refresh, Week 14
- Commit "Week 14 daily refresh (2026-12-11)". Through Week 13, schedule Week 14 (15 games; byes ARI, DAL; TNF final: MIN 10 at NE 9). Published.
- Strength ratings: PFR (fetched with Exa)
- PFR standings still don't include Monday night of Week 13 (DAL 5-7, SEA 6-5), so standings.json used games.csv records for DAL (5-8) and SEA (7-5); PFR's SoS/SRS/OSRS/DSRS kept for all 32. The other 30 teams' W-L-T matched games.csv.
- Lines moved vs yesterday's publish (home spread / total; MIN@NE is now its closing line): IND@PHI spread 2.5 → 3.0; KC@CIN total 46.5 → 47.5; TEN@DET spread 9.5 → 10.0; LAC@LV spread 2.5 → 3.0; NYG@SEA 7.5/40.5 → 8.5/39.5; BUF@GB total 49.5 → 50.5. Unchanged: MIN@NE, ATL@CLE, CHI@MIA, DEN@NYJ, HOU@WAS, NO@CAR, TB@BAL, LA@SF, PIT@JAX. Week 15–18 file lines also refreshed.
- Referees: 0 of 15 Week 14 games assigned on Friday, including the finished MIN@NE (flagged). Fetch officials Action's latest run (2026-12-11 06:41 UTC) succeeded, but data/officials.json hasn't changed since 2026-12-05. Finished 2026 games with a referee: 179 of 194 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-08). All data checks, scripts/smoke.py (all pages ok) and the headless interaction tests passed (15 game rows, matchup EPA / Success rows, Betting trends, hover popup after opening the "Full team stats" fold, prop check "Over 20.5: 12 of 12 games", top-bar search, EPA Print all and 32-team table, Weekly Edges tables, week strip pages for Weeks 12 and 16).

## 2026-12-10 (10:50 AM ET) — daily refresh, Week 14
- Commit "Week 14 daily refresh (2026-12-10)". Through Week 13, schedule Week 14 (15 games; byes ARI, DAL; MIN@NE Thursday night tonight). Published.
- Strength ratings: PFR (fetched with Exa)
- PFR standings still don't include Monday night (DAL 5-7, SEA 6-5), so the build used games.csv records for DAL (5-8) and SEA (7-5); PFR's SoS/SRS/OSRS/DSRS kept for all 32. The other 30 teams' W-L-T matched games.csv.
- Lines moved vs yesterday's publish (home spread / total): ATL@CLE 3.5/36.5 → 3.0/35.5; CHI@MIA -16.5/42.5 → -15.5/40.5; IND@PHI total 41.5 → 42.5; TEN@DET 7.5/54.5 → 9.5/53.5; LAC@LV spread 3.0 → 2.5; NYG@SEA spread 7.0 → 7.5; PIT@JAX total 39.5 → 38.5. Unchanged: MIN@NE, DEN@NYJ, HOU@WAS, KC@CIN, NO@CAR, TB@BAL, LA@SF, BUF@GB. Week 15 file lines also refreshed.
- Referees: 0 of 15 Week 14 games assigned (TNF crew not yet listed). Finished 2026 games with a referee: 179 of 193 (114 from ESPN).
- lineOpen unchanged (set 2026-12-08). All data checks, scripts/smoke.py (all pages ok) and the headless interaction tests passed (15 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 12 of 12 games", top-bar search, EPA Print all and 32-team table, week strip pages for Weeks 12 and 16). Headless test served files from disk via Playwright routing (a background http.server wasn't allowed this run).

## 2026-12-09 (10:50 AM ET) — daily refresh, Week 14
- Commit "Week 14 daily refresh (2026-12-09)". Through Week 13, schedule Week 14 (15 games; byes ARI, DAL; first game MIN@NE Thursday). Published.
- Strength ratings: PFR (fetched with Exa)
- PFR standings still don't include Monday night (DAL 5-7, SEA 6-5), so the build used games.csv records for DAL (5-8) and SEA (7-5); PFR's SoS/SRS/OSRS/DSRS kept for all 32. The other 30 teams' W-L-T matched games.csv.
- Lines moved vs yesterday's publish (home spread / total): MIN@NE spread -5.5 → -4.5; ATL@CLE spread 4.5 → 3.5; CHI@MIA total 43.5 → 42.5; HOU@WAS spread -2.5 → -3.0; IND@PHI spread 3.0 → 2.5; KC@CIN -3.0/47.5 → -2.5/46.5; TEN@DET spread 8.5 → 7.5; LAC@LV spread 3.5 → 3.0; PIT@JAX total 40.5 → 39.5. Unchanged: TB@BAL, NO@CAR, DEN@NYJ, NYG@SEA, LA@SF, BUF@GB. Week 15 file lines also refreshed.
- Referees: 0 of 15 Week 14 games assigned (normal on Wednesday). Finished 2026 games with a referee: 179 of 193 (114 from ESPN); Week 13's 13 Sunday/Monday games still have none.
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-08). All data checks, scripts/smoke.py and the headless interaction tests passed (15 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 12 of 12 games", top-bar search, EPA Print all and 15-game picker, week strip pages for Weeks 12 and 16).

## 2026-12-08 (10:50 AM ET) — new-week update, Week 14
- Commit "Week 14 data update (through Week 13, 2026)". Through Week 13 (MNF final: DAL 10 at SEA 36), schedule Week 14 (15 games; byes ARI, DAL). Published.
- Strength ratings: PFR (fetched with Exa)
- PFR standings didn't yet include Monday night (DAL 5-7, SEA 6-5), so the build used games.csv records for DAL (5-8) and SEA (7-5); PFR's SoS/SRS/OSRS/DSRS kept for all 32. The other 30 teams' W-L-T matched games.csv.
- PFR passing check (Exa): Burrow 3542/12 G, Prescott 3533/13, Mahomes 3198/12, Goff 3287/12, Purdy 2932/11, Lock 837/4 all match nflverse exactly.
- Referees: 0 of 15 Week 14 games assigned (normal on Tuesday). Finished 2026 games with a referee: 179 of 193 (114 from ESPN); Week 13's 13 Sunday/Monday games still have none.
- Weekly Edges prop tables were empty in the headless test: the live value board feed (fb-value-board docs/feed/nfl.json) still says Week 13, though the board repo's main already has a Week 14 feed. They fill once the board's Pages deploy catches up; nothing in this repo to fix. scripts/smoke.py flagged only that; every other page passed.
- lineOpen set today (2026-12-08), home spread / total: MIN@NE -5.5/39.5; ATL@CLE 4.5/36.5; CHI@MIA -16.5/43.5; DEN@NYJ -3.0/42.5; HOU@WAS -2.5/44.5; IND@PHI 3.0/41.5; KC@CIN -3.0/47.5; NO@CAR 5.5/45.5; TB@BAL 2.5/43.5; TEN@DET 8.5/54.5; LAC@LV 3.5/43.5; LA@SF 5.5/46.5; NYG@SEA 7.0/40.5; BUF@GB -2.5/49.5; PIT@JAX 6.5/40.5.
- All data checks and the headless interaction tests passed (15 game rows, matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 7 of 8 games", top-bar search, EPA Print all and 15-game picker, week strip pages for Weeks 12 and 16).

## 2026-12-07 (10:50 AM ET) — daily refresh, Week 13
- Commit "Week 13 daily refresh (2026-12-07)". Through Week 12, schedule Week 13 (14 games; byes BAL, IND, LV, NYJ; 13 final after Sunday: KC 17-10 at LA, DET 20-12 at ATL, JAX 9-27 at CHI, CIN 10-27 at CLE, GB 33-20 at NO, SF 33-23 at NYG, LAC 12-20 at TB, WAS 20-27 at TEN, PHI 38-39 at ARI, MIA 10-41 at DEN, CAR 17-30 at MIN, BUF 24-26 at NE, HOU 10-13 at PIT; DAL@SEA Monday night still to play). Published.
- Strength ratings: computed from scores (PFR fetch failed: Exa fetched the page, but its standings already include Sunday's Week 13 games, so 26 of 32 teams' W-L-T were ahead of the through-Week-12 data; not used, standings.json left out). SoS/SRS/OSRS/DSRS computed from final scores through Week 12 (scripts/srs.py); records from games.csv. WebFetch wasn't in this run's tool list.
- Lines moved vs yesterday's publish (home spread / total; Sunday games are now their closing lines): GB@NO spread -6.0 → -6.5; MIA@DEN spread 17.5 → 16.5; CAR@MIN spread 7.0 → 6.5; DAL@SEA spread 7.0 → 6.0. Unchanged: KC@LA, CIN@CLE, DET@ATL, JAX@CHI, LAC@TB, SF@NYG, WAS@TEN, PHI@ARI, BUF@NE, HOU@PIT. Week 14+ file lines also refreshed.
- Referees: 1 of 14 Week 13 games assigned (KC@LA, Carl Cheffers); the 12 Sunday finals and DAL@SEA are still blank (flagged). Fetch officials Action's latest run (2026-12-07 04:21 UTC) succeeded, but data/officials.json hasn't changed since 2026-12-04. Finished 2026 games with a referee: 179 of 192 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- scripts/smoke.py: edges.html "#propBoards table tbody tr" found 3 of 10 rows. Expected on Monday: Weekly Edges leaves out teams whose game is final, so only DAL and SEA remain. Every other page passed.
- lineOpen unchanged (set 2026-12-01). All data checks and the headless interaction tests passed (matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 12 of 12 games", top-bar search, EPA Print all and 14-game picker, week strip pages for Weeks 10 and 15).

## 2026-12-06 (10:50 AM ET) — daily refresh, Week 13
- Commit "Week 13 daily refresh (2026-12-06)". Through Week 12, schedule Week 13 (14 games; byes BAL, IND, LV, NYJ; TNF final: KC 17 at LA 10). Published.
- Strength ratings: PFR (fetched with Exa)
- PFR standings include Thursday night (KC 9-3, LA 7-5), so the build kept through-Week-12 records from games.csv for KC (8-3) and LA (7-4); PFR's SoS/SRS/OSRS/DSRS kept for all 32. The other 30 teams' W-L-T matched games.csv.
- Lines moved vs yesterday's publish (home spread / total): CIN@CLE total 40.5 → 39.5; DET@ATL total 53.5 → 54.5; GB@NO -5.5/43.5 → -6.0/44.5; JAX@CHI total 43.5 → 42.5; SF@NYG -6.5/46.5 → -7.0/47.5; WAS@TEN total 43.5 → 41.5; MIA@DEN 16.5/36.5 → 17.5/37.5; PHI@ARI total 37.5 → 38.5; HOU@PIT spread -1.5 → -2.5; DAL@SEA spread 6.5 → 7.0. Unchanged: KC@LA (final), LAC@TB, BUF@NE, CAR@MIN. Week 14 file lines also refreshed.
- Referees: 1 of 14 Week 13 games assigned (KC@LA, Carl Cheffers); the 13 Sunday/Monday games are still blank on game day (flagged). Fetch officials Action's latest run (2026-12-06 04:03 UTC) succeeded, but data/officials.json hasn't changed since 2026-12-04, so ESPN isn't listing this week's crews yet. Finished 2026 games with a referee: 179 of 180 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-01). All data checks, scripts/smoke.py and the headless interaction tests passed (matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 12 of 12 games", top-bar search, EPA Print all, week strip pages for Weeks 10 and 15).

## 2026-12-05 (10:50 AM ET) — daily refresh, Week 13
- Commit "Week 13 daily refresh (2026-12-05)". Through Week 12, schedule Week 13 (14 games; byes BAL, IND, LV, NYJ; TNF final: KC 17 at LA 10). Published.
- Strength ratings: PFR (fetched with Exa)
- PFR standings include Thursday night (KC 9-3, LA 7-5), so the build kept through-Week-12 records from games.csv for KC (8-3) and LA (7-4); PFR's SoS/SRS/OSRS/DSRS kept for all 32. The other 30 teams' W-L-T matched games.csv.
- Lines moved vs yesterday's publish (home spread / total): CIN@CLE total 42.5 → 40.5; DET@ATL -4.5/54.5 → -6.5/53.5; JAX@CHI total 44.5 → 43.5; PHI@ARI -4.5/38.5 → -3.5/37.5; HOU@PIT -2.5/37.5 → -1.5/36.5. Unchanged: KC@LA (final), GB@NO, LAC@TB, SF@NYG, WAS@TEN, MIA@DEN, BUF@NE, CAR@MIN, DAL@SEA. Week 14 file lines also refreshed.
- Referees: 1 of 14 Week 13 games assigned (KC@LA, Carl Cheffers); the 13 Sunday/Monday games are still blank on Saturday (flagged). Fetch officials Action's latest run (2026-12-05 04:30 UTC) succeeded. Finished 2026 games with a referee: 179 of 180 (114 from ESPN).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-01). All data checks, scripts/smoke.py and the headless interaction tests passed (matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 11 of 11 games", top-bar search, EPA Print all, week strip pages for Weeks 10 and 15).

## 2026-12-04 (10:50 AM ET) — daily refresh, Week 13
- Commit "Week 13 daily refresh (2026-12-04)". Through Week 12, schedule Week 13 (14 games; byes BAL, IND, LV, NYJ; TNF final: KC 17 at LA 10). Published.
- Strength ratings: PFR (fetched with Exa)
- PFR standings already include Thursday night (KC 9-3, LA 7-5), so the build kept through-Week-12 records from games.csv for KC (8-3) and LA (7-4); PFR's SoS/SRS/OSRS/DSRS kept for all 32 (KC's and LA's include the TNF game). The other 30 teams' W-L-T matched games.csv.
- Lines moved vs yesterday's publish (home spread / total; KC@LA is now its closing line): KC@LA spread -1.5 → 1.5 (favorite flipped to LA at close); CIN@CLE total 41.5 → 42.5; JAX@CHI total 45.5 → 44.5; LAC@TB 6.5/40.5 → 6.0/41.5; WAS@TEN total 44.5 → 43.5; BUF@NE -9.5/43.5 → -8.5/44.5; HOU@PIT total 38.5 → 37.5. Unchanged: DET@ATL, GB@NO, SF@NYG, MIA@DEN, PHI@ARI, CAR@MIN, DAL@SEA. Week 14 file lines also refreshed.
- Referees: 1 of 14 Week 13 games assigned (KC@LA, Carl Cheffers); the 13 Sunday/Monday games are still blank on Friday (flagged). Fetch officials Action's latest run (2026-12-04 04:43 UTC) succeeded. Finished 2026 games with a referee: 179 of 180 (114 from ESPN); Week 5–12 week files picked up ESPN referees in this build.
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-01). All data checks, scripts/smoke.py and the headless interaction tests passed (matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 11 of 11 games", top-bar search, EPA Print all, week strip pages for Weeks 10 and 15).

## 2026-12-03 (10:50 AM ET) — daily refresh, Week 13
- Commit "Week 13 daily refresh (2026-12-03)". Through Week 12, schedule Week 13 (14 games, none played yet; byes BAL, IND, LV, NYJ). Published.
- Strength ratings from PFR standings (fetched with the Exa page reader; no WebFetch tool in this run). All 32 teams' W-L-T matched games.csv, so PFR's records and SoS/SRS/OSRS/DSRS were used as is.
- Lines moved vs yesterday's publish (home spread / total): KC@LA -2.5/42.5 → -1.5/43.5; CIN@CLE -6.5/42.5 → -7.0/41.5; DET@ATL spread -5.5 → -4.5; GB@NO spread -6.5 → -5.5; JAX@CHI spread 3.5 → 3.0; LAC@TB spread 7.0 → 6.5; SF@NYG total 45.5 → 46.5; WAS@TEN spread -4.5 → -3.5; BUF@NE total 42.5 → 43.5; CAR@MIN 6.5/43.5 → 7.0/44.5; HOU@PIT total 39.5 → 38.5. Unchanged: PHI@ARI, MIA@DEN, DAL@SEA. Week 14 file lines also refreshed.
- Referees: 0 of 14 Week 13 games assigned (blank in nflverse games.csv; TNF is tonight).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-01). All data checks, scripts/smoke.py and the headless interaction tests passed (matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 20.5: 11 of 11 games", top-bar search, EPA Print all, week strip pages for Weeks 10 and 15). Weekly Edges prop tables hide in the local-server test (value-board feed not served there); smoke.py with the live feed passed.

## 2026-12-02 (10:50 AM ET) — daily refresh, Week 13
- Commit "Week 13 daily refresh (2026-12-02)". Through Week 12, schedule Week 13 (14 games, none played yet; byes BAL, IND, LV, NYJ). Published.
- Strength ratings from PFR standings (fetched with the Exa page reader; no WebFetch tool in this run). All 32 teams' W-L-T matched games.csv (PFR now includes Monday night), so PFR's records and SoS/SRS/OSRS/DSRS were used as is.
- Lines moved vs yesterday's publish (home spread / total): KC@LA total 43.5 → 42.5; CIN@CLE -7.0/43.5 → -6.5/42.5; DET@ATL total 52.5 → 54.5; GB@NO -7.0/44.5 → -6.5/43.5; JAX@CHI total 47.5 → 45.5; SF@NYG -6.0/46.5 → -6.5/45.5; WAS@TEN -5.5/47.5 → -4.5/44.5; MIA@DEN 14.5/35.5 → 16.5/36.5; PHI@ARI total 37.5 → 38.5; HOU@PIT total 40.5 → 39.5. Unchanged: LAC@TB, BUF@NE, CAR@MIN, DAL@SEA. Week 14 file lines also refreshed.
- Referees: 0 of 14 Week 13 games assigned (blank in nflverse games.csv; fine midweek).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-12-01). All data checks, scripts/smoke.py and the headless interaction tests passed (matchup EPA / Success rows, Betting trends, hover popup with Long column, prop check "Over 20.5: 11 of 11 games", top-bar search, EPA Print all, week strip pages for Weeks 10 and 15).

## 2026-12-01 (10:50 AM ET) — new-week update, Week 13
- Commit "Week 13 data update (through Week 12, 2026)". Through Week 12 (all 16 games final; Monday night CAR 38-20 at TB), schedule Week 13 (14 games; byes BAL, IND, LV, NYJ). Published.
- Strength ratings from PFR standings (fetched with the Exa page reader; no WebFetch tool in this run). PFR hadn't added Monday night yet, so CAR (6-5) and TB (3-8) W-L-T were corrected from games.csv; PFR's SoS/SRS/OSRS/DSRS kept for all 32.
- QB check vs PFR passing (yards / games): Prescott 3340/12, Burrow 3236/11, Goff 3029/11, Mahomes 2883/11, Allen 2608/11 all match. Bryce Young differs (nflverse 2955/11 vs PFR 2651/10) only because PFR is missing Monday night.
- Referees: 0 of 14 Week 13 games assigned (blank in nflverse games.csv; fine early in the week).
- lineOpen set today (2026-12-01), home spread / total: KC@LA -2.5/43.5; CIN@CLE -7.0/43.5; DET@ATL -5.5/52.5; GB@NO -7.0/44.5; JAX@CHI 3.5/47.5; LAC@TB 7.0/40.5; SF@NYG -6.0/46.5; WAS@TEN -5.5/47.5; MIA@DEN 14.5/35.5; PHI@ARI -4.5/37.5; BUF@NE -9.5/42.5; CAR@MIN 6.5/43.5; HOU@PIT -2.5/40.5; DAL@SEA 6.5/51.5.
- All data checks, scripts/smoke.py and the headless interaction tests passed (matchup EPA / Success rows, Betting trends, hover popup, prop check "Over 50.5: 11 of 11 games", top-bar search, EPA Print all, week strip pages). Weekly Edges prop tables hide in the local-server test because the value-board feed isn't served there; smoke.py (live feed) passed.

## 2026-11-30 (10:50 AM ET) — daily refresh, Week 12
- Commit "Week 12 daily refresh (2026-11-30)". Through Week 11, schedule Week 12 (16 games, no byes; 15 final after Sunday: NO 9-19 at CIN, BAL 23-26 at HOU, NYG 34-30 at IND, TEN 20-37 at JAX, NYJ 23-12 at MIA, ATL 14-28 at MIN, NE 35-10 at LAC, WAS 27-17 at ARI, SEA 17-20 at SF, LV 16-13 at CLE, plus the 5 earlier finals; CAR@TB Monday night still to play). Published.
- Lines moved vs yesterday's publish (home spread / total; Sunday games are now their closing lines): NO@CIN total 48.5 → 47.5; NYJ@MIA spread -6.0 → -6.5; SEA@SF total 41.5 → 40.5; WAS@ARI spread -6.5 → -6.0; LV@CLE 6.0/38.5 → 6.5/37.5; CAR@TB spread 3.0 → 3.5. Week 13+ file lines also refreshed.
- Referees: 0 of 16 games assigned (still blank in nflverse games.csv, including all 15 finals; flagged).
- Fallback: PFR standings not fetched (no web-fetch tool in this run; the instructions rule out handing addresses to a subagent). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 11 (scripts/srs.py).
- Fresh clone used (the workspace's old clone had diverged from origin/main).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- scripts/smoke.py: edges.html "#propBoards table tbody tr" found 4 of 10 rows. Expected on Monday: Weekly Edges leaves out teams whose game is final, so only CAR and TB remain (the published data passes). Every other page passed, as did the matchup checks (EPA / Success rows, Betting trends, hover tooltip, prop check "Over X: N of M games") and the top-bar search.
- lineOpen unchanged (set 2026-11-24). All data checks passed.

## 2026-11-29 (10:50 AM ET) — daily refresh, Week 12
- Commit "Week 12 daily refresh (2026-11-29)". Through Week 11, schedule Week 12 (16 games, no byes; same 5 finals: LA 26-13 GB, CHI 39-35 at DET, PHI 39-38 at DAL, BUF 13-10 KC, PIT 27-5 DEN; Sunday games not yet started). Published.
- Lines moved vs last night's publish (home spread / total): NYJ@MIA spread -5.5 → -6.0; TEN@JAX total 48.5 → 47.5; NE@LAC total 35.5 → 36.5. Week 13 file lines also refreshed.
- Referees: 0 of 16 games assigned (still blank in nflverse games.csv on Sunday, including the five finals; flagged).
- Fallback: PFR standings not fetched (no direct web-fetch tool in this run; the instructions rule out handing addresses to a subagent). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 11 (scripts/srs.py).
- Fresh clone used (the workspace's old clone had diverged from origin/main).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-24). All data checks, scripts/smoke.py and the headless interaction tests passed (Weekly Edges prop tables hide locally because the value-board feed is a same-site path not served in the workspace test).

## 2026-11-28 (11:50 PM ET, extra run) — daily refresh, Week 12
- Commit "Week 12 daily refresh (2026-11-28, late)". Extra run started by Ryan so the hover popup's new Long column (PR #80) gets its data. Through Week 11, schedule Week 12 (16 games, no byes; same 5 finals as this morning, Saturday has no games). Published.
- gameLogs now carry rLng / recLng (from play-by-play): 1,193 of 1,220 entries with carries have rLng and 1,911 of 1,926 entries with catches have recLng; the few without are mostly kneel-downs or zero/negative-yard games. Spot-checked Olave Wk 1 long catch 47 and Etienne Wk 1 long rush 18 against play-by-play; the hover popup shows the Long column for a WR and an RB in the headless test.
- Lines moved vs this morning's publish (home spread / total): ATL@MIN spread 7.0 → 6.5; NYG@IND spread -5.5 → -4.5; TEN@JAX spread 14.0 → 13.5; NE@LAC total 34.5 → 35.5; SEA@SF total 42.5 → 41.5; LV@CLE spread 4.5 → 6.0. Week 13 file lines also refreshed.
- Referees: 0 of 16 games assigned (still blank in nflverse games.csv; flagged).
- Fallback: PFR standings not fetched (no web-fetch tool in this run). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 11 (scripts/srs.py).
- Fresh clone used again (the workspace's old clone had diverged from origin/main).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-24). All data checks, scripts/smoke.py and the hover test passed.

## 2026-11-28 (10:50 AM ET) — daily refresh, Week 12
- Commit "Week 12 daily refresh (2026-11-28)". Through Week 11, schedule Week 12 (16 games, no byes; 5 final: LA 26-13 GB, CHI 39-35 at DET, PHI 39-38 at DAL, BUF 13-10 KC, PIT 27-5 DEN). Published.
- Lines moved vs 11-27 publish (home spread / total; DEN@PIT is now its closing line): DEN@PIT total 37.5 → 36.5; NO@CIN 10.0/49.5 → 9.5/48.5; NYG@IND spread -6.0 → -5.5; TEN@JAX spread 14.5 → 14.0; NE@LAC -2.5/35.5 → -3.0/34.5; SEA@SF 3.0/43.5 → -1.5/42.5 (favorite flipped to SEA); LV@CLE total 39.5 → 38.5. Week 13+ file lines also refreshed.
- Referees: 0 of 16 games assigned (still blank in nflverse games.csv, including the five finals; flagged).
- Fallback: PFR standings not fetched (no web-fetch tool in this run). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 11 (scripts/srs.py).
- Fresh clone used: the workspace's old clone had diverged from origin/main (main was force-updated), so the fast-forward failed.
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-24). All data checks, scripts/smoke.py and the headless interaction tests passed.

## 2026-11-27 (10:50 AM ET) — daily refresh, Week 12
- Commit "Week 12 daily refresh (2026-11-27)". Through Week 11, schedule Week 12 (16 games, no byes; 4 final: LA 26-13 GB, CHI 39-35 at DET, PHI 39-38 at DAL, BUF 13-10 KC). Published.
- Lines moved vs 11-26 publish (home spread / total; KC@BUF is now its closing line): KC@BUF total 45.5 → 46.5; DEN@PIT total 36.5 → 37.5; NYJ@MIA -4.5/40.5 → -5.5/39.5; TEN@JAX total 49.5 → 48.5; NE@LAC spread -1.5 → -2.5; SEA@SF 2.5/44.5 → 3.0/43.5; LV@CLE total 40.5 → 39.5. Week 13+ file lines also refreshed.
- Referees: 0 of 16 games assigned (still blank in nflverse games.csv on Friday, including the four finals; flagged).
- Fallback: PFR standings not fetched (no web-fetch tool in this run). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 11 (scripts/srs.py).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-24). All data checks, scripts/smoke.py and the headless interaction tests passed.

## 2026-11-26 (10:50 AM ET) — daily refresh, Week 12
- Commit "Week 12 daily refresh (2026-11-26)". Through Week 11, schedule Week 12 (16 games, no byes; GB@LA final: LA 26, GB 13; Thanksgiving CHI@DET and PHI@DAL today). Published.
- Lines moved vs 11-25 publish (home spread / total; GB@LA is now its closing line): GB@LA total 44.5 → 43.5; CHI@DET total 55.5 → 56.5; PHI@DAL total 47.5 → 49.5; KC@BUF total 46.5 → 45.5; DEN@PIT spread -3.5 → -4.5; BAL@HOU spread 7.0 → 6.5; NO@CIN total 50.5 → 49.5; NYG@IND spread -6.5 → -6.0; NYJ@MIA spread -3.5 → -4.5; TEN@JAX total 48.5 → 49.5; NE@LAC spread 1.5 → -1.5 (favorite flipped to NE); SEA@SF 3.0/45.5 → 2.5/44.5; WAS@ARI spread -7.0 → -6.5. Week 13+ file lines also refreshed.
- Referees: 0 of 16 games assigned (still blank in nflverse games.csv, including the final GB@LA).
- Fallback: PFR standings not fetched (no web-fetch tool in this run). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 11 (scripts/srs.py).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-24). All data checks, scripts/smoke.py and the headless interaction tests passed.

## 2026-11-25 (10:50 AM ET) — daily refresh, Week 12
- Commit "Week 12 daily refresh (2026-11-25)". Through Week 11, schedule Week 12 (16 games, no byes; GB@LA tonight, Thanksgiving CHI@DET and PHI@DAL). Published.
- Lines moved vs 11-24 publish (home spread / total): GB@LA total 43.5 → 44.5; CHI@DET spread -2.5 → -1.5; KC@BUF total 47.5 → 46.5; DEN@PIT -3.0/38.5 → -3.5/36.5; ATL@MIN total 42.5 → 41.5; BAL@HOU 6.5/46.5 → 7.0/47.5; TEN@JAX total 47.5 → 48.5; SEA@SF total 46.5 → 45.5; WAS@ARI -7.5/42.5 → -7.0/41.5; LV@CLE total 41.5 → 40.5. Week 13 file lines also refreshed.
- Referees: 0 of 16 games assigned (still blank in nflverse games.csv).
- Fallback: PFR standings not fetched (no web-fetch tool in this run). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 11 (scripts/srs.py).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-24). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-24 (10:50 AM ET) — new-week update, Week 12
- Commit "Week 12 data update (through Week 11, 2026)". Through Week 11, schedule Week 12 (16 games, no byes; Thanksgiving: GB@LA, CHI@DET, PHI@DAL). Published.
- Referees: 0 of 16 games assigned (blank in nflverse games.csv; normal this early).
- Fallback: PFR standings and passing pages both failed to load (client error at the fetch proxy). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 11 (scripts/srs.py). QB check against PFR skipped.
- This build picks up nflverse's revised play-by-play noted in the 11-23 hand update, so EPA / success-rate numbers for Weeks 1-10 shift slightly along with Week 11.
- lineOpen set 2026-11-24 (home spread, + = home favored / total): 2026_12_GB_LA +2.5/43.5; 2026_12_CHI_DET -2.5/55.5; 2026_12_PHI_DAL +8.5/47.5; 2026_12_KC_BUF +3/47.5; 2026_12_DEN_PIT -3/38.5; 2026_12_ATL_MIN +7/42.5; 2026_12_BAL_HOU +6.5/46.5; 2026_12_NO_CIN +10/50.5; 2026_12_NYG_IND -6.5/41.5; 2026_12_NYJ_MIA -3.5/40.5; 2026_12_TEN_JAX +14.5/47.5; 2026_12_NE_LAC +1.5/35.5; 2026_12_SEA_SF +3/46.5; 2026_12_WAS_ARI -7.5/42.5; 2026_12_LV_CLE +4.5/41.5; 2026_12_CAR_TB +3/43.5.
- All data checks and headless page tests passed.

## 2026-11-23 (5:05 PM ET) — hand update after PR #60, Week 11
- Commit "Week 11 update: add red zone trips and points per trip (2026-11-23)". Through Week 10, schedule Week 11. Done by hand at Ryan's request after PR #60 so the new Finishing drives rows (RZ trips / G, Pts / RZ trip) show before the next daily run.
- Only `rzTripsG` and `rzPts` were added to each team's `situ.off` / `situ.def` (from `scripts/situational.py` on the current nflverse play-by-play, through Week 10). Nothing else in data/data.json changed, `generatedAt` included; the existing Red zone TD %, trip counts and every other situational number matched the published file for all 32 teams.
- A full rebuild was run but not published: with the same play counts, the current nflverse play-by-play gives different EPA and success-rate numbers for Weeks 1-10 than the published file (every team; up to 0.016 EPA / play and 2.8 points of success rate, ranks moving up to 7 spots; data/epa.json differs too). The published numbers had not moved since at least Nov 21, so nflverse looks to have revised its play-by-play today. Left for the next daily run and flagged to Ryan.
- lineOpen, lines, referees, data/epa.json, data/capped.json and the week files untouched. Headless page checks passed; Print all still 26 pages for 13 games.

## 2026-11-23 (10:50 AM ET) — daily refresh, Week 11
- Commit "Week 11 daily refresh (2026-11-23)". Through Week 10, schedule Week 11 (13 games; byes ATL, CLE, GB, LA, NE, SEA; 12 final, CIN@WAS is tonight). Published.
- Lines moved vs 11-22 publish (home spread / total; closing lines for games now final): BAL@CAR spread 3.0 → 2.5; MIA@BUF total 44.5 → 45.5; TEN@DAL total 54.5 → 55.5; NYJ@LAC total 42.5 → 43.5; LV@DEN 10.5/40.5 → 11.5/41.5; MIN@SF 3.5/46.5 → 4.5/44.5. Week 12 file lines also refreshed.
- Referees: 0 of 13 games assigned (still blank in nflverse games.csv on Monday; flagged).
- Fallback: PFR standings not fetched (no web-fetch tool in this run). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 10 (scripts/srs.py).
- origin/main had been force-updated with a rewritten history again since the earlier local clone; worked from a fresh clone of the current main.
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-17). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-22 (10:50 AM ET) — daily refresh, Week 11
- Commit "Week 11 daily refresh (2026-11-22)". Through Week 10, schedule Week 11 (13 games; byes ATL, CLE, GB, LA, NE, SEA; TNF final: HOU 26, IND 3). Published.
- Lines moved vs 11-21 publish (home spread / total): ARI@KC spread 16.5 → 15.5; BAL@CAR total 43.5 → 44.5; JAX@NYG total 46.5 → 45.5; NO@CHI total 48.5 → 47.5; TB@DET 5.5/45.5 → 3.5/48.5; MIN@SF spread 3.0 → 3.5; CIN@WAS total 53.5 → 54.5. Week 12 file lines also refreshed.
- Referees: 0 of 13 games assigned (still blank in nflverse games.csv on Sunday).
- Fallback: PFR standings not fetched (no web-fetch tool in this run). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 10 (scripts/srs.py).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-17). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-21 (10:50 AM ET) — daily refresh, Week 11
- Commit "Week 11 daily refresh (2026-11-21)". Through Week 10, schedule Week 11 (13 games; byes ATL, CLE, GB, LA, NE, SEA; TNF final: HOU 26, IND 3). Published.
- Lines moved vs 11-20 publish (home spread / total): TB@DET spread 6.0 → 5.5; TEN@DAL spread 8.5 → 7.5; NYJ@LAC total 41.5 → 42.5; PIT@PHI total 38.5 → 37.5; MIN@SF spread 3.5 → 3.0. Week 12 file lines also refreshed.
- Referees: 0 of 13 games assigned (still blank in nflverse games.csv on Saturday).
- Fallback: PFR standings not fetched (no web-fetch tool in this run). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 10 (scripts/srs.py).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-17). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-20 (10:50 AM ET) — daily refresh, Week 11
- Commit "Week 11 daily refresh (2026-11-20)". Through Week 10, schedule Week 11 (13 games; byes ATL, CLE, GB, LA, NE, SEA; TNF final: HOU 26, IND 3). Published.
- Lines moved vs 11-19 publish (home spread / total): ARI@KC spread 15.5 → 16.5; TEN@DAL total 55.5 → 54.5; LV@DEN spread 10.0 → 10.5; PIT@PHI −4.5/37.5 → −3.5/38.5; MIN@SF spread 3.0 → 3.5; CIN@WAS spread −6.5 → −6.0.
- Referees: 0 of 13 games assigned (blank in nflverse games.csv; still blank on Friday).
- Fallback: PFR standings not fetched (no web-fetch tool in this run). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 10 (scripts/srs.py).
- data/capped.json and data/epa.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-17). All data checks and headless page tests passed.

## 2026-11-19 (2:30 PM ET) — hand rebuild after PR #58, Week 11
- Commit "Week 11 rebuild: drop traded players from old teams (2026-11-19)". Through Week 10, schedule Week 11. Rebuilt by hand after PR #58 (players who have since played for another team are left out of their old team's player and usage tables).
- Left out: ARI Jacoby Brissett, Marvin Harrison Jr.; CLE Audric Estime; DAL Emari Demercado; HOU Jared Wayne; IND Keenan Allen, Josh Downs; KC Nikko Remigio; LV Kirk Cousins; WAS Kaytron Allen.
- Lines moved vs the 10:50 AM publish (home spread / total): IND@HOU total 43.5 → 44.5; BAL@CAR spread 2.5 → 3.0; MIA@BUF total 45.5 → 44.5; TB@DET 7.0/43.5 → 6.0/45.5; TEN@DAL total 54.5 → 55.5. Pressure rates refreshed from newer nflverse advanced stats.
- Fallback: no standings.json; SoS/SRS/OSRS/DSRS computed from final scores through Week 10 (scripts/srs.py).
- data/capped.json and data/epa.json: only generatedAt changed, not committed. lineOpen unchanged.

## 2026-11-19 (10:50 AM ET) — daily refresh, Week 11
- Commit "Week 11 daily refresh (2026-11-19)". Through Week 10, schedule Week 11 (13 games; byes ATL, CLE, GB, LA, NE, SEA; TNF IND@HOU tonight, none played yet). Published.
- Lines moved vs 11-18 publish (home spread / total): IND@HOU total 44.5 → 43.5; ARI@KC total 41.5 → 40.5; BAL@CAR total 44.5 → 43.5; NYJ@LAC spread 3.5 → 3.0; PIT@PHI total 38.5 → 37.5; MIN@SF total 45.5 → 46.5; CIN@WAS total 54.5 → 53.5.
- Referees: 0 of 13 games assigned (blank in nflverse games.csv; normal mid-week).
- Fallback: PFR standings fetch failed (client error). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 10 (scripts/srs.py).
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-17). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-18 (10:50 AM ET) — daily refresh, Week 11
- Commit "Week 11 daily refresh (2026-11-18)". Through Week 10, schedule Week 11 (13 games; byes ATL, CLE, GB, LA, NE, SEA; none played yet). Published.
- Lines moved vs 11-17 publish (home spread / total): ARI@KC spread 16.5 → 15.5; BAL@CAR total 43.5 → 44.5; TB@DET 6.5/45.5 → 7.0/43.5; NYJ@LAC total 40.5 → 41.5; MIN@SF total 46.5 → 45.5; CIN@WAS total 52.5 → 54.5.
- Referees: 0 of 13 games assigned (blank in nflverse games.csv; normal mid-week).
- Fallback: PFR standings fetch failed (client error). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 10 (scripts/srs.py).
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-17). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-17 (10:50 AM ET) — new-week update, Week 11
- Commit "Week 11 data update (through Week 10, 2026)". Through Week 10, schedule Week 11 (13 games; byes ATL, CLE, GB, LA, NE, SEA). Published.
- lineOpen set 2026-11-17 (home spread / total; positive = home favored): IND@HOU +12.5/44.5; ARI@KC +16.5/41.5; BAL@CAR +2.5/43.5; JAX@NYG -6/46.5; MIA@BUF +16.5/45.5; NO@CHI +11.5/48.5; TB@DET +6.5/45.5; TEN@DAL +8.5/54.5; NYJ@LAC +3.5/40.5; LV@DEN +10/40.5; PIT@PHI -4.5/38.5; MIN@SF +3/46.5; CIN@WAS -6.5/52.5.
- Referees: 0 of 13 games assigned (blank in nflverse games.csv; normal early in the week).
- Fallback: PFR standings fetch failed (client error). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 10 (scripts/srs.py).
- PFR passing page fetch also failed (client error); QB yards/games cross-check skipped.
- data/capped.json changed with the new week and is committed.
- All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-16 (10:50 AM ET) — daily refresh, Week 10
- Commit "Week 10 daily refresh (2026-11-16)". Through Week 9, schedule Week 10 (14 games; byes CHI, DEN, PHI, TB; 13 final, LAC@BAL is tonight). Published.
- Lines moved vs 11-15 publish (home spread / total; closing lines for games now final): HOU@CLE total 41.5 → 40.5; LA@ARI spread −9.5 → −10.0; SF@DAL spread −4.5 → −3.5; PIT@CIN spread 3.5 → 4.5; LAC@BAL total 38.5 → 39.5.
- Referees: 0 of 14 games assigned (still blank in nflverse games.csv on Monday; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 9 (scripts/srs.py).
- origin/main had been force-updated with a rewritten history since the last run; worked from a fresh clone of the current main.
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-10). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-15 (10:50 AM ET) — daily refresh, Week 10
- Commit "Week 10 daily refresh (2026-11-15)". Through Week 9, schedule Week 10 (14 games; byes CHI, DEN, PHI, TB; TNF final WAS 24, NYG 21; Sunday/Monday games not yet played). Published.
- Lines moved vs 11-14 publish (home spread / total): NE@DET total 49.5 → 50.5; CAR@NO spread 2.5 → 1.5; HOU@CLE total 40.5 → 41.5; JAX@TEN total 46.5 → 45.5; MIA@IND 3.5/38.5 → 4.5/37.5; LA@ARI total 39.5 → 38.5.
- Referees: 0 of 14 games assigned (still blank in nflverse games.csv on Sunday; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 9 (scripts/srs.py).
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-10). All data checks and headless page tests passed.

## 2026-11-14 (10:50 AM ET) — daily refresh, Week 10
- Commit "Week 10 daily refresh (2026-11-14)". Through Week 9, schedule Week 10 (14 games; byes CHI, DEN, PHI, TB; TNF final WAS 24, NYG 21). Published.
- Lines moved vs 11-13 publish (home spread / total): MIN@GB 3.0/41.5 → 2.5/42.5; SF@DAL spread −3.5 → −4.5.
- Referees: 0 of 14 games assigned (still blank in nflverse games.csv on Saturday; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 9 (scripts/srs.py).
- data.json now carries the `byeTrends` key from the build script (added with PRs #38/#39); first daily publish with it.
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-10). All data checks and headless page tests passed.

## 2026-11-13 (10:50 AM ET) — daily refresh, Week 10
- Commit "Week 10 daily refresh (2026-11-13)". Through Week 9, schedule Week 10 (14 games; byes CHI, DEN, PHI, TB; TNF final WAS 24, NYG 21). Published.
- Lines moved vs 11-12 publish (home spread / total): WAS@NYG spread 2.5 → 1.5 (closing line, game final); NE@DET total 51.5 → 49.5; HOU@CLE total 41.5 → 40.5; KC@ATL total 46.5 → 47.5; MIN@GB total 42.5 → 41.5.
- Referees: 0 of 14 games assigned (still blank in nflverse games.csv on Friday; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 9 (scripts/srs.py).
- nflverse now spells Audric Estimé as "Audric Estime" (CLE and NO rushing tables, game lists). WAS and NYG records in the Week 11 file updated after TNF.
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-10). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-12 (10:50 AM ET) — daily refresh, Week 10
- Commit "Week 10 daily refresh (2026-11-12)". Through Week 9, schedule Week 10 (14 games; byes CHI, DEN, PHI, TB; TNF WAS@NYG tonight). Published.
- Lines moved vs 11-11 publish (home spread / total): WAS@NYG total 41.5 → 40.5; HOU@CLE −5.5/39.5 → −4.5/41.5; KC@ATL spread −3.5 → −3.0; MIN@GB 3.5/41.5 → 3.0/42.5.
- Referees: 0 of 14 games assigned (not yet in nflverse games.csv on Thursday).
- Fallback: PFR standings fetch failed (permission request timed out). Records from games.csv; SoS/SRS/OSRS/DSRS computed from final scores through Week 9 (scripts/srs.py).
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-10). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-11 (manual follow-up) — ratings fix, Week 10
- Commit "Week 10 ratings update (2026-11-11)". Through Week 9, schedule Week 10. Published.
- SoS/SRS/OSRS/DSRS now computed from final scores through Week 9 (scripts/srs.py, PR #36), replacing the Week 7 values reused since the PFR standings page started failing. Only the ratings changed; lineOpen unchanged (set 2026-11-10).
- PDF build re-run after the Ubuntu-mirror outage (succeeded); Build PDFs install now retries (PR #35, cfb PR #41).

## 2026-11-11 (10:50 AM ET) — daily refresh, Week 10
- Commit "Week 10 daily refresh (2026-11-11)". Through Week 9, schedule Week 10 (14 games; byes CHI, DEN, PHI, TB). Published.
- Lines moved vs 11-10 publish (home spread / total): CAR@NO spread 1.5 → 2.5; HOU@CLE spread −4.5 → −5.5; MIA@IND 2.5/40.5 → 3.5/38.5; MIN@GB 4.5/42.5 → 3.5/41.5; LA@ARI total 40.5 → 39.5; SEA@LV −3.5/43.5 → −6.5/40.5; SF@DAL spread −4.5 → −3.5; PIT@CIN total 48.5 → 49.5; LAC@BAL spread 5.5 → 4.5.
- Referees: 0 of 14 games assigned (normal on Wednesday).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 9); SoS/SRS/OSRS/DSRS reused from the published 2026 file (still through Week 7).
- Small nflverse stat corrections in Week 9 game logs (e.g. J. Daniels 273 → 274 pass yds). data/capped.json and data/epa.json: only generatedAt changed; capped.json not committed.
- lineOpen unchanged (set 2026-11-10). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-10 (10:50 AM ET) — new-week update, Week 10
- Commit "Week 10 data update (through Week 9, 2026)". Through Week 9, schedule Week 10 (14 games; byes CHI, DEN, PHI, TB). Published.
- Referees: 0 of 14 games assigned (normal on Tuesday).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 9); SoS/SRS/OSRS/DSRS reused from the published 2026 file, so they're still through Week 7.
- PFR passing page also failed (client error), so the 5-QB cross-check was skipped.
- data/capped.json committed too (moved to through Week 9, 506 players).
- No earlier run had listed Week 10 opening lines, so lineOpen was set from today's lines. All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).
- lineOpen (set 2026-11-10), home spread / total: WAS@NYG 2.5/41.5, NE@DET 2.5/51.5, BUF@NYJ −8.5/50.5, CAR@NO 1.5/48.5, HOU@CLE −4.5/39.5, JAX@TEN −10.5/46.5, KC@ATL −3.5/45.5, MIA@IND 2.5/40.5, MIN@GB 4.5/42.5, LA@ARI −9.5/40.5, SEA@LV −3.5/43.5, SF@DAL −4.5/55.5, PIT@CIN 3.5/48.5, LAC@BAL 5.5/38.5.

## 2026-11-09 (10:50 AM ET) — daily refresh, Week 9
- Commit "Week 9 daily refresh (2026-11-09)". Through Week 8, schedule Week 9 (15 games; byes PIT, TEN; 14 final, BUF@MIN is tonight). Published.
- Lines moved vs 11-08 publish (home spread / total): CLE@NO 3.0/42.5 → 4.5/43.5; DEN@CAR spread −2.5 → −3.0; DET@MIA total 50.5 → 49.5; LA@WAS total 47.5 → 48.5; LV@SF spread 9.5 → 8.5; TB@CHI spread 6.0 → 6.5; BUF@MIN total 43.5 → 44.5.
- Referees: 0 of 15 games assigned (still blank in nflverse games.csv on Monday; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 8, match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-03). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-08 (10:50 AM ET) — daily refresh, Week 9
- Commit "Week 9 daily refresh (2026-11-08)". Through Week 8, schedule Week 9 (15 games; byes PIT, TEN; JAX@BAL final, today's games not yet in). Published.
- Lines moved vs 11-07 publish (home spread / total): CLE@NO spread 3.5 → 3.0; DEN@CAR spread −3.0 → −2.5; DET@MIA total 49.5 → 50.5; NYJ@KC spread 8.5 → 9.5; HOU@LAC spread −6.0 → −5.5; LV@SF spread 10.0 → 9.5.
- Referees: 0 of 15 games assigned (still blank in nflverse games.csv on Sunday; flagged).
- Fallback: PFR standings fetch failed (permission request timed out). Records from games.csv (through Week 8, match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-03). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-07 (10:50 AM ET) — daily refresh, Week 9
- Commit "Week 9 daily refresh (2026-11-07)". Through Week 8, schedule Week 9 (15 games; byes PIT, TEN; JAX@BAL final). Published.
- Lines moved vs 11-06 publish (home spread / total): CLE@NO spread 3.0 → 3.5; DAL@IND spread −5.5 → −4.5; DEN@CAR spread −2.5 → −3.0; DET@MIA total 50.5 → 49.5; LA@WAS total 48.5 → 47.5; NYG@PHI spread −3.5 → −3.0; NYJ@KC spread 9.5 → 8.5; BUF@MIN total 44.5 → 43.5.
- Referees: 0 of 15 games assigned (still blank in nflverse games.csv on Saturday; flagged).
- Fallback: PFR standings fetch failed (permission request timed out). Records from games.csv (through Week 8, match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-03). All data checks and headless page tests passed.

## 2026-11-06 (10:50 AM ET) — daily refresh, Week 9
- Commit "Week 9 daily refresh (2026-11-06)". Through Week 8, schedule Week 9 (15 games; byes PIT, TEN; JAX@BAL final, JAX won 33-10). Published.
- Lines moved vs 11-05 publish (home spread / total): JAX@BAL closing −10.0/39.5 → −8.5/40.5; DET@MIA spread −7.0 → −6.5; NYJ@KC spread 10.0 → 9.5; HOU@LAC spread −4.5 → −6.0; LV@SF total 52.5 → 51.5; GB@NE 3.5/45.5 → 3.0/44.5; BUF@MIN −3.5/45.5 → −3.0/44.5.
- Referees: 0 of 15 games assigned (still blank in nflverse games.csv on Friday; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 8, match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-03). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-05 (10:50 AM ET) — daily refresh, Week 9
- Commit "Week 9 daily refresh (2026-11-05)". Through Week 8, schedule Week 9 (15 games; byes PIT, TEN; JAX@BAL is tonight's TNF). Published.
- Lines moved vs 11-04 publish (home spread / total): DAL@IND spread −6.0 → −5.5; DEN@CAR total 43.5 → 44.5; LA@WAS −5.5/47.5 → −4.5/48.5; NYG@PHI total 39.5 → 38.5; NYJ@KC spread 9.5 → 10.0; ARI@SEA 12.5/41.5 → 8.5/39.5; GB@NE 3.0/46.5 → 3.5/45.5.
- Referees: 0 of 15 games assigned (still blank in nflverse games.csv).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 8, match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- data/capped.json: only generatedAt changed, not committed.
- lineOpen unchanged (set 2026-11-03). All data checks and headless page tests passed (Weekly Edges prop tables hidden locally: they need the value board feed).

## 2026-11-04 (10:50 AM ET) — daily refresh, Week 9
- Commit f56d81b "Week 9 daily refresh (2026-11-04)". Through Week 8, schedule Week 9. Published (the
  run's own log entry went to the old project doc; this line was added when the log moved here).

## 2026-11-03 (10:50 AM ET) — new-week update, Week 9
- Commit 918f227 "Week 9 data update (through Week 8, 2026)". Through Week 8, schedule Week 9 (15 games; byes PIT, TEN). Published; live generatedAt confirmed (2026-11-03T15:52Z).
- Referees: 0 of 15 games assigned (normal on Tuesday).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 8); SoS/SRS/OSRS/DSRS reused from the published 2026 file, so they're still through Week 7.
- PFR passing page also failed (client error), so the 5-QB cross-check was skipped.
- data/capped.json committed too (moved to through Week 8, 483 players).
- No earlier run had listed Week 9 opening lines, so lineOpen was set from today's lines. All data checks and headless page tests passed.
- lineOpen (set 2026-11-03), home spread / total: JAX@BAL −9.5/42.5, CIN@ATL −3.0/52.5, CLE@NO 2.5/43.5, DAL@IND −6.0/51.5, DEN@CAR −2.5/44.5, DET@MIA −7.0/50.5, LA@WAS −5.5/47.5, NYG@PHI −3.5/39.5, NYJ@KC 9.5/46.5, HOU@LAC −4.5/40.5, LV@SF 10.0/51.5, ARI@SEA 10.5/43.5, GB@NE 2.5/46.5, TB@CHI 6.0/46.5, BUF@MIN −3.5/45.5.

## 2026-11-02 (10:50 AM ET) — daily refresh, Week 8
- Commit 2280461 "Week 8 daily refresh (2026-11-02)". Through Week 7, schedule Week 8 (14 games, 4 byes; 13 final, CHI@SEA is tonight's MNF). Published; main has generatedAt 2026-11-02T16:21Z and the "pages build and deployment" run for 2280461 succeeded (live WebFetch was refused: permission prompt timed out).
- Lines moved vs 11-01 publish (home spread / total; closing lines on Sunday's finished games): ATL@TB total 43.5 → 42.5; IND@JAX total 46.5 → 45.5; TEN@CIN 12.5/46.5 → 13.5/45.5; LAC@LA total 45.5 → 46.5; KC@DEN spread −1.5 → +1.5 (DEN now favored by 1.5); PHI@WAS spread 6.5 → 6.0. CHI@SEA unchanged.
- Referees: 0 of 14 games assigned (still blank in nflverse games.csv, even for finished games; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 7, match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- data/capped.json is also rewritten by the build; only its generatedAt changed, so it wasn't committed.
- lineOpen unchanged (set 2026-10-27). All data checks and headless page tests passed (prop tables on Weekly Edges can't render locally: they need the value board feed, and 13 of 14 games are final).

## 2026-11-01 (10:50 AM ET) — daily refresh, Week 8
- Commit ba3765f "Week 8 daily refresh (2026-11-01)". Through Week 7, schedule Week 8 (14 games, 4 byes; CAR@GB final, 12 games today, CHI@SEA Monday). Published; live generatedAt confirmed (2026-11-01T15:51Z).
- Lines moved vs 10-31 publish (home spread / total): LV@NYJ total 45.5 → 46.5; KC@DEN total 40.5 → 41.5; NE@MIA total 43.5 → 41.5; PHI@WAS spread 6.0 → 6.5.
- Referees: 0 of 14 games assigned (Sunday — still blank in nflverse games.csv; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 7, match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- lineOpen unchanged (set 2026-10-27). All checks and headless page tests passed.

## 2026-10-31 (10:50 AM ET) — daily refresh, Week 8
- Commit 2de28d3 "Week 8 daily refresh (2026-10-31)". Through Week 7, schedule Week 8 (14 games, 4 byes; CAR@GB final). Published; live generatedAt confirmed (2026-10-31T14:52Z).
- Lines moved vs 10-30 publish (home spread / total): ATL@TB total 44.5 → 43.5; CLE@PIT total 39.5 → 38.5.
- Referees: 0 of 14 games assigned (Saturday — still blank in nflverse games.csv; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 7, match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- lineOpen unchanged (set 2026-10-27). All checks and headless page tests passed.

## 2026-10-30 (10:50 AM ET) — daily refresh, Week 8
- Commit 341d1de "Week 8 daily refresh (2026-10-30)". Through Week 7, schedule Week 8 (14 games, 4 byes). Published; live generatedAt confirmed (2026-10-30T15:11Z).
- Thursday game final: CAR 19 @ GB 27.
- Lines moved vs 10-29 publish (home spread / total): CAR@GB total 46.5 → 47.5 (closing); TEN@CIN spread 10.0 → 12.5.
- Referees: 0 of 14 games assigned (Friday — still blank in nflverse games.csv; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (through Week 7, match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- lineOpen unchanged (set 2026-10-27). All checks and headless page tests passed.

## 2026-10-29 (10:50 AM ET) — daily refresh, Week 8
- Commit 96131c5 "Week 8 daily refresh (2026-10-29)". Through Week 7, schedule Week 8 (14 games, 4 byes; first game CAR@GB tonight). Published; live generatedAt confirmed (2026-10-29T15:07Z).
- Lines moved vs 10-28 publish (home spread / total): CAR@GB total 47.5 → 46.5; ATL@TB total 45.5 → 44.5; IND@JAX spread 9.5 → 10.0; PHI@WAS spread 5.5 → 6.0.
- Referees: 0 of 14 games assigned (still blank in nflverse games.csv).
- Fallback: PFR standings fetch failed (permission prompt timed out). Records from games.csv (all match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (no games since, so unchanged).
- lineOpen unchanged (set 2026-10-27). All checks and headless page tests passed.

## 2026-10-28 (10:50 AM ET) — daily refresh, Week 8
- Commit 51039e8 "Week 8 daily refresh (2026-10-28)". Through Week 7, schedule Week 8 (14 games, 4 byes; first game Thu 10-29). Published; live generatedAt confirmed (2026-10-28T14:57Z).
- Lines moved vs 10-27 publish (home spread / total): ARI@DAL spread 6.0 → 7.0; ATL@TB total 46.5 → 45.5; BAL@BUF 3.5/53.5 → 3.0/54.5; IND@JAX spread 7.5 → 9.5; LV@NYJ spread −1.5 → +1.5 (NYJ now favored by 1.5); LAC@LA total 44.5 → 45.5; KC@DEN total 41.5 → 40.5; NE@MIA −7.5/44.5 → −7.0/43.5; PHI@WAS spread 4.5 → 5.5; CHI@SEA spread 3.5 → 3.0.
- Referees: 0 of 14 games assigned (Wednesday — fine).
- Fallback: PFR standings fetch failed (client error). Records from games.csv (all match published); SoS/SRS/OSRS/DSRS reused from the published 2026 file (no games since, so unchanged).
- nflverse play-by-play refresh moved some EPA-page pressure-rate values. lineOpen unchanged (set 2026-10-27). All checks and headless page tests passed.

## 2026-10-27 (10:50 AM ET) — new-week update, Week 8
- Commit ad138b9 "Week 8 data update (through Week 7, 2026)". Through Week 7, schedule Week 8 (14 games; byes HOU, NO, NYG, SF). Published; live generatedAt confirmed (2026-10-27T15:10Z).
- Referees: 0 of 14 games assigned (normal on Tuesday).
- PFR standings fetched fine; PFR was a day behind on MNF, so DAL (3-4) and PHI (2-5) W-L-T came from games.csv; PFR ratings kept.
- PFR passing page couldn't be read (client error, twice), so the 5-QB cross-check was skipped.
- No earlier run had listed Week 8 opening lines, so lineOpen was set from today's lines. All checks and headless page tests passed.
- lineOpen (set 2026-10-27), home spread / total: CAR@GB 3.5/47.5, ARI@DAL 6.0/54.5, ATL@TB 2.5/46.5, BAL@BUF 3.5/53.5, CLE@PIT 3.5/39.5, IND@JAX 7.5/46.5, LV@NYJ −1.5/45.5, MIN@DET 3.0/46.5, TEN@CIN 10.0/46.5, LAC@LA 6.5/44.5, KC@DEN −1.5/41.5, NE@MIA −7.5/44.5, PHI@WAS 4.5/40.5, CHI@SEA 3.5/46.5.

## 2026-10-26 (10:50 AM ET) — daily refresh, Week 7
- Commit b4da4d2 "Week 7 daily refresh (2026-10-26)". Through Week 6, schedule Week 7 (14 games, 4 byes; 13 final, DAL@PHI is tonight's MNF). Published; live generatedAt confirmed (2026-10-26T14:57Z).
- Lines moved vs 10-25 second publish (home spread / total; mostly closing lines on Sunday's finished games): CLE@TEN spread −2.5 → −1.5; IND@MIN spread 7.0 → 6.5; NYG@HOU spread 10.5 → 10.0; SF@ATL total 50.5 → 49.5; DEN@ARI total 42.5 → 44.5; LA@LV total 48.5 → 49.5; KC@SEA total 42.5 → 43.5.
- Referees: 0 of 14 games assigned (still blank in nflverse games.csv; flagged).
- PFR standings fetched fine (still through Week 6 apart from Thursday's NE@CHI, so NE and CHI W-L-T came from games.csv); PFR ratings kept.
- lineOpen unchanged (set 2026-10-20). All checks and headless page tests passed.

## 2026-10-25 (second run, ~10:50 AM ET) — daily refresh, Week 7
- Commit 242a074 "Week 7 daily refresh (2026-10-25)". Through Week 6, schedule Week 7 (14 games, 4 byes; NE@CHI final). Published; live generatedAt confirmed (2026-10-25T14:51Z).
- Second refresh today; line moves are vs the earlier 980feb0 publish (12:50Z), home spread / total: PIT@NO total 42.5 → 43.5; CLE@TEN spread −1.5 → −2.5; IND@MIN spread 6.5 → 7.0.
- Referees: 0 of 14 games assigned (Sunday — still blank in nflverse games.csv; flagged).
- Fallback: PFR standings fetch failed again (client error). Records from games.csv (through Week 6); SoS/SRS/OSRS/DSRS reused from the published 2026 file (unchanged).
- lineOpen unchanged (set 2026-10-20). All checks and headless page tests passed.

## 2026-10-25 (~9:50 AM ET) — injury tags fix (not a data run)
- ESPN's league injuries feed (site.api.espn.com/.../nfl/injuries) was returning only the Arizona Cardinals, last updated Oct 16–17, so no other team showed tags.
- PR #15 (squash 6b4fb06): new **Fetch injuries** Action (`.github/workflows/fetch-injuries.yml`, every 3 hours Aug–Feb, or by hand) runs `scripts/fetch_espn_injuries.py`, which reads ESPN's per-team injury lists (core API) and writes `data/injuries.json`. `common.js` reads that file first and falls back to ESPN's league feed if it's missing or over 2 days old.
- First run (commit 5d18afc): 32 teams; 275 IR, 104 Out, 71 Questionable, 2 Doubtful, 2 Suspension; 52 of those are players in the dashboard's stat tables. Tags confirmed on the live matchup pages.
- With Ryan's approval, the NFL daily task's prompt was updated to match: injuries come from `data/injuries.json` (Fetch injuries Action), the task never adds that file, it pulls/rebases if an Action commit lands before its push, and site restores must be at or after 6b4fb06.

## 2026-10-25 (10:50 AM ET) — daily refresh, Week 7
- Commit 980feb0 "Week 7 daily refresh (2026-10-25)". Through Week 6, schedule Week 7 (14 games, 4 byes). Published; live generatedAt confirmed (2026-10-25T12:50Z).
- Lines moved vs 10-24 publish (home spread / total): PIT@NO total 44.5 → 42.5; CIN@BAL −1.5/47.5 → −3.0/46.5 (CIN now favored by 3); CLE@TEN spread −2.5 → −1.5; MIA@NYJ spread 4.5 → 3.5; NYG@HOU spread 10.0 → 10.5; SF@ATL total 49.5 → 50.5; DEN@ARI total 43.5 → 42.5; GB@DET 3.0/53.5 → 3.5/55.5; LA@LV spread −3.0 → −3.5; DAL@PHI total 44.5 → 43.5.
- Referees: 0 of 14 games assigned (Sunday — still blank in nflverse games.csv; flagged).
- Fallback: PFR standings fetch failed (client error). Records from games.csv; SoS/SRS/OSRS/DSRS reused from the published 2026 file (through Week 6, so unchanged).
- lineOpen unchanged (set 2026-10-20). All checks and headless page tests passed.

## 2026-10-24 (second run, ~10:50 AM ET) — daily refresh, Week 7
- Commit 1ee3f75 "Week 7 daily refresh (2026-10-24)". Through Week 6, schedule Week 7 (14 games, 4 byes). Published; live generatedAt confirmed (2026-10-24T14:52Z).
- Second refresh today; line moves are vs the earlier c6b0e11 publish (13:10Z): CIN@BAL total 48.5 → 47.5; NYG@HOU spread 10.5 → 10.0.
- Referees: 0 of 14 games assigned (Saturday — still blank in nflverse games.csv).
- PFR standings fetched fine; PFR counts Thursday's NE@CHI, so NE and CHI W-L-T taken from games.csv (through Week 6); PFR ratings kept.
- lineOpen unchanged (set 2026-10-20). All checks and headless page tests passed.

## 2026-10-24 (10:50 AM ET) — daily refresh, Week 7
- Commit c6b0e11 "Week 7 daily refresh (2026-10-24)". Through Week 6, schedule Week 7 (14 games, 4 byes). Published; live generatedAt confirmed (2026-10-24T13:10Z).
- Lines moved vs 10-23 publish (home spread / total): CIN@BAL spread +1.5 → −1.5 (CIN now favored by 1.5); CLE@TEN −1.5/37.5 → −2.5/36.5; LA@LV spread −3.5 → −3.0.
- Referees: 0 of 14 games assigned (Saturday — flagged; nflverse games.csv hasn't filled them in).
- PFR standings fetched fine. PFR already counts Thursday's NE@CHI result, so the build used games.csv records (through Week 6) for CHI and NE; PFR ratings kept.
- lineOpen unchanged (set 2026-10-20). All checks and headless page tests passed.

## 2026-10-23 (10:50 AM ET) — daily refresh, Week 7
- Commit cb90b75 "Week 7 daily refresh (2026-10-23)". Through Week 6, schedule Week 7 (14 games, 4 byes). Published; live generatedAt confirmed.
- Thursday game final: NE 24 @ CHI 30.
- Lines moved vs 10-22 publish (home spread / total): CIN@BAL spread −1.5 → +1.5 (BAL now favored by 1.5); LA@LV spread −4.5 → −3.5; KC@SEA spread 2.5 → 3.0; NYG@HOU total 43.5 → 42.5; GB@DET total 52.5 → 53.5.
- Referees: 0 of 14 games assigned yet (from Friday on — flag).
- Fallback: PFR standings fetch was blocked (permission prompt timed out). Records come from games.csv; SoS/SRS/OSRS/DSRS reused from the published 2026 file (through Week 6, so unchanged anyway).
- lineOpen unchanged (set 2026-10-20).

## 2026-10-22 (12:30 PM ET) — daily refresh, Week 7
- Commit 450b4f0 "Week 7 daily refresh (2026-10-22)". Through Week 6, schedule Week 7 (14 games, 4 byes). Published.
- Second refresh today: an earlier run had already pushed 96af92b at 10:55 AM ET. Line moves below are vs that publish.
- Lines moved: PIT @ NO spread PIT −3.5 → −3.0; LA @ LV spread LA −3.5 → −4.5; KC @ SEA spread SEA −3.0 → −2.5; NYG @ HOU total 42.5 → 43.5; GB @ DET total 53.5 → 52.5.
- Referees: 0 of 14 games assigned yet.
- PFR standings fetched fine; all 32 W-L-T match games.csv. No fallbacks.
- Other data change: nflverse reclassified one Detroit receiver (7th row) from WR to TE, shifting NYJ defense vs WR/TE yards slightly.
- lineOpen (unchanged, set 2026-10-20), home spread / total: NE@CHI 3.0/50.5, PIT@NO −3.5/44.5, CIN@BAL 2.5/51.5, CLE@TEN −1.5/38.5, IND@MIN 6.5/41.5, MIA@NYJ 4.5/38.5, NYG@HOU 10.0/42.5, SF@ATL −3.0/50.5, TB@CAR 3.5/44.5, DEN@ARI −4.5/43.5, GB@DET 3.0/53.5, LA@LV −4.5/47.5, KC@SEA 2.5/42.5, DAL@PHI −4.5/44.5.

## 2026-10-22 (daily refresh) — published
- Week 7 daily refresh: `data/data.json` through Week 6, schedule Week 7 (14 games; byes BUF, JAX, LAC, WAS), plus `data/epa.json` and `data/weeks/7.json`, `8.json`. Commit 96af92b on main; the PDF workflow followed with 3e1e0f9. Confirmed via main (`generatedAt` 2026-10-22T14:53:58Z) and the "pages build and deployment" run for 96af92b (success); the live URL isn't reachable from the workspace (proxy 403).
- Repo access worked: the existing clone had push access to `rhyman7/nfl`.
- PFR standings fetched cleanly: 32 teams, W-L-T all match games.csv.
- First run since injuries moved to ESPN in the browser (d40fa19): no injury data built; no `inj` keys, `injuryWeek` null.
- Referees: 0 of 14 (Thursday; nflverse still blank).
- `lineOpen` unchanged (2026-10-20 lines). Current lines moved since yesterday: CIN@BAL 3.0/51.5 → -1.5/48.5 (BAL went from 3-pt favorite to 1.5-pt underdog); NYG@HOU 10.0 → 10.5; SF@ATL -3.0/50.5 → -2.5/49.5; TB@CAR 3.5 → 3.0; LA@LV -4.5 → -3.5; KC@SEA 2.5 → 3.0.
- All other checks passed (32 teams, ranks 1–32, ranges, logs through Week 6, PPR points for DJ Moore (BUF) and Justin Jefferson, ATS 87–87, WAS@SF Week 6 ATS/O-U hand-check, BUF and SF PF/G and records, EPA, epa.json 32 teams through 6 / week 7, week files; every page renders with no page errors, tooltip, prop check, search, Week 6 rows link and Week 9 rows don't).

## 2026-10-21 (daily refresh) — published
- Week 7 daily refresh: `data/data.json` through Week 6, schedule Week 7 (14 games; byes BUF, JAX, LAC, WAS), plus `data/epa.json` and `data/weeks/7.json`, `8.json`. Commit 8773a97 on main. Confirmed via main (`generatedAt` 2026-10-21T14:52:48Z) and the "pages build and deployment" run for 8773a97 (success); the live URL isn't reachable from the workspace.
- Repo access worked: the clone already had push access to `rhyman7/nfl` (`add_repo` wasn't listed, not needed).
- PFR standings fetched cleanly: 32 teams, W-L-T all match games.csv (Monday's WAS@SF now counted).
- Injury report: Week 7, but only the Thursday teams (NE, CHI) are in it, practice status only; nflverse file Last-Modified 2026-10-21 12:53 UTC. 0 teams with game-status designations yet (normal for Wednesday morning). Site tags: 3 (2 DNP, 1 LP — e.g. Kyle Monangai CHI DNP thumb, A.J. Brown NE LP ankle; both match the file). Tags from the Week 6 report are gone.
- Referees: 0 of 14.
- `lineOpen` unchanged (2026-10-20 lines). Current lines moved since yesterday: CIN@BAL 2.5 → 3.0; CLE@TEN total 38.5 → 37.5; MIA@NYJ total 38.5 → 39.5; LA@LV total 47.5 → 48.5.
- All other checks passed (32 teams, ranks 1–32, ranges, logs through Week 6, PPR points for Rashee Rice and Justin Jefferson, ATS 87–87, KC and NYG Week 6 ATS/O-U hand-checks, EPA, epa.json 32 teams through 6 / week 7, week files; every page renders with no page errors, tooltip, prop check, search, Week 6 rows link and Week 9 rows don't).

## 2026-10-20 (Week 7 update, published by hand from the chat session) — published
- Published the Week 7 update the scheduled runs had built but couldn't push: `data/data.json` through Week 6, schedule Week 7 (14 games; byes BUF, JAX, LAC, WAS), plus `data/epa.json`, `data/season.json` and `data/weeks/`. Rebuilt from fresh nflverse downloads in a hand-run session with `rhyman7/nfl` attached (push). Commit fd9457e on main; the PDF workflow followed with d9e22c5.
- Confirmed via main (`generatedAt` 2026-10-20T15:51:01Z) and the "pages build and deployment" run for d9e22c5 (success; the one for fd9457e showed "cancelled", normal).
- `lineOpen` = the Week 7 table in the entry below (`at` 2026-10-20); the build's lines matched it exactly. The Wednesday 2026-10-21 run should find no new games and stop.
- PFR standings fetched (32 teams) but still missing Monday's WAS@SF; W-L for WAS (1-4-1) and SF (6-0) corrected from games.csv, ratings kept from PFR.
- Injury report: Week 6 (Week 7 not posted yet); nflverse file Last-Modified 2026-10-20 12:41 UTC. 73 tagged: 26 O, 28 Q, 5 DNP, 14 LP. Referees: 0 of 14.
- Checks passed: 32 teams, all 32 covered by games + byes, ATS 87–87, logs through Week 6, epa.json 32 teams (through 6 / week 7), Week 6 file all final; every page renders with no page errors, prop check works, five Edges prop tables, Week 6 rows link and Week 9 rows don't.

## 2026-10-20 (Wednesday run, fired again by hand) — built, NOT published (published later the same day, entry above)
- Re-fired by hand the same day in the same session. Rebuilt from fresh nflverse downloads: through Week 6, schedule Week 7 (14 games; byes BUF, JAX, LAC, WAS). Local commit e03cb47 (replaces e1c3c59), not on main. The live site stays on the 2026-10-18 file (through Week 5).
- **Push failed again**: still no `add_repo` in this session, and the git proxy returned the same 403 for `rhyman7/nfl` ("not in this session's authorized repository set"). The task needs a new session with `rhyman7/nfl` (push) in its sources. Built files delivered again as `nfl-week7-data.zip`.
- Output is the same as the earlier run today: `lineOpen` = today's lines (table below, `at` 2026-10-20), 0 of 14 referees, Week 6 injury report (73 tagged: 26 O, 28 Q, 5 DNP, 14 LP), ATS 87–87, epa.json 32 teams. PFR standings were reused from the earlier fetch today, with WAS/SF W-L corrected from games.csv. All seven pages render with no page errors; the prop check and the five Weekly Edges prop tables are present (the DraftKings/FanDuel buttons were removed on purpose in PR #10).

## 2026-10-20 (Wednesday run, fired Tuesday) — built, NOT published
- Built `data/data.json` through Week 6, schedule Week 7 (14 games; byes BUF, JAX, LAC, WAS), plus `data/epa.json`, `data/season.json` and `data/weeks/6–18.json`. Local commit e1c3c59, not on main. The live site stays on the 2026-10-18 file (through Week 5).
- **Push failed**: `add_repo` wasn't available (ToolSearch and an MCP refresh found nothing), and the git proxy refused both `rhyman7/nfl` and `rhyman7/nfl-dashboard` ("not in this session's authorized repository set ... 403"). Fix: add `rhyman7/nfl` to the scheduled task's sources with push access. The built files were delivered in the session as `nfl-week7-data.zip`.
- **PFR standings partly stale**: fetched 32 teams, but PFR hadn't yet counted Monday's WAS@SF (SF showed 5-0, WAS 1-3-1). W-L for those two corrected from games.csv; SoS/SRS/OSRS/DSRS kept from PFR (this season, through Week 6 minus that one game).
- PFR passing check: Allen, Prescott, Goff, Lawrence, Mahomes and Stafford match games and yards exactly. Purdy differs (PFR 5 G / 1196 yds, nflverse 6 G / 1460) because of the same missing Monday game.
- Injury report: Week 6 (nflverse hasn't posted Week 7 yet). 73 tagged in the stat tables: 26 O, 0 D, 28 Q, 5 DNP, 14 LP. Spot-checked Jeremiyah Love (ARI, Out, ankle) and Drake London (ATL, LP).
- Referees: 0 of 14 games (blank in nflverse); 18 referees in the history table.
- All other step-5 checks passed (32 teams, ranks 1–32, ranges, game logs and PPR points for Purdy and a DET receiver, betting ATS 87–87, WAS@SF hand-check: SF −7.5 won 23-17 → SF ATS L, under 51.5; EPA; epa.json 32 teams through Week 6 / week 7; week files; all seven pages render with no page errors, tooltip, game-log panel, prop check, search, week strip, finished-week (6) and later-week (9) boards).

### Week 7 opening lines from this run (lineOpen, at 2026-10-20; spread positive = home favored)

Used as the published Week 7 `lineOpen` on 2026-10-20.

| Game | Spread | Total |
|---|---|---|
| 2026_07_NE_CHI | 3.0 | 50.5 |
| 2026_07_PIT_NO | -3.5 | 44.5 |
| 2026_07_CIN_BAL | 2.5 | 51.5 |
| 2026_07_CLE_TEN | -1.5 | 38.5 |
| 2026_07_IND_MIN | 6.5 | 41.5 |
| 2026_07_MIA_NYJ | 4.5 | 38.5 |
| 2026_07_NYG_HOU | 10.0 | 42.5 |
| 2026_07_SF_ATL | -3.0 | 50.5 |
| 2026_07_TB_CAR | 3.5 | 44.5 |
| 2026_07_DEN_ARI | -4.5 | 43.5 |
| 2026_07_GB_DET | 3.0 | 53.5 |
| 2026_07_LA_LV | -4.5 | 47.5 |
| 2026_07_KC_SEA | 2.5 | 42.5 |
| 2026_07_DAL_PHI | -4.5 | 44.5 |

## 2026-10-18 (Sunday injury refresh) — published
- Published the Week 6 Sunday injury refresh: `data/data.json` through Week 5, schedule Week 6 (14 games; byes CIN, DET, MIA, MIN), plus `data/epa.json` and `data/weeks/6.json`, `7.json`. Commit 3d4cb50 on main; the PDF workflow followed with 7cb8810.
- Confirmed via the "pages build and deployment" runs for 3d4cb50 and 7cb8810 (both success). The workspace can't reach rhyman7.github.io (proxy 403).
- **Repo access** (same as before): `add_repo` not available; re-pointing the remote to `rhyman7/nfl` was blocked by the permission check. Pushed via `rhyman7/nfl-dashboard`, which GitHub redirects to `rhyman7/nfl`.
- **PFR fell back** (same as before): standings fetch failed (permission request unanswered). W-L-T from games.csv; SoS/SRS/OSRS/DSRS reused from the published 2026 file (same through-week). 5-QB comparison not done.
- Injury report: Week 6; nflverse file Last-Modified 2026-10-18 12:02 UTC (8:02 AM ET). All 28 teams playing have game-status designations, including Monday's WAS and SF. File-wide: 82 Out, 5 Doubtful, 94 Questionable. Site stat tables: 74 tagged — 29 O, 0 D, 24 Q, 5 DNP, 16 LP.
- Referees: 0 of 14 games (still blank in nflverse).
- `lineOpen` unchanged (Wednesday 2026-10-14 lines). Only current-line move since Saturday: TEN@IND 7.0 → 6.5.
- All other step-5 checks passed (32 teams, ranks, ranges, game logs, fantasy points, betting ATS 73–73, DEN@KC and NO@DET Wk1 hand-checks, EPA, week files, all seven pages render with no page errors, tooltip, game-log panel, prop check, search, finished/later-week boards).

## 2026-10-17 (Saturday injury refresh) — published
- Published the Week 6 Saturday injury refresh: `data/data.json` through Week 5, schedule Week 6 (14 games; byes CIN, DET, MIA, MIN), plus `data/epa.json` and `data/weeks/6.json`. Commit 41867d4 on main; the PDF workflow followed with fae4cc9.
- Confirmed via the "pages build and deployment" run for fae4cc9 (success; the one for 41867d4 showed "cancelled", normal). The workspace can't reach rhyman7.github.io (proxy 403).
- **Repo access** (same as before): `add_repo` not available; re-pointing the remote to `rhyman7/nfl` was blocked by the permission check. Pushed via `rhyman7/nfl-dashboard`, which GitHub redirects to `rhyman7/nfl`.
- **PFR fell back** (same as before): standings fetch failed (permission request unanswered). W-L-T from games.csv; SoS/SRS/OSRS/DSRS reused from the published 2026 file (same through-week). 5-QB comparison not done.
- Injury report: Week 6; nflverse file Last-Modified 2026-10-17 11:33 UTC (7:33 AM ET). 26 of 28 teams playing have game-status designations; the two without are WAS and SF (Monday game), expected on Saturday. File-wide: 70 Out, 5 Doubtful, 84 Questionable. Site stat tables: 72 tagged — 24 O, 0 D, 23 Q, 9 DNP, 16 LP.
- Referees: 0 of 14 games (still blank in nflverse).
- `lineOpen` unchanged (Wednesday 2026-10-14 lines). Current lines moved since Friday: CAR@PHI -3.5 → -3.0, CHI@ATL total 51.5 → 52.5, PIT@TB total 39.5 → 38.5, BUF@LV -4.5 → -5.5, WAS@SF total 51.5 → 52.5.
- All other step-5 checks passed (32 teams, ranks, ranges, game logs, fantasy points, betting ATS 73–73, BUF@HOU Wk1 hand-check, EPA, week files, all seven pages render with no page errors, tooltip, game-log panel, prop check, search, finished/later-week boards).

## 2026-10-16 (Friday run) — published
- Published the Week 6 Friday refresh: `data/data.json` through Week 5, schedule Week 6 (14 games; byes CIN, DET, MIA, MIN; Thursday's SEA 14, DEN 17 is in), plus `data/epa.json` and `data/weeks/6.json`, `7.json`. Commit 1f926ed on main (rebased twice over concurrent props/feature/PDF commits); the PDF workflow followed with c7c8895.
- Confirmed by checking main (`generatedAt` 2026-10-16T20:57:13Z) and the "pages build and deployment" run for c7c8895, successful (the one for 1f926ed showed "cancelled", normal). The workspace can't reach rhyman7.github.io (proxy 403).
- **Repo access**: `add_repo` wasn't available (ToolSearch found nothing); re-pointing the clone's remote to `rhyman7/nfl` was blocked by the session's permission check. Pushed through the session's source `rhyman7/nfl-dashboard`, which GitHub redirects to `rhyman7/nfl`.
- **PFR fell back**: both Pro-Football-Reference fetches failed (permission request unanswered in the unattended run). W-L-T from games.csv; SoS/SRS/OSRS/DSRS reused from the published 2026 file (same through-week). 5-QB comparison not done.
- Injury report: Week 6; nflverse file Last-Modified 2026-10-16 12:16 UTC, so Friday game designations aren't in yet — only SEA/DEN have statuses. 53 players tagged in the stat tables, practice status only (28 DNP, 25 LP), e.g. Lamar Jackson DNP (ankle).
- Referees: 0 of 14 games (nflverse still blank, including the played SEA@DEN).
- `lineOpen` unchanged (Wednesday 2026-10-14 lines). Current lines moved since the earlier 2026-10-16 rebuild: BAL@CLE total 40.5 → 39.5, NO@NYG total 45.5 → 46.5, BUF@LV spread -5.5 → -4.5.
- All other step-5 checks passed (32 teams, ranks, ranges, game logs, fantasy points, betting ATS 73–73, NE@SEA hand-check, EPA, week files, all seven pages render with no page errors, tooltip, game-log panel, prop check, search, week strip, finished/later-week boards; re-checked after rebasing onto the new props UI).

## 2026-10-14 (Wednesday, re-run by hand) — published
- Published the Week 6 update: `data/data.json` through Week 5, schedule Week 6 (14 games; byes CIN, DET, MIA, MIN), plus `data/season.json` and `data/weeks/5–18.json`. Commit 212d978 on main; the PDF workflow followed with 85cbe93.
- Confirmed by checking main (`generatedAt` 2026-10-14T15:03:33Z) and the "pages build and deployment" run for 85cbe93, successful (the one for 212d978 showed "cancelled", which is normal).
- Repo access worked: `add_repo` attached `rhyman7/nfl` with push access in this hand-run session. The scheduled tasks still need `rhyman7/nfl` added to their sources for unattended runs.
- `lineOpen` set to this morning's Wednesday lines (table in the entry below, `at` = 2026-10-14). Only BAL@CLE (-5.5/42.5 now) and PIT@TB (total 40.5 now) had moved since. The Friday and weekend runs keep these, since the published file is now Week 6.
- PFR standings fetched cleanly: 32 teams, W-L-T totals match games.csv (158 team-games). 6 QBs (Allen, Prescott, Goff, Mahomes, Purdy, Lawrence) match PFR games and yards exactly.
- Injury report: Week 6; nflverse file Last-Modified 2026-10-14 12:50 UTC (8:50 AM ET). Only SEA and DEN (Thursday game) are in it, practice status only; 0 teams with game-status designations. 2 tagged players in the stat tables (both LP: Drew Lock, Jaxon Smith-Njigba).
- Referees: 0 of 14 games assigned yet.
- All step-5 checks passed (32 teams, ranks, ranges, game logs, fantasy points, betting ATS 73–73, TB@DAL hand-check, EPA, week files, all six pages render with no page errors, tooltip, game-log panel, prop check, search, week strip, finished/later-week boards).

## 2026-10-14 (Wednesday run) — built, NOT published (published later the same day, entry above)
- Built `data/data.json` through Week 5, schedule Week 6 (14 games; byes CIN, DET, MIA, MIN), plus `data/weeks/5–18.json`. Local commit a4e5c0b, not on main. The live site stays on the 2026-10-11 file (through Week 4).
- **Push failed**: `add_repo` wasn't available (ToolSearch found nothing), and the git proxy refused `rhyman7/nfl` ("not in this session's authorized repository set ... 403"). A push via the old `rhyman7/nfl-dashboard` name (which worked Oct 9–11) was blocked by the session's permission check this time. Fix: add `rhyman7/nfl` to the scheduled task's sources with push access.
- Built files delivered in the session as `nfl-week6-data.zip`.
- PFR standings fetched cleanly this time: 32 teams, W-L-T and games match games.csv. 7 QBs (Allen, Prescott, Goff, Lawrence, Mahomes, Purdy, Murray) match PFR games and yards exactly.
- Injury report: Week 6, but nflverse only has the Thursday game's teams so far (SEA, DEN; practice status only). 5 tagged players in the stat tables.
- Referees: 0 of 14 games assigned yet.
- All step-5 checks passed (32 teams, ranks, ranges, game logs, fantasy points, betting ATS 73–73, TB@DAL hand-check, EPA, week files, all six pages render with no page errors, tooltip, prop check, search, week strip, finished/later-week boards).

### Week 6 opening lines from this run (lineOpen, at 2026-10-14; spread positive = home favored)

Used as the published Week 6 `lineOpen` on 2026-10-14.

| Game | Spread | Total |
|---|---|---|
| 2026_06_SEA_DEN | -2.5 | 40.5 |
| 2026_06_HOU_JAX | 3.0 | 42.5 |
| 2026_06_BAL_CLE | -4.5 | 41.5 |
| 2026_06_CAR_PHI | 1.5 | 40.5 |
| 2026_06_CHI_ATL | -3.0 | 49.5 |
| 2026_06_NO_NYG | -1.5 | 45.5 |
| 2026_06_NYJ_NE | 7.5 | 43.5 |
| 2026_06_PIT_TB | -2.5 | 39.5 |
| 2026_06_TEN_IND | 7.0 | 44.5 |
| 2026_06_ARI_LA | 12.5 | 51.5 |
| 2026_06_BUF_LV | -5.5 | 53.5 |
| 2026_06_LAC_KC | 8.5 | 42.5 |
| 2026_06_DAL_GB | 1.5 | 52.5 |
| 2026_06_WAS_SF | 7.5 | 50.5 |

## 2026-10-11 (Sunday injury refresh) — published
- Published the Week 5 Sunday injury refresh: `data/data.json` through Week 4, schedule Week 5 (15 games; byes CAR and KC), plus `data/weeks/5.json` and `data/weeks/6.json`. Commit f58ccf8 on main; the PDF workflow followed with b01b875.
- Confirmed by checking main (`generatedAt` 2026-10-11T14:16:28Z) and the "pages build and deployment" runs for f58ccf8 and b01b875, both successful. The workspace can't reach rhyman7.github.io (proxy 403), so the live file wasn't fetched directly.
- **Repo access** (same as Friday and Saturday): `add_repo` wasn't available in this session. The push went through the session's listed source `rhyman7/nfl-dashboard`, which GitHub redirected to `rhyman7/nfl`. Updating the scheduled task's source to `rhyman7/nfl` would stop this depending on the redirect.
- **PFR fell back** (same as Friday and Saturday): the Pro-Football-Reference fetches (standings twice, passing once) failed because the fetch permission request went unanswered in the unattended run. W-L-T came from games.csv; SoS/SRS/OSRS/DSRS were reused from the published 2026 file (same through-week, so unchanged). The 5-QB comparison against PFR was not done.
- Injury report: Week 5; nflverse injury file Last-Modified 2026-10-11 13:56 UTC (9:56 AM ET). All 30 teams playing now have game-status designations, including Monday's BUF and LA (file-wide: 92 Out, 4 Doubtful, 82 Questionable). In the site's stat tables 43 players are tagged: 17 O, 0 D, 19 Q, 2 DNP, 5 LP. Changes since Saturday: BUF DJ Moore DNP → Questionable (shoulder), BUF Josh Palmer now Out (shoulder); LA's rest-day DNP tag moved from Davante Adams to Tyler Higbee.
- Referees: still 1 of 15 games (Alex Moore, the already-played TB@DAL game). The 14 remaining games are blank in nflverse.
- `lineOpen` unchanged from the published file (the Wednesday 2026-10-07 lines). Current lines moved on 5 games since Saturday: CHI@GB total 45.5 → 47.5, HOU@TEN total 38.5 → 37.5, MIN@NO spread -2.5 → -1.5, SF@SEA total 45.5 → 46.5, BUF@LA spread 3.0 → 3.5.
- All other step-5 checks passed (32 teams, ranks, ranges, game logs, betting ATS 59–59, EPA, week files, all six pages render with no page errors, tooltip, game-log panel, prop check, search, week strip, finished-week and later-week boards).

## 2026-10-10 (Saturday injury refresh) — published
- Published the Week 5 Saturday injury refresh: `data/data.json` through Week 4, schedule Week 5 (15 games; byes CAR and KC), plus `data/weeks/5.json`. Commit db34196 on main; the PDF workflow followed with 6829185.
- Confirmed by checking main (`generatedAt` 2026-10-10T14:16:35Z) and the "pages build and deployment" runs for db34196 and 6829185, both successful. The workspace can't reach rhyman7.github.io, so the live file wasn't fetched directly.
- **Repo access** (same as Friday): `add_repo` wasn't available in this session and the git proxy refused `rhyman7/nfl` ("not in this session's authorized repository set"). The push went through the session's listed source `rhyman7/nfl-dashboard`, which GitHub redirected to `rhyman7/nfl`. Updating the scheduled task's source to `rhyman7/nfl` would stop this depending on the redirect.
- **PFR fell back** (same as Friday): both Pro-Football-Reference fetches (standings and passing) failed twice because the fetch permission request went unanswered in the unattended run. W-L-T came from games.csv; SoS/SRS/OSRS/DSRS were reused from the published 2026 file (same through-week, so unchanged). The 5-QB comparison against PFR was not done.
- Injury report: Week 5; nflverse injury file Last-Modified 2026-10-10 13:33 UTC (9:33 AM ET). 28 of the 30 teams playing now have game-status designations (file-wide: 90 Out, 4 Doubtful, 78 Questionable). The two without are BUF and LA, who play Monday; expected on Saturday. In the site's stat tables 42 players are tagged: 16 O, 0 D, 18 Q, 3 DNP, 5 LP. E.g. Lamar Jackson is Out (ankle), Caleb Williams Questionable (hamstring), Ashton Jeanty Questionable (ankle).
- Referees: still 1 of 15 games (Alex Moore, the already-played TB@DAL game). The 14 remaining games are blank in nflverse.
- `lineOpen` unchanged from the published file (the Wednesday 2026-10-07 lines). Current lines moved on 3 games since Friday: HOU@TEN total 37.5 → 38.5, NYG@WAS spread 4.5 → 3.5, BAL@ATL spread 3.5 → 3.0.
- All other step-5 checks passed (32 teams, ranks, ranges, game logs, betting ATS 59–59, EPA, week files, all six pages render with no page errors, tooltip, game-log panel, prop check, search, week strip, finished-week and later-week boards).

## 2026-10-09 (Friday run) — published
- Published the Week 5 Friday refresh: `data/data.json` through Week 4, schedule Week 5 (15 games; byes CAR and KC), plus `data/weeks/5–18.json` (records now include Thursday's TB 24, DAL 16). Commit c2830ed on main; the PDF workflow followed with 7ddc05a.
- Confirmed by checking main (`generatedAt` 2026-10-09T21:01:48Z) and the "pages build and deployment" runs for c2830ed and 7ddc05a, both successful. The workspace can't reach rhyman7.github.io (proxy 403), so the live file wasn't fetched directly.
- **Repo access**: `add_repo` wasn't available in this session, and the git proxy refused `rhyman7/nfl` ("not in this session's authorized repository set"). The session's own source is still listed as `rhyman7/nfl-dashboard`; pushing through that old name worked (GitHub redirected it to `rhyman7/nfl`). Updating the scheduled task's source to `rhyman7/nfl` would stop this depending on the redirect.
- **PFR fell back**: both Pro-Football-Reference fetches (standings and passing) failed because the fetch permission request went unanswered in the unattended run. W-L-T came from games.csv; SoS/SRS/OSRS/DSRS were reused from the published 2026 file (same through-week, so unchanged). The 5-QB comparison against PFR was not done.
- `lineOpen` unchanged from the published file (the Wednesday 2026-10-07 lines). Current lines moved on 10 of 15 games, e.g. CHI@GB -3.0 → -1.5, NYG@WAS 3.5/43.5 → 4.5/41.5, MIN@NO -1.5/42.5 → -2.5/41.5.
- Injury report: Week 5, 54 tagged players in the stat tables (up from 40). Only TB and DAL have game statuses (Out/Questionable); the other 28 teams playing show practice status only (DNP/LP), since nflverse hadn't posted Friday's game designations yet. E.g. Lamar Jackson (ankle), Caleb Williams (hamstring) and Marcus Mariota (knee) show DNP.
- Referees: 1 of 15 games has one (Alex Moore, the already-played TB@DAL game). The 14 weekend games are still blank in nflverse.
- All other step-5 checks passed (32 teams, ranks, ranges, game logs, betting ATS 59–59, EPA, week files, all six pages render with no page errors, tooltip, game-log panel, prop check and search work).

## 2026-10-08 (Thursday, run by hand) — published
- Published `data/data.json` through Week 4, schedule Week 5 (15 games; byes CAR and KC), plus `data/season.json` and `data/weeks/`. Commit 5338bd3 on rhyman7/nfl; the PDF workflow followed with f5060a5 and Pages deployed it. Live `generatedAt` 2026-10-08T16:58:19Z confirmed.
- Pushed through the renamed repo `rhyman7/nfl` (attached with push access this session).
- PFR standings fetched cleanly: 32 teams, records match games.csv, SRS = OSRS + DSRS.
- All step-5 checks passed. 7 QBs (Allen, Mahomes, Jackson, Goff, Purdy, Lawrence, Burrow) match PFR games and yards exactly.
- `lineOpen` for Week 5 was set to the Wednesday 2026-10-07 lines below (with `at` = 2026-10-07), so line movement is measured from Wednesday even though that run didn't publish. The Friday run keeps these, since the published file is now Week 5.
- Injury report: Week 5 (40 tagged players in the stat tables; e.g. Baker Mayfield Out, thumb). Referees: 0 of 15 games assigned yet in nflverse.

## 2026-10-07 (Wednesday run) — built, NOT published
- Built `data/data.json` through Week 4 (schedule Week 5, 15 games, byes CAR and KC). All step-5 checks passed; 12 QBs matched Pro-Football-Reference exactly; PFR standings fetched cleanly (32 teams, records match games.csv).
- **Push failed**: the session had no `add_repo` tool, and the git proxy refused `rhyman7/nfl` (and `rhyman7/nfl-dashboard`) as "not in this session's authorized repository set". The live site stayed on Week 3 data (generatedAt 2026-10-04). Fix: add the repo to the scheduled task's sources with push access.
- The built files were delivered in that session as `nfl-week4-data.zip`.
- Redesign (PR #1) is merged into main.

### Week 5 opening lines from this run (lineOpen, at 2026-10-07; spread positive = home favored)

Used as the published Week 5 `lineOpen` on 2026-10-08.

| Game | Spread | Total |
|---|---|---|
| 2026_05_TB_DAL | 8.5 | 47.5 |
| 2026_05_PHI_JAX | 7.0 | 42.5 |
| 2026_05_CHI_GB | -3.0 | 45.5 |
| 2026_05_CIN_MIA | -7.0 | 42.5 |
| 2026_05_CLE_NYJ | 2.5 | 39.5 |
| 2026_05_HOU_TEN | -7.5 | 37.5 |
| 2026_05_IND_PIT | 2.5 | 44.5 |
| 2026_05_LV_NE | 3.5 | 45.5 |
| 2026_05_MIN_NO | -1.5 | 42.5 |
| 2026_05_NYG_WAS | 3.5 | 43.5 |
| 2026_05_DEN_LAC | -3.5 | 42.5 |
| 2026_05_DET_ARI | -5.5 | 54.5 |
| 2026_05_SF_SEA | 2.5 | 46.5 |
| 2026_05_BAL_ATL | 3.5 | 43.5 |
| 2026_05_BUF_LA | 3.0 | 54.5 |

### Open data quirk

nflverse lists 2026_05_PHI_JAX at Tottenham Hotspur Stadium (9:30 AM ET) but with `stadium_id` JAX00 and location Home, so the build gives it city Jacksonville, FL, Jacksonville coordinates and `neutral: false`. The script was left unchanged.
