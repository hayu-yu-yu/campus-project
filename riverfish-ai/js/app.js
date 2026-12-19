const $ = s => document.querySelector(s);
const pageContent=$("#pageContent");
const pageTitles={dashboard:"營運總覽",marketing:"AI 行銷小編",reviews:"好評變素材",competitors:"競品情報觀察",ingredients:"食材與進貨管理"};
let currentPage="dashboard";
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function setPage(page){currentPage=page;$("#pageTitle").textContent=pageTitles[page];document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#sidebar").classList.remove("open");render()}
function render(){({dashboard:renderDashboard,marketing:renderMarketing,reviews:renderReviews,competitors:renderCompetitors,ingredients:renderIngredients}[currentPage]||renderDashboard)()}
function renderDashboard(){
 const posts=Store.get("posts",[]), notes=Store.get("purchaseNotes",[]);
 pageContent.innerHTML=`
 <div class="welcome"><div><h2>午安，Jason 👋</h2><p>今天也辛苦了。把繁瑣的行銷與整理工作交給鍋編 AI。</p></div><span class="welcome-tag">川魚堂示範工作區</span></div>
 <div class="stats">
  <div class="stat"><div class="stat-head">已儲存草稿 <span class="stat-icon">✎</span></div><div class="stat-number">${posts.length}</div><div class="stat-foot">由 AI 行銷小編建立</div></div>
  <div class="stat"><div class="stat-head">評論素材 <span class="stat-icon">☆</span></div><div class="stat-number">${DEMO_DATA.reviews.length}</div><div class="stat-foot">目前載入示範評論</div></div>
  <div class="stat"><div class="stat-head">競品觀察 <span class="stat-icon">⌕</span></div><div class="stat-number">${DEMO_DATA.competitors.length}</div><div class="stat-foot">示範情報資料</div></div>
  <div class="stat"><div class="stat-head">進貨紀錄 <span class="stat-icon">♧</span></div><div class="stat-number">${notes.length}</div><div class="stat-foot">你新增的紀錄</div></div>
 </div>
 <div class="grid-two">
  <section class="panel"><div class="panel-head"><div><h3>今天可以先完成的事</h3><div class="panel-sub">把工作拆小，一次處理一件</div></div><span class="tag green">建議</span></div>
   <div class="task-list">
    <div class="task"><div class="task-icon">✎</div><div class="task-copy"><strong>產生本週社群貼文</strong><small>從店家特色或當季食材選一個主題</small></div><button class="text-link" data-go="marketing">開始 →</button></div>
    <div class="task"><div class="task-icon">☆</div><div class="task-copy"><strong>挑選一則顧客好評</strong><small>轉成輪播貼文或短影音腳本</small></div><button class="text-link" data-go="reviews">開始 →</button></div>
    <div class="task"><div class="task-icon">♧</div><div class="task-copy"><strong>記錄本次進貨價格</strong><small>慢慢累積自己的價格資料</small></div><button class="text-link" data-go="ingredients">開始 →</button></div>
   </div>
  </section>
  <section class="panel"><div class="panel-head"><div><h3>川魚堂店家資訊</h3><div class="panel-sub">AI 產文時會參考這些資料</div></div><span class="tag">店家資料</span></div>
   <div class="task-list">
    <div class="task"><div class="task-icon">♨</div><div class="task-copy"><strong>三種特色湯底</strong><small>藥膳／大漢蒙古／天香麻辣</small></div></div>
    <div class="task"><div class="task-icon">◷</div><div class="task-copy"><strong>17:00–01:00</strong><small>週三公休・深夜食堂</small></div></div>
    <div class="task"><div class="task-icon">♡</div><div class="task-copy"><strong>寵物友善・店貓酒酒</strong><small>可作為品牌內容特色</small></div></div>
   </div>
  </section>
 </div>
 <h3 class="section-title">快速進入工作工具</h3><p class="section-desc">不需要寫 Prompt，選擇工作類型就能開始。</p>
 <div class="feature-grid">
  <div class="feature-card" data-go="marketing"><div class="feature-icon">✎</div><h3>AI 行銷小編</h3><p>產生 IG、FB、Threads、LINE 文案，儲存草稿。</p></div>
  <div class="feature-card" data-go="reviews"><div class="feature-icon">☆</div><h3>好評變素材</h3><p>把顧客評論轉成貼文、輪播及短影音腳本。</p></div>
  <div class="feature-card" data-go="competitors"><div class="feature-icon">⌕</div><h3>競品情報觀察</h3><p>瀏覽示範情報，整理成適合店家的行動靈感。</p></div>
  <div class="feature-card" data-go="ingredients"><div class="feature-icon">♧</div><h3>食材與進貨管理</h3><p>查看季節食材建議，記錄每次進貨價格。</p></div>
 </div>
 <div class="notice">提醒：目前所有 AI 生成內容及競品情報均為展示用模擬資料。正式使用前需串接 AI 服務並核對資訊。</div>`;
}
function renderMarketing(){
 const posts=Store.get("posts",[]);
 pageContent.innerHTML=`
 <h2 class="section-title">AI 行銷小編</h2><p class="section-desc">選擇主題與發布平台，快速產生社群草稿。完成後可修改、複製及儲存。</p>
 <div class="page-grid"><section class="form-panel">
  <div class="notice">展示模式：目前使用預先設計的模擬生成邏輯，尚未連接 Gemini。生成內容請先確認日期、供應情況及活動資訊。</div>
  <div class="form-row">
   <div class="field"><label>貼文主題</label><select id="mTopic"><option>店家故事</option><option>新品介紹</option><option>深夜食堂</option><option>寵物友善</option><option>當季食材</option></select></div>
   <div class="field"><label>發布平台</label><select id="mPlatform"><option>Instagram</option><option>Facebook</option><option>Threads</option><option>LINE 官方帳號</option></select></div>
  </div>
  <div class="form-row">
   <div class="field"><label>文案語氣</label><select id="mTone"><option>自然親切</option><option>輕鬆親切</option><option>專業質感</option></select></div>
   <div class="field"><label>內容目標</label><select id="mGoal"><option>吸引新客</option><option>增加互動</option><option>提醒回訪</option><option>介紹店家特色</option></select></div>
  </div>
  <div class="field"><label>補充想法（選填）</label><textarea id="mExtra" placeholder="例如：想介紹藥膳湯底，強調自熬湯頭。"></textarea><div class="hint">可輸入本週活動、想主打的餐點或其他資訊。</div></div>
  <button class="btn btn-primary" id="generatePost">✦ 產生貼文草稿</button>
 </section>
 <aside class="result-panel"><h3>生成結果</h3><div class="panel-sub">草稿會顯示在這裡</div><div id="postResult" class="result-empty">選好主題與平台後，按下「產生貼文草稿」。</div></aside></div>
 <section class="panel" style="margin-top:17px"><div class="panel-head"><div><h3>已儲存的貼文草稿</h3><div class="panel-sub">資料儲存在目前瀏覽器</div></div><span class="tag green">${posts.length} 篇草稿</span></div><div id="postList"></div></section>`;
 $("#generatePost").onclick=()=>{
  const topic=$("#mTopic").value,platform=$("#mPlatform").value,tone=$("#mTone").value,goal=$("#mGoal").value,extra=$("#mExtra").value;
  const result=Marketing.generate({topic,platform,tone,goal});
  if(extra) result.body+="\n\n補充方向："+extra;
  window.currentPost=result;
  $("#postResult").className="result-content";
  $("#postResult").innerHTML=`<strong>${escapeHTML(result.title)}</strong><br><br>${escapeHTML(result.body).replace(/\n/g,"<br>")}<div class="result-actions"><button class="btn btn-secondary" id="copyPost">複製文案</button><button class="btn btn-primary" id="savePost">儲存草稿</button></div>`;
  $("#copyPost").onclick=()=>{navigator.clipboard?.writeText(result.body).then(()=>toast("已複製文案")).catch(()=>toast("請手動選取文字複製"))};
  $("#savePost").onclick=()=>{Store.add("posts",{...result,created:new Date().toLocaleString("zh-TW")});toast("草稿已儲存");renderMarketing()};
 };
 renderPostList();
}
function renderPostList(){
 const posts=Store.get("posts",[]),el=$("#postList");if(!el)return;
 el.innerHTML=posts.length?posts.map(p=>`<div class="review-card"><div class="review-top"><strong>${escapeHTML(p.title)}</strong><span class="tag">${escapeHTML(p.platform)}</span></div><p>${escapeHTML(p.body.slice(0,150))}${p.body.length>150?"…":""}</p><div class="review-meta">${escapeHTML(p.created||"已儲存")}</div><div class="result-actions"><button class="btn btn-ghost" data-copy="${p.id}">複製</button><button class="btn btn-danger" data-delete="${p.id}">刪除</button></div></div>`).join(""):'<div class="empty-state">目前還沒有草稿，產生第一篇貼文吧。</div>';
 el.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>{const p=posts.find(x=>x.id==b.dataset.copy);navigator.clipboard?.writeText(p.body).then(()=>toast("已複製")).catch(()=>toast("無法自動複製，請手動複製"))});
 el.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{Store.remove("posts",Number(b.dataset.delete));renderPostList();toast("已刪除草稿")});
}
function renderReviews(){
 const reviews=DEMO_DATA.reviews;
 pageContent.innerHTML=`<h2 class="section-title">好評變素材</h2><p class="section-desc">從顧客真實回饋出發，轉換成可以發布的內容。示範評論為專案測試資料，非即時抓取的 Google 評論。</p>
 <div class="page-grid"><section class="form-panel"><div class="field"><label>選擇一則顧客評論</label><select id="reviewSelect">${reviews.map(r=>`<option value="${r.id}">${r.name}｜${r.text.slice(0,30)}…</option>`).join("")}</select></div>
 <div id="reviewPreview" class="review-card"></div><div class="field"><label>轉換格式</label><select id="reviewFormat"><option>社群貼文</option><option>輪播貼文</option><option>短影音腳本</option></select></div><button class="btn btn-primary" id="makeReview">✦ 轉換成行銷素材</button></section>
 <aside class="result-panel"><h3>素材產生結果</h3><div class="panel-sub">可複製後再自行調整</div><div id="reviewResult" class="result-empty">選擇評論及格式後開始轉換。</div></aside></div>`;
 const update=()=>{const r=reviews.find(x=>x.id==$("#reviewSelect").value);$("#reviewPreview").innerHTML=`<div class="review-top"><strong>${escapeHTML(r.name)}</strong><span class="stars">${"★".repeat(r.rating)}</span></div><p>${escapeHTML(r.text)}</p><div class="review-meta">${r.date} · 示範評論</div>`};update();$("#reviewSelect").onchange=update;
 $("#makeReview").onclick=()=>{const r=reviews.find(x=>x.id==$("#reviewSelect").value),format=$("#reviewFormat").value,out=Reviews.createContent(r,format);$("#reviewResult").className="result-content";$("#reviewResult").innerHTML=`${escapeHTML(out).replace(/\n/g,"<br>")}<div class="result-actions"><button class="btn btn-secondary" id="copyReview">複製素材</button></div>`;$("#copyReview").onclick=()=>navigator.clipboard?.writeText(out).then(()=>toast("已複製素材")).catch(()=>toast("請手動複製"))};
}
function renderCompetitors(){
 const items=Competitor.suggestions(DEMO_DATA.competitors);
 pageContent.innerHTML=`<h2 class="section-title">競品情報觀察</h2><p class="section-desc">把市場上值得注意的做法整理成靈感，協助店家思考自己的拉新與回訪活動。</p>
 <div class="notice">目前為人工整理的示範案例，不代表即時監測真實店家社群或價格。正式版可再評估接入公開資料來源。</div>
 <div class="mini-kpi"><span>示範觀察 ${items.length} 則</span><span>涵蓋新品、活動、內容形式</span><span>區域：雙北示範</span></div>
 ${items.map(x=>`<article class="competitor-card"><div class="card-top"><span class="tag green">${escapeHTML(x.type)}</span><span class="review-meta">${escapeHTML(x.area)}</span></div><h3 style="font-size:13px;margin:0">${escapeHTML(x.title)}</h3><div class="review-meta" style="margin-top:5px">${escapeHTML(x.name)}</div><p>${escapeHTML(x.detail)}</p><div class="output-block"><strong>給川魚堂的行動靈感</strong><p>${escapeHTML(x.action)}</p></div></article>`).join("")}`;
}
function renderIngredients(){
 const notes=Store.get("purchaseNotes",[]);
 pageContent.innerHTML=`<h2 class="section-title">食材與進貨管理</h2><p class="section-desc">先建立自己的進貨價格紀錄，再逐步累積可比較的店內資料。</p>
 <div class="page-grid"><section class="form-panel"><h3 style="margin:0 0 15px;font-size:13px">新增進貨紀錄</h3>
 <div class="form-row"><div class="field"><label>食材名稱</label><input id="iName" placeholder="例如：高麗菜"></div><div class="field"><label>單位</label><select id="iUnit"><option>公斤</option><option>箱</option><option>斤</option><option>包</option></select></div></div>
 <div class="form-row"><div class="field"><label>單價（元）</label><input id="iPrice" type="number" min="0" placeholder="例如：48"></div><div class="field"><label>進貨日期</label><input id="iDate" type="date" value="${new Date().toISOString().slice(0,10)}"></div></div>
 <div class="field"><label>備註</label><input id="iNote" placeholder="例如：菜商送貨單、品質或規格"></div><button class="btn btn-primary" id="addPurchase">＋ 儲存進貨紀錄</button></section>
 <aside class="result-panel"><h3>本月食材靈感</h3><div class="panel-sub">依季節提供方向，實際供應與價格請向菜商確認</div>${Ingredients.seasonal("12月").map(x=>`<div class="output-block"><strong>${x[0]}</strong><p>${x[1]}<br><b>應用：</b>${x[2]}</p></div>`).join("")}</aside></div>
 <section class="panel" style="margin-top:17px"><div class="panel-head"><div><h3>我的進貨紀錄</h3><div class="panel-sub">僅儲存在這台裝置的瀏覽器</div></div><span class="tag green">${notes.length} 筆紀錄</span></div><div id="purchaseTable"></div></section>`;
 $("#addPurchase").onclick=()=>{const name=$("#iName").value.trim(),price=Number($("#iPrice").value);if(!name||!price||price<0){toast("請填寫食材名稱及有效單價");return}Store.add("purchaseNotes",{name,unit:$("#iUnit").value,price,date:$("#iDate").value,note:$("#iNote").value});toast("進貨紀錄已儲存");renderIngredients()};
 const el=$("#purchaseTable"),fresh=Store.get("purchaseNotes",[]);
 el.innerHTML=fresh.length?`<div class="table-wrap"><table><thead><tr><th>日期</th><th>食材</th><th>單價</th><th>備註</th><th>操作</th></tr></thead><tbody>${fresh.map(x=>`<tr><td>${escapeHTML(x.date)}</td><td>${escapeHTML(x.name)}（${escapeHTML(x.unit)}）</td><td>$${x.price}</td><td>${escapeHTML(x.note||"—")}</td><td><button class="btn btn-danger" data-del="${x.id}">刪除</button></td></tr>`).join("")}</tbody></table></div>`:'<div class="empty-state">還沒有進貨紀錄，新增第一筆資料吧。</div>';
 el.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{Store.remove("purchaseNotes",Number(b.dataset.del));renderIngredients();toast("已刪除紀錄")});
}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>setPage(b.dataset.page)));
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)setPage(b.dataset.go)});
$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#todayText").textContent=new Date().toLocaleDateString("zh-TW",{year:"numeric",month:"long",day:"numeric"});
renderDashboard();
