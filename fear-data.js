// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-29 15:41",
  us: {
    value: 52,
    prev: 52,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 18], ["변동성 (VIX)", 50], ["풋/콜 비율", 91], ["정크본드 수요", 14],
      ["안전자산 수요", 73], ["주가 강도", 52], ["주가 폭", 67]
    ]
  },
  kr: {
    value: 44,
    prev: 42,
    date: "2026-12-29",
    source: "돈길 국장 심리지수 (자체 공식: 추세·모멘텀·VKOSPI)",
    parts: [
      ["KOSPI 추세", 52], ["단기 모멘텀", 45], ["변동성 (VKOSPI 42.0)", 33]
    ]
  },
  news: [
    { tag: "국장", text: "배당락일에도 코스피 1.93% 오른 5,238.44, 코스닥은 3.27% 급등 마감" },
    { tag: "미장", text: "미국의 쿠바 공격과 대중 반도체 규제 강화에 나스닥 0.38% 하락 마감" },
    { tag: "매크로", text: "연말 재고조정과 소비 둔화로 기업 체감경기 두 달 연속 하락" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,238.44", chg: 1.93 },
    { name: "KOSDAQ", value: "761.80",   chg: 3.27 }
  ]
};
