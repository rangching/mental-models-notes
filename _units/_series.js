// ============================================================
//  課程內容：《思維模型：34 個看清世界的思考工具》EP1–EP34
//  由 _units/build.py 合併 _series.js ＋ u01.js…u34.js 產生 ../content.js，請改 _units 裡的檔案。
//  欄位說明見 ~/.claude/skills/learning-series-pipeline/references/site_build.md
//  數學式用 KaTeX：行內 $...$，獨立 $$...$$。含反斜線的字串用 R`...`（String.raw）。
// ============================================================
const R = String.raw;

window.SERIES = {
  title: "思維模型：34 個看清世界的思考工具",
  short: "思維模型",
  brand: "思維<b>·</b>模型<span class=\"long\"> 學習網頁</span>",
  storeKey: "progress-mental-models-mm34",
  eyebrow: "Mental Models · Thinking × Physics × Chemistry × Biology · EP1–EP34",
  heroTitle: "換一副<span class=\"hl\">鏡片</span>，<br>世界就換一種樣子",
  lead: "34 個思維模型分成四個模組：先學會看清地圖與自己的能力邊界，再借用物理、化學、生物學的規律來理解人與組織。每集都從一個故事開始，接著把模型畫成動畫，最後在「思考實驗室」裡用在自己的決定上。",
  tagline: "34 個思維模型 × 視覺化動畫 × 思考實驗室，由淺入深。",
  heroLabel: "互動動畫：34 個節點組成的思維網格，滑過節點可看見模型之間的連結",
  description: "《思維模型：34 個看清世界的思考工具》學習網頁：先答三題、看動畫、動手算、再答一次。",
  footer: "思維模型學習網頁 · 旁白為 AI 語音合成",
  routeIntro: "建議依序觀看：模組一是後面所有模型的基礎工具；模組二到四各自獨立，也可以依興趣跳著看。每看完一集，先回答看片前的三題，再到「思考實驗室」把模型套在一個真實的決定上。",
  phases: [
    { id: 1, name: "模組一｜一般思考工具", range: "EP1–EP12", desc: "看清地圖與現實的落差、知道自己懂什麼，再學會拆解、推演、反轉與剔除錯誤解釋。" },
    { id: 2, name: "模組二｜物理的視角", range: "EP13–EP19", desc: "相對性、互惠、熱力學、慣性、摩擦、速度與槓桿：把物理定律變成看人、看組織的鏡片。" },
    { id: 3, name: "模組三｜化學的視角", range: "EP20–EP22", desc: "活化能、催化劑與合金：改變為什麼難以開始，以及怎麼讓 1＋1 大於 2。" },
    { id: 4, name: "模組四｜生物的視角", range: "EP23–EP34", desc: "演化、競爭、生態區位、合作、階層與誘因：從生命的規律理解人類社會。" }
  ]
};
