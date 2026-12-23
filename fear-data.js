// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-23 21:41",
  us: {
    value: 44,
    prev: 44,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 14], ["변동성 (VIX)", 50], ["풋/콜 비율", 56], ["정크본드 수요", 12],
      ["안전자산 수요", 83], ["주가 강도", 44], ["주가 폭", 49]
    ]
  },
  kr: {
    value: 52,
    prev: 51,
    date: "2026-12-23",
    source: "돈길 국장 심리지수 (자체 공식: 추세·모멘텀·VKOSPI)",
    parts: [
      ["KOSPI 추세", 54], ["단기 모멘텀", 68], ["변동성 (VKOSPI 41.6)", 34]
    ]
  },
  news: [
    { tag: "국장", text: "기관 순매수에 코스피 0.97% 오른 5,223.44 마감, 코스닥 0.50% 하락" },
    { tag: "미장", text: "엔비디아 신용등급 강등에 반도체주 약세, 뉴욕 3대 지수 일제히 하락" },
    { tag: "매크로", text: "중동 해상 공격 확산에 국제유가 3%대 급등, 미국 11월 PCE 발표 주시" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,223.44", chg: 0.97 },
    { name: "KOSDAQ", value: "740.53",   chg: -0.50 }
  ]
};
