const Marketing = {
  generate({topic,platform,tone,goal}) {
    const hooks = {
      "新品介紹": "最近想換個口味嗎？這次把暖心的湯頭端上桌，陪你吃一頓舒服的火鍋。",
      "店家故事": "一鍋好湯，從來不是按下按鈕就能完成。川魚堂延續老師傅的手藝，把熟悉的味道留在每一鍋裡。",
      "深夜食堂": "忙完一天，想吃點熱的？營業到凌晨一點，讓深夜也有一鍋暖呼呼的選擇。",
      "寵物友善": "想吃火鍋，也想帶毛孩一起出門？川魚堂是寵物友善空間，歡迎一起來坐坐。",
      "當季食材": "天氣轉涼，餐桌也想換上當季的好味道。這次用季節食材，替火鍋增加一點新鮮感。"
    };
    const base = hooks[topic] || `想和大家分享川魚堂的${topic}。`;
    const cta = "想吃哪一種湯底？歡迎留言告訴我們，也可以先看看線上菜單。";
    const tags = "#川魚堂 #中和美食 #中和火鍋 #藥膳火鍋 #個人鍋";
    let body = base + "\n\n川魚堂提供養生藥膳、大漢蒙古奶香、天香麻辣三種湯底，每日限量供應。\n\n" + cta;
    if(tone==="輕鬆親切") body=base.replace("最近想換個口味嗎？","今天想吃點不一樣的嗎？")+"\n\n"+cta;
    if(tone==="專業質感") body=base+"\n\n從湯底到食材，保留每一份用心。提供個人鍋與個人鴛鴦鍋，讓你依照喜好選擇。\n\n"+cta;
    if(platform==="Threads") body=base+"\n\n你最常選哪一種湯底？藥膳、奶香還是麻辣？";
    if(platform==="LINE 官方帳號") body="【川魚堂本週推薦】\n"+base+"\n\n營業時間：17:00–01:00（週三公休）\n線上菜單請由官方連結查看。";
    if(platform==="Facebook") body=base+"\n\n"+cta+"\n\n營業時間｜17:00–01:00（週三公休）";
    return {title:`${topic}｜${platform}貼文`,body:body+"\n\n"+(platform==="Threads"?"":tags),platform,goal};
  }
};