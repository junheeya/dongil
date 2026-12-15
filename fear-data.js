// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-16 06:05",
  us: {
    value: 22,
    prev: 23,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 25], ["변동성 (VIX)", 52], ["풋/콜 비율", 22], ["정크본드 수요", 26],
      ["안전자산 수요", 20], ["주가 강도", 25], ["주가 폭", 23]
    ]
  },
  kr: {
    value: 40,
    prev: null,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 36], ["종합 심리", 37], ["변동성 (VKOSPI 34.5)", 35]
    ]
  },
  news: [
    { tag: "국장", text: "외국인 2.8조 매도에 코스피 2%대 하락, 5000선은 겨우 지켰다" },
    { tag: "미장", text: "엔비디아가 연중 최저로 밀리며 뉴욕 증시가 이틀째 하락했다" },
    { tag: "매크로", text: "11월 근원 생산자물가가 예상보다 올라 추가 금리 인상 우려가 커졌다" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,010.04", chg: -2.36 },
    { name: "KOSDAQ", value: "740.52",   chg: 0.86 }
  ]
};
