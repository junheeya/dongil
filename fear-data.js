// ===== 돈길 공포탐욕 — 매일 이 파일만 바꿔서 업로드하세요 =====
// value: 0~100 (0 극단적 공포 ~ 100 극단적 탐욕)
window.FEAR_DATA = {
  updated: "2026-12-02 16:40",
  us: {
    value: 35,
    prev: 34,
    source: "CNN Business Fear & Greed Index",
    link: "https://edition.cnn.com/markets/fear-and-greed",
    parts: [
      ["시장 모멘텀", 37], ["변동성 (VIX)", 69], ["풋/콜 비율", 32], ["정크본드 수요", 39],
      ["안전자산 수요", 30], ["주가 강도", 37], ["주가 폭", 33]
    ]
  },
  kr: {
    value: 59,
    prev: null,
    source: "돈길 국장 심리지수 (자체 기준)",
    parts: [
      ["KOSPI 추세", 57], ["종합 심리", 65], ["변동성 (VKOSPI)", 27]
    ]
  },
  news: [
    { tag: "국장", text: "외국인 순매수에 코스피가 5거래일 연속 올라 5,300선을 되찾았다." },
    { tag: "미장", text: "AI·반도체주 강세로 나스닥이 1%대 오르며 11월 부진에서 반등했다." },
    { tag: "매크로", text: "미국 11월 제조업 지표와 10월 구인 건수가 모두 예상을 웃돌았다." }
  ],
  quotes: [
    { name: "KOSPI",  value: "5,348.86", chg: 1.22 },
    { name: "KOSDAQ", value: "732.20",   chg: 0.07 },
    { name: "미국 10년물 금리", value: "5.064%", chg: -0.75 },
    { name: "WTI 유가", value: "$87.44", chg: -1.27 }
  ]
};
