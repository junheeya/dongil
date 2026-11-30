// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-11-30 23:13",            // 업데이트 시각 (한국시간)

  us: {
    value: 29,                            // CNN 공포탐욕지수 (cnn.com/markets/fear-and-greed 에서 확인)
    prev: 24,                             // 전일 값 (모르면 null)
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [                              // CNN 7개 세부 지표 (0~100)
      ["시장 모멘텀", 30], ["변동성 (VIX)", 54], ["풋/콜 비율", 26], ["정크본드 수요", 32],
      ["안전자산 수요", 25], ["주가 강도", 30], ["주가 폭", 28]
    ]
  },

  kr: {
    value: 78,                            // 돈길 국장 심리지수 (돈길 자체 기준)
    prev: 76,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 87], ["종합 심리", 70], ["변동성 (VKOSPI 33.5)", 34]
    ]
  },

  news: [                                 // 돈길 오늘의 3줄 뉴스 (직접 요약한 문장, 비어 있으면 카드 숨김)
    // { tag: "미장", text: "엔비디아 실적 발표 후 반도체주 변동성 확대" },
  ],

  quotes: [                               // 장 마감 기준 숫자 (KOSPI·KOSDAQ만, VIX는 실시간 위젯)
    { name: "KOSPI",  value: "5,221.17", chg: 6.21 },
    { name: "KOSDAQ", value: "736.55",   chg: 3.89 }
  ]
};
