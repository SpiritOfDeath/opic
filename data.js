// ==========================================
// OPIc Green 통합 데이터 파일
// - QUESTIONS_5 : 초압축 핵심 5문항 (총 25문장)
// - QUESTIONS_15: 상황별 15문항 (쉬운 연음 발음 적용)
// ==========================================

const QUESTIONS_5 = [
  {
    id: "Q01",
    bundle: "틀 1 · 묘사 만능",
    type: "자기소개 / 묘사",
    title: "1. 묘사 틀 (집)",
    situationKo: "자기소개, 집, 공원, 취미, 여행지 등을 설명해 달라고 할 때!",
    catchKeywords: ["yourself (자기소개)", "tell me about (묘사)", "look like (생김새)", "favorite (좋아하는)"],
    strategyTip: "💡 공원이 나오면 house→park, 여행은 Jeju Island로 단어 하나만 바꿔 끼우세요.",
    qEn: "Tell me about yourself or your home. What does it look like?",
    qPron: "텔미 어바웃 유어셀프 / 오어 유어 홈. / 왓 더짓 룩라이크?",
    qKo: "본인이나 현재 사는 집에 대해 말해주세요. 어떻게 생겼나요?",
    sentences: [
      { role: "서론", en: "Good question! I live in a house.", pron: "굿 퀘스천! / 아이 리빈어 하우스.", ko: "좋은 질문이네요! 저는 단독주택에 삽니다." },
      { role: "Where", en: "My house is in Incheon.", pron: "마이 하우스 / 이진 인천.", ko: "우리 집은 인천에 있습니다." },
      { role: "특징", en: "It is small, quiet, and clean.", pron: "이리즈 스몰, / 콰이엇, / 앤 클린.", ko: "작고, 조용하고, 깨끗합니다." },
      { role: "There is", en: "There is a big TV and a sofa.", pron: "데어 리저 빅 티비 / 앤어 소파.", ko: "큰 TV와 소파가 있습니다." },
      { role: "결론", en: "I love my house. Thank you!", pron: "아이 러브 마이 하우스. / 땡큐!", ko: "저는 우리 집을 좋아합니다. 감사합니다!" }
    ]
  },
  {
    id: "Q02",
    bundle: "틀 2 · 루틴 만능",
    type: "평일/주말 습관",
    title: "2. 루틴 틀 (습관)",
    situationKo: "집, 공원, 카페, 쇼핑에서 평일·주말에 주로 무엇을 하는지 물을 때!",
    catchKeywords: ["usually do (주로 하는 일)", "weekdays / weekends (평일/주말)", "before / after (전/후 습관)"],
    strategyTip: "💡 평일엔 바쁨 → 쉼 / 주말엔 시간 있음 → 걷거나 영화 봄 + 휴대폰 확인!",
    qEn: "What do you usually do on weekdays and on weekends?",
    qPron: "왓 두유 유주얼리 두 / 온 윅데이즈 앤 온 위켄즈?",
    qKo: "평일과 주말에 주로 무엇을 하시나요?",
    sentences: [
      { role: "평일", en: "On weekdays, I am very busy.", pron: "온 윅데이즈, / 아엠 베리 비지.", ko: "평일에는 매우 바쁩니다." },
      { role: "휴식", en: "So I rest and watch YouTube.", pron: "쏘 아이 레스트 / 앤 와치 유튜브.", ko: "그래서 쉬면서 유튜브를 봅니다." },
      { role: "주말", en: "On weekends, I have free time.", pron: "온 위켄즈, / 아이 해브 프리 타임.", ko: "주말에는 여유 시간이 있습니다." },
      { role: "스마트폰", en: "I check my phone and go to the park.", pron: "아이 체크 마이 폰 / 앤 고투더 파크.", ko: "휴대폰을 확인하고 공원에 갑니다." },
      { role: "결론", en: "It makes me happy. Thank you!", pron: "잇 메익스미 해피. / 땡큐!", ko: "기분이 좋아집니다. 감사합니다!" }
    ]
  },
  {
    id: "Q03",
    bundle: "틀 3 · 과거 만능",
    type: "과거 경험 / 변화",
    title: "3. 과거 틀 (경험)",
    situationKo: "최근, 어릴 적, 기억에 남는 일, 예상치 못한 사건을 물을 때!",
    catchKeywords: ["memorable (기억에 남는)", "last time / recently (최근)", "past / problem (과거/사건)"],
    strategyTip: "💡 과거 동사 4개(went / was / ate / took)만 또박또박 발음하면 IM1 통과!",
    qEn: "Tell me about a memorable experience you had recently.",
    qPron: "텔미 어바웃 어 메모러블 / 익스피리언스 유 해드 리슨틀리.",
    qKo: "최근에 겪었던 기억에 남는 경험을 말해주세요.",
    sentences: [
      { role: "과거1", en: "Last month, I went to the park.", pron: "라스트 먼쓰, / 아이 웬투더 파크.", ko: "지난달에 공원에 갔습니다." },
      { role: "과거2", en: "The weather was very sunny.", pron: "더 웨더 / 워즈 베리 써니.", ko: "날씨가 매우 맑았습니다." },
      { role: "과거3", en: "We ate chicken and pizza.", pron: "위 에이트 치킨 / 앤 피자.", ko: "우리는 치킨과 피자를 먹었습니다." },
      { role: "과거4", en: "We took many pictures there.", pron: "위 툭 매니 / 픽처스 데어.", ko: "거기서 사진을 많이 찍었습니다." },
      { role: "결론", en: "It was so fun! Thank you!", pron: "잇 워즈 쏘 펀! / 땡큐!", ko: "정말 재미있었습니다! 감사합니다!" }
    ]
  },
  {
    id: "Q04",
    bundle: "틀 4 · 질문 만능",
    type: "11번 / 15번 질문",
    title: "4. 질문 틀 (3개)",
    situationKo: "직원이나 에바(Eva)에게 질문 3~4개를 해보라고 할 때!",
    catchKeywords: ["ask three questions (질문 3개)", "ask me some questions (나에게 질문)", "store / theater / home (장소)"],
    strategyTip: "💡 What time? / Where? / How much? 딱 3개면 11번과 15번 모두 해결!",
    qEn: "Ask me three or four questions about this place.",
    qPron: "애스크미 쓰리 오어 포 퀘스천즈 / 어바웃 디스 플레이스.",
    qKo: "이곳에 대해 저에게 질문 3~4개를 해보세요.",
    sentences: [
      { role: "서론", en: "Hello! I have three questions.", pron: "헬로! / 아이 해브 쓰리 퀘스천즈.", ko: "안녕하세요! 질문이 세 개 있습니다." },
      { role: "질문1", en: "First, what time do you open?", pron: "퍼스트, / 왓 타임 두유 오픈?", ko: "첫째, 몇 시에 문을 여나요?" },
      { role: "질문2", en: "Second, where is it?", pron: "세컨드, / 웨어 이짓?", ko: "둘째, 어디에 있나요?" },
      { role: "질문3", en: "Third, how much is it?", pron: "써드, / 하우머치 이짓?", ko: "셋째, 얼마인가요?" },
      { role: "결론", en: "I am just curious. Thank you!", pron: "아엠 저스트 큐리어스. / 땡큐!", ko: "그냥 궁금합니다. 감사합니다!" }
    ]
  },
  {
    id: "Q05",
    bundle: "틀 5 · 취소 만능",
    type: "12번 문제 해결",
    title: "5. 취소 틀 (대안)",
    situationKo: "아파서 약속을 취소하거나, 주문·물건에 문제가 생겼을 때!",
    catchKeywords: ["problem (문제 발생)", "cannot go / cancel (취소)", "alternative / new plan (대안)"],
    strategyTip: "💡 IM1은 이 5문장으로만 쿨하게 넘겨도 감점 걱정 없습니다.",
    qEn: "There is a problem. Explain it and suggest a new plan.",
    qPron: "데어 리저 프라블럼. / 익스플레인 잇 앤 서제스트 어 뉴 플랜.",
    qKo: "문제가 생겼습니다. 설명하고 새 계획을 제안하세요.",
    sentences: [
      { role: "사과", en: "Hi, I am very sorry.", pron: "하이, / 아엠 베리 쏘리.", ko: "안녕하세요, 정말 미안합니다." },
      { role: "이유", en: "I am sick today.", pron: "아엠 식 / 투데이.", ko: "제가 오늘 아픕니다." },
      { role: "불가", en: "So I cannot go today.", pron: "쏘 아이 캔낫 / 고 투데이.", ko: "그래서 오늘 갈 수 없습니다." },
      { role: "대안", en: "Can we meet next week?", pron: "캔위 밋 / 넥스트 윅?", ko: "다음 주에 만날 수 있을까요?" },
      { role: "결론", en: "Sorry again! Bye!", pron: "쏘리 어게인! / 바이!", ko: "다시 한번 미안합니다! 안녕히 계세요!" }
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
    strategyTip: "💡 인사 + 인천 집 + 좋아하는 것 + 감사 인사 6문장이면 충분합니다.",
    qEn: "Tell me something about yourself.",
    qPron: "텔미 썸씽 / 어바웃 유어셀프.",
    qKo: "본인에 대해 이야기해 주세요.",
    sentences: [
      { role: "인사", en: "Hello, Eva! Nice to meet you.", pron: "헬로, 에바! / 나이스투 밋유.", ko: "안녕하세요, 에바! 만나서 반갑습니다." },
      { role: "Where", en: "I live in Incheon.", pron: "아이 리빈 인천.", ko: "저는 인천에 삽니다." },
      { role: "Where 2", en: "I live in a house.", pron: "아이 리빈어 하우스.", ko: "저는 단독주택에 삽니다." },
      { role: "What", en: "I like movies and music.", pron: "아이 라이크 무비즈 / 앤 뮤직.", ko: "저는 영화와 음악을 좋아합니다." },
      { role: "When", en: "I go to the park on weekends.", pron: "아이 고투더 파크 / 온 위켄즈.", ko: "주말에는 공원에 갑니다." },
      { role: "결론", en: "I am happy today. Thank you!", pron: "아엠 해피 투데이. / 땡큐!", ko: "오늘 기분이 좋습니다. 감사합니다!" }
    ]
  },
  {
    id: "Q02",
    bundle: "콤보 1 (집)",
    type: "2번 · 묘사",
    title: "2번: 집 묘사",
    situationKo: "현재 어떤 집에 사나요? 집을 설명해 주세요!",
    catchKeywords: ["your home / house (집)", "look like (생김새)", "favorite room (좋아하는 방)"],
    strategyTip: "💡 '인천 집 ➔ 마당 있음 ➔ 거실 좋아함 ➔ 소파/TV 있음' 끝!",
    qEn: "Tell me about your home. What does it look like?",
    qPron: "텔미 어바웃 유어 홈. / 왓 더짓 룩라이크?",
    qKo: "당신의 집에 대해 말해주세요. 어떻게 생겼나요?",
    sentences: [
      { role: "서론", en: "Good question! I live in a house.", pron: "굿 퀘스천! / 아이 리빈어 하우스.", ko: "좋은 질문이네요! 저는 단독주택에 삽니다." },
      { role: "Where", en: "My house is in Incheon.", pron: "마이 하우스 / 이진 인천.", ko: "우리 집은 인천에 있습니다." },
      { role: "What 1", en: "It is small and clean.", pron: "이리즈 스몰 / 앤 클린.", ko: "작고 깨끗합니다." },
      { role: "What 2", en: "It has a small yard.", pron: "잇 해저 스몰 야드.", ko: "작은 마당이 있습니다." },
      { role: "What 3", en: "My favorite room is the living room.", pron: "마이 페이버릿 룸 / 이즈더 리빙룸.", ko: "제가 좋아하는 방은 거실입니다." },
      { role: "What 4", en: "There is a big TV and a sofa.", pron: "데어 리저 빅 티비 / 앤어 소파.", ko: "큰 TV와 소파가 있습니다." },
      { role: "결론", en: "I love my house. Thank you!", pron: "아이 러브 마이 하우스. / 땡큐!", ko: "저는 우리 집을 좋아합니다. 감사합니다!" }
    ]
  },
  {
    id: "Q03",
    bundle: "콤보 1 (집)",
    type: "3번 · 루틴",
    title: "3번: 집 루틴",
    situationKo: "집에서 평일과 주말에 주로 무엇을 하나요?",
    catchKeywords: ["usually do at home (집에서 하는 일)", "weekdays / weekends (평일/주말)"],
    strategyTip: "💡 평일(rest/music) vs 주말(cook/movies) 두 줄만 기억하세요.",
    qEn: "What do you usually do at home?",
    qPron: "왓 두유 유주얼리 두 / 앳 홈?",
    qKo: "집에서 주로 무엇을 하시나요?",
    sentences: [
      { role: "서론", en: "Well, I do many things at home.", pron: "웰, / 아이 두 매니 씽즈 / 앳 홈.", ko: "음, 집에서 여러 가지를 합니다." },
      { role: "When 1", en: "On weekdays, I am busy.", pron: "온 윅데이즈, / 아엠 비지.", ko: "평일에는 바쁩니다." },
      { role: "What 1", en: "So I rest and watch YouTube.", pron: "쏘 아이 레스트 / 앤 와치 유튜브.", ko: "그래서 쉬면서 유튜브를 봅니다." },
      { role: "When 2", en: "On weekends, I have free time.", pron: "온 위켄즈, / 아이 해브 프리 타임.", ko: "주말에는 시간이 있습니다." },
      { role: "What 2", en: "I cook food and watch movies.", pron: "아이 쿡 푸드 / 앤 와치 무비즈.", ko: "음식을 요리하고 영화를 봅니다." },
      { role: "결론", en: "It is very good. Thank you!", pron: "이리즈 베리 굿. / 땡큐!", ko: "정말 좋습니다. 감사합니다!" }
    ]
  },
  {
    id: "Q04",
    bundle: "콤보 1 (집)",
    type: "4번 · 과거/비교",
    title: "4번: 예전 집 vs 지금 집",
    situationKo: "예전에 살던 집과 지금 집은 어떻게 다른가요?",
    catchKeywords: ["past / child (과거/어릴 때)", "different / changed (변화/차이)"],
    strategyTip: "💡 '과거: 아파트(lived)' vs '현재: 인천 주택(live)'만 말하면 과거 시제 점수 확보!",
    qEn: "How is your home different from the past?",
    qPron: "하우 이즈 유어 홈 / 디퍼런트 프롬더 패스트?",
    qKo: "지금 집은 과거와 어떻게 다른가요?",
    sentences: [
      { role: "서론", en: "Good question! My home changed a lot.", pron: "굿 퀘스천! / 마이 홈 체인지더 랏.", ko: "좋은 질문이네요! 제 집이 많이 바뀌었습니다." },
      { role: "Past", en: "In the past, I lived in an apartment.", pron: "인더 패스트, / 아이 리브딘언 어파트먼트.", ko: "과거에는 아파트에 살았습니다." },
      { role: "Past 2", en: "It was very small.", pron: "잇 워즈 / 베리 스몰.", ko: "매우 작았습니다." },
      { role: "Now", en: "Now, I live in a house in Incheon.", pron: "나우, / 아이 리빈어 하우스 인 인천.", ko: "지금은 인천 단독주택에 삽니다." },
      { role: "Why", en: "It is big and quiet now.", pron: "이리즈 빅 / 앤 콰이엇 나우.", ko: "지금은 크고 조용합니다." },
      { role: "결론", en: "I like my house now. Thank you!", pron: "아이 라이크 마이 하우스 나우. / 땡큐!", ko: "지금 집이 좋습니다. 감사합니다!" }
    ]
  },
  {
    id: "Q05",
    bundle: "콤보 2 (공원)",
    type: "5번 · 묘사",
    title: "5번: 공원 묘사",
    situationKo: "자주 가는 공원은 어디에 있고 어떻게 생겼나요?",
    catchKeywords: ["park (공원)", "where / look like (위치/모습)"],
    strategyTip: "💡 '인천 집 근처 ➔ 5분 거리 ➔ 나무·꽃 많음 ➔ 공기 좋음'",
    qEn: "Tell me about a park you like to visit.",
    qPron: "텔미 어바웃어 파크 / 유 라이크투 비짓.",
    qKo: "자주 가는 공원에 대해 말해주세요.",
    sentences: [
      { role: "서론", en: "Well, I love the park near my house.", pron: "웰, / 아이 러브더 파크 / 니어 마이 하우스.", ko: "음, 집 근처 공원을 좋아합니다." },
      { role: "Where", en: "It is in Incheon.", pron: "이리진 인천.", ko: "인천에 있습니다." },
      { role: "How", en: "It takes five minutes on foot.", pron: "잇 테익스 / 파이브 미닛츠 온풋.", ko: "걸어서 5분 걸립니다." },
      { role: "What", en: "There are many trees and flowers.", pron: "데어라 매니 트리즈 / 앤 플라워즈.", ko: "나무와 꽃이 많습니다." },
      { role: "Why", en: "The air is very fresh.", pron: "디 에어 / 이즈 베리 프레쉬.", ko: "공기가 매우 상쾌합니다." },
      { role: "결론", en: "It is a great place. Thank you!", pron: "이리저 그레이트 플레이스. / 땡큐!", ko: "좋은 곳입니다. 감사합니다!" }
    ]
  },
  {
    id: "Q06",
    bundle: "콤보 2 (공원)",
    type: "6번 · 루틴",
    title: "6번: 공원 산책/운동",
    situationKo: "공원에서 누구와 무엇을 하나요? 운동은 어떻게 하나요?",
    catchKeywords: ["do at the park (공원에서 하는 일)", "walking / jogging (걷기/조깅)", "who (누구와)"],
    strategyTip: "💡 주말 + 친구 + 걷기 1시간 + 스마트폰으로 음악 듣기!",
    qEn: "What do you usually do at the park?",
    qPron: "왓 두유 유주얼리 두 / 앳더 파크?",
    qKo: "공원에서 주로 무엇을 하시나요?",
    sentences: [
      { role: "서론", en: "I go to the park on weekends.", pron: "아이 고투더 파크 / 온 위켄즈.", ko: "주말에 공원에 갑니다." },
      { role: "Who", en: "I usually go with my friend.", pron: "아이 유주얼리 고 / 윗 마이 프렌드.", ko: "보통 친구와 함께 갑니다." },
      { role: "What 1", en: "We walk for one hour.", pron: "위 워크 / 포 원아워.", ko: "우리는 1시간 동안 걷습니다." },
      { role: "What 2", en: "I listen to music on my phone.", pron: "아이 리슨투 뮤직 / 온 마이 폰.", ko: "휴대폰으로 음악을 듣습니다." },
      { role: "Why", en: "Walking is good for my health.", pron: "워킹이즈 굿 / 포 마이 헬스.", ko: "걷기는 건강에 좋습니다." },
      { role: "결론", en: "I feel so happy. Thank you!", pron: "아이 필 쏘 해피. / 땡큐!", ko: "기분이 정말 좋습니다. 감사합니다!" }
    ]
  },
  {
    id: "Q07",
    bundle: "콤보 2 (공원)",
    type: "7번 · 과거경험",
    title: "7번: 공원 과거 경험",
    situationKo: "공원에서 겪은 기억에 남는 일은 무엇인가요?",
    catchKeywords: ["memorable (기억에 남는)", "last time / recently (최근)"],
    strategyTip: "💡 과거 동사 4개(went, was, ate, took)만 꼭 발음하세요!",
    qEn: "Tell me about a memorable day at a park.",
    qPron: "텔미 어바웃어 메모러블 데이 / 앳어 파크.",
    qKo: "공원에서 기억에 남는 날을 말해주세요.",
    sentences: [
      { role: "서론", en: "Good question! I remember last month.", pron: "굿 퀘스천! / 아이 리멤버 라스트 먼쓰.", ko: "좋은 질문이네요! 지난달이 기억납니다." },
      { role: "Past 1", en: "I went to the park with my friend.", pron: "아이 웬투더 파크 / 윗 마이 프렌드.", ko: "친구와 공원에 갔습니다." },
      { role: "Past 2", en: "The weather was very sunny.", pron: "더 웨더 / 워즈 베리 써니.", ko: "날씨가 매우 맑았습니다." },
      { role: "Past 3", en: "We ate chicken and pizza.", pron: "위 에이트 치킨 / 앤 피자.", ko: "우리는 치킨과 피자를 먹었습니다." },
      { role: "Past 4", en: "We took many pictures.", pron: "위 툭 매니 / 픽처스.", ko: "우리는 사진을 많이 찍었습니다." },
      { role: "결론", en: "It was so fun! Thank you!", pron: "잇 워즈 쏘 펀! / 땡큐!", ko: "정말 재미있었습니다! 감사합니다!" }
    ]
  },
  {
    id: "Q08",
    bundle: "콤보 3 (여가)",
    type: "8번 · 묘사",
    title: "8번: 좋아하는 취미",
    situationKo: "좋아하는 영화, 카페, 음악 등 여가 활동을 말해 주세요!",
    catchKeywords: ["movies / music (영화/음악)", "cafe / shopping (카페/쇼핑)", "favorite (좋아하는)"],
    strategyTip: "💡 '영화 좋아함 + 집에서 봄 + 카페 좋아함 + 커피 마심' 짧은 문장으로 이어 붙이세요.",
    qEn: "What is your favorite free time activity?",
    qPron: "왓 이즈 유어 페이버릿 / 프리타임 액티비티?",
    qKo: "여가 시간에 가장 좋아하는 활동은 무엇인가요?",
    sentences: [
      { role: "서론", en: "Well, I have two hobbies.", pron: "웰, / 아이 해브 투 하비즈.", ko: "음, 저는 취미가 두 개 있습니다." },
      { role: "What 1", en: "First, I like action movies.", pron: "퍼스트, / 아이 라이크 액션 무비즈.", ko: "첫째, 액션 영화를 좋아합니다." },
      { role: "Where 1", en: "I watch Netflix at home.", pron: "아이 와치 넷플릭스 / 앳 홈.", ko: "집에서 넷플릭스를 봅니다." },
      { role: "What 2", en: "Second, I like going to a cafe.", pron: "세컨드, / 아이 라이크 고잉투어 카페.", ko: "둘째, 카페 가는 것을 좋아합니다." },
      { role: "What 3", en: "I drink iced Americano there.", pron: "아이 드링크 아이스드 / 아메리카노 데어.", ko: "거기서 아이스 아메리카노를 마십니다." },
      { role: "결론", en: "It makes me happy. Thank you!", pron: "잇 메익스미 해피. / 땡큐!", ko: "기분이 좋아집니다. 감사합니다!" }
    ]
  },
  {
    id: "Q09",
    bundle: "콤보 3 (여가)",
    type: "9번 · 루틴",
    title: "9번: 전/후 습관",
    situationKo: "취미/요리/쇼핑을 하기 전에 주로 무엇을 하나요?",
    catchKeywords: ["before / after (전/후)", "how / usually (방법/평소)"],
    strategyTip: "💡 무조건 '휴대폰으로 검색한다(check my phone)' 한 문장으로 시작하세요.",
    qEn: "What do you usually do before this activity?",
    qPron: "왓 두유 유주얼리 두 / 비포 디스 액티비티?",
    qKo: "이 활동을 하기 전에 주로 무엇을 하나요?",
    sentences: [
      { role: "서론", en: "First, I always check my phone.", pron: "퍼스트, / 아이 올웨이즈 / 체크 마이 폰.", ko: "먼저 항상 휴대폰을 확인합니다." },
      { role: "What 1", en: "I look for good places.", pron: "아이 룩포 / 굿 플레이시즈.", ko: "좋은 장소를 찾습니다." },
      { role: "What 2", en: "I also read reviews.", pron: "아이 올소 / 리드 리뷰즈.", ko: "리뷰도 읽습니다." },
      { role: "What 3", en: "Then I go with my friend.", pron: "덴 아이 고 / 윗 마이 프렌드.", ko: "그다음 친구와 함께 갑니다." },
      { role: "Why", en: "My phone is very helpful.", pron: "마이 폰 / 이즈 베리 헬프풀.", ko: "제 휴대폰은 매우 도움이 됩니다." },
      { role: "결론", en: "It is easy and fast. Thank you!", pron: "이리즈 이지 / 앤 패스트. / 땡큐!", ko: "쉽고 빠릅니다. 감사합니다!" }
    ]
  },
  {
    id: "Q10",
    bundle: "콤보 3 (여가)",
    type: "10번 · 과거사건",
    title: "10번: 과거 돌발 사건",
    situationKo: "외출이나 여행 중 겪었던 문제(사건)가 있나요?",
    catchKeywords: ["problem / unexpected (문제/예상치 못한)", "incident / happened (사건/일)"],
    strategyTip: "💡 비가 옴 ➔ 폰을 잃어버림 ➔ 슬펐음 ➔ 누가 찾아줌 ➔ 다행임! 딱 6문장!",
    qEn: "Tell me about a problem you had in your free time.",
    qPron: "텔미 어바웃어 프라블럼 / 유 해드 인 유어 프리타임.",
    qKo: "여가 시간에 겪었던 문제를 말해주세요.",
    sentences: [
      { role: "서론", en: "Well, I had a problem last year.", pron: "웰, / 아이 해더 프라블럼 / 라스트 이어.", ko: "음, 작년에 문제가 하나 있었습니다." },
      { role: "Past 1", en: "It rained a lot that day.", pron: "잇 레인더 랏 / 댓 데이.", ko: "그날 비가 많이 왔습니다." },
      { role: "Past 2", en: "And I lost my phone.", pron: "앤 아이 로스트 / 마이 폰.", ko: "그리고 휴대폰을 잃어버렸습니다." },
      { role: "Feel", en: "I felt very sad.", pron: "아이 펠트 / 베리 새드.", ko: "매우 슬펐습니다." },
      { role: "Solved", en: "Later, a kind person found it.", pron: "레이터, / 어 카인드 퍼슨 / 파운딧.", ko: "나중에 친절한 분이 찾아주셨습니다." },
      { role: "결론", en: "I was so lucky. Thank you!", pron: "아이 워즈 쏘 럭키. / 땡큐!", ko: "정말 운이 좋았습니다. 감사합니다!" }
    ]
  },
  {
    id: "Q11",
    bundle: "롤플레이 (11~13)",
    type: "11번 · 질문하기",
    title: "11번: 질문 3개 하기",
    situationKo: "직원에게 질문 3가지를 해보세요! (시간/위치/가격)",
    catchKeywords: ["ask three or four questions (질문 3~4개)", "store / theater / ticket (가게/극장/티켓)"],
    strategyTip: "💡 'What time / Where / How much' 세 개만 말하면 미션 성공!",
    qEn: "Ask me three or four questions about this place.",
    qPron: "애스크미 쓰리 오어 포 퀘스천즈 / 어바웃 디스 플레이스.",
    qKo: "이곳에 대해 저에게 질문 3~4개를 해보세요.",
    sentences: [
      { role: "인사", en: "Hello! I have some questions.", pron: "헬로! / 아이 해브 썸 퀘스천즈.", ko: "안녕하세요! 질문이 좀 있습니다." },
      { role: "질문 1", en: "What time do you open?", pron: "왓 타임 / 두유 오픈?", ko: "몇 시에 문을 여나요?" },
      { role: "질문 2", en: "Where is your store?", pron: "웨어 리즈 / 유어 스토어?", ko: "가게가 어디에 있나요?" },
      { role: "질문 3", en: "How much is it?", pron: "하우머치 / 이짓?", ko: "얼마인가요?" },
      { role: "결론", en: "Please tell me. Thank you!", pron: "플리즈 텔미. / 땡큐!", ko: "알려주세요. 감사합니다!" }
    ]
  },
  {
    id: "Q12",
    bundle: "롤플레이 (11~13)",
    type: "12번 · 문제해결",
    title: "12번: 취소 / 교환 요청",
    situationKo: "아파서 못 가거나 상품에 문제가 있을 때 말해보세요!",
    catchKeywords: ["problem / cancel (문제/취소)", "sick / alternative (아픔/대안)"],
    strategyTip: "💡 '미안해 + 나 아파 + 다음 주에 보자(또는 바꿔줘)'면 IM1 통과!",
    qEn: "Explain the problem and suggest a new plan.",
    qPron: "익스플레인 더 프라블럼 / 앤 서제스트어 뉴 플랜.",
    qKo: "문제를 설명하고 새 계획을 제안하세요.",
    sentences: [
      { role: "사과", en: "Hi, I am very sorry.", pron: "하이, / 아엠 베리 쏘리.", ko: "안녕, 정말 미안해." },
      { role: "이유", en: "I am sick today.", pron: "아엠 식 / 투데이.", ko: "나 오늘 아파." },
      { role: "불가", en: "So I cannot go today.", pron: "쏘 아이 캔낫 / 고 투데이.", ko: "그래서 오늘 못 가." },
      { role: "대안 1", en: "Can we meet next week?", pron: "캔위 밋 / 넥스트 윅?", ko: "다음 주에 만날 수 있을까?" },
      { role: "대안 2", en: "Or can I change it?", pron: "오어 캔아이 / 체인짓?", ko: "(물건일 때) 아니면 바꿔줄 수 있나요?" },
      { role: "결론", en: "Sorry again! Bye!", pron: "쏘리 어게인! / 바이!", ko: "다시 한번 미안해! 안녕!" }
    ]
  },
  {
    id: "Q13",
    bundle: "롤플레이 (11~13)",
    type: "13번 · 과거경험",
    title: "13번: 취소했던 경험",
    situationKo: "실제로 과거에 약속을 취소했던 일을 말해주세요!",
    catchKeywords: ["similar experience (비슷한 경험)", "cancel / past (취소/과거)"],
    strategyTip: "💡 12번 내용을 과거(was sick, met next week)로만 바꾸면 끝!",
    qEn: "Tell me about a similar problem in the past.",
    qPron: "텔미 어바웃어 시밀러 프라블럼 / 인더 패스트.",
    qKo: "과거에 겪은 비슷한 문제를 말해주세요.",
    sentences: [
      { role: "서론", en: "Well, I remember last year.", pron: "웰, / 아이 리멤버 라스트 이어.", ko: "음, 작년이 기억납니다." },
      { role: "Past 1", en: "I had a plan with my friend.", pron: "아이 해더 플랜 / 윗 마이 프렌드.", ko: "친구와 약속이 있었습니다." },
      { role: "Past 2", en: "But I was very sick.", pron: "벗 아이 워즈 / 베리 식.", ko: "그런데 제가 많이 아팠습니다." },
      { role: "Past 3", en: "So I called my friend.", pron: "쏘 아이 콜드 / 마이 프렌드.", ko: "그래서 친구에게 전화했습니다." },
      { role: "Solved", en: "We met next week instead.", pron: "위 멧 / 넥스트 윅 인스테드.", ko: "대신 다음 주에 만났습니다." },
      { role: "결론", en: "We had fun. Thank you!", pron: "위 해드 펀. / 땡큐!", ko: "재미있게 놀았습니다. 감사합니다!" }
    ]
  },
  {
    id: "Q14",
    bundle: "마무리 (14~15)",
    type: "14번 · 묘사",
    title: "14번: 여행 / 교통 묘사",
    situationKo: "좋아하는 국내 여행지나 인천 교통을 설명해 주세요!",
    catchKeywords: ["travel / trip (여행)", "bus / subway (대중교통)", "weather (날씨)"],
    strategyTip: "💡 제주도·부산 좋아함 + 바다 예쁨 + 인천 버스/지하철 좋음!",
    qEn: "Tell me about a trip or your city.",
    qPron: "텔미 어바웃어 트립 / 오어 유어 시티.",
    qKo: "여행이나 당신의 도시에 대해 말해주세요.",
    sentences: [
      { role: "서론", en: "Good question! I like domestic trips.", pron: "굿 퀘스천! / 아이 라이크 도메스틱 트립스.", ko: "좋은 질문이네요! 국내 여행을 좋아합니다." },
      { role: "Where", en: "My favorite place is Jeju Island.", pron: "마이 페이버릿 플레이스 / 이즈 제주 아일랜드.", ko: "가장 좋아하는 곳은 제주도입니다." },
      { role: "What", en: "The beach is very pretty.", pron: "더 비치 / 이즈 베리 프리티.", ko: "바다가 정말 예쁩니다." },
      { role: "Food", en: "And the food is delicious.", pron: "앤 더 푸드 / 이즈 딜리셔스.", ko: "그리고 음식이 맛있습니다." },
      { role: "Incheon", en: "In Incheon, buses and subways are good.", pron: "인 인천, / 버시즈 앤 서브웨이즈 / 아 굿.", ko: "인천은 버스와 지하철이 좋습니다." },
      { role: "결론", en: "I love my city. Thank you!", pron: "아이 러브 마이 시티. / 땡큐!", ko: "제 도시가 좋습니다. 감사합니다!" }
    ]
  },
  {
    id: "Q15",
    bundle: "마무리 (14~15)",
    type: "15번 · ★역질문★",
    title: "15번: Eva에게 질문하기",
    situationKo: "에바(Eva)에게 방금 주제로 질문 3가지를 해보세요!",
    catchKeywords: ["ask me some questions (나에게 질문해 봐)"],
    strategyTip: "💡 에바에게 짧은 질문 3개 + 'I am just curious!'로 끝내면 보너스 점수!",
    qEn: "Ask me three questions about my home or trips.",
    qPron: "애스크미 쓰리 퀘스천즈 / 어바웃 마이 홈 오어 트립스.",
    qKo: "제 집이나 여행에 대해 질문 3개를 해보세요.",
    sentences: [
      { role: "서론", en: "Okay, Eva! I have three questions.", pron: "오케이, 에바! / 아이 해브 쓰리 퀘스천즈.", ko: "좋아요, 에바! 질문이 세 개 있어요." },
      { role: "Where", en: "First, where do you live?", pron: "퍼스트, / 웨어 두유 리브?", ko: "첫째, 어디에 사세요?" },
      { role: "What", en: "Second, what do you do at home?", pron: "세컨드, / 왓 두유 두 앳 홈?", ko: "둘째, 집에서 무엇을 하세요?" },
      { role: "Who", en: "Third, who do you go with?", pron: "써드, / 후 두유 고 윗?", ko: "셋째, 누구와 같이 가세요?" },
      { role: "결론", en: "I am just curious. Thank you!", pron: "아엠 저스트 큐리어스. / 땡큐!", ko: "그냥 궁금해요. 감사합니다!" }
    ]
  }
];
