// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-16 15:58",
  us: {
    value: 22,
    prev: 22,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 23], ["변동성 (VIX)", 49], ["풋/콜 비율", 20], ["정크본드 수요", 24],
      ["안전자산 수요", 19], ["주가 강도", 23], ["주가 폭", 21]
    ]
  },
  kr: {
    value: 49,
    prev: null,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 54], ["종합 심리", 50], ["변동성 (VKOSPI 35.6)", 36]
    ]
  },
  news: [
    { tag: "국장", text: "기관 저가 매수에 코스피가 장 초반 급락을 딛고 5000선을 지켰다" },
    { tag: "미장", text: "기술주 약세에 미 3대 지수가 하락했고 오라클은 호실적에 올랐다" },
    { tag: "매크로", text: "미국 11월 도매물가 상승세는 조금 꺾였지만 여전히 높은 수준이다" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,039.69", chg: 0.59 },
    { name: "KOSDAQ", value: "732.52",   chg: -1.08 }
  ]
};
