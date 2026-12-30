// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-31 04:41",
  us: {
    value: 44,
    prev: 49,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 14], ["변동성 (VIX)", 50], ["풋/콜 비율", 67], ["정크본드 수요", 12],
      ["안전자산 수요", 37], ["주가 강도", 52], ["주가 폭", 74]
    ]
  },
  kr: {
    value: 44,
    prev: 44,
    date: "2026-12-30",
    source: "돈길 국장 심리지수 (자체 공식: 추세·모멘텀·VKOSPI)",
    parts: [
      ["KOSPI 추세", 46], ["단기 모멘텀", 50], ["변동성 (VKOSPI 41.5)", 34]
    ]
  },
  news: [
    { tag: "국장", text: "폐장일 코스피는 1.16% 내린 5,177.80, 코스닥은 2.27% 올라 779.11 마감" },
    { tag: "미장", text: "미 증시 장중 사흘째 약세, 대형 기술주 밀리며 연준 의사록 대기" },
    { tag: "매크로", text: "미 10년물 국채금리 5.06%로 올라 기술주 부담, 메모리값 둔화 우려도 겹쳐" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,177.80", chg: -1.16 },
    { name: "KOSDAQ", value: "779.11",   chg: 2.27 }
  ]
};
