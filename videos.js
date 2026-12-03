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
  u16: { youtube: "yNm-aqSXLG8", mp4: "", duration: "9:16", sections: [0, 13, 26.2, 77.7, 132.8, 188.5, 244.2, 345.8, 397.3, 446.9], noVoice: "", short: "" },
  u17: { youtube: "2hKr-9QHZ0Q", mp4: "", duration: "9:27", sections: [0, 13, 25.9, 94.6, 156.6, 210.8, 266.1, 318.5, 403.3, 465.1], noVoice: "", short: "" },
  u18: { youtube: "-GNnI5Jmbq8", mp4: "", duration: "9:26", sections: [0, 13, 26.5, 85.7, 138.7, 192.1, 251.6, 336.2, 404.5, 466.1], noVoice: "", short: "" },
  u19: { youtube: "mCCDohzbhi4", mp4: "", duration: "9:30", sections: [0, 13, 27.2, 105.2, 164.6, 221.5, 283.3, 346.5, 407, 481.3], noVoice: "", short: "" },
  u20: { youtube: "NJXJ9RXfZe4", mp4: "", duration: "9:25", sections: [0, 13, 27.6, 97.7, 166, 222.6, 279.8, 342.5, 399.2, 476.3], noVoice: "", short: "" },
  u21: { youtube: "yc16s2Dhs0c", mp4: "", duration: "9:27", sections: [0, 13, 29.7, 94.5, 157.3, 220.8, 290.1, 353.8, 410.6, 481.9], noVoice: "", short: "" },
  u22: { youtube: "NnkF2oj-A4A", mp4: "", duration: "9:27", sections: [0, 13, 31.8, 91.1, 138.5, 228.3, 286.9, 361.6, 409.1, 470.4], noVoice: "", short: "" },
  u23: { youtube: "jNaZKb5IWTQ", mp4: "", duration: "9:27", sections: [0, 13, 33.7, 109.2, 168.8, 237, 290.2, 365.9, 414.5, 468.8], noVoice: "", short: "" },
  u24: { youtube: "-6L_8KLLCSQ", mp4: "", duration: "9:34", sections: [0, 13, 33.4, 104.7, 172.6, 241.1, 304, 385.7, 437, 481.4], noVoice: "", short: "" },
  u25: { youtube: "uUAy0CnCuVk", mp4: "", duration: "9:24", sections: [0, 13, 32.2, 96.8, 174.5, 254.1, 325.7, 378.8, 420.8, 469.6], noVoice: "", short: "" },
  u26: { youtube: "XB2xWPOf6hY", mp4: "", duration: "9:29", sections: [0, 13, 35.1, 94.2, 144.1, 237.4, 305.8, 356.1, 415.7, 478.5], noVoice: "", short: "" },
  u27: { youtube: "1vOhJf_VFF8", mp4: "", duration: "9:29", sections: [0, 13, 34.2, 99.4, 161.6, 246.4, 298.6, 353.4, 414.4, 476.1], noVoice: "", short: "" },
  u28: { youtube: "38gbXM5rxmk", mp4: "", duration: "9:17", sections: [0, 13, 32.2, 86.1, 142.7, 214.5, 266.3, 331.1, 406.8, 467], noVoice: "", short: "" },
  u29: { youtube: "bvVy--lcNMQ", mp4: "", duration: "9:25", sections: [0, 13, 31.8, 93.4, 152.2, 219.1, 282.6, 343.5, 409.6, 468.3], noVoice: "", short: "" },
  u30: { youtube: "ubtEeFFEktY", mp4: "", duration: "9:28", sections: [0, 13, 32.6, 89.8, 152.7, 229.5, 287.4, 371.3, 436.7, 478.9], noVoice: "", short: "" },
  u31: { youtube: "R05JRotVixg", mp4: "", duration: "9:13", sections: [0, 13, 34.9, 86, 155.8, 221.1, 288.2, 361.6, 417, 469.3], noVoice: "", short: "" },
  u32: { youtube: "XQ3YDHqFWMA", mp4: "", duration: "9:14", sections: [0, 13, 34.3, 80.6, 139.4, 208.8, 280.1, 347.8, 398.6, 455.8], noVoice: "", short: "" },
  u33: { youtube: "7zOC5_65-2Q", mp4: "", duration: "9:01", sections: [0, 13, 35.7, 91.6, 152, 216.6, 278.5, 330.6, 381, 444.7], noVoice: "", short: "" },
  u34: { youtube: "mfRxy2qssNk", mp4: "", duration: "9:13", sections: [0, 13, 35.9, 77.7, 155.1, 214.9, 269.5, 333.9, 399.3, 461.5], noVoice: "", short: "" }
};
