// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-03 16:24",
  us: {
    value: 32,
    prev: 32,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 34], ["변동성 (VIX)", 72], ["풋/콜 비율", 29], ["정크본드 수요", 35],
      ["안전자산 수요", 27], ["주가 강도", 34], ["주가 폭", 30]
    ]
  },
  kr: {
    value: 79,
    prev: 59,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 69], ["종합 심리", 77], ["변동성 (VKOSPI)", 25.7]
    ]
  },
  news: [
    { tag: "국장", text: "미국 전력망 법안 통과 소식에 효성중공업·LS일렉트릭 등 전력기기주가 10%대 급등했다." },
    { tag: "미장", text: "기술주에서 방어주로 돈이 옮겨가며 다우는 오르고 나스닥은 밀렸다." },
    { tag: "매크로", text: "미국 10년물 국채금리가 다시 5%대로 올라 증시 부담 요인으로 꼽혔다." }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,518.27", chg: 3.17 },
    { name: "KOSDAQ", value: "756.13",   chg: 3.27 }
  ]
};
