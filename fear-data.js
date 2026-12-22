// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-23 06:13",
  us: {
    value: 44,
    prev: 40,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 14], ["변동성 (VIX)", 50], ["풋/콜 비율", 56], ["정크본드 수요", 12],
      ["안전자산 수요", 83], ["주가 강도", 44], ["주가 폭", 49]
    ]
  },
  kr: {
    value: 51,
    prev: 55,
    date: "2026-12-22",
    source: "돈길 국장 심리지수 (자체 공식: 추세·모멘텀·VKOSPI)",
    parts: [
      ["KOSPI 추세", 52], ["단기 모멘텀", 66], ["변동성 (VKOSPI 41.0)", 35]
    ]
  },
  news: [
    { tag: "국장", text: "미 하원 대중 반도체 규제법안 통과 여파에 코스피 2.21% 내린 5,173선 마감" },
    { tag: "미장", text: "엔비디아 4.6% 급락 등 반도체 약세에 나스닥 1.08% 하락, 4거래일 연속 상승 멈춤" },
    { tag: "매크로", text: "미 10년물 국채금리 5.01%로 5%대 유지, 수요일 PCE 발표 대기" }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,173.41", chg: -2.21 },
    { name: "KOSDAQ", value: "744.27",   chg: -1.97 }
  ]
};
