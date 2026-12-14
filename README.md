# 나의 영어 단어장 · 단어 테스트

**바로 열기: https://mazsang.github.io/English-quiz/**

구글 스프레드시트 「나의 영어 단어장 (Vocab Builder)」에 담은 단어로만 만드는 학습용 웹앱입니다.
빌드 도구나 서버 없이 `index.html` 하나로 열리며, GitHub Pages에서 바로 동작합니다.

- 단어장 시트: `1Bb3HxPmkDUeaOpDwNVIfUlDus9YZwkOQ4Zz7GrIL2oc`
- 단어장 웹앱: https://script.google.com/macros/s/AKfycbyZ7IUkfCgfXBkCDtITBSm1s8b-eY05TarEDk_YUhdvpYXW9hkgXBYTeMIU213B52L0/exec

## 기능

- **최근 담은 단어** — 단어장에 마지막으로 담은 10개만 모아 바로 테스트
- **학습중 / 암기완료** — 단어장의 암기 상태로 나눠 복습
- **카테고리** — Books · Study · Work · ETC (단어장의 카테고리 그대로)
- **4지선다 퀴즈** — 네 가지 문항 유형이 섞여 나옵니다.
  - 단어 → 한글 뜻 / 한글 뜻 → 단어 / 영영 뜻 → 단어 / 예문 빈칸 → 단어
  - 정답을 고르면 바로 품사·한글 뜻·영영 뜻·예문·내 메모 해설, 진행 바와 점수 표시
- **플래시카드** — 탭해서 뒤집고 좌우로 밀어 넘기기, 발음(🔊) 듣기
- **중간 자동저장 · 이어 풀기** — 풀던 문제는 `localStorage`에 저장되고, 홈의 `⏯️ 풀던 퀴즈 이어 풀기`로 이어서 풀 수 있습니다. 끝까지 풀면 자동으로 초기화됩니다.
- **오답 노트** — 마지막에 틀린 단어만 모아 다시 풀기
- 한 판 10 / 20 / 전체, 다크 모드 자동 지원

## 데이터 (단어장 → 사이트)

퀴즈 데이터는 `data.js` 하나에 들어 있고, 단어장 시트에서 **자동 생성**합니다.
단어장 웹앱은 Google 로그인이 필요한 Apps Script 페이지라 브라우저에서 실시간으로 불러올 수 없습니다(CORS 헤더 없음 + 로그인 리다이렉트). 그래서 단어장을 CSV로 받아 동기화합니다.

```bash
# 1) 단어장 시트를 CSV로 저장 (로그인 세션 필요)
#    https://docs.google.com/spreadsheets/d/1Bb3HxPmkDUeaOpDwNVIfUlDus9YZwkOQ4Zz7GrIL2oc/export?format=csv
#    → tools/wordbook.csv 로 저장
# 2) 새 단어의 한글 뜻·빈칸 예문을 tools/curation.json 에 추가한 뒤
python3 tools/sync_wordbook.py
```

- `tools/sync_wordbook.py` — CSV + `curation.json` → `data.js` 생성 (단어·발음·품사·영영뜻·예문·카테고리·암기여부·저장일시·발음 mp3)
- `tools/curation.json` — 단어장에 없는 **한글 뜻(ko)**, **내 메모(memo)**, **빈칸 예문(ex)**. `ko`가 없는 단어는 영영 뜻·빈칸 문제로만 출제됩니다.
- `data.js`는 생성 파일이라 직접 고치지 마세요.

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 화면 뼈대 (`?v=` 캐시버스터) |
| `styles.css` | 모바일 우선 스타일 (라이트·다크) |
| `app.js` | 퀴즈·플래시카드 로직, 학습 기록·중간 저장 |
| `data.js` | 단어 데이터 (자동 생성, `ex`의 `{ }`는 정답 표시) |
| `tools/sync_wordbook.py` | 단어장 CSV → `data.js` 동기화 |
| `tools/curation.json` | 한글 뜻·메모·빈칸 예문 |
| `tools/wordbook.csv` | 마지막으로 받은 단어장 스냅샷 |

## 로컬에서 보기

```bash
python3 -m http.server 8000
# http://localhost:8000
```
