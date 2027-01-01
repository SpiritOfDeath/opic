// ==========================================
// OPIc Green 통합 데이터 파일 (IM1~IM2 안정권 · 쉬운 발음)
// - 접속사(because / so / and / but / when)로 문장 연결 유지
// - 발음이 어려운 단어/문장만 짧고 쉬운 표현으로 교체
// - 쉬운 연음 한글 발음(/) 적용
// ==========================================

const QUESTIONS_5 = [
  {
    id: "Q01",
    bundle: "틀 1 · 묘사 만능",
    type: "자기소개 / 묘사",
    title: "1. 묘사 틀 (집)",
    situationKo: "자기소개, 집, 공원, 취미, 여행지 등을 설명해 달라고 할 때!",
    catchKeywords: ["yourself (자기소개)", "tell me about (묘사)", "look like (생김새)", "favorite (좋아하는)"],
    strategyTip: "💡 공원이 나오면 house→park, 여행은 Jeju Island로 단어만 바꿔 끼우세요.",
    qEn: "Tell me about yourself or your home. What does it look like?",
    qPron: "텔미 어바웃 유어셀프 / 오어 유어 홈. / 왓 더짓 룩라이크?",
    qKo: "본인이나 현재 사는 집에 대해 말해주세요. 어떻게 생겼나요?",
    sentences: [
      { role: "서론", en: "Well, let me tell you about my home in Incheon.", pron: "웰, / 렛미 텔유 어바웃 / 마이 홈 인 인천.", ko: "음, 인천에 있는 제 집에 대해 말씀드릴게요." },
      { role: "Where", en: "I live in a cozy house, and it has a small yard.", pron: "아이 리빈어 코지 하우스, / 앤 잇 해저 스몰 야드.", ko: "저는 아늑한 단독주택에 살고 있고, 작은 마당이 있습니다." },
      { role: "특징", en: "I really like it because it is very quiet and clean.", pron: "아이 리얼리 라이킷 / 비커즈 이리즈 베리 콰이엇 앤 클린.", ko: "매우 조용하고 깨끗해서 정말 좋아합니다." },
      { role: "There is", en: "In my living room, there is a big TV and a soft sofa.", pron: "인 마이 리빙룸, / 데어 리저 빅 티비 앤어 소프트 소파.", ko: "거실에는 큰 TV와 푹신한 소파가 있습니다." },
      { role: "활동", en: "So I sit on the sofa and watch Netflix after work.", pron: "쏘 아이 싯 온더 소파 / 앤 와치 넷플릭스 애프터 워크.", ko: "그래서 일 끝나고 소파에 앉아 넷플릭스를 봅니다." },
      { role: "결론", en: "For me, my house is the best place to rest.", pron: "포 미, / 마이 하우스 이즈더 베스트 플레이스 / 투 레스트.", ko: "저에게 우리 집은 쉬기에 가장 좋은 곳입니다." }
    ]
  },
  {
    id: "Q02",
    bundle: "틀 2 · 루틴 만능",
    type: "평일/주말 습관",
    title: "2. 루틴 틀 (습관)",
    situationKo: "집, 공원, 카페, 쇼핑에서 평일·주말에 주로 무엇을 하는지 물을 때!",
    catchKeywords: ["usually do (주로 하는 일)", "weekdays / weekends (평일/주말)", "before / after (전/후 습관)"],
    strategyTip: "💡 평일(busy/rest)과 주말(free time/park)을 but으로 이어 말하면 IM2에 유리합니다.",
    qEn: "What do you usually do on weekdays and on weekends?",
    qPron: "왓 두유 유주얼리 두 / 온 윅데이즈 앤 온 위켄즈?",
    qKo: "평일과 주말에 주로 무엇을 하시나요?",
    sentences: [
      { role: "서론", en: "My weekdays and weekends are not the same.", pron: "마이 윅데이즈 앤 위켄즈 / 아 낫 더 세임.", ko: "제 평일과 주말은 같지 않습니다." },
      { role: "평일", en: "On weekdays, I am very busy, so I usually rest at home.", pron: "온 윅데이즈, 아엠 베리 비지, / 쏘 아이 유주얼리 레스트 앳 홈.", ko: "평일에는 매우 바빠서 주로 집에서 쉽니다." },
      { role: "휴식", en: "I watch YouTube videos on my phone and listen to music.", pron: "아이 와치 유튜브 비디오즈 온 마이 폰 / 앤 리슨투 뮤직.", ko: "휴대폰으로 유튜브 영상을 보고 음악을 듣습니다." },
      { role: "주말", en: "But on weekends, I have free time, so I go to the park.", pron: "벗 온 위켄즈, 아이 해브 프리 타임, / 쏘 아이 고투더 파크.", ko: "하지만 주말에는 시간이 있어서 공원에 갑니다." },
      { role: "스마트폰", en: "Before I go out, I always check the weather on my phone.", pron: "비포 아이 고아웃, / 아이 올웨이즈 체크더 웨더 / 온 마이 폰.", ko: "나가기 전에 항상 휴대폰으로 날씨를 확인합니다." },
      { role: "결론", en: "So I feel good and happy every day.", pron: "쏘 아이 필 굿 / 앤 해피 에브리데이.", ko: "그래서 매일 기분이 좋고 행복합니다." }
    ]
  },
  {
    id: "Q03",
    bundle: "틀 3 · 과거 만능",
    type: "과거 경험 / 변화",
    title: "3. 과거 틀 (경험)",
    situationKo: "최근, 어릴 적, 기억에 남는 일, 예상치 못한 사건을 물을 때!",
    catchKeywords: ["memorable (기억에 남는)", "last time / recently (최근)", "past / problem (과거/사건)"],
    strategyTip: "💡 과거 동사(went / was / ate / took / talked)를 이어서 또박또박 말하세요.",
    qEn: "Tell me about a memorable experience you had recently.",
    qPron: "텔미 어바웃 어 메모러블 / 익스피리언스 유 해드 리슨틀리.",
    qKo: "최근에 겪었던 기억에 남는 경험을 말해주세요.",
    sentences: [
      { role: "서론", en: "I remember a great day from last month.", pron: "아이 리멤버 / 어 그레이트 데이 프롬 라스트 먼쓰.", ko: "지난달에 있었던 좋은 날이 기억납니다." },
      { role: "과거1", en: "I went to a big park in Incheon with my best friend.", pron: "아이 웬투어 빅 파크 인 인천 / 윗 마이 베스트 프렌드.", ko: "가장 친한 친구와 인천에 있는 큰 공원에 갔습니다." },
      { role: "과거2", en: "The weather was really sunny, so we walked for an hour.", pron: "더 웨더 워즈 리얼리 써니, / 쏘 위 워크드 포 언아워.", ko: "날씨가 정말 맑아서 1시간 동안 걸었습니다." },
      { role: "과거3", en: "After that, we sat on a bench and ate chicken and pizza.", pron: "애프터 댓, / 위 샛 온어 벤치 / 앤 에이트 치킨 앤 피자.", ko: "그 후 벤치에 앉아 치킨과 피자를 먹었습니다." },
      { role: "과거4", en: "We also took many pictures and talked for a long time.", pron: "위 올소 툭 매니 픽처스 / 앤 톡드 포 어 롱 타임.", ko: "사진도 많이 찍고 오랫동안 이야기를 나눴습니다." },
      { role: "결론", en: "Overall, it was so fun, and I want to go again soon.", pron: "오버롤, 잇 워즈 쏘 펀, / 앤 아이 원투 고 어게인 순.", ko: "전반적으로 정말 재미있었고 곧 다시 가고 싶습니다." }
    ]
  },
  {
    id: "Q04",
    bundle: "틀 4 · 질문 만능",
    type: "11번 / 15번 질문",
    title: "4. 질문 틀 (3개)",
    situationKo: "직원이나 에바(Eva)에게 질문 3~4개를 해보라고 할 때!",
    catchKeywords: ["ask three questions (질문 3개)", "ask me some questions (나에게 질문)", "store / theater / home (장소)"],
    strategyTip: "💡 질문 3개 뒤에 이유(because I want to visit soon) 한 마디 붙이면 훨씬 자연스럽습니다.",
    qEn: "Ask me three or four questions about this place.",
    qPron: "애스크미 쓰리 오어 포 퀘스천즈 / 어바웃 디스 플레이스.",
    qKo: "이곳에 대해 저에게 질문 3~4개를 해보세요.",
    sentences: [
      { role: "서론", en: "Hi there! I want to ask you three questions about this place.", pron: "하이 데어! / 아이 원투 애스크유 쓰리 퀘스천즈 / 어바웃 디스 플레이스.", ko: "안녕하세요! 이곳에 대해 질문 세 가지를 하고 싶습니다." },
      { role: "질문1", en: "First, what time do you open and close on weekends?", pron: "퍼스트, / 왓 타임 두유 오픈 앤 클로즈 / 온 위켄즈?", ko: "첫째, 주말에는 몇 시에 열고 닫나요?" },
      { role: "질문2", en: "Second, where is your store, and is it near the subway?", pron: "세컨드, / 웨어 리즈 유어 스토어, / 앤 이짓 니어더 서브웨이?", ko: "둘째, 가게가 어디에 있고 지하철역 근처인가요?" },
      { role: "질문3", en: "Third, how much is it, and can I get a discount?", pron: "써드, / 하우머치 이짓, / 앤 캔아이 겟어 디스카운트?", ko: "셋째, 얼마이고 할인을 받을 수 있나요?" },
      { role: "추가질문", en: "Also, do I need to book a table before I go?", pron: "올소, / 두아이 니드투 북어 테이블 / 비포 아이 고?", ko: "그리고 가기 전에 예약을 해야 하나요?" },
      { role: "결론", en: "I want to visit soon, so please tell me. Thanks a lot!", pron: "아이 원투 비짓 순, / 쏘 플리즈 텔미. / 땡스 어 랏!", ko: "곧 방문하고 싶으니 알려주세요. 정말 감사합니다!" }
    ]
  },
  {
    id: "Q05",
    bundle: "틀 5 · 취소 만능",
    type: "12번 문제 해결",
    title: "5. 취소 틀 (대안)",
    situationKo: "아파서 약속을 취소하거나, 주문·물건에 문제가 생겼을 때!",
    catchKeywords: ["problem (문제 발생)", "cannot go / cancel (취소)", "alternative / new plan (대안)"],
    strategyTip: "💡 사과 → 아픈 이유 → 대안 2개(다음 주 만나기 또는 티켓 사기) 순서로 말하세요.",
    qEn: "There is a problem. Explain it and suggest a new plan.",
    qPron: "데어 리저 프라블럼. / 익스플레인 잇 앤 서제스트 어 뉴 플랜.",
    qKo: "문제가 생겼습니다. 설명하고 새 계획을 제안하세요.",
    sentences: [
      { role: "사과", en: "Hi, I am really sorry to call you like this.", pron: "하이, / 아엠 리얼리 쏘리 투 콜유 / 라이크 디스.", ko: "안녕, 이렇게 전화해서 정말 미안해." },
      { role: "이유", en: "I got a bad cold, and I feel sick today.", pron: "아이 갓어 배드 콜드, / 앤 아이 필 식 투데이.", ko: "심한 감기에 걸려서 오늘 몸이 아파." },
      { role: "불가", en: "So I cannot go out and meet you today.", pron: "쏘 아이 캔낫 고아웃 / 앤 밋유 투데이.", ko: "그래서 오늘 밖에 나가서 너를 만날 수 없어." },
      { role: "대안1", en: "Can we meet next weekend when I feel better?", pron: "캔위 밋 넥스트 위켄드 / 웬 아이 필 베러?", ko: "내가 좀 나아지면 다음 주말에 만날 수 있을까?" },
      { role: "대안2", en: "Or I can buy the movie tickets next time.", pron: "오어 아이 캔 바이더 무비 티켓츠 / 넥스트 타임.", ko: "아니면 다음엔 내가 영화 티켓을 살게." },
      { role: "결론", en: "Please call me back later, and sorry again!", pron: "플리즈 콜미 백 레이터, / 앤 쏘리 어게인!", ko: "나중에 다시 전화해 줘, 다시 한번 미안해!" }
    ]
  }
];

const QUESTIONS_15 = [
  {
    id: "Q01",
    bundle: "오프닝 · 1번",
    type: "자기소개",
    title: "1번: 자기소개",
    situationKo: "본인에 대해 간단히 소개해 주세요!",
    catchKeywords: ["tell me about yourself (자기소개)"],
    strategyTip: "💡 인사 + 인천 단독주택 + 취미(영화·음악·공원)를 접속사로 이어 35초 정도 말하세요.",
    qEn: "Tell me something about yourself.",
    qPron: "텔미 썸씽 / 어바웃 유어셀프.",
    qKo: "본인에 대해 이야기해 주세요.",
    sentences: [
      { role: "인사", en: "Hello, Eva! It is nice to meet you today.", pron: "헬로, 에바! / 이리즈 나이스투 밋유 투데이.", ko: "안녕하세요, 에바! 오늘 만나서 반갑습니다." },
      { role: "Where", en: "I live in a cozy house in Incheon, and it is very quiet.", pron: "아이 리빈어 코지 하우스 인 인천, / 앤 이리즈 베리 콰이엇.", ko: "저는 인천의 아늑한 단독주택에 살고 있고, 매우 조용합니다." },
      { role: "What", en: "In my free time, I like watching movies and listening to music.", pron: "인 마이 프리 타임, / 아이 라이크 와칭 무비즈 앤 리스닝투 뮤직.", ko: "여가 시간에는 영화 보기와 음악 듣기를 좋아합니다." },
      { role: "When", en: "Also, on weekends, I often walk in the park near my house.", pron: "올소, 온 위켄즈, / 아이 오픈 워크 인더 파크 / 니어 마이 하우스.", ko: "또한 주말에는 집 근처 공원에서 자주 산책합니다." },
      { role: "이유", en: "I do this because it makes me happy.", pron: "아이 두 디스 비커즈 / 잇 메익스미 해피.", ko: "저를 행복하게 해주기 때문입니다." },
      { role: "결론", en: "I am ready to start the test now. Nice talking to you!", pron: "아엠 레디투 스타트더 테스트 나우. / 나이스 토킹투 유!", ko: "이제 시험을 시작할 준비가 되었습니다. 말씀 나눠서 좋습니다!" }
    ]
  },
  {
    id: "Q02",
    bundle: "콤보 1 (집)",
    type: "2번 · 묘사",
    title: "2번: 집 묘사",
    situationKo: "현재 어떤 집에 사나요? 집을 설명해 주세요!",
    catchKeywords: ["your home / house (집)", "look like (생김새)", "favorite room (좋아하는 방)"],
    strategyTip: "💡 질문 단어(home)를 첫 문장에 그대로 받아 답하고 because로 이유를 붙이세요.",
    qEn: "Tell me about your home. What does it look like?",
    qPron: "텔미 어바웃 유어 홈. / 왓 더짓 룩라이크?",
    qKo: "당신의 집에 대해 말해주세요. 어떻게 생겼나요?",
    sentences: [
      { role: "서론", en: "Well, let me tell you about my home in Incheon.", pron: "웰, / 렛미 텔유 어바웃 / 마이 홈 인 인천.", ko: "음, 인천에 있는 제 집에 대해 말씀드릴게요." },
      { role: "Where", en: "I live in a house, and it has a small yard outside.", pron: "아이 리빈어 하우스, / 앤 잇 해저 스몰 야드 아웃사이드.", ko: "저는 단독주택에 살고 있고, 바깥에 작은 마당이 있습니다." },
      { role: "특징", en: "It is not too big, but it is very clean and quiet.", pron: "이리즈 낫 투 빅, / 벗 이리즈 베리 클린 앤 콰이엇.", ko: "아주 크지는 않지만 매우 깨끗하고 조용합니다." },
      { role: "좋아하는 방", en: "My favorite room is the living room because it is bright.", pron: "마이 페이버릿 룸 이즈더 리빙룸 / 비커즈 이리즈 브라이트.", ko: "밝기 때문에 제가 가장 좋아하는 방은 거실입니다." },
      { role: "There is", en: "There is a big TV and a sofa, so I watch Netflix there.", pron: "데어 리저 빅 티비 앤어 소파, / 쏘 아이 와치 넷플릭스 데어.", ko: "큰 TV와 소파가 있어서 거기서 넷플릭스를 봅니다." },
      { role: "결론", en: "I really love my home because it is nice.", pron: "아이 리얼리 러브 마이 홈 / 비커즈 이리즈 나이스.", ko: "좋기 때문에 저는 우리 집을 정말 사랑합니다." }
    ]
  },
  {
    id: "Q03",
    bundle: "콤보 1 (집)",
    type: "3번 · 루틴",
    title: "3번: 집 루틴",
    situationKo: "집에서 평일과 주말에 주로 무엇을 하나요?",
    catchKeywords: ["usually do at home (집에서 하는 일)", "weekdays / weekends (평일/주말)"],
    strategyTip: "💡 평일 vs 주말을 so와 but으로 연결하면 한층 자연스러운 IM2 문장이 됩니다.",
    qEn: "What do you usually do at home?",
    qPron: "왓 두유 유주얼리 두 / 앳 홈?",
    qKo: "집에서 주로 무엇을 하시나요?",
    sentences: [
      { role: "서론", en: "What I do at home is simple.", pron: "왓 아이 두 앳 홈 / 이즈 심플.", ko: "제가 집에서 하는 일은 간단합니다." },
      { role: "평일", en: "On weekdays, I am busy, so I just rest.", pron: "온 윅데이즈, 아엠 비지, / 쏘 아이 저스트 레스트.", ko: "평일에는 바빠서 그냥 쉽니다." },
      { role: "활동1", en: "I lie on my sofa and watch YouTube on my phone.", pron: "아이 라이 온 마이 소파 / 앤 와치 유튜브 온 마이 폰.", ko: "소파에 누워 휴대폰으로 유튜브를 봅니다." },
      { role: "주말", en: "But on weekends, I have a lot of free time.", pron: "벗 온 위켄즈, / 아이 해버 랏 오브 프리 타임.", ko: "하지만 주말에는 자유 시간이 많습니다." },
      { role: "활동2", en: "So I cook simple food and watch a fun movie all day.", pron: "쏘 아이 쿡 심플 푸드 / 앤 와치 어 펀 무비 올 데이.", ko: "그래서 간단한 음식을 요리해 먹고 하루 종일 재밌는 영화를 봅니다." },
      { role: "결론", en: "Staying at home makes me feel really good.", pron: "스테잉 앳 홈 / 메익스미 필 리얼리 굿.", ko: "집에 머무르면 기분이 정말 좋아집니다." }
    ]
  },
  {
    id: "Q04",
    bundle: "콤보 1 (집)",
    type: "4번 · 과거/비교",
    title: "4번: 예전 집 vs 지금 집",
    situationKo: "예전에 살던 집과 지금 집은 어떻게 다른가요?",
    catchKeywords: ["past / child (과거/어릴 때)", "different / changed (변화/차이)"],
    strategyTip: "💡 과거 동사(lived / was / moved)와 현재(live / is)를 뚜렷하게 대비하세요.",
    qEn: "How is your home different from the past?",
    qPron: "하우 이즈 유어 홈 / 디퍼런트 프롬더 패스트?",
    qKo: "지금 집은 과거와 어떻게 다른가요?",
    sentences: [
      { role: "서론", en: "My home now is not the same as before.", pron: "마이 홈 나우 / 이즈 낫 더 세임 애즈 비포.", ko: "지금 집은 예전과 같지 않습니다." },
      { role: "과거1", en: "In the past, I lived in a small apartment with my family.", pron: "인더 패스트, / 아이 리브딘어 스몰 어파트먼트 / 윗 마이 패밀리.", ko: "과거에는 가족과 작은 아파트에 살았습니다." },
      { role: "과거2", en: "It was nice, but it was a bit noisy.", pron: "잇 워즈 나이스, / 벗 잇 워저 빗 노이지.", ko: "좋긴 했지만 조금 시끄러웠습니다." },
      { role: "변화", en: "Later, I moved to a cozy house in Incheon.", pron: "레이터, / 아이 무브드투어 코지 하우스 인 인천.", ko: "나중에 인천의 아늑한 단독주택으로 이사했습니다." },
      { role: "현재", en: "Now, my house is bigger and quieter.", pron: "나우, 마이 하우스 / 이즈 비거 앤 콰이어터.", ko: "지금 우리 집은 더 크고 조용합니다." },
      { role: "결론", en: "So I was really happy to move here, and I love it now.", pron: "쏘 아이 워즈 리얼리 해피투 무브 히어, / 앤 아이 러빗 나우.", ko: "그래서 여기로 이사 와서 정말 기뻤고 지금이 좋습니다." }
    ]
  },
  {
    id: "Q05",
    bundle: "콤보 2 (공원)",
    type: "5번 · 묘사",
    title: "5번: 공원 묘사",
    situationKo: "자주 가는 공원은 어디에 있고 어떻게 생겼나요?",
    catchKeywords: ["park (공원)", "where / look like (위치/모습)"],
    strategyTip: "💡 거리(5 minutes) + 풍경(trees/flowers/lake) + 이유(fresh air)를 접속사로 연결하세요.",
    qEn: "Tell me about a park you like to visit.",
    qPron: "텔미 어바웃어 파크 / 유 라이크투 비짓.",
    qKo: "자주 가는 공원에 대해 말해주세요.",
    sentences: [
      { role: "서론", en: "In my case, I often visit a nice park near my house.", pron: "인 마이 케이스, / 아이 오픈 비짓 어 나이스 파크 / 니어 마이 하우스.", ko: "저 같은 경우는 집 근처의 좋은 공원을 자주 갑니다." },
      { role: "Where", en: "It is in Incheon, and it takes only five minutes on foot.", pron: "이리진 인천, / 앤 잇 테익스 온리 파이브 미닛츠 온풋.", ko: "인천에 있고, 걸어서 5분밖에 안 걸립니다." },
      { role: "What", en: "There are many green trees, pretty flowers, and a small lake.", pron: "데어라 매니 그린 트리즈, / 프리티 플라워즈, 앤어 스몰 레이크.", ko: "푸른 나무와 예쁜 꽃, 그리고 작은 호수가 있습니다." },
      { role: "특징", en: "There is also a long path for walking and many benches.", pron: "데어 리즈 올소 어 롱 패쓰 / 포 워킹 앤 매니 벤치즈.", ko: "걷기 좋은 긴 산책로와 벤치도 많이 있습니다." },
      { role: "Why", en: "I go there because the air is fresh and the view is great.", pron: "아이 고 데어 비커즈 / 디 에어 이즈 프레쉬 앤더 뷰 이즈 그레이트.", ko: "공기가 상쾌하고 경치가 좋아서 그곳에 갑니다." },
      { role: "결론", en: "It is my favorite place near my house.", pron: "이리즈 마이 페이버릿 플레이스 / 니어 마이 하우스.", ko: "우리 집 근처에서 제가 가장 좋아하는 곳입니다." }
    ]
  },
  {
    id: "Q06",
    bundle: "콤보 2 (공원)",
    type: "6번 · 루틴",
    title: "6번: 공원 산책/운동",
    situationKo: "공원에서 누구와 무엇을 하나요? 운동은 어떻게 하나요?",
    catchKeywords: ["do at the park (공원에서 하는 일)", "walking / jogging (걷기/조깅)", "who (누구와)"],
    strategyTip: "💡 주말 + 친구 + 걷기 + 음악 듣기 + 기분 좋은 이유를 이어 말하세요.",
    qEn: "What do you usually do at the park?",
    qPron: "왓 두유 유주얼리 두 / 앳더 파크?",
    qKo: "공원에서 주로 무엇을 하시나요?",
    sentences: [
      { role: "서론", en: "On weekends, I usually go to the park to get some fresh air.", pron: "온 위켄즈, / 아이 유주얼리 고투더 파크 / 투 겟 썸 프레쉬 에어.", ko: "주말에는 신선한 공기를 마시려고 보통 공원에 갑니다." },
      { role: "Who", en: "Sometimes I go alone, but I mostly go with my best friend.", pron: "썸타임즈 아이 고 얼론, / 벗 아이 모스틀리 고 윗 마이 베스트 프렌드.", ko: "혼자 갈 때도 있지만 주로 절친과 함께 갑니다." },
      { role: "What", en: "We do not do hard sports, so we just walk for an hour.", pron: "위 두낫 두 하드 스포츠, / 쏘 위 저스트 워크 포 언아워.", ko: "격한 운동은 하지 않아서 그냥 1시간 동안 걷습니다." },
      { role: "스마트폰", en: "While walking, I listen to good music on my phone.", pron: "와일 워킹, / 아이 리슨투 굿 뮤직 온 마이 폰.", ko: "걸으면서 휴대폰으로 좋은 음악을 듣습니다." },
      { role: "휴식", en: "After that, we sit on a bench and drink iced coffee.", pron: "애프터 댓, / 위 싯 온어 벤치 / 앤 드링크 아이스드 커피.", ko: "그 후에 벤치에 앉아 아이스 커피를 마십니다." },
      { role: "결론", en: "Walking is simple, and it makes me feel great.", pron: "워킹이즈 심플, / 앤 잇 메익스미 필 그레이트.", ko: "걷기는 간단하고 제 기분을 정말 좋게 해줍니다." }
    ]
  },
  {
    id: "Q07",
    bundle: "콤보 2 (공원)",
    type: "7번 · 과거경험",
    title: "7번: 공원 과거 경험",
    situationKo: "공원에서 겪은 기억에 남는 일은 무엇인가요?",
    catchKeywords: ["memorable (기억에 남는)", "last time / recently (최근)"],
    strategyTip: "💡 과거 동사 5개(went / was / walked / ate / took)를 빠짐없이 발음하세요.",
    qEn: "Tell me about a memorable day at a park.",
    qPron: "텔미 어바웃어 메모러블 데이 / 앳어 파크.",
    qKo: "공원에서 기억에 남는 날을 말해주세요.",
    sentences: [
      { role: "서론", en: "I still remember a very fun day at the park last month.", pron: "아이 스틸 리멤버 / 어 베리 펀 데이 / 앳더 파크 라스트 먼쓰.", ko: "지난달 공원에서 보냈던 아주 재밌는 날이 아직 기억납니다." },
      { role: "과거1", en: "I went to the park in Incheon with my friend on Saturday.", pron: "아이 웬투더 파크 인 인천 / 윗 마이 프렌드 온 새터데이.", ko: "토요일에 친구와 인천에 있는 공원에 갔습니다." },
      { role: "과거2", en: "The weather was so warm and sunny, so many people were there.", pron: "더 웨더 워즈 쏘 웜 앤 써니, / 쏘 매니 피플 워 데어.", ko: "날씨가 정말 따뜻하고 맑아서 사람이 많았습니다." },
      { role: "과거3", en: "We walked near the lake and then ate chicken and pizza.", pron: "위 워크드 니어더 레이크 / 앤 덴 에이트 치킨 앤 피자.", ko: "호수 근처를 걸은 다음 치킨과 피자를 먹었습니다." },
      { role: "과거4", en: "We also took many pictures and had fun.", pron: "위 올소 툭 매니 픽처스 / 앤 해드 펀.", ko: "사진도 많이 찍고 즐겁게 놀았습니다." },
      { role: "결론", en: "It was such a happy day, so I want to do it again.", pron: "잇 워즈 서치 어 해피 데이, / 쏘 아이 원투 두잇 어게인.", ko: "정말 행복한 날이어서 다시 한 번 가고 싶습니다." }
    ]
  },
  {
    id: "Q08",
    bundle: "콤보 3 (여가)",
    type: "8번 · 묘사",
    title: "8번: 좋아하는 취미",
    situationKo: "좋아하는 영화, 카페, 음악 등 여가 활동을 말해 주세요!",
    catchKeywords: ["movies / music (영화/음악)", "cafe / shopping (카페/쇼핑)", "favorite (좋아하는)"],
    strategyTip: "💡 취미 2개(영화 + 카페)를 First / Second로 나누고 각각 이유를 한 줄 붙이세요.",
    qEn: "What is your favorite free time activity?",
    qPron: "왓 이즈 유어 페이버릿 / 프리타임 액티비티?",
    qKo: "여가 시간에 가장 좋아하는 활동은 무엇인가요?",
    sentences: [
      { role: "서론", en: "Well, I have two favorite activities in my free time.", pron: "웰, / 아이 해브 투 페이버릿 액티비티즈 / 인 마이 프리 타임.", ko: "음, 여가 시간에 가장 좋아하는 활동이 두 가지 있습니다." },
      { role: "취미1", en: "First, I like action movies because they are fun.", pron: "퍼스트, 아이 라이크 액션 무비즈 / 비커즈 데이 아 펀.", ko: "첫째, 재미있어서 액션 영화를 좋아합니다." },
      { role: "장소1", en: "I usually watch Netflix at home with some snacks.", pron: "아이 유주얼리 와치 넷플릭스 / 앳 홈 윗 썸 스낵스.", ko: "주로 집에서 간식을 먹으며 넷플릭스를 봅니다." },
      { role: "취미2", en: "Second, I love going to a quiet cafe near my house.", pron: "세컨드, 아이 러브 고잉투어 콰이엇 카페 / 니어 마이 하우스.", ko: "둘째, 집 근처 조용한 카페에 가는 것을 좋아합니다." },
      { role: "활동2", en: "I drink iced Americano there and listen to soft music.", pron: "아이 드링크 아이스드 아메리카노 데어 / 앤 리슨투 소프트 뮤직.", ko: "거기서 아이스 아메리카노를 마시며 잔잔한 음악을 듣습니다." },
      { role: "결론", en: "Both hobbies help me feel good and happy.", pron: "보쓰 하비즈 / 헬프미 필 굿 앤 해피.", ko: "두 취미 모두 기분을 좋게 하고 행복하게 해줍니다." }
    ]
  },
  {
    id: "Q09",
    bundle: "콤보 3 (여가)",
    type: "9번 · 루틴",
    title: "9번: 전/후 습관",
    situationKo: "취미/요리/쇼핑을 하기 전에 주로 무엇을 하나요?",
    catchKeywords: ["before / after (전/후)", "how / usually (방법/평소)"],
    strategyTip: "💡 Before(휴대폰 검색) → Then(방문/실행) → After(사진) 흐름이면 깔끔합니다.",
    qEn: "What do you usually do before this activity?",
    qPron: "왓 두유 유주얼리 두 / 비포 디스 액티비티?",
    qKo: "이 활동을 하기 전에 주로 무엇을 하나요?",
    sentences: [
      { role: "서론", en: "Before I do this activity, I always check my smartphone first.", pron: "비포 아이 두 디스 액티비티, / 아이 올웨이즈 체크 마이 스마트폰 퍼스트.", ko: "이 활동을 하기 전에 저는 항상 스마트폰부터 확인합니다." },
      { role: "검색", en: "I look for good places and food online.", pron: "아이 룩포 / 굿 플레이시즈 앤 푸드 온라인.", ko: "온라인에서 좋은 장소와 음식을 찾습니다." },
      { role: "리뷰", en: "I also read reviews and check the price.", pron: "아이 올소 리드 리뷰즈 / 앤 체크더 프라이스.", ko: "리뷰도 읽고 가격도 확인합니다." },
      { role: "실행", en: "Then I get ready and go there with my friend on weekends.", pron: "덴 아이 겟 레디 / 앤 고 데어 윗 마이 프렌드 온 위켄즈.", ko: "그런 다음 준비해서 주말에 친구와 함께 그곳에 갑니다." },
      { role: "이후", en: "After that, I take a few photos to remember the good time.", pron: "애프터 댓, / 아이 테이크 어 퓨 포토즈 / 투 리멤버더 굿 타임.", ko: "그 후엔 좋은 시간을 기억하려고 사진을 몇 장 찍습니다." },
      { role: "결론", en: "My phone makes it easy and fast.", pron: "마이 폰 메익싯 / 이지 앤 패스트.", ko: "휴대폰 덕분에 쉽고 빨라집니다." }
    ]
  },
  {
    id: "Q10",
    bundle: "콤보 3 (여가)",
    type: "10번 · 과거사건",
    title: "10번: 과거 돌발 사건",
    situationKo: "외출이나 여행 중 겪었던 문제(사건)가 있나요?",
    catchKeywords: ["problem / unexpected (문제/예상치 못한)", "incident / happened (사건/일)"],
    strategyTip: "💡 비(rained) → 폰 분실(lost) → 감정(felt) → 해결(found) 과거 시제 4단계를 또박또박 말하세요.",
    qEn: "Tell me about a problem you had in your free time.",
    qPron: "텔미 어바웃어 프라블럼 / 유 해드 인 유어 프리타임.",
    qKo: "여가 시간에 겪었던 문제를 말해주세요.",
    sentences: [
      { role: "서론", en: "I had a big problem when I went out last year.", pron: "아이 해더 빅 프라블럼 / 웬 아이 웬아웃 라스트 이어.", ko: "작년에 외출했을 때 큰 문제가 하나 있었습니다." },
      { role: "배경", en: "I went to meet my friend, and it suddenly rained a lot.", pron: "아이 웬투 밋 마이 프렌드, / 앤 잇 서든리 레인더 랏.", ko: "친구를 만나러 갔는데 갑자기 비가 많이 왔습니다." },
      { role: "사건", en: "I ran to a cafe, and I lost my phone.", pron: "아이 랜투어 카페, / 앤 아이 로스트 마이 폰.", ko: "카페로 뛰어갔는데, 휴대폰을 잃어버렸습니다." },
      { role: "감정", en: "I felt very sad and worried because I needed my phone.", pron: "아이 펠트 베리 새드 앤 워리드 / 비커즈 아이 니디드 마이 폰.", ko: "휴대폰이 필요해서 매우 슬프고 걱정이 되었습니다." },
      { role: "해결", en: "Later, a kind person found it and gave it back to me.", pron: "레이터, / 어 카인드 퍼슨 파운딧 / 앤 게이빗 백 투 미.", ko: "나중에 친절한 분이 찾아서 저에게 돌려주셨습니다." },
      { role: "결론", en: "I was really lucky, and now I am much more careful.", pron: "아이 워즈 리얼리 럭키, / 앤 나우 아엠 머치 모어 케어풀.", ko: "정말 운이 좋았고, 지금은 훨씬 더 조심합니다." }
    ]
  },
  {
    id: "Q11",
    bundle: "롤플레이 (11~13)",
    type: "11번 · 질문하기",
    title: "11번: 질문 3개 하기",
    situationKo: "직원에게 질문 3가지를 해보세요! (시간/위치/가격)",
    catchKeywords: ["ask three or four questions (질문 3~4개)", "store / theater / ticket (가게/극장/티켓)"],
    strategyTip: "💡 질문 3개(시간/위치/가격) + 추가 질문(카드 할인)으로 여유 있게 마무리하세요.",
    qEn: "Ask me three or four questions about this place.",
    qPron: "애스크미 쓰리 오어 포 퀘스천즈 / 어바웃 디스 플레이스.",
    qKo: "이곳에 대해 저에게 질문 3~4개를 해보세요.",
    sentences: [
      { role: "서론", en: "Hello! I am calling because I have some questions about your place.", pron: "헬로! / 아엠 콜링 비커즈 / 아이 해브 썸 퀘스천즈 어바웃 유어 플레이스.", ko: "안녕하세요! 이곳에 대해 질문이 좀 있어서 전화했습니다." },
      { role: "질문1", en: "First, what time do you open and close on weekdays?", pron: "퍼스트, / 왓 타임 두유 오픈 앤 클로즈 온 윅데이즈?", ko: "첫째, 평일에는 몇 시에 열고 닫나요?" },
      { role: "질문2", en: "Second, where is your store, and can I park my car there?", pron: "세컨드, / 웨어 리즈 유어 스토어, / 앤 캔아이 파크 마이 카 데어?", ko: "둘째, 가게가 어디에 있고 주차가 가능한가요?" },
      { role: "질문3", en: "Third, how much is it for one person?", pron: "써드, / 하우머치 이짓 포 원 퍼슨?", ko: "셋째, 한 사람당 얼마인가요?" },
      { role: "질문4", en: "Lastly, is there a card discount?", pron: "래스틀리, / 이즈 데어 어 카드 디스카운트?", ko: "마지막으로 카드 할인이 있나요?" },
      { role: "결론", en: "Thank you for your help, and I hope to visit soon!", pron: "땡큐 포 유어 헬프, / 앤 아이 홉투 비짓 순!", ko: "도와주셔서 감사하고, 곧 방문하고 싶습니다!" }
    ]
  },
  {
    id: "Q12",
    bundle: "롤플레이 (11~13)",
    type: "12번 · 문제해결",
    title: "12번: 취소 / 교환 요청",
    situationKo: "아파서 못 가거나 상품에 문제가 있을 때 말해보세요!",
    catchKeywords: ["problem / cancel (문제/취소)", "sick / alternative (아픔/대안)"],
    strategyTip: "💡 사과 → 아픈 이유 → 오늘 못 감 → 대안(다음 주 / 새 걸로 교환)으로 5~6문장 말하세요.",
    qEn: "Explain the problem and suggest a new plan.",
    qPron: "익스플레인 더 프라블럼 / 앤 서제스트어 뉴 플랜.",
    qKo: "문제를 설명하고 새 계획을 제안하세요.",
    sentences: [
      { role: "사과", en: "Hi, I am really sorry, but I have a problem today.", pron: "하이, / 아엠 리얼리 쏘리, / 벗 아이 해버 프라블럼 투데이.", ko: "안녕, 정말 미안한데 오늘 문제가 좀 생겼어." },
      { role: "이유", en: "I got a bad cold today, so I feel sick.", pron: "아이 갓어 배드 콜드 투데이, / 쏘 아이 필 식.", ko: "오늘 심한 감기에 걸려서 몸이 아파." },
      { role: "불가", en: "Because of that, I cannot go out and meet you today.", pron: "비커즈 오브 댓, / 아이 캔낫 고아웃 앤 밋유 투데이.", ko: "그래서 오늘 밖에 나가서 너를 만날 수가 없어." },
      { role: "대안1", en: "Can we meet next weekend when I get better?", pron: "캔위 밋 넥스트 위켄드 / 웬 아이 겟 베러?", ko: "내가 나아지면 다음 주말에 만날 수 있을까?" },
      { role: "대안2", en: "Or can I change it for a new one?", pron: "오어 캔아이 체인짓 / 포 어 뉴 원?", ko: "(주문 문제라면) 새 것으로 바꿔줄 수 있나요?" },
      { role: "결론", en: "Please let me know what you think, and sorry again!", pron: "플리즈 렛미 노우 왓유 씽크, / 앤 쏘리 어게인!", ko: "어떻게 생각하는지 알려줘, 다시 한번 미안해!" }
    ]
  },
  {
    id: "Q13",
    bundle: "롤플레이 (11~13)",
    type: "13번 · 과거경험",
    title: "13번: 취소했던 경험",
    situationKo: "실제로 과거에 약속을 취소했던 일을 말해주세요!",
    catchKeywords: ["similar experience (비슷한 경험)", "cancel / past (취소/과거)"],
    strategyTip: "💡 12번 스토리를 과거 시제(had / got / called / met / ate)로 그대로 옮겨 말하세요.",
    qEn: "Tell me about a similar problem in the past.",
    qPron: "텔미 어바웃어 시밀러 프라블럼 / 인더 패스트.",
    qKo: "과거에 겪은 비슷한 문제를 말해주세요.",
    sentences: [
      { role: "서론", en: "Yes, I had the same problem last year.", pron: "예스, / 아이 해더 세임 프라블럼 라스트 이어.", ko: "네, 작년에도 같은 문제가 있었습니다." },
      { role: "약속", en: "I had a plan to watch a movie with my best friend.", pron: "아이 해더 플랜 / 투 와치 어 무비 윗 마이 베스트 프렌드.", ko: "가장 친한 친구와 영화를 보기로 약속이 있었습니다." },
      { role: "문제", en: "But I got very sick the night before.", pron: "벗 아이 갓 베리 식 / 더 나잇 비포.", ko: "그런데 전날 밤에 몸이 많이 아팠습니다." },
      { role: "연락", en: "So I called my friend right away and said I was sorry.", pron: "쏘 아이 콜드 마이 프렌드 라잇어웨이 / 앤 세드 아이 워즈 쏘리.", ko: "그래서 바로 친구에게 전화해서 미안하다고 말했습니다." },
      { role: "해결", en: "He said it was okay, so we met the next weekend and ate pizza.", pron: "히 세드 잇 워즈 오케이, / 쏘 위 멧더 넥스트 위켄드 앤 에이트 피자.", ko: "친구가 괜찮다고 해서 다음 주말에 만나 피자를 먹었습니다." },
      { role: "결론", en: "We changed the day, but we had a great time.", pron: "위 체인지드더 데이, / 벗 위 해더 그레이트 타임.", ko: "날짜는 바꿨지만 정말 좋은 시간을 보냈습니다." }
    ]
  },
  {
    id: "Q14",
    bundle: "마무리 (14~15)",
    type: "14번 · 묘사",
    title: "14번: 여행 / 교통 묘사",
    situationKo: "좋아하는 국내 여행지나 인천 교통을 설명해 주세요!",
    catchKeywords: ["travel / trip (여행)", "bus / subway (대중교통)", "weather (날씨)"],
    strategyTip: "💡 여행(제주도)과 도시 교통(인천 버스/지하철)을 also로 묶어 답하세요.",
    qEn: "Tell me about a trip or your city.",
    qPron: "텔미 어바웃어 트립 / 오어 유어 시티.",
    qKo: "여행이나 당신의 도시에 대해 말해주세요.",
    sentences: [
      { role: "서론", en: "When I take a trip in Korea, I like going to Jeju Island.", pron: "웬 아이 테이크 어 트립 인 코리아, / 아이 라이크 고잉투 제주 아일랜드.", ko: "국내 여행을 갈 때는 제주도에 가는 것을 좋아합니다." },
      { role: "특징", en: "The beach is very pretty, and the air feels clean there.", pron: "더 비치 이즈 베리 프리티, / 앤 디 에어 필즈 클린 데어.", ko: "바다가 매우 예쁘고 공기도 깨끗하게 느껴집니다." },
      { role: "음식", en: "I also enjoy fresh seafood because it is really delicious.", pron: "아이 올소 인조이 프레쉬 시푸드 / 비커즈 이리즈 리얼리 딜리셔스.", ko: "정말 맛있어서 신선한 해산물도 즐겨 먹습니다." },
      { role: "스마트폰", en: "Before I go, I check hot places and maps on my phone.", pron: "비포 아이 고, / 아이 체크 핫 플레이시즈 앤 맵스 / 온 마이 폰.", ko: "가기 전에 휴대폰으로 인기 장소와 지도를 확인합니다." },
      { role: "인천교통", en: "In my city Incheon, buses and subways are also easy to use.", pron: "인 마이 시티 인천, / 버시즈 앤 서브웨이즈 아 올소 이지투 유즈.", ko: "제가 사는 인천은 버스와 지하철도 이용하기 쉽습니다." },
      { role: "결론", en: "So I really like trips and my city Incheon.", pron: "쏘 아이 리얼리 라이크 트립스 / 앤 마이 시티 인천.", ko: "그래서 여행과 제가 사는 인천을 정말 좋아합니다." }
    ]
  },
  {
    id: "Q15",
    bundle: "마무리 (14~15)",
    type: "15번 · ★역질문★",
    title: "15번: Eva에게 질문하기",
    situationKo: "에바(Eva)에게 방금 주제로 질문 3가지를 해보세요!",
    catchKeywords: ["ask me some questions (나에게 질문해 봐)"],
    strategyTip: "💡 질문 3개 + 내 이야기 한 줄(In my case...)을 섞으면 IM2 보너스 점수에 아주 유리합니다.",
    qEn: "Ask me three questions about my home or trips.",
    qPron: "애스크미 쓰리 퀘스천즈 / 어바웃 마이 홈 오어 트립스.",
    qKo: "제 집이나 여행에 대해 질문 3개를 해보세요.",
    sentences: [
      { role: "서론", en: "Okay, Eva! Let me ask you three questions about that.", pron: "오케이, 에바! / 렛미 애스크유 쓰리 퀘스천즈 / 어바웃 댓.", ko: "좋아요, 에바! 그것에 대해 질문 세 가지를 해볼게요." },
      { role: "Where", en: "First, where do you live, and do you like your house?", pron: "퍼스트, 웨어 두유 리브, / 앤 두유 라이크 유어 하우스?", ko: "첫째, 어디에 사시고 지금 집을 좋아하시나요?" },
      { role: "What", en: "Second, what do you usually do when you have free time?", pron: "세컨드, 왓 두유 유주얼리 두 / 웬 유 해브 프리 타임?", ko: "둘째, 자유 시간이 있을 때 주로 무엇을 하시나요?" },
      { role: "Who", en: "Third, who do you go with on trips?", pron: "써드, / 후 두유 고 윗 온 트립스?", ko: "셋째, 여행은 주로 누구와 가시나요?" },
      { role: "공감", en: "In my case, I live in Incheon and travel with my friend.", pron: "인 마이 케이스, / 아이 리빈 인천 앤 트래블 윗 마이 프렌드.", ko: "저 같은 경우는 인천에 살고 친구와 여행합니다." },
      { role: "결론", en: "I want to know more. Please tell me!", pron: "아이 원투 노우 모어. / 플리즈 텔미!", ko: "더 알고 싶어요. 말씀해 주세요!" }
    ]
  }
];
