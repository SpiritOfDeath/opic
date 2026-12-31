// ==========================================
// OPIc Green 5 - 초압축 핵심 5문항 (쉬운 연음 발음 적용)
// 인천 · 단독주택 설정 / 단기 IM1 취득용
// ==========================================
const QUESTIONS = [
  // [1] 묘사 틀 (Q01 자기소개 + Q02 집 + Q05 공원 + Q08 취미 + Q14 여행 공통)
  {
    id: "Q01",
    bundle: "틀 1 · 묘사 만능",
    type: "자기소개 / 묘사",
    title: "1. 묘사 틀 (집)",
    situationKo: "자기소개, 집, 공원, 취미, 여행지 등을 설명해 달라고 할 때!",
    catchKeywords: [
      "yourself (자기소개)",
      "tell me about (묘사)",
      "look like (생김새)",
      "favorite (좋아하는)"
    ],
    strategyTip: "💡 공원이 나오면 house→park, 여행은 Jeju Island로 단어 하나만 바꿔 끼우세요.",
    qEn: "Tell me about yourself or your home. What does it look like?",
    qPron: "텔미 어바웃 유어셀프 / 오어 유어 홈. / 왓 더짓 룩라이크?",
    qKo: "본인이나 현재 사는 집에 대해 말해주세요. 어떻게 생겼나요?",
    sentences: [
      {
        role: "서론",
        en: "Good question! I live in a house.",
        pron: "굿 퀘스천! / 아이 리빈어 하우스.",
        ko: "좋은 질문이네요! 저는 단독주택에 삽니다."
      },
      {
        role: "Where",
        en: "My house is in Incheon.",
        pron: "마이 하우스 / 이진 인천.",
        ko: "우리 집은 인천에 있습니다."
      },
      {
        role: "특징",
        en: "It is small, quiet, and clean.",
        pron: "이리즈 스몰, / 콰이엇, / 앤 클린.",
        ko: "작고, 조용하고, 깨끗합니다."
      },
      {
        role: "There is",
        en: "There is a big TV and a sofa.",
        pron: "데어 리저 빅 티비 / 앤어 소파.",
        ko: "큰 TV와 소파가 있습니다."
      },
      {
        role: "결론",
        en: "I love my house. Thank you!",
        pron: "아이 러브 마이 하우스. / 땡큐!",
        ko: "저는 우리 집을 좋아합니다. 감사합니다!"
      }
    ]
  },

  // [2] 루틴 틀 (Q03 집 루틴 + Q06 공원/운동 + Q09 요리/쇼핑/카페 공통)
  {
    id: "Q02",
    bundle: "틀 2 · 루틴 만능",
    type: "평일/주말 습관",
    title: "2. 루틴 틀 (습관)",
    situationKo: "집, 공원, 카페, 쇼핑에서 평일·주말에 주로 무엇을 하는지 물을 때!",
    catchKeywords: [
      "usually do (주로 하는 일)",
      "weekdays / weekends (평일/주말)",
      "before / after (전/후 습관)"
    ],
    strategyTip: "💡 평일엔 바쁨 → 쉼 / 주말엔 시간 있음 → 걷거나 영화 봄 + 휴대폰 확인!",
    qEn: "What do you usually do on weekdays and on weekends?",
    qPron: "왓 두유 유주얼리 두 / 온 윅데이즈 앤 온 위켄즈?",
    qKo: "평일과 주말에 주로 무엇을 하시나요?",
    sentences: [
      {
        role: "평일",
        en: "On weekdays, I am very busy.",
        pron: "온 윅데이즈, / 아엠 베리 비지.",
        ko: "평일에는 매우 바쁩니다."
      },
      {
        role: "휴식",
        en: "So I rest and watch YouTube.",
        pron: "쏘 아이 레스트 / 앤 와치 유튜브.",
        ko: "그래서 쉬면서 유튜브를 봅니다."
      },
      {
        role: "주말",
        en: "On weekends, I have free time.",
        pron: "온 위켄즈, / 아이 해브 프리 타임.",
        ko: "주말에는 여유 시간이 있습니다."
      },
      {
        role: "스마트폰",
        en: "I check my phone and go to the park.",
        pron: "아이 체크 마이 폰 / 앤 고투더 파크.",
        ko: "휴대폰을 확인하고 공원에 갑니다."
      },
      {
        role: "결론",
        en: "It makes me happy. Thank you!",
        pron: "잇 메익스미 해피. / 땡큐!",
        ko: "기분이 좋아집니다. 감사합니다!"
      }
    ]
  },

  // [3] 과거 경험 틀 (Q04 집 변화 + Q07 공원 경험 + Q10 돌발 + Q13 과거 취소 공통)
  {
    id: "Q03",
    bundle: "틀 3 · 과거 만능",
    type: "과거 경험 / 변화",
    title: "3. 과거 틀 (경험)",
    situationKo: "최근, 어릴 적, 기억에 남는 일, 예상치 못한 사건을 물을 때!",
    catchKeywords: [
      "memorable (기억에 남는)",
      "last time / recently (최근)",
      "past / problem (과거/사건)"
    ],
    strategyTip: "💡 과거 동사 4개(went / was / ate / took)만 또박또박 발음하면 IM1 통과!",
    qEn: "Tell me about a memorable experience you had recently.",
    qPron: "텔미 어바웃 어 메모러블 / 익스피리언스 유 해드 리슨틀리.",
    qKo: "최근에 겪었던 기억에 남는 경험을 말해주세요.",
    sentences: [
      {
        role: "과거1",
        en: "Last month, I went to the park.",
        pron: "라스트 먼쓰, / 아이 웬투더 파크.",
        ko: "지난달에 공원에 갔습니다."
      },
      {
        role: "과거2",
        en: "The weather was very sunny.",
        pron: "더 웨더 / 워즈 베리 써니.",
        ko: "날씨가 매우 맑았습니다."
      },
      {
        role: "과거3",
        en: "We ate chicken and pizza.",
        pron: "위 에이트 치킨 / 앤 피자.",
        ko: "우리는 치킨과 피자를 먹었습니다."
      },
      {
        role: "과거4",
        en: "We took many pictures there.",
        pron: "위 툭 매니 / 픽처스 데어.",
        ko: "거기서 사진을 많이 찍었습니다."
      },
      {
        role: "결론",
        en: "It was so fun! Thank you!",
        pron: "잇 워즈 쏘 펀! / 땡큐!",
        ko: "정말 재미있었습니다! 감사합니다!"
      }
    ]
  },

  // [4] 질문 3개 틀 (Q11 롤플레이 질문 + Q15 Eva 역질문 공통)
  {
    id: "Q04",
    bundle: "틀 4 · 질문 만능",
    type: "11번 / 15번 질문",
    title: "4. 질문 틀 (3개)",
    situationKo: "직원이나 에바(Eva)에게 질문 3~4개를 해보라고 할 때!",
    catchKeywords: [
      "ask three questions (질문 3개)",
      "ask me some questions (나에게 질문)",
      "store / theater / home (장소)"
    ],
    strategyTip: "💡 What time? / Where? / How much? 딱 3개면 11번과 15번 모두 해결!",
    qEn: "Ask me three or four questions about this place.",
    qPron: "애스크미 쓰리 오어 포 퀘스천즈 / 어바웃 디스 플레이스.",
    qKo: "이곳에 대해 저에게 질문 3~4개를 해보세요.",
    sentences: [
      {
        role: "서론",
        en: "Hello! I have three questions.",
        pron: "헬로! / 아이 해브 쓰리 퀘스천즈.",
        ko: "안녕하세요! 질문이 세 개 있습니다."
      },
      {
        role: "질문1",
        en: "First, what time do you open?",
        pron: "퍼스트, / 왓 타임 두유 오픈?",
        ko: "첫째, 몇 시에 문을 여나요?"
      },
      {
        role: "질문2",
        en: "Second, where is it?",
        pron: "세컨드, / 웨어 이짓?",
        ko: "둘째, 어디에 있나요?"
      },
      {
        role: "질문3",
        en: "Third, how much is it?",
        pron: "써드, / 하우머치 이짓?",
        ko: "셋째, 얼마인가요?"
      },
      {
        role: "결론",
        en: "I am just curious. Thank you!",
        pron: "아엠 저스트 큐리어스. / 땡큐!",
        ko: "그냥 궁금합니다. 감사합니다!"
      }
    ]
  },

  // [5] 취소/문제 해결 틀 (Q12 약속 취소 / 상품 교환·환불 공통)
  {
    id: "Q05",
    bundle: "틀 5 · 취소 만능",
    type: "12번 문제 해결",
    title: "5. 취소 틀 (대안)",
    situationKo: "아파서 약속을 취소하거나, 주문·물건에 문제가 생겼을 때!",
    catchKeywords: [
      "problem (문제 발생)",
      "cannot go / cancel (취소)",
      "alternative / new plan (대안)"
    ],
    strategyTip: "💡 IM1은 이 5문장으로만 쿨하게 넘겨도 감점 걱정 없습니다.",
    qEn: "There is a problem. Explain it and suggest a new plan.",
    qPron: "데어 리저 프라블럼. / 익스플레인 잇 앤 서제스트 어 뉴 플랜.",
    qKo: "문제가 생겼습니다. 설명하고 새 계획을 제안하세요.",
    sentences: [
      {
        role: "사과",
        en: "Hi, I am very sorry.",
        pron: "하이, / 아엠 베리 쏘리.",
        ko: "안녕하세요, 정말 미안합니다."
      },
      {
        role: "이유",
        en: "I am sick today.",
        pron: "아엠 식 / 투데이.",
        ko: "제가 오늘 아픕니다."
      },
      {
        role: "불가",
        en: "So I cannot go today.",
        pron: "쏘 아이 캔낫 / 고 투데이.",
        ko: "그래서 오늘 갈 수 없습니다."
      },
      {
        role: "대안",
        en: "Can we meet next week?",
        pron: "캔위 밋 / 넥스트 윅?",
        ko: "다음 주에 만날 수 있을까요?"
      },
      {
        role: "결론",
        en: "Sorry again! Bye!",
        pron: "쏘리 어게인! / 바이!",
        ko: "다시 한번 미안합니다! 안녕히 계세요!"
      }
    ]
  }
];
