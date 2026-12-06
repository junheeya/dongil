// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-07 08:25",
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
    value: 24,
    prev: 25,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 20], ["종합 심리", 34], ["변동성 (VKOSPI)", 30.3]
    ]
  },
  news: [
    { tag: "국장", text: "오픈AI 매출 정체 보도에 반도체주가 급락하며 코스피·코스닥에 동시 사이드카가 걸렸다." },
    { tag: "미장", text: "AI 우려에 고용 부진까지 겹치며 S&P500이 1%대 하락 마감했다." },
    { tag: "매크로", text: "미국 11월 일자리가 감소로 돌아섰지만 이번 주 FOMC 경계감은 여전하다." }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,241.55", chg: -5.01 },
    { name: "KOSDAQ", value: "711.39",   chg: -5.92 }
  ]
};
