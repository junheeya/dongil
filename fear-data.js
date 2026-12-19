// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-19 15:41",
  us: {
    value: 40,
    prev: 32,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 14], ["변동성 (VIX)", 50], ["풋/콜 비율", 28], ["정크본드 수요", 13],
      ["안전자산 수요", 94], ["주가 강도", 42], ["주가 폭", 42]
    ]
  },
  kr: {
    value: 47,
    prev: null,
    date: "2026-12-18",
    source: "돈길 국장 심리지수 (자체 공식: 추세·모멘텀·VKOSPI)",
    parts: [
      ["KOSPI 추세", 53], ["단기 모멘텀", 59], ["변동성 (VKOSPI 44.2)", 27]
    ]
  },
  news: [
    { tag: "국장", text: "마이크론 시간외 약세에 코스피 보합 마감, 외국인은 11거래일째 매도" },
    { tag: "미장", text: "기술주 강세에 뉴욕증시 사흘째 상승, 나스닥 1.92%·다우 1.23% 올라" },
    { tag: "매크로", text: "일본은행 기준금리 1.5%로 인상, 31년 만에 최고이자 올해 세 번째" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,150.48", chg: -0.06 },
    { name: "KOSDAQ", value: "746.92",   chg: 0.47 }
  ]
};
