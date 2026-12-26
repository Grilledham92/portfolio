// 최종 확인한 URL만 입력하세요. video/highlight는 MP4 또는 WebM 파일 경로입니다.
// 사용자 확인 전인 값(추천안). 바꾸려면 아래 세 줄만 고친다.
const cbGenre = "2D 채굴 액션 · 반복 성장형"; // 장르 표기
const cbArtAI = "ChatGPT · Codex"; // 그림을 만든 AI
const cbDays = "7일"; // 제작 기간
const portfolio = {
  name: "Cho Hyunwuk", profile: { photo: "profile-photo.png", education: "한세대학교 사회복지학과 학사", favoriteGenre: "서브컬처 수집형 모바일", tools: [{ name: "Unity", icon: "tool-unity.svg" }, { name: "ChatGPT", icon: "tool-chatgpt.svg" }, { name: "Claude Code", icon: "tool-claude.svg" }, { name: "Codex", symbol: ">_" }, { name: "Orca", symbol: "◎" }, { name: "GitHub", icon: "tool-github.svg" }, { name: "Blender", icon: "tool-blender.svg" }, { name: "OpenGameArt.org", symbol: "♪" }], extra: "국가장학금 2유형 수혜 (2017, 2019)" }, intro: "게임의 재미를\n구조와 수치로 풀어냅니다.", // 사용자가 쓴 소개 문장
  poster: "", video: "", videoPage: "", highlight: "",
  game: { url: "", allowed: false, verifiedWithoutLogin: false },
  // 직접 만든 게임: playUrl에 공개 주소(https)를 넣으면 '플레이하기' 버튼이 생깁니다.
  madeGame: { playUrl: "play/",
    genre: cbGenre,
    summary: "행성을 파서 모은 자원으로 차량을 키워, 중심의 핵까지 뚫고 부수는 게임입니다.",
    info: ["Unity 6", "C#", "웹과 Windows", "한국어/영어", "제작 " + cbDays + "(2026-12-20 ~ 12-26)", "도구: Claude Code · Codex · ChatGPT · Orca · GitHub"],
    method: "기획과 판단은 직접 하고, 구현 · 그림 · 검수는 서로 다른 AI에 나눠 맡겼습니다.",
    loop: ["출격", "채굴", "레벨 업 카드", "핵 파괴 또는 탈출", "결과", "강화"],
    loopText: "땅을 파면 자원과 경험치가 쌓이고, 레벨이 오를 때마다 카드 석 장 중 하나를 고릅니다. 핵을 부수면 행성이 터지며 보상을 받고, 차량 체력이 바닥나면 탈출합니다. 모은 자원으로 차량을 강화해 다시 출격합니다.",
    rolesTitle: "맡은 일", rolesSub: "내가 한 일과 AI에 맡긴 일",
    roles: [
      { title: "기획과 판단", who: "본인", mine: true, text: "가져올 재미와 참고작에서 고칠 점을 먼저 정했습니다. 회차마다 직접 플레이하고 피드백을 주었고, 규칙과 이름, 화면 구성은 AI가 낸 보기 가운데 골라 결정했습니다." },
      { title: "구현", who: "Claude Code", text: "Unity(C#) 구현과 웹 · Windows 빌드, 회차별 개발 일지 작성을 맡겼습니다. 일이 겹치지 않을 때는 작업자를 둘로 나눠 서로 다른 파일을 동시에 고치게 했습니다." },
      { title: "그림", who: cbArtAI + " (그림 생성)", text: "차량, 행성, 부품, 자원 등 46장을 맡겼습니다. 크기와 투명 배경, 파일 이름을 글로 정해 주고, 화풍 시안을 먼저 받아 고른 뒤 나머지를 만들게 했습니다." },
      { title: "독립 검수", who: "Codex (읽기 전용)", text: "만든 AI와 검수하는 AI를 다르게 두었습니다. 검수자는 코드를 읽기만 하고 실제 문제만 심각한 순서로 보고하며, 고친 뒤에는 같은 검수자가 다시 봅니다." },
      { title: "진행 관리", who: "Claude (총괄) · Orca", text: "일을 나누고 결과를 합치는 총괄을 따로 두었습니다. 내가 정해야 할 것은 작업보드의 표에 추천과 선택지를 붙여 모으게 하고, 번호로 답했습니다." }
    ],
    stats: [cbDays, "피드백 25회차", "커밋 96개", "그림 46장"],
    rules: ["만든 AI와 검수하는 AI를 다르게 둔다.", "두 작업자가 같은 파일을 고치지 않는다.", "정해지지 않은 것은 지어내지 않고 \"미정\"으로 적어 묻는다.", "보고는 결과 / 증거 / 직접 확인하지 못한 것으로 쓴다."],
    trialsTitle: "시행착오", trialsSub: "문제 → 푼 방법 → 전후",
    trials: [
      { title: "강화 화면을 세 번 고치다",
        problem: "강화 화면이 목록이라 무엇을 올릴 수 있는지, 필요한 자원을 어디서 캐는지 알기 어려웠습니다.",
        solution: "시안을 볼 때마다 고칠 곳을 짚었습니다: 트리 모양으로, 창은 덧대서 → 탭은 위에 두고 아래로 이어지게 → 흐린 칸 없이 전체를 보이고, 누르면 필요한 자원과 캐는 곳을 표시.",
        result: "공격 · 방어 · 특수 탭의 한 화면에서 전체 기술이 보이고, 칸을 누르면 수치의 변화와 자원, 캐는 곳이 한 창에 나옵니다.",
        shots: [{ image: "corebreaker/trial1-before.png", label: "전" }, { image: "corebreaker/trial1-after.png", label: "후" }, { image: "corebreaker/trial1-after-popup.png", label: "후 · 칸을 누른 창" }] },
      { title: "검수 AI가 찾은 버그를 재현해 고치다",
        problem: "설정 창이 떠 있어도 뒤에 깔린 칸이 눌렸습니다. 직접 플레이로는 놓친 문제입니다.",
        solution: "구현을 맡지 않은 AI(Codex)에게 코드를 읽기만 하는 검수를 맡겼고, 지적을 웹 빌드에서 재현한 뒤 고치게 했습니다.",
        result: "덧댄 창이 떠 있는 동안 뒤 화면이 눌리지 않습니다. 마우스로, 키보드로 다시 눌러 확인했습니다.",
        shots: [{ image: "corebreaker/trial2-before.png", label: "전" }, { image: "corebreaker/trial2-after.png", label: "후" }] },
      { title: "탈출 연출의 앞뒤를 맞추다",
        problem: "차량이 멈춘 뒤 탈출하는 빛 덩어리가 땅을 뚫고 지나갔고, 차체는 그냥 사라졌습니다.",
        solution: "\"파 놓은 굴을 따라 나가야 한다\", \"조종칸이 나가면 차체만 남아야 한다\"고 짚었습니다. AI가 빈 칸만 밟는 가장 짧은 길을 찾게 고쳤고, 그림 담당 AI에게 조종칸 캡슐과 빈 차체 그림을 따로 받았습니다.",
        result: "캡슐이 굴을 따라 행성 밖으로 나가고, 빈 차체가 그 자리에 남습니다.",
        // 땅을 뚫고 나가는 순간의 갈무리는 없어 '전' 그림은 싣지 않는다.
        shots: [{ image: "corebreaker/trial3-after.png", label: "후" }] }
    ],
    features: [
    { image: "corebreaker/feat-dig.gif", title: "채굴", text: "드릴이 땅에 닿으면 저절로 팝니다. 부서지면 앞으로 밀려 나가고, 막히면 튕겨 나옵니다." },
    { image: "corebreaker/feat-levelup.gif", title: "레벨 업 카드", text: "레벨이 오를 때마다 카드 석 장 중 하나를 고릅니다. 카드는 13종, 등급은 네 단계입니다." },
    { image: "corebreaker/feat-overheat.gif", title: "차량이 멈추면: 탈출", text: "차량 체력이 0이 되면 과열로 멈춥니다. 자원을 챙겨 탈출해 결과를 보거나, 하루 한 번 그 자리에서 바로 재도전합니다." },
    { image: "corebreaker/feat-tech.gif", title: "강화", text: "공격 · 방어 · 특수로 나뉜 강화 화면에서 칸을 누르면, 얼마나 세지는지와 필요한 자원, 그 자원을 캐는 곳이 한 창에 나옵니다." },
    { image: "corebreaker/feat-storage.gif", title: "창고", text: "자원마다 캐는 곳이 적혀 있고, 차량을 누르면 그 차량만의 기능과 능력치가 펼쳐집니다." }
  ] },
  // slides의 첫 항목은 표지, 이후는 목차별 대표 이미지, pdf는 최종 PDF 경로입니다.
  documents: [
    {
      title: "승리의 여신: 니케", type: "추가 효과 변경 시스템 역기획",
      summary: "오버로드 장비의 효과 변경, 수치 재설정, 효과 잠금의 규칙과 흐름을 정리했습니다.",
      pdf: "nikke-overload.pdf", featuredSlides: [0, 2, 5],
      slides: [
        { title: "표지", cover: true, image: "nikke-p01.jpg" },
        { title: "개요", image: "nikke-p03.jpg" },
        { title: "규칙 ① 오버로드 장비와 효과", image: "nikke-p04.jpg" },
        { title: "흐름 · 효과 변경", image: "nikke-p08.jpg" },
        { title: "데이터 테이블 ① 테이블 관계", image: "nikke-p14.jpg" },
        { title: "데이터 테이블 ② RandomOptionTable 정의", image: "nikke-p15.jpg" },
        { title: "UI ① 효과 변경", image: "nikke-p17.jpg" },
        { title: "UI ⑥ 예외 처리", image: "nikke-p22.jpg" }
      ]
    },
    {
      title: "몬길: STAR DIVE", logo: "mongil-logo.png", logoCrop: "mongil", type: "업적 시스템 역기획",
      summary: "업적의 상태와 누적 진행값을 설계했습니다.",
      pdf: "mongil-achievements-v2.pdf", featuredSlides: [0, 2, 5],
      slides: [
        { title: "표지", cover: true, image: "mongil-v2-p01.jpg" },
        { title: "개요", image: "mongil-v2-p03.jpg", description: "기획 의도 및 기대 효과" },
        { title: "규칙 · 업적 보상 수령 흐름", image: "mongil-v2-p07.jpg", description: "입력 시 보상 수령 조건과 처리 순서를 흐름도로 정리" },
        { title: "데이터 테이블 · 테이블 관계", image: "mongil-v2-p09.jpg", description: "각 테이블의 연결 관계를 도식화" },
        { title: "데이터 테이블 · 테이블 정의", image: "mongil-v2-p10.jpg", description: "테이블 필드 및 필드별 저장값 정의" },
        { title: "UI · 업적 메인 화면", image: "mongil-v2-p14.jpg", description: "업적 UI의 구성 요소와 항목별 정보 정의" },
        { title: "UI · 연출", image: "mongil-v2-p21.jpg", description: "보상 팝업, 화면 전환, 달성 알림의 순서 및 시간 정리" }
      ]
    },
    {
      title: "림버스 컴퍼니", logo: "limbus-logo-clean.png", logoCrop: "limbus", type: "도감 시스템 창작",
      summary: "세계관 내 등장 적을 총 정리\n전작과의 연계 강화 및 관심 유도",
      pdf: "limbus-lcb-report-v2.pdf", featuredSlides: [0, 3, 5],
      slides: [
        { title: "표지", cover: true, image: "limbus-v2-p01.jpg" },
        { title: "기획 의도", image: "limbus-v2-p03.jpg", description: "전투 중 관찰한 몬스터 정보를 도감으로 수집·열람하는 구조 제안" },
        { title: "레퍼런스", image: "limbus-v2-p04.jpg", description: "몬스터 정보의 수집과 열람 방식에 대한 사례 비교" },
        { title: "시스템 정책 ② 정보 공개 조건", image: "limbus-v2-p06.jpg", description: "관찰 단계별 정보 공개 조건과 도감 표시 기준 정의" },
        { title: "시스템 흐름도 · 도감 진입과 목록 표시", image: "limbus-v2-p13.jpg", description: "도감 화면 진입과 열람 과정의 상태 분기 정리" },
        { title: "데이터 테이블 ① 테이블 관계", image: "limbus-v2-p16.jpg", description: "몬스터 도감에 필요한 데이터 테이블의 연결 관계 도식화" },
        { title: "UI 컴포넌트 ③ 요약", image: "limbus-v2-p22.jpg", description: "몬스터 상세 화면의 스테이터스·내성·스킬 요약 표시 기준 정의" }
      ]
    },
    {
      title: "던전앤파이터: 아라드 나침반", type: "콘텐츠 역기획 · 신규·복귀 이벤트",
      summary: "성향 진단, 미션, 출석 보상과 증표 상점을 규칙 · 흐름 · UI · 수치로 정리했습니다.",
      pdf: "arad-compass.pdf", featuredSlides: [0],
      slides: [
        { title: "표지", cover: true, image: "arad-page-1.png" }
      ],
      // '웹에서 보기'에 펼쳐지는 전체 장표 (PDF 2 ~ 28쪽)
      viewerSlides: [["목차", 2], ["개요 ① 시스템 소개", 3], ["개요 ① 시스템 소개", 4], ["개요 ① 시스템 소개", 5], ["개요 ② 기획 의도", 6], ["개요 ③ 기대 효과", 7],
        ["규칙 ① 구성 요소", 8], ["규칙 ② 참여 자격과 적용 범위", 9], ["규칙 ③ 성향 진단과 재진단", 10], ["규칙 ④ 성향별 과제 · 솔로형", 11], ["규칙 ⑤ 성향별 과제 · 파티형", 12],
        ["진행 흐름 ① UI 흐름도", 13], ["진행 흐름 ② 성향 진단", 14], ["진행 흐름 ③ 공용 미션 수령", 15],
        ["UI 와이어프레임 ① 메인 화면 · 공용 미션 탭", 16], ["UI 와이어프레임 ② 성향 미션 탭", 17], ["UI 와이어프레임 ③ 상점 탭", 18], ["UI 와이어프레임 ④ 성향 진단 화면", 19], ["UI 와이어프레임 ⑤ 팝업 · 안내 UI", 20], ["UI 와이어프레임 ⑥ 보상 수령 전후의 UI 상태", 21],
        ["보상과 수치 ① 출석 보상과 던전 플레이", 22], ["보상과 수치 ② 길잡이의 증표 교환과 구매 한도", 23], ["보상과 수치 ③ 길잡이의 증표 수급과 소모", 24],
        ["경험과 재미 ① 정체성 · 학습 · 탐색", 25], ["경험과 재미 ② 성취 · 성장 · 선택", 26], ["개선 제안 ① 진행 안내", 27], ["개선 제안 ② 성향 진단", 28]
      ].map(([title, n]) => ({ title, image: "arad-v" + String(n).padStart(2, "0") + ".jpg" })),
      // 문서의 네 갈래 소목차
      parts: [
        { title: "기획 의도", pages: "3 ~ 7",
          chapters: ["개요 ① 시스템 소개", "개요 ② 기획 의도", "개요 ③ 기대 효과"],
          slides: [{ title: "개요 ② 기획 의도", image: "arad-s06.png" }, { title: "개요 ③ 기대 효과", image: "arad-s07.png" }] },
        { title: "핵심 구조와 규칙", pages: "8 ~ 24",
          chapters: ["규칙 ① ~ ⑤", "진행 흐름 ① ~ ③", "UI 와이어프레임 ① ~ ⑥", "보상과 수치 ① ~ ③"],
          slides: [{ title: "규칙 ① 구성 요소", image: "arad-s08.png" }, { title: "진행 흐름 ② 성향 진단", image: "arad-s14.png" },
                   { title: "UI 와이어프레임 ① 메인 화면 · 공용 미션 탭", image: "arad-s16.png" }, { title: "보상과 수치 ① 출석 보상과 던전 플레이", image: "arad-s22.png" }] },
        { title: "경험과 재미", pages: "25 ~ 26",
          chapters: ["경험과 재미 ① 정체성 · 학습 · 탐색", "경험과 재미 ② 성취 · 성장 · 선택"],
          slides: [{ title: "경험과 재미 ① 정체성 · 학습 · 탐색", image: "arad-s25.png" }, { title: "경험과 재미 ② 성취 · 성장 · 선택", image: "arad-s26.png" }] },
        { title: "개선 제안", pages: "27 ~ 28",
          chapters: ["개선 제안 ① 진행 안내", "개선 제안 ② 성향 진단"],
          slides: [{ title: "개선 제안 ① 진행 안내", image: "arad-s27.png" }, { title: "개선 제안 ② 성향 진단", image: "arad-s28.png" }] }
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















