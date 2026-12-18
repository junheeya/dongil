// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-18 21:55",
  us: {
    value: 36,
    prev: 32,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 33], ["변동성 (VIX)", 65], ["풋/콜 비율", 28], ["정크본드 수요", 34],
      ["안전자산 수요", 26], ["주가 강도", 33], ["주가 폭", 29]
    ]
  },
  kr: {
    value: 55,
    prev: null,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 50], ["종합 심리", 56], ["변동성 (VKOSPI 28.9)", 29]
    ]
  },
  news: [
    { tag: "국장", text: "마이크론 시간외 약세에 코스피 보합 마감, 외국인은 11거래일째 매도" },
    { tag: "미장", text: "엔비디아·AMD 11%대 급등에 나스닥 4% 넘게 뛰며 반도체 랠리 이틀째" },
    { tag: "매크로", text: "일본은행 기준금리 1.5%로 인상, 31년 만에 최고이자 올해 세 번째" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,150.48", chg: -0.06 },
    { name: "KOSDAQ", value: "746.92",   chg: 0.47 }
  ]
};
