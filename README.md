# DuoLink Front

게임에서 같이 플레이할 파티원을 찾는 웹 서비스 DuoLink의 프론트엔드입니다.
모집자가 게임/모드/포지션/티어 조건을 정해 모집글을 올리면, 다른 유저가 신청하고 모집자가 수락하거나 거절해서 파티를 구성하는 구조입니다.

지금은 오버워치와 리그 오브 레전드를 지원하고 있습니다. 발로란트는 메뉴만 추가해 둔 상태이고, 배틀그라운드와 서든어택은 이후에 추가할 예정입니다.

## 기술 스택

- React 19
- Vite 8
- React Router
- CSS (CSS 변수로 다크 테마 구성)
- ESLint

## 시작하기

Node.js가 필요합니다. 명령어는 프로젝트 폴더 안에서 실행해야 합니다.

```bash
cd duolink_front
npm install
npm run dev
```

실행하면 터미널에 `http://localhost:5173` 주소가 나옵니다.

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 배포용 빌드 (`dist/`) |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run lint` | ESLint 검사 |

## 폴더 구조

파일 종류가 아니라 도메인(feature) 기준으로 폴더를 나눴습니다.

```
src/
├─ main.jsx
├─ app/                          라우트, 레이아웃
│  ├─ App.jsx                    라우트 정의
│  └─ layout/                    MainLayout, Header, Footer
├─ features/
│  ├─ game/                      게임
│  │  ├─ config/                 게임별 설정 (모드, 슬롯, 포지션, 티어, 포인트 컬러)
│  │  └─ hooks/useCurrentGame.js URL에서 현재 게임 조회
│  └─ post/                      모집글
│     ├─ pages/                  화면
│     ├─ hooks/                  조회, 상태 관리
│     ├─ api/                    데이터 요청
│     ├─ components/             모집글 전용 컴포넌트
│     │  └─ slot/                역할/포지션 아이콘, 슬롯 표시
│     ├─ constants/              필터 구조
│     └─ mocks/                  목업 데이터 (API 연동 후 삭제)
└─ shared/                       특정 도메인에 속하지 않는 공통 코드
   ├─ components/                Pagination 등 공통 UI
   └─ styles/                    global.css(색상 변수), common.css(버튼, 패널, 셀렉트)
```

백엔드 구조와 맞춰서 `pages`는 Controller, `hooks`는 Service, `api`는 Repository에 가깝게 역할을 나눴습니다.

몇 가지 규칙을 정해 두고 지키고 있습니다.

- 새 페이지는 해당 도메인 폴더 안에 만듭니다. (예: `features/post/pages/PostDetailPage`, `features/mypage/...`)
- `shared`에서는 `features`를 import하지 않습니다.
- 처음에는 도메인 안에 두고, 두 개 이상의 도메인에서 실제로 쓰게 되면 그때 `shared`로 옮깁니다.
- 페이지는 화면만 그리고, 데이터는 `hooks` → `api` 순서로 가져옵니다.
- 다른 폴더를 import할 때는 `@/`(`src/`) 별칭을 쓰고, 같은 도메인 안에서는 상대경로를 씁니다.

```js
import { getGame } from '@/features/game/config'   // 다른 도메인
import PostTable from '../components/PostTable'      // 같은 도메인
```

## 게임별 테마와 데이터

모든 게임이 같은 레이아웃을 쓰고, 게임에 따라 포인트 컬러와 데이터만 달라집니다.

게임 설정은 `src/features/game/config/<게임>.js`에 있습니다.

- `theme.accent`: 포인트 컬러 (오버워치는 주황, 롤은 금색)
- `modes`: 모드 목록과 모드별 슬롯 구성
- `positions`, `tiers`: 필터와 작성 폼에서 쓰는 옵션

컴포넌트에서는 색상 값을 직접 쓰지 않고 `var(--accent)`만 사용합니다. 현재 게임의 컬러는 `MainLayout`에서 CSS 변수로 넘겨줍니다.

새 게임을 추가할 때는 이렇게 하면 됩니다.

1. `src/features/game/config/`에 설정 파일 추가 (`overwatch.js` 참고)
2. `src/features/game/config/index.js`의 `GAMES` 배열에 등록
3. 새로운 포지션이 있으면 `src/features/post/components/slot/RoleIcon.jsx`에 아이콘 추가

티어와 포지션 아이콘은 저작권 문제 때문에 공식 이미지를 쓰지 않고, 형태와 색 구성만 참고해서 직접 만들었습니다.

## 라우트

| 경로 | 화면 | 상태 |
|---|---|---|
| `/` | 메인 (지금은 `/posts/ow`로 이동) | 예정 |
| `/posts/:game` | 모집글 목록 | 완료 |
| `/posts/:game/:id` | 모집글 상세 | 예정 |
| `/posts/:game/create` | 모집글 작성 | 예정 |
| `/posts/:game/:id/edit` | 모집글 수정 | 예정 |
| `/login`, `/register` | 로그인 / 회원가입 | 예정 |
| `/mypage` | 마이페이지 | 예정 |
| `/mypage/posts`, `/mypage/applications` | 내 모집글 / 내 신청 내역 | 예정 |
| `/chat`, `/chat/:roomId` | 채팅 | 예정 |

## API 연동

지금은 `src/features/post/mocks/posts.js`의 목업 데이터를 쓰고 있습니다.
백엔드와 연결할 때는 `src/features/post/api/postApi.js`의 함수 형태는 그대로 두고 안쪽만 HTTP 요청으로 바꿀 계획입니다. 이렇게 하면 페이지와 훅은 건드리지 않아도 됩니다.
