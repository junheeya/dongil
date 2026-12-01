// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-01 19:00",
  us: {
    value: 29,
    prev: 29,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 30], ["변동성 (VIX)", 63], ["풋/콜 비율", 26], ["정크본드 수요", 32],
      ["안전자산 수요", 25], ["주가 강도", 30], ["주가 폭", 28]
    ]
  },
  kr: {
    value: 56,
    prev: null,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 57], ["종합 심리", 61], ["변동성 (VKOSPI 29.7)", 30]
    ]
  },
  news: [
    { tag: "국장", text: "외국인 사흘째 순매수에 코스피가 4거래일 연속 올랐다." },
    { tag: "미장", text: "AI·기술주 반등에 나스닥이 1%대 올랐지만 11월은 2008년 이후 가장 부진했다." },
    { tag: "매크로", text: "이번 주 ISM 제조업·구인 지표에 이어 금요일 미국 고용보고서가 나온다." }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,284.58", chg: 1.21 },
    { name: "KOSDAQ", value: "731.72",   chg: -0.66 }
  ]
};
