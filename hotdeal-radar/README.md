# hotdeal-radar 공개 데이터

앱인토스 미니앱 `hotdeal-radar`(핫딜 레이더)가 실행할 때마다 읽는 공개 JSON입니다.

| 파일 | 내용 | 원본 |
| --- | --- | --- |
| `hotdeals.json` | 뽐뿌·클리앙·아카라이브·다모앙·딜바다·네이버 베스트·컬리 특가에서 모은 핫딜(최근 14일) | `hotdeal-radar/data/hotdeals.json` |
| `events.json` | 경품 이벤트 중 진행중인 것만 | `event-radar/data/events.json` |

- 생성: `python3 toss-hotdeal-app/tools/build_data.py` → `data/*.json`을 이 폴더로 복사
- 갱신: 매일 06·08·12·19시 `🔥-핫딜-top5-매일-수집` 실행이 수집 후 이 폴더에 push
- GitHub Pages가 `Access-Control-Allow-Origin: *`로 내보내므로 토스 미니앱 WebView에서 바로 fetch됩니다.
- 앱 쪽 설정: `toss-hotdeal-app/src/config.ts`의 `DATA_URL` / `EVENTS_URL`

공개 URL

- https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/hotdeals.json
- https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/events.json
