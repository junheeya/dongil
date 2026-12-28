// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-28 21:41",
  us: {
    value: 54,
    prev: 54,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 18], ["변동성 (VIX)", 50], ["풋/콜 비율", 98], ["정크본드 수요", 15],
      ["안전자산 수요", 83], ["주가 강도", 52], ["주가 폭", 63]
    ]
  },
  kr: {
    value: 42,
    prev: 50,
    date: "2026-12-28",
    source: "돈길 국장 심리지수 (자체 공식: 추세·모멘텀·VKOSPI)",
    parts: [
      ["KOSPI 추세", 42], ["단기 모멘텀", 49], ["변동성 (VKOSPI 41.5)", 34]
    ]
  },
  news: [
    { tag: "국장", text: "반도체 대형주 약세에 코스피 2.05% 내린 5,139.09 마감" },
    { tag: "국장", text: "코스피 급락에도 코스닥은 0.06% 올라 737.70 강보합 마감" },
    { tag: "매크로", text: "미국 대중 반도체 수출규제 강화 법안 시행 임박 우려에 외국인 매도 집중" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,139.09", chg: -2.05 },
    { name: "KOSDAQ", value: "737.70",   chg: 0.06 }
  ]
};
