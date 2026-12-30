// 별파카 선생님의 수학세상 — 활동 데이터
//
// 새 활동을 추가하려면 아래 ACTIVITIES 목록에 항목 하나를 복사해 넣으면 됩니다.
// 분류별 개수 표시는 자동으로 계산되므로 따로 고칠 필요가 없습니다.
//
// 항목 형식:
//   {
//     category: "grade2",          // 아래 CATEGORIES의 id 중 하나
//     title: "활동 이름",           // 카드에 크게 보이는 제목
//     label: "교과 복습 · 웹앱",    // 제목 위에 작게 보이는 분류 표기
//     desc: "한 줄 소개",          // 제목 아래 소개글 (없으면 생략 가능)
//     url: "https://...",          // 새 탭으로 열리는 주소
//     icon: "⌂",                   // 왼쪽 배지에 들어갈 글자·기호 한 개
//     tile: "#e8eff8",             // 배지 배경색
//     ink: "#304c74",              // 배지 글자색
//   },
//
// 자주 쓰는 배지 색 조합:
//   파랑  tile "#e8eff8" / ink "#304c74"
//   노랑  tile "#f8e8c2" / ink "#6a5220"
//   초록  tile "#e2ece1" / ink "#405742"
//   살구  tile "#f7e4d9" / ink "#844c39"
//   보라  tile "#e8e3f2" / ink "#65537c"
//   청록  tile "#e0eaed" / ink "#365762"

window.CATEGORIES = [
  { id: "grade1", name: "중학교 1학년" },
  { id: "grade2", name: "중학교 2학년" },
  { id: "grade3", name: "중학교 3학년" },
  { id: "board", name: "보드게임" },
];

window.ACTIVITIES = [
  // 중학교 2학년
  {
    category: "grade2",
    title: "2학년 2학기 2회고사 복습 방탈출 게임",
    label: "교과 복습 · 웹앱",
    url: "https://escape-school.netlify.app/",
    icon: "⌂",
    tile: "#e8eff8",
    ink: "#304c74",
  },
  {
    category: "grade2",
    title: "도형의 닮음 크로스로 풀기",
    label: "도형의 닮음 · 수학 영상",
    url: "https://youtu.be/Bja3JXCWGfM",
    icon: "▷",
    tile: "#e8eff8",
    ink: "#304c74",
  },

  {
    category: "grade2",
    title: "쭈꾸미 게임",
    label: "확률의 성질 · 웹앱",
    url: "https://jju-game-w227.netlify.app/",
    icon: "🐙",
    tile: "#f7e4d9",
    ink: "#844c39",
  },
  {
    category: "grade2",
    title: "확률의 오류 연애 시뮬레이션 (미완성)",
    label: "확률의 오류 · 웹앱",
    url: "https://probability-error.netlify.app/",
    icon: "♥",
    tile: "#e8e3f2",
    ink: "#65537c",
  },
  {
    category: "grade2",
    title: "양자택일",
    label: "교실 체험 활동 · 웹앱",
    desc: "데블스 플랜 양자택일 교실 버전",
    url: "https://choice-between-two.web.app/",
    icon: "⚖",
    tile: "#e0eaed",
    ink: "#365762",
  },

  // 중학교 3학년
  {
    category: "grade3",
    title: "젝스님트-루트",
    label: "제곱근 · 웹앱",
    url: "https://sechsnimmt-root.web.app",
    icon: "√",
    tile: "#e2ece1",
    ink: "#405742",
  },
  {
    category: "grade3",
    title: "그라데이션 루트",
    label: "실수의 대소 · 웹앱",
    url: "games/gradient-root.html",
    icon: "◑",
    tile: "#e8e3f2",
    ink: "#65537c",
  },
  {
    category: "grade3",
    title: "루트 공방",
    label: "근호 계산 · 웹앱",
    desc: "재료 모아 장비 만드는 근호 정리·곱셈 훈련",
    url: "games/root-workshop.html",
    icon: "⚒",
    tile: "#f8e8c2",
    ink: "#6a5220",
  },
  {
    category: "grade3",
    title: "루트 몬스터",
    label: "루트 사칙연산 · 웹앱",
    desc: "루트 사칙연산 계산 프로그램",
    url: "https://root-monster.web.app/",
    icon: "👾",
    tile: "#f7e4d9",
    ink: "#844c39",
  },

  // 보드게임
  {
    category: "board",
    title: "플립7",
    label: "보드게임 · 웹앱",
    desc: "오늘의 행운 측정기",
    url: "https://flip7-ceb52.web.app",
    icon: "7",
    tile: "#f8e8c2",
    ink: "#6a5220",
  },
  {
    category: "board",
    title: "구룡투",
    label: "보드게임 · 웹앱",
    desc: "2인 숫자 대결",
    url: "https://guryongtu.web.app/",
    icon: "九",
    tile: "#e2ece1",
    ink: "#405742",
  },
  {
    category: "board",
    title: "노땡스",
    label: "보드게임 · 웹앱",
    desc: "벌점 경매 게임",
    url: "https://nothx-e73f1.web.app/",
    icon: "−",
    tile: "#f7e4d9",
    ink: "#844c39",
  },
  {
    category: "board",
    title: "젝스님트",
    label: "보드게임 · 웹앱",
    desc: "벌점 눈치 게임",
    url: "https://sechsnimmt-c17c5.web.app",
    icon: "6",
    tile: "#e8e3f2",
    ink: "#65537c",
  },
  {
    category: "board",
    title: "스컬킹",
    label: "보드게임 · 웹앱",
    desc: "승리 예측 트릭테이킹 게임",
    url: "https://skullking-8df70.web.app",
    icon: "♛",
    tile: "#e0eaed",
    ink: "#365762",
  },
  {
    category: "board",
    title: "서커스타",
    label: "보드게임 · 웹앱",
    desc: "심리 셋 컬렉션 게임",
    url: "https://circustar.web.app",
    icon: "★",
    tile: "#f8e8c2",
    ink: "#6a5220",
  },
  {
    category: "board",
    title: "야채주식",
    label: "보드게임 · 웹앱",
    desc: "카드 주식 투자 게임",
    url: "https://veggie-8aa2b.web.app",
    icon: "₩",
    tile: "#e2ece1",
    ink: "#405742",
  },
  {
    category: "board",
    title: "샤크",
    label: "보드게임 · 웹앱",
    desc: "주사위 주식 투자 게임",
    url: "https://shark-86e4b.web.app",
    icon: "≈",
    tile: "#e0eaed",
    ink: "#365762",
  },
  {
    category: "board",
    title: "라스베가스",
    label: "보드게임 · 웹앱",
    desc: "주사위 눈치 게임",
    url: "https://lasvegas-422cb.web.app",
    icon: "⚄",
    tile: "#e8eff8",
    ink: "#304c74",
  },
  {
    category: "board",
    title: "마라케시",
    label: "보드게임 · 웹앱",
    desc: "땅따먹기 게임",
    url: "https://marrakech-a56ad.web.app",
    icon: "▦",
    tile: "#f7e4d9",
    ink: "#844c39",
  },
  {
    category: "board",
    title: "핏츠",
    label: "보드게임 · 웹앱",
    desc: "테트리스 타일 놓기 게임",
    url: "https://fitz-5b27d.web.app",
    icon: "▤",
    tile: "#e8e3f2",
    ink: "#65537c",
  },
  {
    category: "board",
    title: "트레킹12",
    label: "보드게임 · 웹앱",
    desc: "등산 주사위 게임",
    url: "https://trekking12-9b6a2.web.app",
    icon: "12",
    tile: "#f8e8c2",
    ink: "#6a5220",
  },
  {
    category: "board",
    title: "마이시티",
    label: "보드게임 · 웹앱",
    desc: "타일 놓기 게임",
    url: "https://mycity-b0d46.web.app/",
    icon: "▩",
    tile: "#e8eff8",
    ink: "#304c74",
  },
];
