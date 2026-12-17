# 홈페이지 업데이트 체크리스트

`data/site-data.js` 한 곳을 수정한 뒤, 아래 항목을 따라 **Eng/Kor**·**모든 페이지**가 맞는지 확인합니다. 상세 규칙은 [UPDATING.md](../UPDATING.md)를 참고하세요.

공통으로 **항상** 갱신:

| 필드 | 위치 |
| --- | --- |
| `lastUpdated` | `data/site-data.js` 상단 |
| `copyrightYear` | `data/site-data.js` 상단 |
| 푸터 정적 fallback | `index.html`, `about/`, `news/`, `publications/`, `conference/`, `others/` 의 `#current-year`, `#last-updated` (JS 없을 때 표시; `site-data`와 동일 문자열) |

---

## 1. 논문 게재 (Published)

| 단계 | Eng | Kor | 데이터/파일 |
| --- | --- | --- | --- |
| 논문 목록 | Publications 페이지·홈 Publications 탭 | 동일 (본문 영어) | `publications.international` 또는 `publications.domestic` |
| Biography | Publications와 동일 목록·IF/JCR | 동일 | **자동 생성** (`js/site-render.js`) — 별도 `cvPublications` 없음 |
| 소식 | News 페이지·홈 News 탭 | `contentKo` | `news[]` 항목 추가 |
| 썸네일 | 카드 왼쪽 | — | `news/` 아래 PNG/JPG, 권장 **800×1067** (첫 페이지 스크린샷) |
| News 이미지 | 본문 카드 | — | `image: "news/..."` (동일 규칙) |
| IF/JCR | 국제저널 카드·Biography | — | `metricsHtml`: `IF x.x (연도)` · `JCR x.x%` (예: ISPRS **12.9 (2025)**, **3.0%**; RSE **11.4 (2025)**, **2.4%**) |
| DOI | 링크·`venueHtml` | — | `doi`, 필요 시 `[Dataset]` 링크 |

**검증:** `npm run validate` → Biography에 Publications의 모든 `id`가 반영되는지 확인.

---

## 2. 논문 제출 / Under review

| 단계 | Eng | Kor | 데이터/파일 |
| --- | --- | --- | --- |
| In progress 목록 | Publications 상단 | 동일 | `publications.inProgress[]` — `html`에 `status-under-review` + **Under review** |
| Biography | **표시 안 함** (Under review는 Publications 페이지 In progress 섹션에만) | 동일 | `npm run validate`가 Biography에 `inProgress`가 렌더되면 실패 |

현재 Under review 예: TGRS landslide, RSE ADAPT-TL(전지구-지역 전이), Science Advances ENSO.

---

## 3. Revision accepted → 게재로 전환

1. 해당 항목을 `publications.inProgress`에서 **삭제**.
2. `publications.international` 또는 `domestic`에 **추가** (`id`, `image`, `metricsHtml`, `doi` 등).
3. `news[]`에 게재 소식 추가(선택).
4. `lastUpdated` / 푸터 fallback 갱신.

---

## 4. 학회 참석 (Conference)

| 단계 | Eng | Kor | 데이터/파일 |
| --- | --- | --- | --- |
| Conference 페이지 | 국제·국내 목록, **전체 날짜** (`Oct 13, 2026`) | `textKo` | `conferences.international` / `conferences.domestic` |
| Biography | 학회명·배지 동일, 왼쪽 열은 **연도만** (`2026`) — Publications·Awards와 동일 | `textKo` | **자동** (`#about-conferences`, `date`에서 연도 추출) |
| 국제 Oral/Poster | 배지 | — | `presentationType`: `Oral` 또는 `Poster` (미정이면 `null`) |
| 홈 Conference 탭 | Conference 페이지와 동일 **전체 날짜** | — | `data-site-render="conferences"` |
| News | 참석/발표 소식 | `contentKo` | `news[]` |
| 사진 | News 카드 | — | `news/` 또는 `news-photos/` → `import-news-photos.py` |

**규칙:** 실제 참석(또는 확정된 일정) 후에만 추가.

### 학회 목록 문구 형식 (`textEn` / `textKo`)

Conference·홈 Conference 탭은 **한 줄 = `date` 전체 + 공식 학회명**만 표시합니다. Biography 학회 섹션은 **연도 + 학회명**만 표시합니다(Eng/Kor 모두 연도는 `2026` 형식, 월·일 없음).

#### 국제 (`conferences.international`)

- **`textEn`과 `textKo`는 동일한 영어 문자열** (국제 학회는 KO 모드에서도 영문 명칭).
- 형식: **`YYYY <공식 전체명> (<약어>)`** — **연도를 맨 앞**, 서수(18th, 5th, 25th 등) **금지**.
- 약어 괄호는 IGARSS·ACM·AOGS·ISRS처럼 **널리 쓰이는 경우만**. 괄호 안에 **연도 넣지 않음** (`ACM2026` ✗).
- 이름에 이미 **AGU / AOGEO / KSCC**가 들어가면 **`(AGU)` 등 중복 접미사 금지**.

| 허용 예 | 금지 |
| --- | --- |
| `2026 AOGEO Symposium` | `18th AOGEO Symposium`, `AOGEO Symposium 2026` |
| `2026 AGU Annual Meeting` | `AGU Annual Meeting 2026`, `25th … Fall Meeting` |
| `2026 Asian Conference on Meteorology (ACM)` | `5th Asian … (ACM2026)` |
| `2024 Asia Oceania Geosciences Society Annual Meeting (AOGS)` | 장소·발표 제목·개최 기간 괄호 |

#### 국내 (`conferences.domestic`)

- **국문 `textKo`:** `YYYY년 <학회명> <춘계/추계>학술대회` — `제69회` 등 **회차 서수 금지**, `(사)` 접두 **지양**.
- **영문 `textEn`:** `YYYY <Society …> <Spring/Fall> Conference` — **Autumn → Fall** 통일. 수상 표시 `🏆`는 기존처럼 유지 가능.
- 예외: `2021년 한국측량학회 학술대회`처럼 춘·추계가 없는 항목은 그대로.

#### News (`news[]`) — 학회·수상 소식

- **학회 발표** 첫 **볼드** 제목:
  - EN: `Poster presentation at <학회목록과 동일한 이름>` / `Oral presentation at …` (참석만: `Attendance at …`)
  - KO: `<학회목록과 동일한 이름> 포스터 발표` / `… 구두 발표` (참석: `… 참석`)
- **수상** 첫 **볼드** 제목:
  - KO: `<상 이름> 수상 — <행사명>` (예: `국립환경과학원장상 수상 — 2026 대기환경 연구 공모전`)
  - EN: `<Award> — <event>` (예: `NIER President's Award — 2026 Atmospheric Environment Research Contest`)

발표 제목·장소·사진·세션 상세는 **볼드 제목 뒤 본문**에만 작성합니다.

`npm run validate`가 위 규칙(국제 연도 선행·서수 금지·국제 EN=KO, 국내 Autumn/`제N회`/`(사)` 등)과 학회명에 따옴표·장소·발표 제목 흔적이 있으면 실패합니다.

---

## 5. 수상 (Award)

| 단계 | Eng | Kor | 데이터/파일 |
| --- | --- | --- | --- |
| Biography | Awards 섹션 | `textKo` | `about.awards[]` |
| News | 소식 | `contentKo` | `news[]` + `image` (예: `news/molit2026_award.jpg`) |

---

## 6. 장학·연구비 (Grant)

| 단계 | Eng | Kor | 데이터/파일 |
| --- | --- | --- | --- |
| Biography | Grants | `textKo`, `detailKo` | `about.grants[]` |

---

## 7. 신분·소속·프로필 문구

| 단계 | Eng | Kor | 위치 |
| --- | --- | --- | --- |
| 홈 프로필 | 학위·소속 | `script.js` → `translations.ko.home` | `index.html` `data-i18n` |
| Biography 상단 | Status·Major·Department | `translations.ko.about` | `about/index.html` `data-i18n` |

---

## 8. 캠퍼스/언론 링크 (External news)

| 단계 | 위치 |
| --- | --- |
| 사이드바·외부 소식 | `external-news-data.js` (기존 구조) |
| 본인 작성 News | `news[]` (캠퍼스 보도 요약 시) |

---

## 9. 최종 검증 (매 배포 전)

```bash
npm run validate
```

헤드리스 렌더 (1280px 데스크톱, 레이아웃·404 확인):

```bash
npx playwright install chromium
node scripts/screenshot-pages.mjs
```

확인 페이지: `/`, `/about/`, `/news/`, `/publications/`, `/conference/`, `/others/` — Eng/Kor 전환 후 Biography·푸터·Conference 배지.

`main` 브랜치 스크린샷과 diff가 필요하면 `docs/screenshots/`를 비교합니다.

---

## 현재 보류·미정 (사용자 확인 대기)

| 항목 | 상태 |
| --- | --- |
| 2026.06 한국기후변화학회 | 발표 **제목 미정** (참석 News·Conference 항목만 존재) |
| 2026.06 한국대기환경학회 | 발표 **제목 미정** (데이터에 아직 없음 — 추가 시 Conference·News·Biography 동시 반영) |
| UNIST 등 캠퍼스 뉴스 URL | `external-news-data.js` 링크 **사용자 제공 대기** |

---

## IF/JCR 표기 규칙 요약

- 국제 저널: Publications `metricsHtml` + Biography 자동 `(Impact Factor: …, JCR: …)` 변환.
- 연도가 있는 IF는 괄호에 표기: **12.9 (2025)**, **11.4 (2025)**.
- 국내 학술지: IF/JCR 생략.

---

## 홈 화면 (index.html, 3b6 디자인)

홈은 `js/home.js`가 `data/site-data.js`에서 자동으로 그립니다. 별도 수정 불필요한 항목:

| 영역 | 데이터 |
| --- | --- |
| Hero overline·bio·학력 | `profile.overline`, `profile.bio`, `profile.education` |
| 통계 4개 | 자동 계산: 논문 수(international+domestic), Q1(international 중 `metricsHtml`의 JCR ≤ 25%), 학회 수, `about.awards` 수 |
| News 3개 | `news[]` 최신 3개 (날짜순 자동) |
| External News | `external-news-data.js` |
| Selected Publications | `publications.international` 앞 3개 |
| Conferences | 국제/국내 최신 4개씩, 국제는 `presentationType` 표시 |
| Awards | `about.awards` 앞 4개, Grants는 `about.grants` |

**주의:** 새 국제 논문에는 `metricsHtml`에 `JCR x.x%`를 넣어야 Q1 통계가 맞습니다. 학력이 바뀌면 `profile.education`과 Biography 페이지(about/index.html) 둘 다 수정.

## 디자인 시스템 (v4)

- 홈 `css/home.css`, 서브페이지 `css/pages.css` (body `.page-v4`), 공통 토큰은 `css/pages.css`의 `:root` / `html[data-theme='dark']`.
- 다크 모드: `localStorage['site-theme']`, 각 페이지 `<head>` 인라인 스크립트로 깜빡임 없이 적용.
- 홈 한국어: `profile.overlineKo`, `profile.bioKo` (초안, 세정님 확인 필요), `profile.education[].*Ko`. 수상·학회·소식은 `textKo`/`contentKo` 사용.
- Conference 페이지 연도 그룹은 `js/pages.js`가 자동 생성 (날짜순 정렬).
