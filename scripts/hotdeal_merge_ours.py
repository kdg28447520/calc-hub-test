#!/usr/bin/env python3
"""핫딜 레이더에 늘봄상회 자사 상품을 병합한다.

외부 수집기(collect.py 등)가 hotdeals.json을 통째로 덮어써도, 이 스크립트를
다시 돌리면 our_deals.json의 항목이 deals 최상단에 중복 없이 복원된다.

사용:
  python3 scripts/hotdeal_merge_ours.py                 # 병합 후 저장
  python3 scripts/hotdeal_merge_ours.py --dry-run       # 결과만 확인
  python3 scripts/hotdeal_merge_ours.py --touch-now     # 각 항목 at을 현재 시각으로 갱신
  python3 scripts/hotdeal_merge_ours.py --at 2026-12-17T14:35:00

규칙:
  - 병합 결과 deals = [our_deals...] + [hotdeals.json의 기존 deals 중 uid·url이 겹치지 않는 것]
  - uid 기준 중복 제거(자사 항목이 이미 있어도 1건만 남는다)
  - JSON 스타일은 원본과 같은 압축형(구분자 , :)으로 저장하고, 파일 끝에 개행을 붙인다
  - meta(generated_at 등)는 건드리지 않는다. 수집기가 만든 시각을 그대로 둔다.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
RADAR = REPO / "hotdeal-radar"
HOTDEALS = RADAR / "hotdeals.json"
OURS = RADAR / "our_deals.json"
KST = timezone(timedelta(hours=9))


def load_json(path: Path) -> dict:
    with path.open(encoding="utf-8") as f:
        return json.load(f)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--touch-now", action="store_true", help="our_deals의 at을 현재(KST) 시각으로")
    ap.add_argument("--at", help="our_deals의 at을 지정 시각으로 (예: 2026-12-17T14:35:00)")
    args = ap.parse_args()

    for path in (HOTDEALS, OURS):
        if not path.exists():
            print(f"없음: {path}", file=sys.stderr)
            return 1

    hot = load_json(HOTDEALS)
    ours_doc = load_json(OURS)
    ours = list(ours_doc.get("deals") or [])
    if not ours:
        print("our_deals.json에 deals가 비어 있습니다.", file=sys.stderr)
        return 2

    stamp = None
    if args.touch_now:
        stamp = datetime.now(KST).strftime("%Y-%m-%dT%H:%M:%S")
    elif args.at:
        stamp = args.at

    ours_uids = set()
    ours_urls = set()
    for d in ours:
        if stamp:
            d["at"] = stamp
        ours_uids.add(str(d.get("uid", "")))
        if d.get("url"):
            ours_urls.add(d["url"])

    existing = list(hot.get("deals") or [])
    kept = [
        d for d in existing
        if str(d.get("uid", "")) not in ours_uids and d.get("url") not in ours_urls
    ]
    removed = len(existing) - len(kept)

    hot["deals"] = ours + kept
    if stamp:
        ours_doc["updated_at"] = stamp

    print(f"자사 딜 {len(ours)}건 → 최상단 / 기존 {len(existing)}건 중 중복·구버전 {removed}건 제거 / 최종 {len(hot['deals'])}건")
    for d in hot["deals"][: len(ours)]:
        print(f"  · [{d.get('sl')}/{d.get('mall')}] {d.get('title')} · {d.get('priceRaw')} · {d.get('url')}")

    if args.dry_run:
        print("(--dry-run: 저장하지 않음)")
        return 0

    with HOTDEALS.open("w", encoding="utf-8") as f:
        json.dump(hot, f, ensure_ascii=False, separators=(",", ":"))
        f.write("\n")
    if stamp:
        with OURS.open("w", encoding="utf-8") as f:
            json.dump(ours_doc, f, ensure_ascii=False, indent=2)
            f.write("\n")

    print(f"저장: {HOTDEALS} ({HOTDEALS.stat().st_size:,} bytes)")
    print("다음: cd calc-hub-test && git add hotdeal-radar/hotdeals.json hotdeal-radar/our_deals.json && git commit -m '...' && git push origin HEAD")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
