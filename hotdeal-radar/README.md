# 핫딜 레이더 · 웹 (Airbnb 스타일)

`hotdeal-radar/collect.py`가 모은 핫딜과 `event-radar`의 진행 중인 경품을 **한 페이지**로 보여 주는 웹 화면입니다.
토스 미니앱(`toss-hotdeal-app/`)과는 별개로, **웹 전용 UI**를 따로 만듭니다.

- 공개 주소: https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/
- 데이터 현황: https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/status.html

## 구조

| 파일 | 내용 |
| --- | --- |
| `src/shell.html` | 페이지 뼈대(헤더·검색 알약·카테고리 바·그리드·푸터) |
| `src/app.css` | 에어비앤비 스타일 디자인 토큰과 반응형 규칙 |
| `src/app.js` | 데이터 정규화·필터·정렬·찜(localStorage)·가격/통화 표시 |
| `build.py` | 위 셋 + JSON 데이터를 **단일 `dist/index.html`** 로 묶음 |
| `dist/` | 빌드 결과(로컬 미리보기용 JSON 사본 포함) |

상품 사진은 원 판매처·게시판 CDN 주소를 그대로 쓰고(아카라이브·딜바다는 `hotdeal-radar/img/`에 받아 둔 사본),
`<img referrerPolicy="no-referrer">` + `onerror` 폴백으로 리퍼러 차단이나 사라진 사진이면 카테고리 그래픽 카드로 바뀝니다.

## 빌드

```bash
python3 toss-hotdeal-app/tools/build_data.py        # 앱용 JSON 갱신(선택)
python3 hotdeal-web/build.py                        # dist/index.html 생성
python3 toss-hotdeal-app/tools/publish_pages.py --web hotdeal-web/dist --verify
```

`publish_pages.py`는 데이터 두 파일(hotdeals.json·events.json)과 **캐시 사진 폴더(`hotdeal-radar/img/`)** 를 함께 push하고,
`--web`을 줄 때만 `index.html`·`README.md`도 올립니다. 사진을 빼려면 `--no-images`.
(예전 화면 자산을 지우지 않도록 stage 경로를 명시합니다.)

## 화면

- **헤더**: 알약형 통합 검색바 — `핫딜 / 무료 경품` 탭 + 검색어 + 코랄 검색 버튼, 오른쪽은 데이터 현황 링크와 찜 토글.
- **카테고리 바**: 전체·식품·생수/음료·휴지/세제·생활·뷰티/패션·가전/디지털·앱/게임·해외직구·기타 (선택 시 검은 밑줄).
- **카드**: 4:3(모바일 16:10) 둥근 표지, 좌상단 `무료배송`/`HOT`/`NEW` 배지, 우상단 하트, 하단 출처 칩.
  사진이 있는 딜(네이버 베스트·컬리)은 실제 상품 사진, 나머지는 카테고리 색·이모지 그래픽 카드.
  사진이 깨지면 그래픽 카드로 자동 대체됩니다.
- **필터**: 쇼핑몰·출처·정렬(최신/인기/낮은 가격/댓글), 경품 탭에서는 응모 방법·출처·마감 임박.
- **찜**: 하트로 저장, `localStorage`에만 보관. 헤더 하트로 찜한 것만 보기.
- **가격 표시**: 원화는 그대로, 외화는 `$220 (약 29만원)`처럼 원문 통화 + 원화 참고값.
  환율은 빌드할 때 open.er-api.com에서 받아 `dist` 안에 날짜와 함께 박아 둡니다.

## 참고

- 데이터는 페이지가 켜질 때 `./hotdeals.json`·`./events.json`을 먼저 받아오고, 실패하면 빌드 시점에 박아 둔 사본을 씁니다.
- 사진 URL은 원 판매처(네이버 `shopping-phinf.pstatic.net`, 컬리 `product-image.kurly.com`)의 것이라 나중에 사라질 수 있습니다. 그때는 그래픽 카드로 대체됩니다.
