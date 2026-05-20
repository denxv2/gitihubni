const intros = [
  "渋谷タウン: 受験終わった人いる？(・ω・)",
  "高円寺タウン: バンド仲間ゆる募！",
  "横浜タウン: 写真好きさんと繋がりたい",
  "天神タウン: 夜更かし部、今日も集合〜",
  "札幌タウン: テスト期間だけど雑談したい"
];

const boards = [
  "【中高生】はじめまして自己紹介スレ",
  "放課後チャット: 今日のひとこと",
  "地元グルメ情報交換スレ",
  "ゲーム友達募集(マナー重視)",
  "お悩み相談: 勉強・部活・恋"
];

const friends = [
  "ゆい＠世田谷",
  "たくみ＠大阪市",
  "りん＠福岡市",
  "なつ＠仙台市",
  "みお＠名古屋市",
  "けい＠横浜市"
];

function renderList(id, items) {
  const root = document.getElementById(id);
  if (!root) return;
  root.innerHTML = items.map((t) => `<li>${t}</li>`).join("");
}

renderList("intro-feed", intros);
renderList("board-list", boards);
renderList("friends-list", friends);
