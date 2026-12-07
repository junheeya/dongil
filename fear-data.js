// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-07 17:30",
  us: {
    value: 40,
    prev: 47,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 42], ["변동성 (VIX)", 61], ["풋/콜 비율", 36], ["정크본드 수요", 44],
      ["안전자산 수요", 34], ["주가 강도", 42], ["주가 폭", 38]
    ]
  },
  kr: {
    value: 50,
    prev: null,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 48], ["종합 심리", 53], ["변동성 (VKOSPI 30.3)", 30]
    ]
  },
  news: [
    { tag: "국장", text: "외국인·기관 동반 매도에 반도체가 밀리며 코스피 약보합 마감" },
    { tag: "미장", text: "AI 수익성 의구심에 엔비디아 등 기술주 급락, 나스닥 2%대 하락" },
    { tag: "매크로", text: "이번 주 FOMC와 미국 11월 CPI 발표가 시장의 다음 변수로 꼽힘" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,223.94", chg: -0.34 },
    { name: "KOSDAQ", value: "707.27",   chg: -0.58 }
  ]
};
