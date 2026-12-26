/* LevelUp game expansion. Load AFTER script.js. */
(() => {
  "use strict";
  const KEY = "levelup_game_v1";
  const TIERS = [
    { id:"common", label:"רגיל", level:3, price:240, weight:60 },
    { id:"rare", label:"נדיר", level:8, price:480, weight:28 },
    { id:"epic", label:"אפי", level:18, price:900, weight:10 },
    { id:"legendary", label:"אגדי", level:35, price:1680, weight:2 }
  ];
  const AVATAR_SETS = [
    [["rocket","🚀","טיל"],["headphones","🎧","אוזניות"],["gamepad","🎮","גיימר"],["football","⚽","כדורגל"],["camera","📸","צלם"],["compass","🧭","מצפן"],["skate","🛹","סקייט"],["guitar","🎸","גיטרה"]],
    [["astronaut","🧑‍🚀","אסטרונאוט"],["ninja","🥷","נינג׳ה"],["robot","🤖","רובוט"],["meteor","☄️","מטאור"],["flame","🔥","להבה"],["crystal","🔮","קריסטל"],["sword","⚔️","חרבות"],["storm","🌪️","סערה"]],
    [["galaxy","🌌","גלקסיה"],["planet","🪐","שבתאי"],["volcano","🌋","הר געש"],["wizard","🧙","קוסם"],["alien","👽","חייזר"],["diamond","💎","יהלום"],["lightning","⚡","ברק"],["treasure","🏺","אוצר עתיק"]],
    [["crown","👑","כתר"],["ghost","👻","רוח"],["superhero","🦸","גיבור על"],["universe","🌠","כוכב נופל"],["sun","☀️","שמש"],["magic","🪄","שרביט"],["moon","🌙","ירח"],["ufo","🛸","חללית"]]
  ];
  const NAME_SETS = [
    [["mint","Mint","#087f5b","#b9f6d3"],["ocean","Ocean","#0674ae","#93ddff"],["rose","Rose","#be185d","#fbcfe8"],["amber","Amber","#9a3412","#fde68a"],["midnight","Midnight","#fff","#202b49"],["lavender","Lavender","#6d28d9","#e9d5ff"],["forest","Forest","#166534","#bbf7d0"],["steel","Steel","#334155","#cbd5e1"]],
    [["electric","Electric","#22d3ee","#102b50"],["sunset","Sunset","#fff","#f97316"],["glacier","Glacier","#e0f2fe","#075985"],["toxic","Acid","#bef264","#273a12"],["ruby","Ruby","#fff","#be123c"],["sapphire","Sapphire","#eef2ff","#4338ca"],["retro","Retro","#fda4af","#581c87"],["cosmic","Cosmic","#f0abfc","#312e81"]],
    [["plasma","Plasma","#fff","#7e22ce"],["aurora","Aurora","#ecfdf5","#065f46"],["inferno","Inferno","#fff","#991b1b"],["void","Void","#a78bfa","#0f172a"],["cyber","Cyber","#67e8f9","#111827"],["emerald","Emerald","#d1fae5","#047857"],["royalty","Royalty","#fde68a","#4c1d95"],["chrome","Chrome","#f8fafc","#475569"]],
    [["blackgold","Black Gold","#fde047","#111827"],["solar","Solar","#fff7ed","#b45309"],["nebula","Nebula","#fce7f3","#581c87"],["prism","Prism","#ffffff","#3730a3"],["diamondtext","Diamond","#ecfeff","#155e75"],["eclipse","Eclipse","#fef3c7","#18181b"],["celestial","Celestial","#fef9c3","#1e3a8a"],["phoenix","Phoenix","#fff","#9f1239"]]
  ];
  const AVATARS = AVATAR_SETS.flatMap((items,i)=>items.map(([id,emoji,label])=>({id:"shop-"+id,emoji,label,tier:TIERS[i].id,kind:"avatar"})));
  const STYLES = NAME_SETS.flatMap((items,i)=>items.map(([id,label,fg,bg])=>({id:"shop-"+id,label,fg,bg,tier:TIERS[i].id,kind:"name",className:"name-style-shop-"+id})));
  // Hidden designs do not reveal name or image until owned.
  const MYSTERY_AVATARS = [
    ["lantern","🪔","מנורה עתיקה","rare","mystery"],["mask","🎭","מסכה","rare","mystery"],["dice","🎲","קובייה","rare","mystery"],
    ["hourglass","⏳","שעון החול","epic","mystery"],["jewel","💍","טבעת קסם","epic","mystery"],["potion","⚗️","שיקוי","epic","mystery"],
    ["key","🗝️","מפתח סודי","rare","chest"],["mirror","🪞","מראת הסודות","rare","chest"],["eye","🧿","עין השומר","rare","chest"],
    ["portal","🌀","פורטל","epic","chest"],["mosaic","🧩","החלק האחרון","epic","chest"],["disc","💿","דיסק אבוד","epic","chest"],
    ["blackhole","🕳️","חור שחור","legendary","chest"],["infinity","♾️","אינסוף","legendary","chest"],
    ["scroll","📜","מגילה אבודה","rare","mystery"],["lock","🔐","המנעול","rare","mystery"],["chess","♟️","כלי המשחק","rare","mystery"],["umbrella","☂️","המטרייה","rare","mystery"],["radar","📡","אות חסוי","rare","mystery"],["telescope","🔭","הצופה","rare","mystery"],
    ["candle","🕯️","נר נצחי","epic","mystery"],["shield","🛡️","מגן השומר","epic","mystery"],["trident","🔱","קלשון עתיק","epic","mystery"],["satellite","🛰️","לוויין אבוד","epic","mystery"],["cometstar","💫","הבזק","epic","mystery"],["magnet","🧲","מגנט מסתורי","epic","mystery"],
    ["note","🎵","צליל אבוד","common","chest"],["bell","🔔","פעמון הנשכחים","common","chest"],["clover","🍀","מזל נסתר","common","chest"],["envelope","✉️","מכתב סודי","common","chest"],["brick","🧱","אבן הפינה","common","chest"],["thread","🧵","חוט הגורל","common","chest"],
    ["anchor","⚓","העוגן","rare","chest"],["vial","🧪","נסיוב","rare","chest"],["books","📚","ארכיון","rare","chest"],["snow","❄️","פתית נצחי","rare","chest"],
    ["torii","⛩️","שער הנשכחים","epic","chest"],["castle","🏰","מצודה נסתרת","epic","chest"],["fountain","⛲","מעיין הזמן","epic","chest"],["crystalball","🫧","בועת הזמן","epic","chest"],
    ["eyeofsight","👁️","העין הנצחית","legendary","chest"],["constellation","✨","אבק כוכבים","legendary","chest"],["cipher","🪬","חותם סודי","legendary","chest"],["lotus","🪷","לוטוס נדיר","legendary","chest"]
  ].map(([id,emoji,label,tier,source])=>({id:"secret-"+id,emoji,label,tier,kind:"avatar",source}));
  const MYSTERY_STYLES = [
    ["ink","Ink","#f1f5f9","#334155","rare","mystery"],["sand","Sand","#fff5dc","#975f19","rare","mystery"],["mist","Mist","#e0f2fe","#50647d","rare","mystery"],
    ["dream","Dream","#ffc4ff","#593399","epic","mystery"],["pulse","Pulse","#34d399","#082f29","epic","mystery"],["obsidian","Obsidian","#b4a7ff","#221737","epic","mystery"],
    ["vault","Vault","#f9e7aa","#585124","rare","chest"],["mirrorink","Mirror Ink","#e0f2fe","#355974","rare","chest"],["phantom","Phantom","#d9f99d","#25372a","rare","chest"],
    ["paradox","Paradox","#fbcfe8","#1e1b4b","epic","chest"],["stardust","Stardust","#fff3a1","#312e81","epic","chest"],["spectrum","Spectrum","#8af6ff","#334155","epic","chest"],
    ["singularity","Singularity","#fff","#030712","legendary","chest"],["eternity","Eternity","#fef08a","#4a044e","legendary","chest"],
    ["copper","Copper","#ffe2ad","#78350f","rare","mystery"],["jade","Jade","#bbf7d0","#115e59","rare","mystery"],["frost","Frost","#e0f7ff","#334c70","rare","mystery"],["haze","Haze","#ede9fe","#55516d","rare","mystery"],["ember","Ember","#fed7aa","#7c2d12","rare","mystery"],["sealed","Sealed","#e7e5e4","#44403c","rare","mystery"],
    ["ciphertext","Cipher","#a5f3fc","#164e63","epic","mystery"],["oracle","Oracle","#fef3c7","#4c1d95","epic","mystery"],["nightfall","Nightfall","#bfdbfe","#172554","epic","mystery"],["echo","Echo","#ddd6fe","#4338ca","epic","mystery"],["specter","Specter","#f5d0fe","#3b0764","epic","mystery"],["rune","Rune","#bbf7d0","#14532d","epic","mystery"],
    ["paper","Paper","#5f4630","#faf0d9","common","chest"],["dusk","Dusk","#fee2e2","#7c526b","common","chest"],["rain","Rain","#dbeafe","#3e597d","common","chest"],["pearl","Pearl","#57465a","#f3e8ff","common","chest"],["clay","Clay","#fdf2db","#915d43","common","chest"],["moss","Moss","#ecfccb","#3f6212","common","chest"],
    ["artifact","Artifact","#fde68a","#713f12","rare","chest"],["secretcode","Secret Code","#d1fae5","#0d3a39","rare","chest"],["northstar","North Star","#e0f2fe","#1e3a8a","rare","chest"],["silverveil","Silver Veil","#f1f5f9","#52525b","rare","chest"],
    ["afterglow","Afterglow","#fce7f3","#9d174d","epic","chest"],["timeless","Timeless","#fef9c3","#52525b","epic","chest"],["enigma","Enigma","#c4b5fd","#111827","epic","chest"],["spectral","Spectral","#a7f3d0","#312e81","epic","chest"],
    ["zenith","Zenith","#fff7ed","#7c2d12","legendary","chest"],["nullstar","Null Star","#e9d5ff","#160b2e","legendary","chest"],["genesis","Genesis","#fef08a","#163a36","legendary","chest"],["timekeeper","Timekeeper","#fff","#26304e","legendary","chest"]
  ].map(([id,label,fg,bg,tier,source])=>({id:"secret-"+id,label,fg,bg,tier,kind:"name",className:"name-style-secret-"+id,source}));
  AVATARS.push(...MYSTERY_AVATARS); STYLES.push(...MYSTERY_STYLES);
  const CATALOG = [...AVATARS,...STYLES];
  const CHEST_ART = '<span class="lu-chest-art" aria-hidden="true"><i></i><b></b><em></em></span>';
  const legacyNames = new Set(NAME_STYLES.map(x=>x.id));
  NAME_STYLES.push(...STYLES);
  const colorRules = document.createElement("style");
  colorRules.textContent = STYLES.map(x=>{
    const i=TIERS.findIndex(t=>t.id===x.tier);
    return "."+x.className+"{color:"+x.fg+"!important;background:"+x.bg+";padding:.13em .42em;border-radius:.36em;font-weight:900;"+(i>0?"text-shadow:0 0 "+(i*4)+"px "+x.fg+";":"")+(i>=2?"box-shadow:0 0 "+(i*5)+"px "+x.bg+";":"")+"}";
  }).join("\n");
  document.head.append(colorRules);
  const byId = id=>CATALOG.find(x=>x.id===id);
  const tierOf = item=>TIERS.find(t=>t.id===item.tier);
  const rawSuccess = isFullSuccessOnDate;
  const oldAvatar = getUserAvatarEmoji;
  const oldSaveLevel = saveSelectedAvatarLevel;
  const oldAvatarCollection = renderAvatarCollection;
  const oldProfile = renderProfile;
  const oldCalendar = renderDailyCalendar;
  const oldDayDetail = openDailyDayDetail;
  const oldScreen = showScreen;
  const oldSchedule = scheduleDayCompleteAnimation;
  const oldRankingName = getRankingNameHtml;
  const oldFetchPlayers = fetchPlayers;
  const oldSync = syncPlayer;
  const fresh = ()=>({balance:Math.max(0,Math.floor(Number(localStorage.getItem(USER_COINS_KEY))||0)),owned:[],avatar:null,lives:0,protected:[],daily:{},applied:[],risk:null,riskDays:Math.max(5,Math.min(99,Number(localStorage.getItem("levelup_risk_selected_days"))||5)),riskNotice:"",awards:{},limitSettled:{},installed:getTodayKey()});
  function state(){
    try {
      const v=JSON.parse(localStorage.getItem(KEY)||"null");
      if(v && Number.isFinite(v.balance) && Array.isArray(v.owned) && Array.isArray(v.applied)){
        return {...fresh(),...v,lives:Math.max(0,Math.min(2,Number(v.lives)||0))};
      }
    } catch(e){}
    return fresh();
  }
  function commit(v){
    localStorage.setItem(KEY,JSON.stringify(v)); // balance and receipt in one write
    localStorage.setItem(USER_COINS_KEY,String(Math.max(0,v.balance)));
    updateHomeCoinsDisplay();
    if($("profileCoinsValue")) $("profileCoinsValue").textContent=String(getUserCoins());
    if($("luShopCoins")) $("luShopCoins").textContent=String(getUserCoins());
    if($("luShopLives")) $("luShopLives").textContent=v.lives+"/2";
    if($("luLifeCount")) $("luLifeCount").textContent=v.lives+"/2";
    return v;
  }
  function change(fn){const v=state();const result=fn(v);commit(v);return result;}
  getUserCoins=()=>Math.max(0,state().balance);
  saveUserCoins=coins=>change(v=>{v.balance+=Math.floor(Number(coins)||0)-Math.max(0,v.balance);});
  addUserCoins=amount=>change(v=>{v.balance+=Math.floor(Number(amount)||0);});
  // The wallet keeps high-water receipts; limits only pay AFTER the calendar day ends.
  function readSnapshots(){
    try {const d=JSON.parse(localStorage.getItem(DAILY_COIN_DATA_KEY)||"{}");return d&&typeof d==="object"&&!Array.isArray(d)?d:{};}catch{return {};}
  }
  function itemSuccess(item,date){
    if(item.type==="limit")return (date>=LIMIT_LIVE_FROM||item.reported===true)&&Number(item.value||0)<=Number(item.target);
    return Number(item.value)>=Number(item.type==="yesno"?1:item.target);
  }
  function snapshotEarned(day,date){
    if(!day.goals.length)return 0;
    const total=day.goals.reduce((sum,item)=>sum+(item.type==="limit"?(date<getTodayKey()&&itemSuccess(item,date)?1:0):
      Math.min(1,Math.max(0,Number(item.value)/(item.type==="yesno"?1:Number(item.target)||1)))),0);
    return Math.floor(DAILY_COIN_BUDGET*total/day.goals.length+1e-9);
  }
  function snapshotSuccess(day,date){return day.goals.length>0&&day.goals.every(item=>itemSuccess(item,date));}
  function settleClosedLimitDays(){
    const data=readSnapshots(),v=state(),today=getTodayKey();let changed=false;
    for(const date of Object.keys(data).sort()){
      const day=data[date];
      if(date>=today||!Array.isArray(day?.goals)||!day.goals.some(g=>g.type==="limit")||Object.hasOwn(v.limitSettled,date))continue;
      // Previous day snapshot is frozen; new live limits default to zero.
      for(const item of day.goals){
        const goal=goals.find(g=>g.id===item.id);
        if(!goal)continue;
        if(item.type==="limit"){item.reported=limitReported(goal,date);item.value=item.reported?Number(goal.records[date]):null;}
        else item.value=Math.max(0,Number((goal.records||{})[date]||0));
      }
      const earned=snapshotEarned(day,date),paid=Math.max(Number(day.paid)||0,Number(v.awards[date])||0);
      v.balance+=Math.max(0,earned-paid);
      v.awards[date]=Math.max(paid,earned);
      const full=snapshotSuccess(day,date)&&rawSuccess(date);
      v.limitSettled[date]=full;
      if(full&&(!v.daily[date]||v.daily[date].status==="pending"))v.daily[date]={status:"pending",overnight:true,animated:false};
      if(!full&&v.daily[date]?.status==="pending")delete v.daily[date];
      changed=true;
    }
    if(changed)commit(v);
    return changed;
  }
  updateDailyCoins=function(){
    settleClosedLimitDays();
    const d=getDailyCoinState();
    d.day.goals.forEach(item=>{
      const goal=goals.find(g=>g.id===item.id);
      if(!goal)return;
      if(item.type==="limit"){
        item.reported=limitReported(goal,d.today);
        item.value=item.reported?Number((goal.records||{})[d.today]):null;
      }else item.value=Math.max(0,Number((goal.records||{})[d.today]||0));
    });
    const earned=snapshotEarned(d.day,d.today),v=state();
    const paid=Math.max(Number(d.day.paid)||0,Number(v.awards[d.today])||0);
    const add=Math.max(0,earned-paid);
    const nextPaid=Math.max(paid,earned);
    // Save the reported values before awarding, but don't advance legacy paid until the wallet receipt is saved.
    d.day.paid=paid;
    localStorage.setItem(DAILY_COIN_DATA_KEY,JSON.stringify(d.data));
    v.awards[d.today]=nextPaid;v.balance+=add;
    commit(v);
    d.day.paid=nextPaid;
    localStorage.setItem(DAILY_COIN_DATA_KEY,JSON.stringify(d.data));
    return add;
  };
  function originalDay(date,snapshots=null,v=state()){
    if(Object.hasOwn(v.limitSettled,date))return v.limitSettled[date];
    // Today's receipt may lag behind the live count during a UI event.
    if(date===getTodayKey()&&hasActiveLimit(date))return rawSuccess(date);
    const snap=(snapshots||readSnapshots())[date];
    if(snap&&Array.isArray(snap.goals)&&snap.goals.length){
      if(snap.goals.some(g=>g.type==="limit"))return snapshotSuccess(snap,date)&&rawSuccess(date);
      return snapshotSuccess(snap,date);
    }
    return rawSuccess(date);
  }
  function dateAdd(key,n){return formatDateKey(addDays(parseDateKey(key),n));}
  function canRescue(v=state()){
    const day=dateAdd(getTodayKey(),-1);
    return v.lives>0 && !v.protected.includes(day) && !originalDay(day) &&
      getGoalsActiveOnDate(day).length>0 && getCompletedStreakEndingOnDate(dateAdd(day,-1))>0;
  }
  isFullSuccessOnDate=date=>{
    const v=state();
    const hasLimit=goals.some(g=>isLimitGoal(g)&&goalPresentOnDate(g,date)&&isGoalRequiredOnDate(g,date));
    const success=Object.hasOwn(v.limitSettled,date)?v.limitSettled[date]:
      (hasLimit?originalDay(date,null,v):rawSuccess(date));
    return success||(date<getTodayKey()&&v.protected.includes(date));
  };
  getUserAvatarEmoji=()=>{const item=byId(state().avatar);return item&&item.kind==="avatar"&&state().owned.includes(item.id)?item.emoji:oldAvatar();};
  saveSelectedAvatarLevel=function(level){oldSaveLevel(level);change(v=>{v.avatar=null;});};
  function owned(item,v=state()){return v.owned.includes(item.id);}
  function eligible(item){return getUserLevel()>=tierOf(item).level;}
  function pick(arr){return arr[Math.floor(Math.random()*arr.length)];}
  function reward(v,kind){
    const r=Math.random()*100;
    const daily=kind==="daily";
    const cash=()=>{const amount=daily?15+5*Math.floor(Math.random()*4):70+10*Math.floor(Math.random()*7);v.balance+=amount;return {emoji:"🪙",label:amount+" מטבעות"};};
    if(r<(daily?60:20)) return cash();
    if(r<(daily?72:35)){
      if(v.lives>=2)return cash();
      v.lives++;return {emoji:"🛟",label:"גלגל הצלה"};
    }
    const itemKind=r<(daily?86:67.5)?"name":"avatar";
    const regular=CATALOG.filter(x=>x.kind===itemKind&&!x.source&&eligible(x)&&!owned(x,v));
    const secret=CATALOG.filter(x=>x.kind===itemKind&&x.source==="chest"&&eligible(x)&&!owned(x,v));
    const preferHidden=Math.random()<(daily?0.15:0.25);
    const items=preferHidden&&secret.length?secret:regular.length?regular:secret;
    if(!items.length)return cash();
    const available=TIERS.filter(t=>items.some(x=>x.tier===t.id));
    let roll=Math.random()*available.reduce((s,t)=>s+t.weight,0);
    const t=available.find(t=>(roll-=t.weight)<0)||available[available.length-1];
    const item=pick(items.filter(x=>x.tier===t.id));
    v.owned.push(item.id);
    return {emoji:item.emoji||"✨",label:item.label,rarity:(item.source?"פריט סודי · ":"")+t.label,itemId:item.id};
  }
  function dailyEligible(){
    const d=getDailyCoinState().day;
    return !hasActiveLimit()&&snapshotSuccess(d,getTodayKey())&&rawSuccess(getTodayKey());
  }
  function queueDaily(){
    const today=getTodayKey();
    if(dailyEligible()&&!state().daily[today]) change(v=>{v.daily[today]={status:"pending"};});
  }
  scheduleDayCompleteAnimation=function(delay){
    if(hasActiveLimit())return;
    if(!dayCompleteAnimationRunning)levelupAnimationDay=null;
    queueDaily();
    return oldSchedule(delay);
  };
  function pendingDay(){const records=state().daily;return Object.keys(records).sort().find(k=>records[k].status==="pending"&&(k!==getTodayKey()||!hasActiveLimit()));}
  function modal(content){
    let o=$("luGameModal");
    if(!o){
      o=document.createElement("div");o.id="luGameModal";o.className="lu-modal";
      document.body.append(o);
    }
    o.innerHTML='<section class="lu-dialog" role="dialog" aria-modal="true">'+content+'</section>';
    o.hidden=false;
    o.querySelector("button")?.focus({preventScroll:true});
    return o;
  }
  function closeModal(){const o=$("luGameModal");if(o)o.hidden=true;}
  function showReward(result){
    const item=byId(result.itemId),preview=item?.kind==="name"?'<div class="lu-reward-name '+item.className+'">'+escapeHtml(getPlayerName()||"LevelUp")+'</div>':'<div class="lu-reward-emoji">'+escapeHtml(result.emoji)+'</div>';
    modal(preview+'<h2>'+escapeHtml(result.label)+'</h2>'+(result.rarity?'<p>'+escapeHtml(result.rarity)+'</p>':"")+'<button class="lu-main-btn" id="luRewardDone">מעולה!</button>');
    $("luRewardDone").onclick=()=>{closeModal();refreshUI();syncPlayer();if(currentScreenId==="homeScreen")showDaily();};
  }
  function showDaily(){
    if(dayCompleteAnimationRunning||currentScreenId!=="homeScreen"||!getPlayerName())return;
    if($("introOverlay")&&!$("introOverlay").classList.contains("hidden")){setTimeout(showDaily,1000);return;}
    if($("luGameModal")&&!$("luGameModal").hidden)return;
    const day=pendingDay();
    if(!day)return;
    const record=state().daily[day];
    if(record.overnight&&!record.animated&&day===dateAdd(getTodayKey(),-1)){
      change(v=>{v.daily[day].animated=true;});levelupAnimationDay=day;oldSchedule(350);return;
    }
    const dayLabel=day===getTodayKey()?"תיבת היום":"תיבת "+day;
    modal('<h2>כל הכבוד!</h2><p>'+escapeHtml(dayLabel)+'</p><button class="lu-chest lu-breath" id="luOpenDaily" aria-label="פתח תיבת פרס">'+CHEST_ART+'</button>');
    $("luOpenDaily").onclick=()=>{
      let result=null;
      change(v=>{if(v.daily[day]?.status!=="pending")return;result=reward(v,"daily");v.daily[day]={status:"claimed",result};});
      if(result)showReward(result);else closeModal();
    };
  }
  window.levelupShowDailyRewardChest=showDaily;
  let shopCategory="avatar";
  let filter="all";
  function shopHtml(){
    return '<div class="lu-shop"><header class="lu-shop-header"><button id="luShopBack" class="lu-back" aria-label="חזרה לפרופיל">←</button><div><small>LevelUp</small><h1>חנות</h1></div><div class="lu-wallet">🪙 <b id="luShopCoins">0</b></div></header><div class="lu-shop-tabs" id="luShopTabs"><button data-kind="avatar">דמויות</button><button data-kind="name">עיצובי שמות</button><button data-kind="chest">תיבות ופרסים</button><button data-kind="mystery">מסתורין</button></div><div id="luShopRarities" class="lu-rarities"></div><div id="luShopBody"></div><div id="luShopStatus" role="status"></div></div>';
  }
  function installUI(){
    const nameButton=$("openNameStylesButton");
    if(nameButton&&!$("luShopButton")){
      const row=document.createElement("div");row.className="lu-profile-actions";
      nameButton.before(row);row.append(nameButton);
      const button=document.createElement("button");button.type="button";button.id="luShopButton";button.className="lu-shop-button";
      button.setAttribute("aria-label","חנות");button.innerHTML='<span>🏪</span><small>חנות</small>';
      row.append(button);
      button.onclick=()=>showScreen("luShopScreen");
      const life=document.createElement("button");life.id="luLifeButton";life.type="button";life.className="lu-life-button";
      life.innerHTML='🛟 <span>גלגלי הצלה</span> <b id="luLifeCount">0/2</b>';
      row.before(life);life.onclick=openLife;
    }
    if(!$("luShopScreen")){
      const section=document.createElement("section");section.id="luShopScreen";section.className="screen";section.innerHTML=shopHtml();
      document.querySelector("main.app").append(section);
      $("luShopBack").onclick=()=>showScreen("profileScreen");
      $("luShopTabs").onclick=e=>{const b=e.target.closest("button[data-kind]");if(!b)return;shopCategory=b.dataset.kind;filter="all";renderShop();};
      $("luShopRarities").onclick=e=>{const b=e.target.closest("button[data-tier]");if(!b)return;filter=b.dataset.tier;renderShop();};
    }
  }
  function openLife(){
    const v=state();
    modal('<div class="lu-reward-emoji">🛟</div><h2>גלגלי הצלה: '+v.lives+'/2</h2><p>הצלת הרצף האישי בלבד</p><button id="luRescue" class="lu-main-btn" '+(canRescue(v)?"":"disabled")+'>הצל את הרצף של אתמול</button><button id="luLifeClose" class="lu-secondary-btn">סגור</button>');
    $("luLifeClose").onclick=closeModal;
    $("luRescue").onclick=()=>{
      let done=false;
      change(s=>{if(!canRescue(s))return;s.lives--;s.protected.push(dateAdd(getTodayKey(),-1));done=true;});
      if(done){closeModal();refreshUI();updateAppBadge();syncPlayer();}
    };
  }
  function purchase(item){
    if(item.source)return;
    const t=tierOf(item);
    modal('<h2>רכישה</h2><div class="lu-reward-emoji">'+escapeHtml(item.emoji||"✨")+'</div><p>'+escapeHtml(item.label)+' · '+t.label+'</p><p>מחיר: 🪙 '+t.price+'</p><button class="lu-main-btn" id="luBuyConfirm">קנייה</button><button class="lu-secondary-btn" id="luBuyCancel">ביטול</button>');
    $("luBuyCancel").onclick=closeModal;
    $("luBuyConfirm").onclick=()=>{
      let done=false;
      change(v=>{if(!eligible(item)||owned(item,v)||v.balance<t.price)return;v.balance-=t.price;v.owned.push(item.id);done=true;});
      closeModal();renderShop();if(done){$("luShopStatus").textContent="נרכש! הפריט זמין בפרופיל.";syncPlayer();}
    };
  }
  const CHEST_PRICE=280, LIFE_PRICE=320;
  function buyChest(){
    modal('<h2>תיבת מזל</h2><p>מחיר: 🪙 '+CHEST_PRICE+'</p><details class="lu-odds"><summary>סיכויי פרסים</summary><p>כסף 20% · הצלה 15% · שם 32.5% · דמות 32.5%</p><small>כסף: 70–130. פרס לא זמין מוחלף בכסף.</small></details><button id="luChestBuy" class="lu-main-btn">קנה ופתח</button><button id="luChestCancel" class="lu-secondary-btn">ביטול</button>');
    $("luChestCancel").onclick=closeModal;
    $("luChestBuy").onclick=()=>{
      let result=null;
      change(v=>{if(v.balance<CHEST_PRICE||getUserLevel()<3)return;v.balance-=CHEST_PRICE;result=reward(v,"shop");});
      if(!result){closeModal();renderShop();return;}
      modal('<h2>תיבת מזל</h2><button id="luChestReveal" class="lu-chest lu-breath" aria-label="פתח את הפרס">'+CHEST_ART+'</button>');
      $("luChestReveal").onclick=()=>showReward(result);
      syncPlayer();
    };
  }
  function buyLife(){
    modal('<h2>גלגל הצלה</h2><p>מחיר: 🪙 '+LIFE_PRICE+' · עד שניים בתיק</p><button id="luLifeBuy" class="lu-main-btn">קנייה</button><button id="luLifeCancel" class="lu-secondary-btn">ביטול</button>');
    $("luLifeCancel").onclick=closeModal;
    $("luLifeBuy").onclick=()=>{let done=false;change(v=>{if(v.balance<LIFE_PRICE||v.lives>=2||getUserLevel()<3)return;v.balance-=LIFE_PRICE;v.lives++;done=true;});closeModal();renderShop();if(done)syncPlayer();};
  }
  function buyMystery(kind,tier){
    const t=TIERS.find(x=>x.id===tier);
    const pool=v=>CATALOG.filter(x=>x.source==="mystery"&&x.kind===kind&&x.tier===tier&&eligible(x)&&!owned(x,v));
    if(!t||!pool(state()).length||state().balance<t.price)return;
    modal('<div class="lu-mystery-reveal">?</div><h2>פריט מסתורי · '+t.label+'</h2><p>🪙 '+t.price+' · ללא כפילות</p><button id="luMysteryConfirm" class="lu-main-btn">קנה וחשוף</button><button id="luMysteryCancel" class="lu-secondary-btn">ביטול</button>');
    $("luMysteryCancel").onclick=closeModal;
    $("luMysteryConfirm").onclick=()=>{
      let result=null;
      change(v=>{
        const options=pool(v);
        if(v.balance<t.price||!options.length)return;
        const item=pick(options);v.balance-=t.price;v.owned.push(item.id);
        result={emoji:item.emoji||"✨",label:item.label,rarity:"מסתורי · "+t.label,itemId:item.id};
      });
      if(result)showReward(result);else{closeModal();renderShop();}
    };
  }
  function renderMysteryShop(v,level){
    $("luShopBody").innerHTML=''+["rare","epic"].map(tier=>{
      const t=TIERS.find(x=>x.id===tier);
      return '<section class="lu-rarity-section"><header><h2 class="lu-rarity-label lu-'+tier+'">'+t.label+'</h2><span>Lv '+t.level+'+</span></header><div class="lu-product-grid">'+["avatar","name"].map(kind=>{
        const pool=CATALOG.filter(x=>x.source==="mystery"&&x.kind===kind&&x.tier===tier);
        const left=pool.filter(x=>!owned(x,v)).length;
        return '<article class="lu-product lu-'+tier+'"><span class="lu-mystery-card">?</span><b>'+(kind==="avatar"?"דמות מסתורית":"שם מסתורי")+'</b><small>'+left+'/'+pool.length+' לגילוי</small><button class="lu-price" data-mystery-kind="'+kind+'" data-mystery-tier="'+tier+'" '+(!left||level<t.level||v.balance<t.price?"disabled":"")+'>'+(!left?"✓ אוסף מלא":level<t.level?"🔒 Lv "+t.level:"🪙 "+t.price)+'</button></article>';
      }).join("")+'</div></section>';
    }).join("")+'<section class="lu-info lu-secret-teaser"><b>🔒 בלעדי לתיבות</b><span>'+CATALOG.filter(x=>x.source==="chest"&&!owned(x,v)).length+' לגילוי</span></section>';
    $("luShopBody").querySelectorAll("[data-mystery-kind]").forEach(b=>b.onclick=()=>buyMystery(b.dataset.mysteryKind,b.dataset.mysteryTier));
  }
  function renderShop(){
    if(!$("luShopBody"))return;
    const v=state(), level=getUserLevel();
    $("luShopCoins").textContent=String(getUserCoins());
    $("luShopTabs").querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.kind===shopCategory));
    const rarity=$("luShopRarities");
    rarity.hidden=shopCategory==="chest"||shopCategory==="mystery";
    rarity.innerHTML=[{id:"all",label:"הכול"},...TIERS].map(t=>'<button data-tier="'+t.id+'" class="'+(filter===t.id?"active":"")+'">'+t.label+'</button>').join("");
    $("luShopStatus").textContent=v.balance<0?"יתרה לתשלום מקנסות: "+(-v.balance):"";
    if(shopCategory==="mystery"){renderMysteryShop(v,level);return;}
    if(shopCategory==="chest"){
      $("luShopBody").innerHTML='<section class="lu-feature"><div class="lu-feature-emoji">🎁</div><div><h2>תיבת מזל</h2><p>20% כסף · 15% הצלה · 65% פריט</p><small>רמה 3 ומעלה · ללא פריטים כפולים</small></div><button class="lu-price" id="luBuyChest" '+(level<3||v.balance<CHEST_PRICE?"disabled":"")+'>🪙 '+CHEST_PRICE+'</button></section><section class="lu-feature"><div class="lu-feature-emoji">🛟</div><div><h2>גלגל הצלה</h2><p>במלאי: <b id="luShopLives">'+v.lives+'/2</b></p><small>שימוש להצלת הרצף האישי</small></div><button class="lu-price" id="luBuyLife" '+(level<3||v.balance<LIFE_PRICE||v.lives>=2?"disabled":"")+'>🪙 '+LIFE_PRICE+'</button></section><details class="lu-info lu-odds"><summary>סיכויי פרסים</summary><p>יומית: כסף 60% (15–30) · הצלה 12% · שם 14% · דמות 14%</p><p>סיכוי לפריט בלעדי מתוך פרס פריט: יומית 15% · מזל 25%, בכפוף לזמינות ולרמה.</p><small>משקלי נדירות: 60 / 28 / 10 / 2. פרס לא זמין מוחלף בכסף.</small></details>';
      $("luBuyChest").onclick=buyChest;$("luBuyLife").onclick=buyLife;return;
    }
    $("luShopBody").innerHTML=TIERS.filter(t=>filter==="all"||filter===t.id).map(t=>{
      const list=CATALOG.filter(x=>x.kind===shopCategory&&x.tier===t.id&&!x.source);
      return '<section class="lu-rarity-section"><header><h2 class="lu-rarity-label lu-'+t.id+'">'+t.label+'</h2><span>Lv '+t.level+'+</span></header><div class="lu-product-grid">'+list.map(x=>{
        const has=owned(x,v),locked=level<t.level,disabled=has||locked||v.balance<t.price;
        const preview=x.kind==="avatar"?'<span class="lu-avatar-preview">'+x.emoji+'</span>':'<span class="lu-name-preview '+x.className+'">'+escapeHtml(getPlayerName()||"LevelUp")+'</span>';
        return '<article class="lu-product lu-'+t.id+'">'+preview+'<b>'+escapeHtml(x.label)+'</b><button class="lu-price" data-buy="'+x.id+'" '+(disabled?"disabled":"")+'>'+(has?"✓ בבעלות":locked?"🔒 Lv "+t.level:"🪙 "+t.price)+'</button></article>';
      }).join("")+'</div></section>';
    }).join("");
    $("luShopBody").querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>purchase(byId(b.dataset.buy)));
    $("luShopStatus").textContent=v.balance<0?"יתרה לתשלום מקנסות: "+(-v.balance):"";
  }
  function collectionSwitcher(grid,items,mode,normalRender){
    grid.parentElement.querySelector(".lu-collection-switch")?.remove();
    const tabs=document.createElement("div");tabs.className="lu-collection-switch";
    tabs.innerHTML='<button type="button">רגילים</button><button type="button">מיוחדים</button><button type="button">מסתוריים</button>';
    grid.before(tabs);
    function show(tab){
      [...tabs.children].forEach((b,i)=>b.classList.toggle("active",i===tab));
      if(tab===0){normalRender();return;}
      grid.innerHTML="";
      grid.parentElement.querySelector(".lu-mystery-progress")?.remove();
      const v=state(),available=items.filter(x=>tab===2?!!x.source:!x.source);
      if(tab===2){
        const progress=document.createElement("p");progress.className="lu-mystery-progress";
        progress.textContent="נחשפו "+available.filter(x=>owned(x,v)).length+" מתוך "+available.length;
        grid.before(progress);
      }
      available.forEach(item=>{
        const b=document.createElement("button");b.type="button";
        const has=owned(item,v),hidden=!!item.source&&!has;
        b.className=(mode==="avatar"?"avatar-level-item":"name-style-item")+" lu-collection-item "+(hidden?"lu-hidden-item":"lu-"+item.tier);
        b.classList.toggle("selected",mode==="avatar"?v.avatar===item.id:getSelectedNameStyleId()===item.id);
        b.disabled=!has;
        if(hidden)b.innerHTML='<strong>?</strong><small>'+(item.source==="chest"?"🎁":"🔒")+'</small>';
        else{
          b.innerHTML=mode==="avatar"?'<strong>'+item.emoji+'</strong><span>'+escapeHtml(item.label)+'</span>':'<span class="name-style-preview '+item.className+'">'+escapeHtml(getPlayerName()||"משתמש")+'</span><small>'+escapeHtml(item.label)+'</small>';
          if(!has)b.innerHTML+='<small>🔒</small>';
        }
        b.onclick=()=>{if(!owned(item))return;if(mode==="avatar")change(v=>{v.avatar=item.id;});else saveSelectedNameStyleId(item.id);oldProfile();syncPlayer();show(tab);};
        grid.append(b);
      });
    }
    [...tabs.children].forEach((b,i)=>b.onclick=()=>{grid.parentElement.querySelector(".lu-mystery-progress")?.remove();show(i);});
    grid.parentElement.querySelector(".lu-mystery-progress")?.remove();
    const selected=byId(mode==="avatar"?state().avatar:getSelectedNameStyleId());
    show(selected?.source?2:selected?1:0);
  }
  renderAvatarCollection=function(){
    const grid=$("avatarCollectionGrid");if(!grid)return;
    collectionSwitcher(grid,AVATARS,"avatar",()=>{oldAvatarCollection();if(state().avatar)grid.querySelectorAll(".selected").forEach(b=>b.classList.remove("selected"));});
  };
  renderNameStylesCollection=function(){
    const grid=$("nameStylesGrid");if(!grid)return;
    collectionSwitcher(grid,STYLES,"name",()=>{
      // The original renderer iterates NAME_STYLES. Keep legacy items freely selectable.
      grid.innerHTML="";
      NAME_STYLES.filter(x=>legacyNames.has(x.id)).forEach(x=>{
        const b=document.createElement("button");b.type="button";b.className="name-style-item"+(getSelectedNameStyleId()===x.id?" selected":"");
        b.innerHTML='<span class="name-style-preview '+x.className+'">'+escapeHtml(getPlayerName()||"משתמש")+'</span><small>'+escapeHtml(x.label)+'</small>';
        b.onclick=()=>{saveSelectedNameStyleId(x.id);oldProfile();syncPlayer();renderNameStylesCollection();};grid.append(b);
      });
    });
  };
  renderProfile=function(){oldProfile();if($("luLifeCount"))$("luLifeCount").textContent=state().lives+"/2";};
  function refreshUI(){
    if(currentScreenId==="profileScreen")renderProfile();
    if(currentScreenId==="luShopScreen")renderShop();
    if(currentScreenId==="riskScreen")renderRisk();
    if(currentScreenId==="homeScreen"){renderHome();updateHomeCoinsDisplay();}
    renderShared();
  }
  renderDailyCalendar=function(){
    oldCalendar();
    const v=state();
    document.querySelectorAll(".daily-calendar-day-cell").forEach(cell=>{
      const day=Number(cell.querySelector("span")?.textContent);
      const key=formatDateKey(new Date(dailyCalendarDate.getFullYear(),dailyCalendarDate.getMonth(),day));
      if(v.protected.includes(key)){
        cell.classList.add("lu-protected-day");
        const marker=cell.querySelector("strong");if(marker)marker.textContent="🛟";
      }
    });
  };
  openDailyDayDetail=function(date){
    oldDayDetail(date);
    if(state().protected.includes(date)&&$("dailyDayModal")){
      const p=$("dailyDayModal").querySelector("p");
      if(p)p.textContent="הרצף נשמר באמצעות גלגל הצלה (המשימות לא הושלמו)";
    }
  };
  getRankingNameHtml=function(player){
    const html=oldRankingName(player);
    const item=AVATARS.find(a=>a.id===player.special_avatar_id);
    return item?html.replace(/(<span class="ranking-avatar">)[^<]*(<\/span>)/,"$1"+item.emoji+"$2"):html;
  };
  // Risk is a personal commitment, not a game of chance. Stake is reserved upfront.
  function riskAmounts(days){
    const gain=Math.round(4*days+20*(Math.pow(1.045,days-5)-1));
    return {gain,stake:Math.ceil(gain*1.65/5)*5};
  }
  function settleRisk(){
    const v=state();const r=v.risk;if(!r)return false;
    const today=getTodayKey();let changed=false;
    while(r.next<today){
      changed=true;
      if(!originalDay(r.next)){
        v.riskNotice="האתגר הסתיים. סכום ההתחייבות "+r.stake+" מטבעות לא הוחזר.";
        v.risk=null;break;
      }
      r.progress++;r.next=dateAdd(r.next,1);
      if(r.progress>=r.days){
        v.balance+=r.stake+r.gain;v.riskNotice="הצלחת! זכית ב־"+r.gain+" מטבעות וסכום ההתחייבות הוחזר.";v.risk=null;break;
      }
    }
    if(changed)commit(v);return changed;
  }
  function renderRisk(){
    const v=state(),r=v.risk,d=r?r.days:v.riskDays,a=r||riskAmounts(d);
    $("riskDaysValue").textContent=String(d);
    $("riskMinusButton").disabled=!!r||d<=5;$("riskPlusButton").disabled=!!r||d>=99;
    $("riskStartButton").disabled=!!r||v.balance<a.stake;
    $("riskWagerPanel").hidden=!!r;$("riskProgressPanel").hidden=!r;
    $("riskRewardAmount").textContent=String(a.gain);$("riskPenaltyAmount").textContent=String(a.stake);
    $("riskProgressValue").textContent=(r?r.progress:0)+"/"+d;
    let msg=$("luRiskNote");if(!msg){msg=document.createElement("p");msg.id="luRiskNote";msg.className="lu-mode-note";$("riskScreen").querySelector(".team-layout").append(msg);}
    msg.textContent=r?"התחלה: "+r.start:(v.riskNotice||"מתחילים מחר");
  }
  initializeRiskScreen=function(){
    $("riskMinusButton").onclick=()=>{change(v=>{if(!v.risk)v.riskDays=Math.max(5,v.riskDays-1);});renderRisk();};
    $("riskPlusButton").onclick=()=>{change(v=>{if(!v.risk)v.riskDays=Math.min(99,v.riskDays+1);});renderRisk();};
    $("riskStartButton").onclick=()=>{
      const v=state(),days=v.riskDays,a=riskAmounts(days);
      modal('<h2>Risk · '+days+' ימים</h2><p>מחר · התחייבות: 🪙 '+a.stake+' · רווח: 🪙 '+a.gain+'<br>בכישלון ההתחייבות לא תוחזר.</p><button class="lu-main-btn" id="luRiskConfirm">התחל</button><button class="lu-secondary-btn" id="luRiskCancel">ביטול</button>');
      $("luRiskCancel").onclick=closeModal;
      $("luRiskConfirm").onclick=()=>{
        change(s=>{if(s.risk||s.balance<a.stake)return;const start=dateAdd(getTodayKey(),1);s.balance-=a.stake;s.risk={days,...a,start,next:start,progress:0};s.riskNotice="";});
        closeModal();renderRisk();syncPlayer();
      };
    };
    settleRisk();renderRisk();
  };
  let shared=null, sharedError="", syncInFlight=null, again=false;
  function headers(){return {"apikey":SUPABASE_KEY,"Authorization":"Bearer "+SUPABASE_KEY,"Content-Type":"application/json"};}
  function reports(){
    const v=state(),today=getTodayKey(),result={},snapshots=readSnapshots();
    for(let i=0;i<120;i++){const day=dateAdd(today,-i);if(day<v.installed)break;result[day]=originalDay(day,snapshots,v);}
    return result;
  }
  function applyEvents(collectTeam=false){
    if(!shared||!Array.isArray(shared.events))return;
    change(v=>{
      for(const e of shared.events){
        const id=String(e.id);
        if(v.applied.includes(id))continue;
        if(e.mode==="team"&&Number(e.delta)>0&&!collectTeam)continue;
        v.balance+=Number(e.delta)||0;v.applied.push(id);
      }
    });
  }
  async function pushPlayer(){
    if(!getPlayerName())return false;
    const v=state();
    const payload={device_id:getDeviceId(),name:getPlayerName(),current_score:getUserCurrentScore(),best_score:getUserBestScore(),selected_avatar_level:getSelectedAvatarLevel(),name_style_id:getSelectedNameStyleId(),special_avatar_id:v.avatar,coins:getUserCoins(),updated_at:new Date().toISOString()};
    const res=await fetch(SUPABASE_URL+"/levelup_players?on_conflict=device_id",{method:"POST",headers:{...headers(),"Prefer":"resolution=merge-duplicates,return=minimal"},body:JSON.stringify(payload)});
    if(!res.ok){await oldSync();throw new Error("שדרוג Supabase לא זמין");}
    return true;
  }
  async function doSync(){
    settleClosedLimitDays();
    settleRisk();
    if(!getPlayerName())return;
    try {
      await pushPlayer();
      if(typeof window.levelupSyncReminders==="function")window.levelupSyncReminders().catch(console.warn);
      const response=await fetch(SUPABASE_URL+"/rpc/levelup_game_tick",{method:"POST",headers:headers(),body:JSON.stringify({p_device_id:getDeviceId(),p_reports:reports()})});
      if(!response.ok)throw new Error("מנגנון האתגרים לא זמין");
      shared=await response.json();sharedError="";
      const before=getUserCoins();applyEvents();
      if(before!==getUserCoins())await pushPlayer();
    }catch(err){sharedError="ממתין לסנכרון";console.warn("LevelUp game sync",err);}
    renderShared();
  }
  syncPlayer=function(){
    if(syncInFlight){again=true;return syncInFlight;}
    syncInFlight=(async()=>{do{again=false;await doSync();}while(again);})().finally(()=>{syncInFlight=null;});
    return syncInFlight;
  };
  fetchPlayers=async function(){
    try{
      const r=await fetch(SUPABASE_URL+"/levelup_players?select=name,current_score,best_score,selected_avatar_level,special_avatar_id,name_style_id,updated_at",{headers:headers()});
      if(!r.ok)throw new Error("ranking");
      return await r.json();
    }catch(e){return oldFetchPlayers();}
  };
  function text(id,value){if($(id))$(id).textContent=String(value);}
  function list(id,items){const el=$(id);if(!el)return;el.replaceChildren();for(const x of items){const li=document.createElement("li");li.textContent=x;el.append(li);}if(!items.length){const li=document.createElement("li");li.textContent="—";el.append(li);}}
  function renderShared(){
    const me=getDeviceId(),v=state();
    for(const mode of ["team","survivor"]){
      const screen=$(mode+"Screen");if(!screen)continue;
      let msg=$("lu"+mode+"Note");
      if(!msg){msg=document.createElement("p");msg.id="lu"+mode+"Note";msg.className="lu-mode-note";screen.querySelector(".team-layout").append(msg);}
      const r=shared?.[mode];
      msg.textContent=sharedError||(r?("תחילת סבב: "+r.start_day): "ממתינים למשתתפים");
      if(r&&!(r.members||[]).some(x=>x.id===me))msg.textContent+=" · בסבב הבא";
    }
    const t=shared?.team;
    const due=(shared?.events||[]).filter(e=>e.mode==="team"&&Number(e.delta)>0&&!v.applied.includes(String(e.id))).reduce((s,e)=>s+Number(e.delta),0);
    text("teamCurrentStreak",t?.progress??0);text("teamBestStreak",shared?.team_record??0);
    text("teamProgressCount",(shared?.team_today??0)+"/"+(t?.members?.length||0));
    text("teamRewardAmount",due||(t?.earned??0));text("teamPenaltyAmount",120);
    list("teamTraitorsList",shared?.last_team_failed||[]);
    const collect=$("teamCollectButton");
    if(collect){
      collect.disabled=due<=0;
      collect.querySelector(".team-collect-caption").textContent=due>0?"Collect": "רווח בסבב";
      collect.onclick=()=>{applyEvents(true);renderShared();syncPlayer();};
    }
    const current=shared?.survivor;
    const s=(current&&current.start_day>getTodayKey()&&shared?.last_survivor)?shared.last_survivor:current;
    if(s&&s!==current && $("lusurvivorNote")) $("lusurvivorNote").textContent="הסבב הבא: "+current.start_day+".";
    text("survivorCurrentProgress",s?.progress??0);text("survivorFirstPrize",450);text("survivorSecondPrize",250);text("survivorThirdPrize",120);
    const eliminated=s?.eliminated||{};
    list("survivorCompetitorsList",(s?.members||[]).filter(x=>!(x.id in eliminated)).map(x=>x.name));
    list("survivorEliminatedList",(s?.members||[]).filter(x=>x.id in eliminated).map(x=>x.name+" · "+eliminated[x.id]));
    const own=$("survivorMyFinalProgress");if(own){own.hidden=!(me in eliminated);own.textContent=eliminated[me]??0;}
  }
  showScreen=function(id,history=true){
    oldScreen(id,history);
    if(id==="luShopScreen"){applyGeneralBackground();renderShop();}
    if(id==="riskScreen"){if(settleRisk())syncPlayer();renderRisk();}
    if(id==="teamScreen"||id==="survivorScreen"){renderShared();syncPlayer();}
    if(id==="homeScreen")setTimeout(showDaily,150);
  };
  let lastDay=getTodayKey();
  function checkDayRollover(){
    const today=getTodayKey();
    if(today===lastDay)return;
    lastDay=today;
    updateDailyCoins();updateAppBadge();syncPlayer();
    if(currentScreenId==="goalScreen"&&getCurrentGoal())openGoal(currentGoalId,false);
    else if(currentScreenId==="dailyCalendarScreen")renderDailyCalendar();
    else if(currentScreenId==="goalInfoScreen")renderGoalInfo();
    else refreshUI();
    if(currentScreenId==="homeScreen")showDaily();
  }
  // Initialize immediately before the original DOMContentLoaded callback.
  installUI();
  commit(state());
  document.addEventListener("DOMContentLoaded",()=>{
    if(getPlayerName())queueDaily();
    refreshUI();
    setTimeout(showDaily,2500);
  });
  document.addEventListener("visibilitychange",()=>{if(!document.hidden){checkDayRollover();if(getPlayerName())syncPlayer();refreshUI();if(currentScreenId==="homeScreen")showDaily();}});
  window.addEventListener("online",()=>{if(getPlayerName())syncPlayer();});
  setInterval(()=>{if(!document.hidden&&getPlayerName()){checkDayRollover();syncPlayer();if(currentScreenId==="riskScreen")renderRisk();}},60000);
  setInterval(()=>{if(!document.hidden)checkDayRollover();},1000);
})();


