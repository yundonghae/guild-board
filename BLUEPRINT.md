# 🗡️ 모험가 길드 퀘스트 보드 - 프로젝트 청사진

## 📁 폴더 구조 (완전 코로케이션)

```
guild-board/
│
├── index.html                        # 메인 (길드 홀 · 모험가)
├── index.css                         # 메인 페이지 스타일
└── index.js                          # 메인 페이지 로직
│
├── 🗡️ 모험가 - 퀘스트
│   └── menus/
│       ├── list.html                 # 퀘스트 게시판 (목록)
│       ├── list.css
│       ├── list.js
│       ├── detail.html               # 퀘스트 상세 (보상·난이도·마감)
│       ├── detail.css
│       └── detail.js
│
├── 🗡️ 모험가 - 모험가 카드(마이페이지)
│   └── my/
│       ├── index.html                # 내 프로필 · 등급 · 명성
│       ├── index.css
│       └── index.js
│
├── 🗡️ 모험가 - 원정 준비(담은 퀘스트)
│   └── basket/
│       ├── list.html                 # 수락 예정 퀘스트 목록
│       ├── list.css
│       └── list.js
│
├── 🗡️ 모험가 - 내 퀘스트(수행 내역)
│   └── orders/
│       ├── list.html                 # 수락/진행/완료 퀘스트 목록
│       ├── list.css
│       ├── list.js
│       ├── detail.html               # 수행 상세 (진행상황·보고)
│       ├── detail.css
│       └── detail.js
│
├── 🏰 길드마스터 (관리자)
│   └── admin/
│       ├── index.html                # 길드 대시보드
│       ├── index.css
│       ├── index.js
│       │
│       ├── menus/
│       │   ├── list.html             # 퀘스트 관리 목록
│       │   ├── list.css
│       │   ├── list.js
│       │   ├── detail.html           # 퀘스트 상세
│       │   ├── detail.css
│       │   ├── detail.js
│       │   ├── create.html           # 퀘스트 등록 (의뢰 발주)
│       │   ├── create.css
│       │   ├── create.js
│       │   ├── edit.html             # 퀘스트 수정
│       │   ├── edit.css
│       │   └── edit.js
│       │
│       └── orders/
│           ├── list.html             # 수행 현황 목록 (승인 대기 등)
│           ├── list.css
│           ├── list.js
│           ├── detail.html           # 완료 보고 심사 · 보상 지급
│           ├── detail.css
│           └── detail.js
│
├── 📦 공유 자원
│   ├── css/
│   │   └── variables.css             # CSS 변수 (전역)
│   └── js/
│       ├── data.js                   # 퀘스트/등급 데이터
│       └── utils.js                  # 공통 유틸리티 (담기, 상태, 포맷)
```

## 👥 역할별 기능

| 역할                    | 경로                                           | 주요 기능                                                    |
| ----------------------- | ---------------------------------------------- | ------------------------------------------------------------ |
| **모험가 (고객)**       | `/`, `/menus/`, `/my/`, `/basket/`, `/orders/` | 길드 홀, 퀘스트 조회, 모험가 카드, 원정 준비, 내 퀘스트 수행 |
| **길드마스터 (관리자)** | `/admin/`, `/admin/menus/`, `/admin/orders/`   | 대시보드, 퀘스트 CRUD, 완료 보고 심사·보상 지급              |

## 🔄 퀘스트 상태 흐름 (카페 `주문` 대체)

```
[모집중] ──수락──▶ [수락중] ──착수──▶ [진행중] ──완료보고──▶ [승인대기] ──길드마스터 승인──▶ [완료 · 보상지급]
                                                              └──반려──▶ [진행중] (재도전)
```

- **난이도 등급**: `F · E · D · C · B · A · S` (S가 최고 난이도)
- **보상**: 골드 + 명성치(모험가 등급 상승에 반영)

## 🎨 디자인

- **테마**: 다크 + 달빛(Moonlight) — 미드나잇 네이비 배경에 은은한 별빛
- **포인트 컬러**: 앤티크 골드 / 앰버 (등급 뱃지·보상·강조)
- **서브 톤**: 양피지 크림 (퀘스트 카드 본문), 미스트 그레이
- **분위기**: 판타지 + 미스틱 + 미니멀 (과하지 않게)
- **카드 스타일**: Glass morphism + 얇은 골드 테두리, 난이도별 등급 뱃지 컬러
  - `F~E` 회색 · `D~C` 실버 · `B~A` 골드 · `S` 붉은 앰버 글로우
- **타이포**: 제목은 세리프(양피지 무드), 본문은 산세리프로 가독성 확보
- **디테일**: hover 시 카드 골드 라인 은은한 발광, 상태 태그는 색상 칩으로 구분
- **레이아웃**: 반응형 (모바일/데스크톱)

## 🎨 디자인 토큰 (예시 · `css/variables.css`)

```css
:root {
  /* 배경 */
  --bg-base: #0f1420; /* 미드나잇 네이비 */
  --bg-elevated: #1a2130; /* 카드/패널 */
  --bg-glass: rgba(26, 33, 48, 0.55);

  /* 포인트 */
  --gold: #d4af37; /* 앤티크 골드 */
  --amber: #f0a830;
  --amber-glow: #ff7b54; /* S등급 강조 */

  /* 텍스트 */
  --text-main: #ece6d8; /* 양피지 크림 */
  --text-sub: #9aa3b2; /* 미스트 그레이 */

  /* 상태 */
  --status-open: #6b7280; /* 모집중 */
  --status-active: #4a9eff; /* 진행중 */
  --status-review: #d4af37; /* 승인대기 */
  --status-done: #4ade80; /* 완료 */

  /* 형태 */
  --radius: 14px;
  --border-gold: 1px solid rgba(212, 175, 55, 0.35);
  --shadow-soft: 0 8px 32px rgba(0, 0, 0, 0.4);
}
```

## 📐 코로케이션 원칙

- **HTML과 동일한 디렉토리에 css, js 파일을 평탄하게 배치** (별도 하위 폴더 없음)
- **파일명은 HTML 파일명과 동일하게 매칭** (`index.html` → `index.css`, `index.js`)
- 전역 공통 자원만 `/css/`, `/js/` 폴더에 분리
- 역할별 독립 폴더로 관심사를 분리
- **폴더명은 카페 구조 그대로 유지** (`menus`·`basket`·`orders`) → 코드 1:1 재활용, 담기는 데이터와 상태값만 퀘스트 도메인으로 교체

---

## ✅ 구현 TODO

### 1단계: 공유 자원

- [x] `css/variables.css` — 전역 CSS 변수(다크·골드 토큰), 리셋
- [x] `js/data.js` — 퀘스트/등급 데이터
- [x] `js/utils.js` — 공통 유틸리티 (담기, 상태 전환, 포맷 등)

### 2단계: 길드마스터 - 퀘스트 관리 시스템

- [ ] `admin/menus/list.html` — 퀘스트 관리 목록
- [ ] `admin/menus/list.css`
- [ ] `admin/menus/list.js`
- [ ] `admin/menus/detail.html` — 퀘스트 상세
- [ ] `admin/menus/detail.css`
- [ ] `admin/menus/detail.js`
- [ ] `admin/menus/create.html` — 퀘스트 등록(의뢰 발주)
- [ ] `admin/menus/create.css`
- [ ] `admin/menus/create.js`
- [ ] `admin/menus/edit.html` — 퀘스트 수정
- [ ] `admin/menus/edit.css`
- [ ] `admin/menus/edit.js`

### 3단계: 모험가 - 퀘스트 조회 시스템

- [ ] `menus/list.html` — 퀘스트 게시판(목록)
- [ ] `menus/list.css`
- [ ] `menus/list.js`
- [ ] `menus/detail.html` — 퀘스트 상세(보상·난이도·마감)
- [ ] `menus/detail.css`
- [ ] `menus/detail.js`

### 4단계: 모험가 - 원정 준비(담은 퀘스트) 시스템

- [ ] `basket/list.html` — 수락 예정 퀘스트 목록
- [ ] `basket/list.css`
- [ ] `basket/list.js`

### 5단계: 모험가 - 내 퀘스트(수행 내역) 시스템

- [ ] `orders/list.html` — 내 퀘스트 목록(수락/진행/완료)
- [ ] `orders/list.css`
- [ ] `orders/list.js`
- [ ] `orders/detail.html` — 수행 상세(진행상황·완료 보고)
- [ ] `orders/detail.css`
- [ ] `orders/detail.js`

### 6단계: 모험가 - 메인 페이지(길드 홀)

- [ ] `index.html`
- [ ] `index.css`
- [ ] `index.js`

### 7단계: 모험가 - 모험가 카드(마이페이지)

- [ ] `my/index.html` — 프로필·등급·명성
- [ ] `my/index.css`
- [ ] `my/index.js`

### 8단계: 길드마스터 - 대시보드 & 수행 심사

- [ ] `admin/index.html` — 길드 대시보드
- [ ] `admin/index.css`
- [ ] `admin/index.js`
- [ ] `admin/orders/list.html` — 수행 현황 목록(승인 대기 등)
- [ ] `admin/orders/list.css`
- [ ] `admin/orders/list.js`
- [ ] `admin/orders/detail.html` — 완료 보고 심사·보상 지급
- [ ] `admin/orders/detail.css`
- [ ] `admin/orders/detail.js`
