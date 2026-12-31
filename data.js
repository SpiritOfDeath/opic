// ==========================================
// OPIc Green 15 데이터 파일
// 문장, 한글 발음(pron), 해석(ko), 키워드 수정은 이 파일만 고치면 됩니다!
// ==========================================
const QUESTIONS = [
  // [1번] 필수 자기소개
  {
    id: "Q01",
    bundle: "오프닝 · 1번",
    type: "자기소개",
    title: "1번: 자기소개",
    situationKo: "본인에 대해 간단히 소개해 주세요! (어디 살고, 취미가 뭔가요?)",
    catchKeywords: ["tell me about yourself (자기소개)"],
    strategyTip: "💡 [그린오픽 팁] 인사 ➔ 사는 곳(인천 단독주택) ➔ 좋아하는 이유 ➔ 취미 ➔ 마무리 인사로 깔끔하게 끝내세요.",
    qEn: "Let's start the interview now. Tell me something about yourself.",
    qPron: "레츠 스타트 디 인터뷰 나우. 텔 미 썸씽 어바웃 유어셀프.",
    qKo: "지금 인터뷰를 시작하겠습니다. 본인에 대해 이야기해 주세요.",
    sentences: [
      {
        role: "인사",
        en: "Hello, Eva! Nice to meet you.",
        pron: "헬로, 에바! 나이스 투 밋 유.",
        ko: "안녕하세요, 에바! 만나서 반갑습니다."
      },
      {
        role: "Where (거주지)",
        en: "I live in a cozy house in Incheon.",
        pron: "아이 리브 인 어 코지 하우스 인 인천.",
        ko: "저는 인천에 있는 아늑한 단독주택에 살고 있습니다."
      },
      {
        role: "Why (이유)",
        en: "I really love my house because it is very quiet and comfortable.",
        pron: "아이 리얼리 러브 마이 하우스 비커즈 잇 이즈 베리 콰이엇 앤 컴포터블.",
        ko: "우리 집이 매우 조용하고 편안해서 정말 좋아합니다."
      },
      {
        role: "What (취미)",
        en: "In my free time, I usually watch movies or listen to music at home.",
        pron: "인 마이 프리 타임, 아이 유주얼리 와치 무비즈 오어 리슨 투 뮤직 앳 홈.",
        ko: "여가 시간에는 주로 집에서 영화를 보거나 음악을 듣습니다."
      },
      {
        role: "When (주말)",
        en: "Also, on weekends, I like going to the park near my house.",
        pron: "올소, 온 위켄즈, 아이 라이크 고잉 투 더 파크 니어 마이 하우스.",
        ko: "또한 주말에는 집 근처 공원에 가는 것을 좋아합니다."
      },
      {
        role: "결론",
        en: "In conclusion, I am very excited to take this test today. Thank you!",
        pron: "인 컨클루전, 아이 엠 베리 익사이티드 투 테이크 디스 테스트 투데이. 땡큐!",
        ko: "결론적으로 오늘 이 시험을 보게 되어 매우 설렙니다. 감사합니다!"
      }
    ]
  },

  // [콤보 1: Q02 ~ Q04] 거주지 / 집 (인천 단독주택)
  {
    id: "Q02",
    bundle: "콤보 1 묶음 (집/거주지)",
    type: "2번 · 전반적 묘사",
    title: "2번: 현재 사는 집 묘사",
    situationKo: "현재 어떤 집에 사나요? 집 내부와 좋아하는 공간을 묘사해 주세요!",
    catchKeywords: ["your home / house (당신의 집)", "look like (어떻게 생겼나)", "favorite room (좋아하는 방)"],
    strategyTip: "💡 서론(Wow, good question!) ➔ Where(인천 단독주택) ➔ What(There are TV, sofa...) ➔ 결론(In conclusion, I love my house!)",
    qEn: "Tell me about your home. What does it look like, and what is your favorite room?",
    qPron: "텔 미 어바웃 유어 홈. 왓 더즈 잇 룩 라이크, 앤 왓 이즈 유어 페이버릿 룸?",
    qKo: "당신의 집에 대해 말해주세요. 어떻게 생겼고, 가장 좋아하는 방은 어디인가요?",
    sentences: [
      {
        role: "서론 공식",
        en: "Wow, that is a good question! Well, let me tell you about my house.",
        pron: "와우, 댓 이즈 어 굿 퀘스천! 웰, 렛 미 텔 유 어바웃 마이 하우스.",
        ko: "와, 좋은 질문이네요! 음, 우리 집에 대해 말씀드릴게요."
      },
      {
        role: "Where (장소)",
        en: "I live in a cozy house in Incheon, and it has a small yard.",
        pron: "아이 리브 인 어 코지 하우스 인 인천, 앤 잇 해즈 어 스몰 야드.",
        ko: "저는 인천의 아늑한 단독주택에 살며, 작은 마당이 있습니다."
      },
      {
        role: "What (사물묘사)",
        en: "My favorite room is the living room. There are a big TV, a table, and a sofa.",
        pron: "마이 페이버릿 룸 이즈 더 리빙 룸. 데어 아 어 빅 티비, 어 테이블, 앤 어 소파.",
        ko: "가장 좋아하는 방은 거실입니다. 큰 TV와 테이블, 소파가 있습니다."
      },
      {
        role: "Why (이유)",
        en: "I like watching Netflix on the sofa because it is very fun and relaxing.",
        pron: "아이 라이크 와칭 넷플릭스 온 더 소파 비커즈 잇 이즈 베리 펀 앤 릴랙싱.",
        ko: "매우 재밌고 편안해서 소파에서 넷플릭스 보는 것을 좋아합니다."
      },
      {
        role: "결론 공식",
        en: "In conclusion, I love my house because it is very good! Thank you.",
        pron: "인 컨클루전, 아이 러브 마이 하우스 비커즈 잇 이즈 베리 굿! 땡큐.",
        ko: "결론적으로 저는 우리 집이 너무 좋아서 정말 사랑합니다! 감사합니다."
      }
    ]
  },
  {
    id: "Q03",
    bundle: "콤보 1 묶음 (집/거주지)",
    type: "3번 · 루틴/습관",
    title: "3번: 집에서 하는 일 (루틴)",
    situationKo: "집에서 평일과 주말(또는 집콕 휴가 때) 주로 무엇을 하나요?",
    catchKeywords: ["usually do at home (집에서 주로 하는 일)", "weekdays / weekends (평일/주말)", "staycation (집콕 휴가)"],
    strategyTip: "💡 평일(When)에는 바빠서 쉬고, 주말(When)에는 요리(What)하고 영화 본다고 대비시키면 끝납니다.",
    qEn: "What do you usually do at home on weekdays and on weekends?",
    qPron: "왓 두 유 유주얼리 두 앳 홈 온 윅데이즈 앤 온 위켄즈?",
    qKo: "평일과 주말에 집에서 주로 무엇을 하시나요?",
    sentences: [
      {
        role: "서론 공식",
        en: "Well, let me tell you about what I usually do at home.",
        pron: "웰, 렛 미 텔 유 어바웃 왓 아이 유주얼리 두 앳 홈.",
        ko: "음, 제가 집에서 주로 무엇을 하는지 말씀드릴게요."
      },
      {
        role: "When 1 (평일)",
        en: "On weekdays, I am quite busy, so I usually rest in my house.",
        pron: "온 윅데이즈, 아이 엠 콰이트 비지, 소 아이 유주얼리 레스트 인 마이 하우스.",
        ko: "평일에는 꽤 바빠서 주로 우리 단독주택에서 쉽니다."
      },
      {
        role: "What 1 (활동)",
        en: "Thanks to my smartphone, I listen to music or watch YouTube videos.",
        pron: "땡스 투 마이 스마트폰, 아이 리슨 투 뮤직 오어 와치 유튜브 비디오즈.",
        ko: "스마트폰 덕분에 음악을 듣거나 유튜브 영상을 봅니다."
      },
      {
        role: "When 2 (주말)",
        en: "However, on weekends, I have more free time, so I cook delicious food and watch movies.",
        pron: "하우에버, 온 위켄즈, 아이 해브 모어 프리 타임, 소 아이 쿡 딜리셔스 푸드 앤 와치 무비즈.",
        ko: "하지만 주말에는 여유 시간이 많아서 맛있는 요리를 하고 영화를 봅니다."
      },
      {
        role: "결론 공식",
        en: "In conclusion, staying at home helps me relieve my stress. Thank you!",
        pron: "인 컨클루전, 스테잉 앳 홈 헬프스 미 릴리브 마이 스트레스. 땡큐!",
        ko: "결론적으로 집에 머무는 것은 스트레스를 푸는 데 큰 도움이 됩니다!"
      }
    ]
  },
  {
    id: "Q04",
    bundle: "콤보 1 묶음 (집/거주지)",
    type: "4번 · 과거 비교/경험",
    title: "4번: 예전 집 vs 현재 집",
    situationKo: "과거에 살던 집과 현재 사는 집은 어떻게 다른가요? (또는 집 관련 변화)",
    catchKeywords: ["past vs now (과거와 현재)", "child / first (어릴 때/처음)", "changed / different (변화/차이)"],
    strategyTip: "💡 과거에는 아파트(apartment)에 살았지만, 지금은 인천 단독주택(house)에 산다고 비교하세요.",
    qEn: "How is your current home different from the home you lived in when you were a child?",
    qPron: "하우 이즈 유어 커런트 홈 디퍼런트 프롬 더 홈 유 리브드 인 웬 유 워 어 차일드?",
    qKo: "지금 사는 집은 과거(어릴 적)에 살던 집과 어떻게 다른가요?",
    sentences: [
      {
        role: "서론 공식",
        en: "Wow, that is a good question! Let me talk about my past and current home.",
        pron: "와우, 댓 이즈 어 굿 퀘스천! 렛 미 톡 어바웃 마이 패스트 앤 커런트 홈.",
        ko: "와, 좋은 질문이네요! 제 과거와 현재 집에 대해 말씀드릴게요."
      },
      {
        role: "Past (과거)",
        en: "In the past, I used to live in an apartment with my family.",
        pron: "인 더 패스트, 아이 유즈드 투 리브 인 언 어파트먼트 윗 마이 패밀리.",
        ko: "과거에는 가족들과 함께 아파트에 살았었습니다."
      },
      {
        role: "Now (현재)",
        en: "However, now I live in a cozy house in Incheon.",
        pron: "하우에버, 나우 아이 리브 인 어 코지 하우스 인 인천.",
        ko: "하지만 지금은 인천에 있는 아늑한 단독주택에 살고 있습니다."
      },
      {
        role: "What (차이점)",
        en: "There is a nice small yard in my house now, so it is much quieter and more comfortable.",
        pron: "데어 이즈 어 나이스 스몰 야드 인 마이 하우스 나우, 소 잇 이즈 머치 콰이어터 앤 모어 컴포터블.",
        ko: "지금은 집에 멋진 작은 마당이 있어서 훨씬 조용하고 편안합니다."
      },
      {
        role: "결론 공식",
        en: "In conclusion, I was so happy when I moved to this house! Thank you.",
        pron: "인 컨클루전, 아이 워즈 소 해피 웬 아이 무브드 투 디스 하우스! 땡큐.",
        ko: "결론적으로 이 단독주택으로 이사 왔을 때 정말 행복했습니다! 감사합니다."
      }
    ]
  },

  // [콤보 2: Q05 ~ Q07] 공원 / 걷기 / 조깅
  {
    id: "Q05",
    bundle: "콤보 2 묶음 (공원/산책)",
    type: "5번 · 전반적 묘사",
    title: "5번: 자주 가는 공원 묘사",
    situationKo: "자주 가는 공원은 어디에 있고 어떻게 생겼나요? 왜 좋아하나요?",
    catchKeywords: ["favorite park (좋아하는 공원)", "where / look like (위치/모습)", "why do you like (좋아하는 이유)"],
    strategyTip: "💡 2번(집 묘사)과 똑같이 서론 ➔ Where(인천 집 근처 5분) ➔ What(There are trees...) ➔ 결론 순서입니다!",
    qEn: "You indicated that you go to parks. Tell me about a park you like to visit and what it looks like.",
    qPron: "유 인디케이티드 댓 유 고 투 파크스. 텔 미 어바웃 어 파크 유 라이크 투 비짓 앤 왓 잇 룩스 라이크.",
    qKo: "공원에 간다고 선택하셨습니다. 자주 가는 공원이 어떻게 생겼는지 묘사해 주세요.",
    sentences: [
      {
        role: "서론 공식",
        en: "Well, let me tell you about my favorite park.",
        pron: "웰, 렛 미 텔 유 어바웃 마이 페이버릿 파크.",
        ko: "음, 제가 가장 좋아하는 공원에 대해 말씀드릴게요."
      },
      {
        role: "Where (위치)",
        en: "It is a nice park in Incheon near my house. It takes only 5 minutes on foot.",
        pron: "잇 이즈 어 나이스 파크 인 인천 니어 마이 하우스. 잇 테익스 온리 파이브 미닛츠 온 풋.",
        ko: "우리 집 근처 인천에 있는 좋은 공원입니다. 걸어서 5분밖에 안 걸립니다."
      },
      {
        role: "What (There are)",
        en: "There are many green trees, beautiful flowers, and a nice walking track.",
        pron: "데어 아 매니 그린 트리즈, 뷰티풀 플라워즈, 앤 어 나이스 워킹 트랙.",
        ko: "그곳에는 푸른 나무들과 아름다운 꽃들, 그리고 좋은 산책로가 있습니다."
      },
      {
        role: "Why (이유)",
        en: "I like going there because the air is very fresh and clean.",
        pron: "아이 라이크 고잉 데어 비커즈 디 에어 이즈 베리 프레쉬 앤 클린.",
        ko: "공기가 매우 상쾌하고 깨끗해서 그곳에 가는 것을 좋아합니다."
      },
      {
        role: "결론 공식",
        en: "In conclusion, I love this park because it is very good for my health!",
        pron: "인 컨클루전, 아이 러브 디스 파크 비커즈 잇 이즈 베리 굿 포 마이 헬스!",
        ko: "결론적으로 제 건강에 매우 좋아서 이 공원을 정말 사랑합니다!"
      }
    ]
  },
  {
    id: "Q06",
    bundle: "콤보 2 묶음 (공원/산책)",
    type: "6번 · 루틴/운동습관",
    title: "6번: 공원 산책 & 운동 루틴",
    situationKo: "공원에 가면 주로 누구와 무엇을 하나요? 평소에 운동(걷기/조깅)은 어떻게 하나요?",
    catchKeywords: ["what do you do at the park (공원에서 하는 일)", "jogging / walking (조깅/걷기)", "who do you go with (누구와 함께)"],
    strategyTip: "💡 공원 루틴, 걷기, 조깅, 운동안함 서베이를 이 답변 하나로 모두 커버합니다.",
    qEn: "What do you usually do when you go to the park, and how do you exercise?",
    qPron: "왓 두 유 유주얼리 두 웬 유 고 투 더 파크, 앤 하우 두 유 엑서사이즈?",
    qKo: "공원에 가면 주로 무엇을 하며, 평소 운동은 어떻게 하시나요?",
    sentences: [
      {
        role: "서론 공식",
        en: "Wow, that is a good question! Let me talk about my routine at the park.",
        pron: "와우, 댓 이즈 어 굿 퀘스천! 렛 미 톡 어바웃 마이 루틴 앳 더 파크.",
        ko: "와, 좋은 질문이네요! 공원에서의 제 루틴을 말씀드릴게요."
      },
      {
        role: "When & Who",
        en: "On weekends, I usually go to the park near my house with my best friend.",
        pron: "온 위켄즈, 아이 유주얼리 고 투 더 파크 니어 마이 하우스 윗 마이 베스트 프렌드.",
        ko: "주말마다 저는 주로 가장 친한 친구와 집 근처 공원에 갑니다."
      },
      {
        role: "What (운동)",
        en: "Honestly, I do not like tough sports, so we walk or jog for an hour.",
        pron: "어니스틀리, 아이 두 낫 라이크 터프 스포츠, 소 위 워크 오어 조그 포 언 아워.",
        ko: "솔직히 격한 운동은 안 좋아해서, 우리는 1시간 동안 걷거나 조깅을 합니다."
      },
      {
        role: "How (스마트폰)",
        en: "Thanks to my smartphone, I always listen to energetic K-pop music while walking.",
        pron: "땡스 투 마이 스마트폰, 아이 올웨이즈 리슨 투 에너제틱 케이팝 뮤직 와일 워킹.",
        ko: "스마트폰 덕분에 걸으면서 항상 신나는 케이팝 음악을 듣습니다."
      },
      {
        role: "결론 공식",
        en: "In conclusion, walking at the park helps me relieve my stress and refresh my mind!",
        pron: "인 컨클루전, 워킹 앳 더 파크 헬프스 미 릴리브 마이 스트레스 앤 리프레쉬 마이 마인드!",
        ko: "결론적으로 공원 산책은 스트레스를 풀고 기분을 전환하는 데 큰 도움이 됩니다!"
      }
    ]
  },
  {
    id: "Q07",
    bundle: "콤보 2 묶음 (공원/산책)",
    type: "7번 · 과거 경험",
    title: "7번: 공원 기억에 남는 경험",
    situationKo: "공원에 갔을 때나 운동할 때 겪었던 가장 기억에 남는(최근) 과거 경험은 무엇인가요?",
    catchKeywords: ["memorable experience (기억에 남는 경험)", "last time / recently (가장 최근)", "happened at a park (공원에서 있었던 일)"],
    strategyTip: "💡 과거 동사(went, ate, was, took)를 또박또박 발음하고 'In conclusion, it was so fun and exciting!'으로 끝내세요.",
    qEn: "Tell me about a memorable experience you had at a park recently.",
    qPron: "텔 미 어바웃 어 메모러블 익스피리언스 유 해드 앳 어 파크 리슨틀리.",
    qKo: "최근 공원에서 겪었던 기억에 남는 경험에 대해 이야기해 주세요.",
    sentences: [
      {
        role: "서론 공식",
        en: "Well, let me tell you about a memorable experience at the park.",
        pron: "웰, 렛 미 텔 유 어바웃 어 메모러블 익스피리언스 앳 더 파크.",
        ko: "음, 공원에서 있었던 기억에 남는 경험을 말씀드릴게요."
      },
      {
        role: "When & Who",
        en: "Last month, I went to the park in Incheon with my best friend on a sunny weekend.",
        pron: "라스트 먼쓰, 아이 웬트 투 더 파크 인 인천 윗 마이 베스트 프렌드 온 어 써니 위켄드.",
        ko: "지난달 화창한 주말에 절친과 함께 인천에 있는 공원에 갔습니다."
      },
      {
        role: "What 1 (과거)",
        en: "We walked together, and we ate delicious chicken and pizza on a bench.",
        pron: "위 워크드 투게더, 앤 위 에이트 딜리셔스 치킨 앤 피자 온 어 벤치.",
        ko: "함께 산책하고 벤치에 앉아 맛있는 치킨과 피자를 먹었습니다."
      },
      {
        role: "What 2 (과거)",
        en: "Also, the weather was so great, so we took many pictures with our smartphones.",
        pron: "올소, 더 웨더 워즈 소 그레이트, 소 위 툭 매니 픽처스 윗 아워 스마트폰즈.",
        ko: "날씨도 정말 좋아서 스마트폰으로 사진도 많이 찍었습니다."
      },
      {
        role: "과거 결론 공식",
        en: "In conclusion, it was so fun and exciting! It was an unforgettable day.",
        pron: "인 컨클루전, 잇 워즈 소 펀 앤 익사이팅! 잇 워즈 언 언포게터블 데이.",
        ko: "결론적으로 정말 재미있고 신났습니다! 잊을 수 없는 날이었습니다."
      }
    ]
  },

  // [콤보 3: Q08 ~ Q10] 여가 / 카페 / 영화 / 음악 / 요리 / 쇼핑
  {
    id: "Q08",
    bundle: "콤보 3 묶음 (여가/카페/영화)",
    type: "8번 · 전반적 묘사",
    title: "8번: 여가(영화/카페/음악) 묘사",
    situationKo: "평소 좋아하는 영화 장르, 음악, 혹은 자주 가는 카페/쇼핑 장소는 어떤 곳인가요?",
    catchKeywords: ["kind of movies / music (좋아하는 영화/음악)", "favorite cafe / shopping (단골 카페/쇼핑)", "why do you like (좋아하는 이유)"],
    strategyTip: "💡 영화·카페·음악·쇼핑 중 무엇이 나와도 '좋아하는 것 + 집 근처 인천 카페/집 + 행복함'으로 답합니다.",
    qEn: "Tell me about your favorite leisure activity, such as watching movies, going to cafes, or listening to music.",
    qPron: "텔 미 어바웃 유어 페이버릿 레저 액티비티, 서치 애즈 와칭 무비즈, 고잉 투 카페즈, 오어 리스닝 투 뮤직.",
    qKo: "영화 보기, 카페 가기, 음악 감상 등 가장 좋아하는 여가 활동에 대해 말해주세요.",
    sentences: [
      {
        role: "서론 공식",
        en: "Wow, that is a good question! Let me tell you about my favorite leisure activity.",
        pron: "와우, 댓 이즈 어 굿 퀘스천! 렛 미 텔 유 어바웃 마이 페이버릿 레저 액티비티.",
        ko: "와, 좋은 질문이네요! 제가 가장 좋아하는 여가 활동을 말씀드릴게요."
      },
      {
        role: "What (선호)",
        en: "In my free time, I really like watching action and comedy movies and going to a cozy cafe.",
        pron: "인 마이 프리 타임, 아이 리얼리 라이크 와칭 액션 앤 코미디 무비즈 앤 고잉 투 어 코지 카페.",
        ko: "여가 시간에 저는 액션·코미디 영화를 보거나 아늑한 카페에 가는 것을 좋아합니다."
      },
      {
        role: "Where (장소)",
        en: "There is a nice cafe near my house in Incheon, and the atmosphere is very trendy.",
        pron: "데어 이즈 어 나이스 카페 니어 마이 하우스 인 인천, 앤 디 앳모스피어 이즈 베리 트렌디.",
        ko: "인천 우리 집 근처에 좋은 카페가 하나 있는데, 분위기가 매우 트렌디합니다."
      },
      {
        role: "Why (이유)",
        en: "I like drinking iced Americano and watching Netflix there because it is easy to enjoy.",
        pron: "아이 라이크 드링킹 아이스드 아메리카노 앤 와칭 넷플릭스 데어 비커즈 잇 이즈 이지 투 인조이.",
        ko: "부담 없이 즐기기 좋아서 그곳에서 아이스 아메리카노를 마시며 넷플릭스 보는 걸 좋아합니다."
      },
      {
        role: "결론 공식",
        en: "In conclusion, I love my hobby because it makes me feel very happy! Thank you.",
        pron: "인 컨클루전, 아이 러브 마이 하비 비커즈 잇 메익스 미 필 베리 해피! 땡큐.",
        ko: "결론적으로 저를 매우 행복하게 해줘서 제 취미를 정말 사랑합니다! 감사합니다."
      }
    ]
  },
  {
    id: "Q09",
    bundle: "콤보 3 묶음 (여가/카페/영화)",
    type: "9번 · 전후 루틴/과정",
    title: "9번: 여가/요리/쇼핑 루틴",
    situationKo: "영화를 보거나, 카페/쇼핑을 가거나, 요리할 때 주로 어떤 순서(습관)로 하나요?",
    catchKeywords: ["before / after (전/후에 하는 일)", "process / how do you make (과정/방법)", "usually order / buy (주로 주문/구매하는 것)"],
    strategyTip: "💡 무엇을 하든 '하기 전에 스마트폰으로 리뷰/레시피/쿠폰을 먼저 검색한다'를 넣으면 100점입니다!",
    qEn: "What do you usually do before and during this activity? Tell me about your routine.",
    qPron: "왓 두 유 유주얼리 두 비포 앤 듀어링 디스 액티비티? 텔 미 어바웃 유어 루틴.",
    qKo: "이 활동을 하기 전과 하는 동안 주로 무엇을 하나요? 당신의 루틴을 말해주세요.",
    sentences: [
      {
        role: "서론 공식",
        en: "Well, let me tell you about my usual routine for this activity.",
        pron: "웰, 렛 미 텔 유 어바웃 마이 유주얼 루틴 포 디스 액티비티.",
        ko: "음, 이 활동을 할 때의 제 평소 루틴을 말씀드릴게요."
      },
      {
        role: "How (스마트폰)",
        en: "Before I do it, I always search for reviews, coupons, or easy recipes on my smartphone.",
        pron: "비포 아이 두 잇, 아이 올웨이즈 서치 포 리뷰즈, 쿠폰즈, 오어 이지 레시피즈 온 마이 스마트폰.",
        ko: "시작하기 전에 항상 스마트폰으로 리뷰나 쿠폰, 혹은 쉬운 레시피를 검색합니다."
      },
      {
        role: "Why (편리함)",
        en: "Thanks to my smartphone, it is very fast and helps me save money.",
        pron: "땡스 투 마이 스마트폰, 잇 이즈 베리 패스트 앤 헬프스 미 세이브 머니.",
        ko: "스마트폰 덕분에 매우 빠르고 돈을 절약하는 데 도움이 됩니다."
      },
      {
        role: "What (행동)",
        en: "On weekends, I enjoy delicious food, take many pictures, and talk with my friend.",
        pron: "온 위켄즈, 아이 인조이 딜리셔스 푸드, 테이크 매니 픽처스, 앤 톡 윗 마이 프렌드.",
        ko: "주말에는 맛있는 음식을 즐기고 사진도 많이 찍으며 친구와 수다를 떱니다."
      },
      {
        role: "결론 공식",
        en: "In conclusion, this routine is a very important part of my life. Thank you!",
        pron: "인 컨클루전, 디스 루틴 이즈 어 베리 임포턴트 파트 오브 마이 라이프. 땡큐!",
        ko: "결론적으로 이 루틴은 제 삶에서 아주 중요한 부분입니다. 감사합니다!"
      }
    ]
  },
  {
    id: "Q10",
    bundle: "콤보 3 묶음 (여가/카페/영화)",
    type: "10번 · 과거 사건/경험",
    title: "10번: 예상치 못한 사건",
    situationKo: "여가 활동이나 외출/여행 중에 겪었던 기억에 남는 일이나 예상치 못한 문제(사건)가 있었나요?",
    catchKeywords: ["unexpected problem / incident (예상치 못한 사건)", "memorable event (기억에 남는 일)", "while traveling / shopping (여행/쇼핑 도중)"],
    strategyTip: "💡 폭우 + 스마트폰 분실 + 친절한 분이 찾아줘서 해결 = 모든 주제의 3번째 돌발/경험 문항에 통합니다!",
    qEn: "Tell me about a memorable or unexpected incident you experienced during your free time.",
    qPron: "텔 미 어바웃 어 메모러블 오어 언익스펙티드 인시던트 유 익스피리언스트 듀어링 유어 프리 타임.",
    qKo: "여가 시간 도중 겪었던 기억에 남거나 예상치 못한 사건에 대해 말해주세요.",
    sentences: [
      {
        role: "서론 공식",
        en: "Wow, that is a good question! I remember an unexpected incident from a few months ago.",
        pron: "와우, 댓 이즈 어 굿 퀘스천! 아이 리멤버 언 언익스펙티드 인시던트 프롬 어 퓨 먼쓰 어고.",
        ko: "와, 좋은 질문이네요! 몇 달 전에 겪었던 예상치 못한 사건이 떠오릅니다."
      },
      {
        role: "When & What",
        en: "At that time, I went out with my friend, but it suddenly rained heavily.",
        pron: "앳 댓 타임, 아이 웬트 아웃 윗 마이 프렌드, 벗 잇 서든리 레인드 헤빌리.",
        ko: "그때 친구와 외출했는데 갑자기 비가 억수같이 내렸습니다."
      },
      {
        role: "Problem (위기)",
        en: "Even worse, I lost my smartphone there, so I felt very embarrassed and upset.",
        pron: "이븐 워스, 아이 로스트 마이 스마트폰 데어, 소 아이 펠트 베리 임배러스드 앤 업셋.",
        ko: "설상가상으로 그곳에서 스마트폰까지 잃어버려 매우 당황스럽고 속상했습니다."
      },
      {
        role: "Solution (해결)",
        en: "Fortunately, a kind person found my phone, so everything worked out well in the end.",
        pron: "포추니틀리, 어 카인드 퍼슨 파운드 마이 폰, 소 에브리씽 워크드 아웃 웰 인 디 엔드.",
        ko: "다행히 친절한 분이 휴대폰을 찾아주셔서 결국 다 잘 해결되었습니다."
      },
      {
        role: "과거 결론 공식",
        en: "In conclusion, it was a bit scary at first, but it became an unforgettable memory!",
        pron: "인 컨클루전, 잇 워즈 어 빗 스케어리 앳 퍼스트, 벗 잇 비케임 언 언포게터블 메모리!",
        ko: "결론적으로 처음엔 조금 무서웠지만 잊을 수 없는 추억이 되었습니다!"
      }
    ]
  },

  // [롤플레이 묶음: Q11 ~ Q13]
  {
    id: "Q11",
    bundle: "롤플레이 묶음 (11~13번)",
    type: "11번 · 질문하기 롤플레이",
    title: "11번: 질문 3개 하기",
    situationKo: "새로 생긴 식당/영화관/상점에 가려고 합니다. 직원에게 질문 3~4개를 해보세요!",
    catchKeywords: ["ask three or four questions (질문 3~4개 하기)", "buy a ticket / reservation (예매/예약 문의)", "new restaurant / store (새 식당/가게 문의)"],
    strategyTip: "💡 육하원칙(When 몇 시 / Where 어디 / How much 얼마 / 할인)으로 짧게 3개만 묻고 바로 넘기세요!",
    qEn: "I work at the place you want to visit. Ask me three or four questions to get more information.",
    qPron: "아이 워크 앳 더 플레이스 유 원트 투 비짓. 애스크 미 쓰리 오어 포 퀘스천즈 투 겟 모어 인포메이션.",
    qKo: "저는 당신이 방문하려는 곳의 직원입니다. 정보를 얻기 위해 저에게 3~4가지 질문을 해보세요.",
    sentences: [
      {
        role: "인사 & 서론",
        en: "Hello! I have some questions about this place.",
        pron: "헬로! 아이 해브 썸 퀘스천즈 어바웃 디스 플레이스.",
        ko: "안녕하세요! 이곳에 대해 질문이 몇 가지 있습니다."
      },
      {
        role: "When (시간)",
        en: "First, what time does it open and close?",
        pron: "퍼스트, 왓 타임 더즈 잇 오픈 앤 클로즈?",
        ko: "첫째, 몇 시에 문을 열고 닫나요?"
      },
      {
        role: "Where (위치)",
        en: "Second, where is it located? Is it close to Incheon station?",
        pron: "세컨드, 웨어 이즈 잇 로케이티드? 이즈 잇 클로즈 투 인천 스테이션?",
        ko: "둘째, 위치가 어디인가요? 인천역에서 가깝나요?"
      },
      {
        role: "How much (가격)",
        en: "Lastly, how much is it, and can I get a discount?",
        pron: "래스틀리, 하우 머치 이즈 잇, 앤 캔 아이 겟 어 디스카운트?",
        ko: "마지막으로 가격은 얼마이고, 할인을 받을 수 있나요?"
      },
      {
        role: "결론 인사",
        en: "Please let me know. Thank you very much!",
        pron: "플리즈 렛 미 노우. 땡큐 베리 머치!",
        ko: "알려주시면 감사하겠습니다. 정말 고맙습니다!"
      }
    ]
  },
  {
    id: "Q12",
    bundle: "롤플레이 묶음 (11~13번)",
    type: "12번 · 문제해결 (초간단 방어)",
    title: "12번: 약속 취소/문제 대처",
    situationKo: "갑자기 아파서 못 가거나(또는 주문에 문제가 생겼습니다). 상황을 설명하고 대안을 말하세요!",
    catchKeywords: ["problem / situation (문제/상황 발생)", "cannot make it / sick (못 감/아픔)", "wrong order / broken (주문 실수/고장)"],
    strategyTip: "💡 IM1~2 목표라면 12번에 힘 빼세요! '미안하다 ➔ 감기 걸렸다 ➔ 다음 주로 미루자(또는 환불/교환)'만 던져도 충분합니다.",
    qEn: "There is a problem with your plan or order. Explain the situation and suggest an alternative.",
    qPron: "데어 이즈 어 프라블럼 윗 유어 플랜 오어 오더. 익스플레인 더 시추에이션 앤 서제스트 언 얼터너티브.",
    qKo: "일정이나 주문에 문제가 생겼습니다. 상황을 설명하고 대안을 제시해 보세요.",
    sentences: [
      {
        role: "사과 서론",
        en: "Hello, I am so sorry, but I have a problem today.",
        pron: "헬로, 아이 엠 소 쏘리, 벗 아이 해브 어 프라블럼 투데이.",
        ko: "안녕하세요, 정말 미안하지만 오늘 저에게 문제가 좀 생겼습니다."
      },
      {
        role: "약속취소 방어",
        en: "I caught a bad cold today, so I cannot make it today.",
        pron: "아이 코트 어 배드 콜드 투데이, 소 아이 캔낫 메이크 잇 투데이.",
        ko: "오늘 심한 감기에 걸려서 오늘 갈 수가 없습니다."
      },
      {
        role: "대안제시 A",
        en: "Can we reschedule for next weekend instead?",
        pron: "캔 위 리스케줄 포 넥스트 위켄드 인스테드?",
        ko: "대신 다음 주말로 일정을 다시 잡아도 될까요?"
      },
      {
        role: "주문실수 방어",
        en: "Also, if there is a problem with this item, can I get a refund or change it?",
        pron: "올소, 이프 데어 이즈 어 프라블럼 윗 디스 아이템, 캔 아이 겟 어 리펀드 오어 체인지 잇?",
        ko: "(상점/식당 문제 시) 이 상품에 문제가 있는데 환불이나 교환을 받을 수 있나요?"
      },
      {
        role: "결론 인사",
        en: "Please let me know as soon as possible. Sorry again!",
        pron: "플리즈 렛 미 노우 애즈 순 애즈 파서블. 쏘리 어게인!",
        ko: "가능한 한 빨리 알려주세요. 다시 한번 미안합니다!"
      }
    ]
  },
  {
    id: "Q13",
    bundle: "롤플레이 묶음 (11~13번)",
    type: "13번 · 롤플레이 연계 과거경험",
    title: "13번: 실제 취소/실수 경험",
    situationKo: "12번 상황과 비슷하게, 실제로 과거에 일정을 취소했거나 문제를 겪었던 경험을 말해주세요!",
    catchKeywords: ["similar experience in the past (과거 유사한 경험)", "had to cancel / postpone (취소/연기했던 일)", "problem with a service (서비스 문제 경험)"],
    strategyTip: "💡 12번의 '감기 걸려서 약속 미룬 이야기'를 과거 시제(caught a cold, met next weekend)로 그대로 말하면 됩니다.",
    qEn: "Have you ever experienced a similar problem in real life? Tell me what happened.",
    qPron: "해브 유 에버 익스피리언스트 어 시밀러 프라블럼 인 리얼 라이프? 텔 미 왓 해픈드.",
    qKo: "실제 생활에서도 비슷한 문제를 겪은 적이 있나요? 무슨 일이 있었는지 말해주세요.",
    sentences: [
      {
        role: "서론 공식",
        en: "Well, let me tell you about a similar experience I had last year.",
        pron: "웰, 렛 미 텔 유 어바웃 어 시밀러 익스피리언스 아이 해드 라스트 이어.",
        ko: "음, 작년에 제가 겪었던 비슷한 경험에 대해 말씀드릴게요."
      },
      {
        role: "When & Who",
        en: "At that time, I had a plan to watch a movie with my best friend.",
        pron: "앳 댓 타임, 아이 해드 어 플랜 투 와치 어 무비 윗 마이 베스트 프렌드.",
        ko: "그때 가장 친한 친구와 영화를 보기로 약속이 되어 있었습니다."
      },
      {
        role: "Problem (과거)",
        en: "However, I suddenly caught a bad cold, so I could not go out.",
        pron: "하우에버, 아이 서든리 코트 어 배드 콜드, 소 아이 쿠드 낫 고 아웃.",
        ko: "하지만 갑자기 심한 감기에 걸려서 외출을 할 수가 없었습니다."
      },
      {
        role: "Solution (해결)",
        en: "So I called my friend, and we met the next weekend and ate delicious food together.",
        pron: "소 아이 콜드 마이 프렌드, 앤 위 멧 더 넥스트 위켄드 앤 에이트 딜리셔스 푸드 투게더.",
        ko: "그래서 친구에게 전화해 다음 주말에 만났고, 맛있는 음식을 함께 먹었습니다."
      },
      {
        role: "과거 결론 공식",
        en: "In conclusion, I felt sorry at first, but everything worked out well! Thank you.",
        pron: "인 컨클루전, 아이 펠트 쏘리 앳 퍼스트, 벗 에브리씽 워크드 아웃 웰! 땡큐.",
        ko: "결론적으로 처음엔 미안했지만 결국 다 잘 해결되었습니다! 감사합니다."
      }
    ]
  },

  // [마무리 2단 콤보: Q14 ~ Q15]
  {
    id: "Q14",
    bundle: "마무리 묶음 (14~15번)",
    type: "14번 · 전반적 묘사",
    title: "14번: 국내여행/교통 묘사",
    situationKo: "국내 여행지(또는 마지막 주제인 교통/날씨/쇼핑 등)에 대해 전반적으로 묘사해 주세요!",
    catchKeywords: ["domestic trip / travel (국내 여행)", "public transportation / weather (대중교통/날씨)", "describe / tell me about (전반적 묘사)"],
    strategyTip: "💡 14번은 2·5·8번과 똑같은 '전반적 묘사' 문제입니다! 당황하지 말고 5문장 공식으로 깔끔하게 답하세요.",
    qEn: "Tell me about a place you like to visit for a domestic trip, or describe transportation in your city.",
    qPron: "텔 미 어바웃 어 플레이스 유 라이크 투 비짓 포 어 도메스틱 트립, 오어 디스크라이브 트랜스포테이션 인 유어 시티.",
    qKo: "좋아하는 국내 여행지를 묘사하거나, 당신이 사는 도시의 교통/환경에 대해 말해주세요.",
    sentences: [
      {
        role: "서론 공식",
        en: "Wow, that is a good question! Let me tell you about this topic.",
        pron: "와우, 댓 이즈 어 굿 퀘스천! 렛 미 텔 유 어바웃 디스 토픽.",
        ko: "와, 좋은 질문이네요! 이 주제에 대해 말씀드릴게요."
      },
      {
        role: "Where (여행지)",
        en: "When it comes to domestic travel, my favorite place is Jeju Island and Busan.",
        pron: "웬 잇 컴즈 투 도메스틱 트래블, 마이 페이버릿 플레이스 이즈 제주 아일랜드 앤 부산.",
        ko: "국내 여행에 관해서라면, 제가 가장 좋아하는 곳은 제주도와 부산입니다."
      },
      {
        role: "What (묘사)",
        en: "There are beautiful beaches and delicious seafood, and I search for hot places on my smartphone.",
        pron: "데어 아 뷰티풀 비치즈 앤 딜리셔스 시푸드, 앤 아이 서치 포 핫 플레이시즈 온 마이 스마트폰.",
        ko: "아름다운 해변과 맛있는 해산물이 있고, 스마트폰으로 핫플레이스를 검색합니다."
      },
      {
        role: "Where (인천교통)",
        en: "Also, in Incheon where I live, public transportation is very convenient and safe.",
        pron: "올소, 인 인천 웨어 아이 리브, 퍼블릭 트랜스포테이션 이즈 베리 컨비니언트 앤 세이프.",
        ko: "또한 제가 사는 인천은 대중교통이 매우 편리하고 안전합니다."
      },
      {
        role: "결론 공식",
        en: "In conclusion, I love traveling and living in Incheon because it is very good! Thank you.",
        pron: "인 컨클루전, 아이 러브 트래블링 앤 리빙 인 인천 비커즈 잇 이즈 베리 굿! 땡큐.",
        ko: "결론적으로 저는 여행하는 것과 인천에 사는 것이 너무 좋습니다! 감사합니다."
      }
    ]
  },
  {
    id: "Q15",
    bundle: "마무리 묶음 (14~15번)",
    type: "15번 · ★보너스★ 역질문",
    title: "15번: Eva에게 질문하기",
    situationKo: "방금 14번에서 말한 주제(집/공원/여행 등)에 대해 채점관(Eva)에게 질문 3~4개를 해보세요!",
    catchKeywords: ["ask me some questions about ~ (나에게 질문해 보세요)", "want to know about my ~ (내 것에 대해 물어보세요)"],
    strategyTip: "💡 시작 문장 + 육하원칙(Where / What / Who) + 'I am asking because I am just curious!'로 끝내면 IM1~2 보너스 점수 확정!",
    qEn: "Now, I also like this topic. Ask me three or four questions about my house, park, or travel.",
    qPron: "나우, 아이 올소 라이크 디스 토픽. 애스크 미 쓰리 오어 포 퀘스천즈 어바웃 마이 하우스, 파크, 오어 트래블.",
    qKo: "저도 이 주제를 참 좋아합니다. 저의 집이나 공원, 혹은 여행에 대해 3~4가지 질문을 해보세요.",
    sentences: [
      {
        role: "15번 황금 서론",
        en: "Eva, so do you want me to ask you some questions about it? Okay, okay!",
        pron: "에바, 소 두 유 원트 미 투 애스크 유 썸 퀘스천즈 어바웃 잇? 오케이, 오케이!",
        ko: "에바, 제가 그것에 대해 질문 몇 가지 해볼까요? 오케이, 좋습니다!"
      },
      {
        role: "Where 질문",
        en: "First, where do you live, or where do you usually go? Is it close to your house?",
        pron: "퍼스트, 웨어 두 유 리브, 오어 웨어 두 유 유주얼리 고? 이즈 잇 클로즈 투 유어 하우스?",
        ko: "첫째, 어디에 사시나요(혹은 주로 어디로 가시나요)? 당신 집에서 가깝나요?"
      },
      {
        role: "What 질문",
        en: "Second, what do you usually do there, and what does it look like?",
        pron: "세컨드, 왓 두 유 유주얼리 두 데어, 앤 왓 더즈 잇 룩 라이크?",
        ko: "둘째, 그곳에서 주로 무엇을 하시고, 어떻게 생겼나요?"
      },
      {
        role: "Who + 내 얘기",
        en: "Third, who do you usually go with? In my case, I go with my best friend. How about you?",
        pron: "써드, 후 두 유 유주얼리 고 윗? 인 마이 케이스, 아이 고 윗 마이 베스트 프렌드. 하우 어바웃 유?",
        ko: "셋째, 주로 누구랑 가나요? 저 같은 경우는 절친이랑 가는데, 당신은 어때요?"
      },
      {
        role: "15번 황금 결론",
        en: "I am asking because I am just curious! Please tell me. Thank you!",
        pron: "아이 엠 애스킹 비커즈 아이 엠 저스트 큐리어스! 플리즈 텔 미. 땡큐!",
        ko: "그냥 궁금해서 물어보는 거예요! 말씀해 주세요. 감사합니다!"
      }
    ]
  }
];
