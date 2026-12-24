#!/usr/bin/env python3
"""Loop-period statistics for the timing chart on the home and arm pages.

Reads every seven-motor run log in a clone of
https://github.com/Janga786/rebot-crack-vision and writes
content/loop-timing.json. Standard library only.

    python3 scripts/loop_timing.py path/to/rebot-crack-vision

Each log has one row per control cycle; the first column is the time in
seconds. A period is the difference between two rows. The logs keep four
decimals, so periods are exact to 0.1 ms.
"""
import csv
import gzip
import json
import math
import subprocess
import sys
from collections import Counter
from pathlib import Path

BIN_MS = 0.5  # bins are centred on multiples of this
OUT = Path(__file__).resolve().parent.parent / "content" / "loop-timing.json"


def periods_ms(path: Path) -> list[float]:
    opener = gzip.open if path.suffix == ".gz" else open
    with opener(path, "rt", newline="") as f:
        rows = csv.reader(f)
        next(rows, None)
        t = [float(r[0]) for r in rows if r]
    # One log restarts its clock part way through; that single step is dropped.
    return [round((b - a) * 1000, 1) for a, b in zip(t, t[1:]) if b > a]


def percentile(ordered: list[float], q: float) -> float:
    i = (len(ordered) - 1) * q
    lo = math.floor(i)
    hi = min(lo + 1, len(ordered) - 1)
    return round(ordered[lo] + (ordered[hi] - ordered[lo]) * (i - lo), 1)


def main() -> None:
    repo = Path(sys.argv[1])
    logs = sorted(
        p
        for p in (repo / "evidence" / "operator").rglob("*.csv*")
        if p.name.startswith(("traj_", "demo_")) and ".aux." not in p.name
    )
    runs, all_periods, after_slow, between = [], [], [], []
    for log in logs:
        periods = periods_ms(log)
        if not periods:  # a run that was refused before its first cycle
            continue
        runs.append({"log": log.relative_to(repo).as_posix(), "cycles": len(periods), "max": max(periods)})
        all_periods += periods
        after_slow += [b for a, b in zip(periods, periods[1:]) if a > 10]
        slow = [i for i, p in enumerate(periods) if p > 10]
        between += [b - a for a, b in zip(slow, slow[1:])]

    ordered = sorted(all_periods)
    bins = Counter(round(math.floor(p / BIN_MS + 0.5) * BIN_MS, 1) for p in ordered)
    commit = subprocess.run(
        ["git", "-C", str(repo), "rev-parse", "HEAD"], capture_output=True, text=True, check=True
    ).stdout.strip()
    OUT.write_text(
        json.dumps(
            {
                "commit": commit,
                "cycles": len(ordered),
                "median": percentile(ordered, 0.5),
                "p99": percentile(ordered, 0.99),
                "p999": percentile(ordered, 0.999),
                "max": ordered[-1],
                "atMost6ms": sum(p <= 6 for p in ordered),
                "over10ms": sum(p > 10 for p in ordered),
                "secondsPerSlowCycle": round(sum(ordered) / 1000 / sum(p > 10 for p in ordered), 1),
                "shortestAfterSlow": min(after_slow),
                "cyclesBetweenSlow": [min(between), percentile(sorted(between), 0.5), max(between)],
                "bins": sorted(bins.items()),
                "runs": runs,
            },
            indent=1,
        )
        + "\n"
    )
    print(f"{len(ordered)} cycles from {len(runs)} runs -> {OUT.name}")


if __name__ == "__main__":
    main()
