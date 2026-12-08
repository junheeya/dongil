// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-08 15:52",
  us: {
    value: 32,
    prev: 31,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 34], ["변동성 (VIX)", 56], ["풋/콜 비율", 29], ["정크본드 수요", 35],
      ["안전자산 수요", 27], ["주가 강도", 34], ["주가 폭", 30]
    ]
  },
  kr: {
    value: 68,
    prev: null,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 62], ["종합 심리", 61], ["변동성 (VKOSPI 32.6)", 33]
    ]
  },
  news: [
    { tag: "국장", text: "코스피가 2% 약세로 출발했지만 장중 반등해 2% 오르며 마감했다." },
    { tag: "미장", text: "테슬라·스페이스X 합병 무산과 엔비디아 악재에 나스닥이 1%대 밀렸다." },
    { tag: "매크로", text: "시장은 이번 주 연준 회의에서 0.25%p 금리 인상을 기정사실로 보고 있다." }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,328.41", chg: 2.00 },
    { name: "KOSDAQ", value: "729.53",   chg: 3.15 }
  ]
};
