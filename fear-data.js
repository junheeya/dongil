// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-21 21:41",
  us: {
    value: 39,
    prev: 38,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 14], ["변동성 (VIX)", 50], ["풋/콜 비율", 28], ["정크본드 수요", 13],
      ["안전자산 수요", 94], ["주가 강도", 42], ["주가 폭", 42]
    ]
  },
  kr: {
    value: 55,
    prev: 47,
    date: "2026-12-21",
    source: "돈길 국장 심리지수 (자체 공식: 추세·모멘텀·VKOSPI)",
    parts: [
      ["KOSPI 추세", 64], ["단기 모멘텀", 66], ["변동성 (VKOSPI 42.3)", 32]
    ]
  },
  news: [
    { tag: "국장", text: "반도체 대형주 반등에 코스피 2.72% 상승, 5,290선에서 마감" },
    { tag: "미장", text: "엔비디아·알파벳 개장 전 강세, 성탄 연휴 앞둔 미 지수선물 상승" },
    { tag: "매크로", text: "12월 1~20일 수출 789억달러로 역대 최대, 반도체가 절반 가까이" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,290.34", chg: 2.72 },
    { name: "KOSDAQ", value: "759.19",   chg: 1.64 }
  ]
};
