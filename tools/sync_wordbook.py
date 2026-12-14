#!/usr/bin/env python3
"""나의 영어 단어장(Vocab Builder) → projects/english-quiz/data.js 동기화.

단어장 구글 시트를 CSV로 받아 퀴즈 데이터를 다시 만든다.
- 시트 CSV: Google Sheets 화면에서 '파일 > 다운로드 > CSV' 또는
  https://docs.google.com/spreadsheets/d/<SHEET_ID>/export?format=csv (로그인 세션 필요)
- 한글 뜻·빈칸 예문: tools/curation.json 에서 관리 (단어별 ko / memo / ex)

사용법:
  python3 tools/sync_wordbook.py                    # tools/wordbook.csv 사용
  python3 tools/sync_wordbook.py --csv <경로>
"""
import argparse
import csv
import json
import re
import sys
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
SHEET_ID = "1Bb3HxPmkDUeaOpDwNVIfUlDus9YZwkOQ4Zz7GrIL2oc"
WEBAPP_URL = ("https://script.google.com/macros/s/"
              "AKfycbyZ7IUkfCgfXBkCDtITBSm1s8b-eY05TarEDk_YUhdvpYXW9hkgXBYTeMIU213B52L0/exec")
CAT_IDS = {"Books": "books", "Study": "study", "Work": "work", "": "etc"}
CAT_NAMES = {"books": "Books", "study": "Study", "work": "Work", "etc": "ETC"}


def slug(word: str) -> str:
    s = word.strip().lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def norm_date(v: str) -> str:
    v = (v or "").strip()
    for fmt in ("%Y-%m-%d %H:%M", "%Y-%m-%d %H:%M:%S", "%Y-%m-%d"):
        try:
            return datetime.strptime(v, fmt).strftime("%Y-%m-%d %H:%M")
        except ValueError:
            continue
    return v


def first_defs(raw: str):
    """영영뜻 칸('[verb] ...\\n[verb] ...')에서 품사 접두어를 떼고 정의 목록을 만든다."""
    out = []
    for line in (raw or "").split("\n"):
        line = line.strip()
        if not line:
            continue
        line = re.sub(r"^\[[a-z ,]+\]\s*", "", line)
        out.append(line)
    return out


def js_str(v: str) -> str:
    return json.dumps(v, ensure_ascii=False)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--csv", default=str(HERE / "wordbook.csv"))
    ap.add_argument("--out", default=str(ROOT / "data.js"))
    args = ap.parse_args()

    csv_path = Path(args.csv)
    rows = list(csv.DictReader(csv_path.open(newline="", encoding="utf-8-sig")))
    curation = json.loads((HERE / "curation.json").read_text(encoding="utf-8"))["words"]

    words, missing, unknown = [], [], []
    seen = set()
    for r in rows:
        word = (r.get("단어") or "").strip()
        if not word:
            continue
        wid = slug(word)
        if wid in seen:
            print(f"! 중복 단어 건너뜀: {word}", file=sys.stderr)
            continue
        seen.add(wid)
        detail = json.loads(r["상세데이터(JSON)"]) if r.get("상세데이터(JSON)") else {}
        defs = first_defs(r.get("영영뜻", ""))
        c = curation.get(wid)
        if not c:
            missing.append(word)
            c = {}
        elif not c.get("ko"):
            missing.append(word)
        if c.get("ex") and "{" not in c["ex"]:
            print(f"! 빈칸 표시({{ }})가 없는 예문: {word}", file=sys.stderr)
        cat_raw = (r.get("카테고리") or "").strip()
        cat = CAT_IDS.get(cat_raw, "etc")
        status = "done" if (r.get("암기여부") or "").strip() in ("완료", "암기완료") else "learning"
        words.append({
            "id": wid,
            "t": word,
            "pr": (r.get("발음") or "").strip(),
            "pos": (r.get("품사") or "").strip(),
            "ko": (c.get("ko") or "").strip(),
            "memo": (c.get("memo") or "").strip(),
            "en": defs[0] if defs else "",
            "en2": defs[1] if len(defs) > 1 else "",
            "ex": (c.get("ex") or "").strip(),
            "exSrc": c.get("exSrc") or "wordbook",
            "au": detail.get("audio") or "",
            "cat": cat,
            "status": status,
            "savedAt": norm_date(r.get("저장일시", "")),
            "_catRaw": cat_raw,
        })

    for wid in curation:
        if wid not in seen:
            unknown.append(wid)

    words.sort(key=lambda w: (w["savedAt"] or "", w["t"]), reverse=True)
    for w in words:
        w.pop("_catRaw", None)

    counts = {}
    for w in words:
        counts[w["cat"]] = counts.get(w["cat"], 0) + 1
    learning = sum(1 for w in words if w["status"] == "learning")
    done = len(words) - learning
    recent = [w for w in words][:10]
    recent_range = ""
    if recent:
        d1 = recent[-1]["savedAt"][:10].replace("-", "/")[5:]
        d2 = recent[0]["savedAt"][:10].replace("-", "/")[5:]
        recent_range = f"{d1}~{d2}"

    cat_meta = []
    for cid in ("books", "study", "work", "etc"):
        n = counts.get(cid, 0)
        if not n:
            continue
        sample = [w["t"] for w in words if w["cat"] == cid][:3]
        cat_meta.append({
            "id": cid,
            "name": CAT_NAMES[cid],
            "desc": f"{n}개 · " + " · ".join(sample) + (" 등" if n > len(sample) else ""),
        })

    synced = datetime.now().strftime("%Y-%m-%d %H:%M")
    lines = []
    a = lines.append
    a("/* 나의 영어 단어장(Vocab Builder) 단어 데이터")
    a("   - tools/sync_wordbook.py 가 구글 시트에서 자동 생성합니다. 이 파일을 직접 고치지 마세요.")
    a("   - 한글 뜻(ko)·빈칸 예문(ex)은 tools/curation.json 에서 관리합니다.")
    a("   - ex 안의 { } 는 정답 부분 표시입니다. (해설에서는 굵게, 빈칸 문제에서는 ______ 로 바뀝니다)")
    a("   - status: learning(학습중) / done(암기완료), cat: books·study·work·etc  */")
    a("")
    a("const WORDBOOK = {")
    a("  title: '나의 영어 단어장 (Vocab Builder)',")
    a(f"  sheetId: '{SHEET_ID}',")
    a(f"  url: '{WEBAPP_URL}',")
    a(f"  syncedAt: '{synced}',")
    a(f"  total: {len(words)},")
    a(f"  learning: {learning},")
    a(f"  done: {done},")
    a(f"  recentCount: {len(recent)},")
    a(f"  recentRange: '{recent_range}'")
    a("};")
    a("")
    a("const CATEGORIES = [")
    for i, c in enumerate(cat_meta):
        comma = "," if i < len(cat_meta) - 1 else ""
        a("  { id: %s, name: %s, tag: %s, desc: %s }%s" % (
            js_str(c["id"]), js_str(c["name"]), js_str(c["name"] + " 카테고리"),
            js_str(c["desc"]), comma))
    a("];")
    a("")
    a("const WORDS = [")
    for w in words:
        parts = []
        for key in ("id", "t", "pr", "pos", "ko", "memo", "en", "en2", "ex", "exSrc", "au", "cat", "status", "savedAt"):
            v = w[key]
            if v == "":
                continue
            parts.append("%s: %s" % (key, js_str(v)))
        a("  { " + ", ".join(parts) + " },")
    a("];")
    a("")

    Path(args.out).write_text("\n".join(lines), encoding="utf-8")

    print(f"data.js 생성 완료 — 단어 {len(words)}개 (학습중 {learning} / 암기완료 {done})")
    for cid in ("books", "study", "work", "etc"):
        if counts.get(cid):
            print(f"  - {CAT_NAMES[cid]}: {counts[cid]}개")
    if missing:
        print(f"! curation.json 에 ko/ex 가 없는 단어 {len(missing)}개: " + ", ".join(missing), file=sys.stderr)
    if unknown:
        print(f"! 단어장에 없는데 curation.json 에만 있는 단어: " + ", ".join(unknown), file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
