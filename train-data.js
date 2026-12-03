// ===== 돈길 가상매매 훈련장 — 이 파일만 바꿔서 업로드하세요 =====
// 아침: days 맨 끝에 { date, note, picks:[{ code, levels:[...], memo }] } 추가
// 장 마감 후: stocks[code].candles 에 "날짜": [시가, 고가, 저가, 종가] 추가
//            (오늘 종목 + 최근 종목처럼 누가 들고 있을 수 있는 종목은 계속 추가)
// 새 종목은 stocks 에 { name, candles } 로 먼저 등록하고, 전일 [시가,고가,저가,종가]도 한 줄 넣어주세요(전일 종가·지지/고비 구분용).
window.TRAIN_DATA = {
  sample: false,
  seed: 10000000,
  updated: "2026-12-03 23:40",
  stocks: {},
  days: []
};
