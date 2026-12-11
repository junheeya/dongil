// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-11 18:59",
  us: {
    value: 24,
    prev: 24,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 25], ["변동성 (VIX)", 44], ["풋/콜 비율", 22], ["정크본드 수요", 26],
      ["안전자산 수요", 20], ["주가 강도", 25], ["주가 폭", 23]
    ]
  },
  kr: {
    value: 17,
    prev: null,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 18], ["종합 심리", 24], ["변동성 (VKOSPI 37.8)", 38]
    ]
  },
  news: [
    { tag: "국장", text: "외국인 대량 매도에 코스피 5%대 급락, 장 초반 매도 사이드카까지 발동" },
    { tag: "미장", text: "금리 인상 우려에 AI 인프라 부담까지 겹치며 다우 3% 넘게 급락" },
    { tag: "매크로", text: "미국 11월 물가가 높게 나오며 1월 추가 금리 인상 베팅이 커졌다" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,064.32", chg: -5.36 },
    { name: "KOSDAQ", value: "707.88",   chg: -3.53 }
  ]
};
