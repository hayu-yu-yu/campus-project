const Reviews = {
  createContent(review,format) {
    const text=review.text;
    const theme=text.includes("藥膳")?"自熬藥膳湯頭":text.includes("狗")||text.includes("酒酒")?"寵物友善與店貓酒酒":text.includes("深夜")?"深夜食堂":text.includes("鴛鴦")?"個人鴛鴦鍋":"顧客真實用餐感受";
    if(format==="輪播貼文") return [
      "封面｜一則真實好評，帶你認識川魚堂",
      `第 2 張｜顧客分享：「${text}」`,
      `第 3 張｜大家喜歡的特色：${theme}`,
      "第 4 張｜三種湯底選擇：養生藥膳、大漢蒙古、天香麻辣",
      "結尾｜收藏這篇，下次想吃鍋時想到川魚堂"
    ].join("\n\n");
    if(format==="短影音腳本") return `【短影音腳本｜約 15–20 秒】\n0–3 秒：畫面帶到熱騰騰的湯鍋，字幕「客人怎麼說？」\n3–8 秒：呈現評論文字：「${text}」\n8–15 秒：拍攝${theme}相關畫面，旁白介紹店家特色。\n15–20 秒：店名與營業資訊，邀請觀眾查看菜單。`;
    return `【顧客好評分享】\n「${text}」\n\n謝謝每一位願意分享用餐感受的朋友。川魚堂會繼續用心準備每一鍋，也期待下次再見到你！\n\n#川魚堂 #中和火鍋 #顧客好評`;
  }
};