// 최종 확인한 URL만 입력하세요. video/highlight는 MP4 또는 WebM 파일 경로입니다.
const portfolio = {
  name: "Cho Hyunwuk", profile: { photo: "profile-photo.png", education: "한세대학교 사회복지학과 학사", favoriteGenre: "서브컬처 수집형 모바일", tools: [{ name: "Unity", icon: "tool-unity.svg" }, { name: "ChatGPT", icon: "tool-chatgpt.svg" }, { name: "Claude Code", icon: "tool-claude.svg" }, { name: "Codex", symbol: ">_" }, { name: "GitHub", icon: "tool-github.svg" }, { name: "Blender", icon: "tool-blender.svg" }, { name: "OpenGameArt.org", symbol: "♪" }], extra: "국가장학금 2유형 수혜 (2017, 2019)" }, intro: "게임의 재미를\n구조와 수치로 풀어냅니다.", // 사용자가 쓴 소개 문장
  poster: "", video: "", videoPage: "", highlight: "",
  game: { url: "", allowed: false, verifiedWithoutLogin: false },
  // 직접 만든 게임: playUrl에 공개 주소(https)를 넣으면 '플레이하기' 버튼이 생깁니다.
  madeGame: { playUrl: "play/", features: [
    { image: "corebreaker/feat-dig.gif", title: "채굴", text: "드릴이 땅에 닿으면 저절로 팝니다. 부서지면 앞으로 밀려 나가고, 막히면 튕겨 나옵니다." },
    { image: "corebreaker/feat-levelup.gif", title: "레벨 업 카드", text: "레벨이 오를 때마다 카드 석 장 중 하나를 고릅니다. 카드는 13종, 등급은 네 단계입니다." },
    { image: "corebreaker/feat-overheat.gif", title: "과열과 사출", text: "내구도가 0이 되면 과열됩니다. 모듈만 사출해 결과로 가거나, 하루 한 번 차량 전체를 사출해 같은 행성에서 바로 다시 시작합니다." },
    { image: "corebreaker/feat-tech.gif", title: "기술 강화", text: "공격 · 방어 · 특수로 나뉜 기술 판에서 칸을 누르면 수치의 변화와 필요한 자원이 한 창에 나옵니다." },
    { image: "corebreaker/feat-storage.gif", title: "창고", text: "자원마다 캐는 곳이 적혀 있고, 차량 줄을 펼치면 고유 기능과 능력치가 보입니다." }
  ] },
  // slides의 첫 항목은 표지, 이후는 목차별 대표 이미지, pdf는 최종 PDF 경로입니다.
  documents: [
    {
      title: "몬길: STAR DIVE", logo: "mongil-logo.png", logoCrop: "mongil", type: "업적 시스템 역기획",
      summary: "업적의 상태와 누적 진행값을 설계했습니다.",
      pdf: "mongil-achievements.pdf", featuredSlides: [0, 2, 5],
      slides: [
        { title: "표지", cover: true, image: "mongil-page-1.png" },
        { title: "개요", image: "mongil-page-3.png", description: "기획 의도 및 기대 효과" },
        { title: "규칙 · 업적 보상 수령 흐름", image: "mongil-page-7.png", description: "입력 시 보상 수령 조건과 처리 순서를 흐름도로 정리" },
        { title: "데이터 테이블 · 테이블 관계", image: "mongil-page-9.png", description: "각 테이블의 연결 관계를 도식화" },
        { title: "데이터 테이블 · 테이블 정의", image: "mongil-page-10.png", description: "테이블 필드 및 필드별 저장값 정의" },
        { title: "UI · 업적 메인 화면", image: "mongil-page-14.png", description: "업적 UI의 구성 요소와 항목별 정보 정의" },
        { title: "UI · 연출", image: "mongil-page-21.png", description: "보상 팝업, 화면 전환, 달성 알림의 순서 및 시간 정리" }
      ]
    },
    {
      title: "림버스 컴퍼니", logo: "limbus-logo-clean.png", logoCrop: "limbus", type: "도감 시스템 창작",
      summary: "세계관 내 등장 적을 총 정리\n전작과의 연계 강화 및 관심 유도",
      pdf: "limbus-lcb-report.pdf", featuredSlides: [0, 3, 5],
      slides: [
        { title: "표지", cover: true, image: "limbus-page-1.png" },
        { title: "기획 의도", image: "limbus-page-3.png", description: "전투 중 관찰한 몬스터 정보를 도감으로 수집·열람하는 구조 제안" },
        { title: "레퍼런스", image: "limbus-page-4.png", description: "몬스터 정보의 수집과 열람 방식에 대한 사례 비교" },
        { title: "시스템 정책", image: "limbus-page-7.png", description: "관찰 단계별 정보 공개 조건과 도감 표시 기준 정의" },
        { title: "시스템 흐름도", image: "limbus-page-8.png", description: "도감 화면 진입과 열람 과정의 상태 분기 정리" },
        { title: "데이터 테이블", image: "limbus-page-12.png", description: "몬스터 도감에 필요한 데이터 테이블의 연결 관계 도식화" },
        { title: "UI 컴포넌트 설명", image: "limbus-page-20.png", description: "몬스터 상세 화면의 스테이터스·내성·스킬 요약 표시 기준 정의" }
      ]
    }
  ],
  // 플레이한 게임 카드를 누르면 열리는 기록 사진
  gameGalleries: {
    dnf: [
      { image: "game-dnf-proof-1.jpg", title: "2019.03.10 프레이-이시스 첫 처치" },
      { image: "game-dnf-proof-2.jpg", title: "2019.04.13 흑천의 주인 - 도 획득과 8재련" },
      { image: "game-dnf-proof-3.jpg", title: "2019.08.17 마지막 권능 장비 흑조 획득" }
    ],
    limbus: [
      { image: "game-limbus-proof-1.jpg", title: "이름과 거미의 거울" },
      { image: "game-limbus-proof-2.jpg", title: "영생의 거울" },
      { image: "game-limbus-proof-3.jpg", title: "꿈결의 거울" }
    ],
    pokemon: [
      { image: "game-pogo-proof-1.jpg", title: "트레이너 프로필과 시작 날짜" },
      { image: "game-pogo-proof-2.jpg", title: "레거시 43 배지" },
      { image: "game-pogo-proof-3.jpg", title: "타입별 메달" },
      { image: "game-pogo-proof-4.jpg", title: "일반 메달" }
    ],
    mortal: [
      { image: "game-mortal-proof-1.jpg", title: "상성 이인조 엔딩" },
      { image: "game-mortal-proof-2.jpg", title: "풍운사 기록 첫 번째 화면" },
      { image: "game-mortal-proof-3.jpg", title: "풍운사 기록 두 번째 화면" }
    ]
  },
  contact: { email: "gusdnr2012@gmail.com" }
};















