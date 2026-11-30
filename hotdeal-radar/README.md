# hotdeal-radar — 핫딜 레이더 (웹 화면 + 공개 데이터)

앱인토스 미니앱 `hotdeal-radar`(핫딜 레이더)의 **웹 화면**과 그 앱이 읽는 **공개 JSON**입니다.

| 경로 | 내용 |
| --- | --- |
| `index.html` | 핫딜 레이더 웹앱 (토스 스타일 화면, 경로: `/calc-hub-test/hotdeal-radar/`) |
| `assets/` | 웹앱 JS·CSS 번들 |
| `data/` | 웹앱 번들 안 fallback JSON (빌드 시점 사본) |
| `status.html` | 데이터 수집 현황판 (예전 `index.html`) |
| `hotdeals.json` | 뽐뿌·클리앙·아카라이브·다모앙·딜바다·네이버 베스트·컬리 특가에서 모은 핫딜(최근 14일) |
| `events.json` | 경품 이벤트 중 진행중인 것만 |

공개 URL

- 앱 화면: https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/
- 데이터 현황: https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/status.html
- 데이터: https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/hotdeals.json · https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/events.json

갱신 방식

- 웹앱은 켜질 때 `hotdeals.json`·`events.json`을 바로 fetch합니다. 실패하면 `data/` 안 빌드 사본을 씁니다.
- 매일 `🔥-핫딜-top5-매일-수집` 실행이 수집 후 `publish_pages.py`로 이 폴더의 **JSON 두 개만** push합니다.
  (`index.html`·`assets/`·`status.html`은 건드리지 않습니다.)
- 웹 화면을 새로 올릴 때:
  1. `cd toss-hotdeal-app && npm run build:web`
  2. `dist/index.html`, `dist/assets/*`, `dist/data/*` 를 이 폴더로 복사
  3. 커밋·push
- GitHub Pages가 `Access-Control-Allow-Origin: *`로 내보내므로 토스 미니앱 WebView에서도 바로 fetch됩니다.
- 앱 쪽 설정: `toss-hotdeal-app/src/config.ts`의 `DATA_URL` / `EVENTS_URL`, `toss-hotdeal-app/vite.config.ts`의 `base: './'`
