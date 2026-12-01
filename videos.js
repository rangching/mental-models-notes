// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = "https://www.youtube.com/playlist?list=PLMjWN5hFKkNE"; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "0G-EMDIy7vU", mp4: "", duration: "8:55", sections: [24.4, 88.3, 146.6, 218.7, 292.9, 338.3, 379.3, 438.5], noVoice: "", short: "" },
  u02: { youtube: "mLokM9dkTs4", mp4: "", duration: "", sections: [0, 13, 25.3, 98.1, 165.7, 204.4, 269.8, 316.1, 377.5, 438.7], noVoice: "", short: "" },
  u03: { youtube: "Oyg_lmjAj2E", mp4: "", duration: "8:57", sections: [23.7, 102.5, 157.2, 226.5, 274.1, 329, 394.7, 439.5], noVoice: "", short: "" },
  u04: { youtube: "J1Q8Gr9VhdQ", mp4: "", duration: "", sections: [0, 13, 24.8, 89.8, 141.8, 220.8, 269.7, 336.1, 400.7, 450.8], noVoice: "", short: "" },
  u05: { youtube: "1Cs_08vTi6M", mp4: "", duration: "", sections: [0, 13, 24.1, 104.5, 164.3, 239.8, 291.5, 353.4, 405.1, 447.4], noVoice: "", short: "" },
  u06: { youtube: "AgT1y5rQFOQ", mp4: "", duration: "", sections: [0, 13, 25.3, 100.7, 148, 219.8, 281.9, 342.2, 395, 438.4], noVoice: "", short: "" },
  u07: { youtube: "jy2LTeA8vww", mp4: "", duration: "", sections: [0, 13, 23.5, 100.2, 144.5, 219.1, 270.5, 326.4, 393.4, 429.8], noVoice: "", short: "" },
  u08: { youtube: "28R1O1Pz38I", mp4: "", duration: "8:53", sections: [0, 13, 24.1, 92.5, 170.1, 219.2, 275.8, 345.1, 394.6, 438.2], noVoice: "", short: "" },
  u09: { youtube: "aOgTiIwtPfo", mp4: "", duration: "", sections: [0, 13, 24.7, 95.7, 157.5, 203.1, 264.6, 348.9, 396.5, 440.5], noVoice: "", short: "" },
  u10: { youtube: "PXIp029QlMs", mp4: "", duration: "8:47", sections: [0, 13, 23.8, 72.1, 121, 183.3, 240.9, 307.2, 383, 439], noVoice: "", short: "" },
  u11: { youtube: "Y-r_DlQuquY", mp4: "", duration: "9:23", sections: [0, 13, 25.4, 101.4, 151.3, 202.1, 248.6, 326.4, 407.6, 463.7], noVoice: "", short: "" },
  u12: { youtube: "ytFZ7LdszlU", mp4: "", duration: "9:11", sections: [0, 13, 25.3, 72, 139.1, 190.5, 237, 303.9, 414.2, 470.6], noVoice: "", short: "" },
  u13: { youtube: "_Pwjg4bEyXY", mp4: "", duration: "9:05", sections: [0, 13, 24.9, 86.2, 168.9, 211.3, 287.1, 339.3, 395.6, 447.9], noVoice: "", short: "" },
  u14: { youtube: "z_ImY9d5FIg", mp4: "", duration: "9:19", sections: [0, 13, 25.3, 86.8, 163.9, 209.2, 260.2, 338.4, 398.9, 459.9], noVoice: "", short: "" },
  u15: { youtube: "RknC1yqwrcw", mp4: "", duration: "9:06", sections: [0, 13, 25.2, 87, 161.6, 234.1, 288.2, 347.7, 405.5, 455.9], noVoice: "", short: "" },
  u16: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u17: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u18: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u19: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u20: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u21: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u22: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u23: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u24: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u25: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u26: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u27: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u28: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u29: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u30: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u31: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u32: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u33: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u34: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" }
};
