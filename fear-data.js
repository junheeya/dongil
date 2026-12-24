// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-25 04:41",
  us: {
    value: 54,
    prev: 48,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 18], ["변동성 (VIX)", 50], ["풋/콜 비율", 98], ["정크본드 수요", 15],
      ["안전자산 수요", 83], ["주가 강도", 52], ["주가 폭", 63]
    ]
  },
  kr: {
    value: 50,
    prev: 52,
    date: "2026-12-24",
    source: "돈길 국장 심리지수 (자체 공식: 추세·모멘텀·VKOSPI)",
    parts: [
      ["KOSPI 추세", 54], ["단기 모멘텀", 59], ["변동성 (VKOSPI 41.0)", 35]
    ]
  },
  news: [
    { tag: "국장", text: "코스피 0.44% 오른 5,246.43 마감, 코스닥은 0.45% 내린 737.23" },
    { tag: "미장", text: "크리스마스이브 단축장, 메타·알파벳 등 대형주 강세에 뉴욕증시 상승 마감" },
    { tag: "매크로", text: "미국 11월 PCE 물가 3.8%, 근원 3.4%로 올라 금리 인상 부담 여전" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,246.43", chg: 0.44 },
    { name: "KOSDAQ", value: "737.23",   chg: -0.45 }
  ]
};
