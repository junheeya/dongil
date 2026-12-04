// ===== 돈길 미장 가상매매 훈련장 — 이 파일만 바꿔서 업로드하세요 =====
// 날짜·시각은 모두 뉴욕 현지 기준(정규장 09:30~16:00). 화면에는 한국시각으로 바뀌어 보여요.
// 종목 등록: days 맨 끝에 { date:"YYYY-MM-DD"(미국 거래일), note, picks:[{ code(티커), toss(토스 종목코드), prev, levels:[...], supports:[...], memo, addedAt?("HH:MM" 뉴욕) }] }
// 30분봉: stocks[티커].bars = { "날짜": [["09:30", 시가, 고가, 저가, 종가], ...] } — 토스 정규장 30분봉
// 확정: stocks[티커].candles = { "날짜": [시가, 고가, 저가, 종가] } — 정규장이 끝나면(한국시각 새벽 6시 이후) 넣음
window.TRAIN_DATA_US = {
  sample: false,
  seed: 10000,
  updated: "",
  stocks: {},
  days: []
};
