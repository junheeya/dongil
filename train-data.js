// ===== 돈길 가상매매 훈련장 — 이 파일만 바꿔서 업로드하세요 =====
// 아침: days 맨 끝에 { date, note, picks:[{ code, prev, levels:[...], memo }] } 추가
// 장 마감 후: stocks[code].candles 에 "날짜": [시가, 고가, 저가, 종가] 추가
//            (오늘 종목 + 최근 종목처럼 누가 들고 있을 수 있는 종목은 계속 추가)
// 새 종목은 stocks 에 { name, candles:{} } 로 등록하고, pick 의 prev 에 전일 종가를 넣어주세요.
// levels = 사다리(고비), supports = 차트 사진의 기준선(지지).
window.TRAIN_DATA = {
  sample: false,
  seed: 10000000,
  updated: "2026-12-04 08:33",
  stocks: {
    "010120": { name: "LS ELECTRIC", candles: {} },
    "005930": { name: "삼성전자", candles: {} }
  },
  days: [
    {
      date: "2026-12-04",
      note: "",
      picks: [
        { code: "010120", prev: 173200, levels: [187500, 189500, 193500, 196500, 199500, 203500, 209500, 213500, 223500], supports: [169752, 139916, 108348], memo: "" },
        { code: "005930", prev: 200500, levels: [211000, 216000, 219000, 221000, 223000, 226000, 229000, 231000], supports: [198167, 190548, 177925, 166910, 160094, 149836], memo: "" }
      ]
    }
  ]
};
