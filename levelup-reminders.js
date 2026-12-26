/* LevelUp scheduled reminder preferences, loaded after script.js and levelup-game.js. */
(() => {
  "use strict";
  const PREF = "levelup_auto_reminders_v1";
  let lastPayload="", lastSent=0, lastSubscription="", pending=null;
  const hdr=()=>({"apikey":SUPABASE_KEY,"Content-Type":"application/json","Prefer":"return=minimal"});
  async function subscription(){
    if(!("serviceWorker" in navigator)||!("Notification" in window)||Notification.permission!=="granted")return null;
    const reg=await navigator.serviceWorker.getRegistration();
    return reg?.pushManager?reg.pushManager.getSubscription():null;
  }
  function dailyCounts(day){
    const required=getGoalsActiveOnDate(day).filter(g=>isGoalRequiredOnDate(g,day));
    let remaining=0,limits=0,failed=0;
    for(const g of required){
      if(isLimitGoal(g)){
        limits++;
        if(!isGoalSuccessOnDate(g,day))failed++;
      }else if(!isGoalSuccessOnDate(g,day))remaining++;
    }
    return {total:required.length,remaining,limits,failed};
  }
  function normalSchedule(today){
    const result={};
    for(let i=0;i<14;i++){
      const day=formatDateKey(addDays(parseDateKey(today),i));
      result[day]=getGoalsActiveOnDate(day).filter(g=>!isLimitGoal(g)&&isGoalRequiredOnDate(g,day)).length;
    }
    return result;
  }
  async function syncReminders(force=false){
    if(!getPlayerName())return;
    if(pending){try{await pending;}catch{}return syncReminders(force);}
    pending=(async()=>{
      const sub=await subscription();
      const enabled=!!sub&&localStorage.getItem(PREF)!=="off";
      const today=getTodayKey(),c=dailyCounts(today);
      if(enabled){
        const fingerprint=today+":"+sub.endpoint;
        if(force||lastSubscription!==fingerprint){
          // Re-enable a previously disabled endpoint, using the original registration path.
          await savePushSubscription(sub);
          lastSubscription=fingerprint;
        }
      }else if(localStorage.getItem(PREF)==="off"&&sub){
        await sub.unsubscribe().catch(()=>{});
      }
      const payload={p_device_id:getDeviceId(),p_day:today,p_enabled:enabled,p_remaining:c.remaining,p_limits:c.limits,p_failed:c.failed,p_total:c.total,p_schedule:normalSchedule(today)};
      const signature=JSON.stringify(payload);
      if(!force&&signature===lastPayload&&Date.now()-lastSent<300000)return;
      const response=await fetch(SUPABASE_URL+"/rpc/levelup_update_reminder_status_v2",{method:"POST",headers:hdr(),body:signature});
      if(!response.ok)throw new Error("Reminder status not synced ("+response.status+")");
      lastPayload=signature;lastSent=Date.now();
    })().finally(()=>{pending=null;});
    return pending;
  }
  window.levelupSyncReminders=syncReminders;
  function close(){const e=$("luReminderModal");if(e)e.hidden=true;}
  async function openSettings(){
    closeMenu();
    let host=$("luReminderModal");
    if(!host){host=document.createElement("div");host.id="luReminderModal";host.className="lu-modal";document.body.append(host);}
    host.hidden=false;
    host.innerHTML='<section class="lu-dialog" role="dialog" aria-modal="true" aria-label="התראות"><div class="lu-reward-emoji">🔔</div><h2>התראות ותזכורות</h2><p id="luReminderState" role="status">בודק את מצב ההתראות…</p><button type="button" class="lu-main-btn" id="luReminderOn">הפעל התראות</button><button type="button" class="lu-secondary-btn" id="luReminderOff">כבה התראות</button><button type="button" class="lu-secondary-btn" id="luReminderClose">סגור</button></section>';
    const status=$("luReminderState"),onButton=$("luReminderOn"),offButton=$("luReminderOff");
    const paint=async(msg)=>{
      const sub=await subscription().catch(()=>null);
      const enabled=!!sub&&localStorage.getItem(PREF)!=="off";
      status.textContent=msg||(enabled?"התראות מופעלות":"התראות כבויות");
      onButton.disabled=enabled;offButton.disabled=!sub&&localStorage.getItem(PREF)==="off";
    };
    $("luReminderClose").onclick=close;
    onButton.onclick=async()=>{
      onButton.disabled=true;offButton.disabled=true;
      try{
        if(!("Notification" in window)||!("serviceWorker" in navigator)||!("PushManager" in window))throw new Error("המכשיר אינו תומך בהתראות");
        if(Notification.permission==="denied")throw new Error("יש לאפשר התראות בהגדרות המכשיר");
        // Permission request must occur inside a user click.
        const permission=Notification.permission==="granted"?"granted":await Notification.requestPermission();
        if(permission!=="granted")throw new Error("לא ניתנה הרשאה");
        const reg=await navigator.serviceWorker.ready;
        let sub=await reg.pushManager.getSubscription();
        if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:urlBase64ToUint8Array(PUBLIC_VAPID_KEY)});
        await savePushSubscription(sub);
        localStorage.setItem(PREF,"on");
        await syncReminders(true);
        await paint("ההתראות הופעלו");
      }catch(e){console.warn("LevelUp notifications",e);await paint("לא ניתן להפעיל כעת: "+e.message);}
    };
    offButton.onclick=async()=>{
      onButton.disabled=true;offButton.disabled=true;localStorage.setItem(PREF,"off");
      try{
        const sub=await subscription();
        if(sub)await sub.unsubscribe();
        await syncReminders(true);
        const res=await fetch(SUPABASE_URL+"/levelup_push_subscriptions?device_id=eq."+encodeURIComponent(getDeviceId()),{method:"PATCH",headers:hdr(),body:JSON.stringify({enabled:false,updated_at:new Date().toISOString()})});
        if(!res.ok)throw new Error("עדכון השרת נכשל");
        await paint("ההתראות כובו");
      }catch(e){console.warn(e);await paint("ממתין לסנכרון");}
    };
    await paint();
  }
  const conditions=[
    ["always","תמיד"],["incomplete","לא השלים את היום"],["normal_incomplete","נותרו אתגרים רגילים"],
    ["limit_ok","עומד באתגרי הימנעות"],["limit_failed","חרג מאתגר הימנעות"],["all_done","היום הושלם"]
  ];
  let rules=[], loaded=false, busy=false;
  async function rpc(name,payload){
    const res=await fetch(SUPABASE_URL+"/rpc/"+name,{method:"POST",headers:{"apikey":SUPABASE_KEY,"Content-Type":"application/json","Authorization":"Bearer "+SUPABASE_KEY},body:JSON.stringify(payload)});
    if(!res.ok)throw new Error("שגיאת שרת "+res.status);
    return res.json();
  }
  function status(text){const node=$("luRuleStatus");if(node)node.textContent=text;}
  function controls(){
    $("luRuleAdd").disabled=busy||!loaded||rules.length>=20;
    $("luRuleSave").disabled=busy||!loaded;
  }
  function drawRules(){
    const host=$("luReminderRules");if(!host)return;
    host.replaceChildren();
    if(!rules.length&&loaded){const p=document.createElement("p");p.className="lu-no-rules";p.textContent="אין התראות";host.append(p);}
    for(const rule of rules){
      const card=document.createElement("div");card.className="lu-rule-card";
      card.innerHTML='<div class="lu-rule-head"><input type="time" aria-label="שעת שליחה" required><label class="lu-rule-toggle"><input type="checkbox" aria-label="פעילה">פעילה</label><button type="button" class="lu-rule-delete" aria-label="מחיקה">✕</button></div><select aria-label="תנאי"></select><textarea rows="2" maxlength="160" placeholder="תוכן ההודעה" aria-label="תוכן ההודעה"></textarea>';
      const time=card.querySelector('input[type="time"]'),enabled=card.querySelector('input[type="checkbox"]'),condition=card.querySelector("select"),body=card.querySelector("textarea");
      for(const [value,label] of conditions)condition.add(new Option(label,value));
      time.value=rule.time;enabled.checked=rule.enabled;condition.value=rule.condition;body.value=rule.body;
      time.oninput=()=>{rule.time=time.value;status("לא נשמר");};
      enabled.onchange=()=>{rule.enabled=enabled.checked;status("לא נשמר");};
      condition.onchange=()=>{rule.condition=condition.value;status("לא נשמר");};
      body.oninput=()=>{rule.body=body.value;status("לא נשמר");};
      card.querySelector("button").onclick=()=>{rules=rules.filter(r=>r.id!==rule.id);drawRules();status("לא נשמר");};
      for(const input of card.querySelectorAll("input,select,textarea,button"))input.disabled=busy;
      host.append(card);
    }
    controls();
  }
  async function loadRules(){
    if(!isAdminUnlocked||!adminSessionPassword||busy||!$("luReminderRules"))return;
    busy=true;controls();status("טוען…");
    try{
      const result=await rpc("levelup_get_reminder_rules",{p_password:adminSessionPassword});
      rules=Array.isArray(result)?result:[];loaded=true;status("");
    }catch(e){loaded=false;rules=[];status("טעינה נכשלה");console.warn(e);}
    finally{busy=false;drawRules();}
  }
  window.levelupRenderReminderAdmin=loadRules;
  on("luRuleAdd","click",()=>{
    if(!loaded||busy||rules.length>=20)return;
    rules.push({id:crypto.randomUUID(),time:"20:00",condition:"incomplete",body:"",enabled:true});
    drawRules();status("לא נשמר");
    $("luReminderRules").lastElementChild?.querySelector("textarea")?.focus();
  });
  on("luRuleSave","click",async()=>{
    if(!loaded||busy||!adminSessionPassword)return;
    if(rules.some(r=>!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(r.time)||!r.body.trim()||r.body.trim().length>160||!conditions.some(c=>c[0]===r.condition))){status("יש למלא שעה והודעה");return;}
    busy=true;drawRules();status("שומר…");
    try{
      const saved=await rpc("levelup_save_reminder_rules",{p_password:adminSessionPassword,p_rules:rules.map(r=>({...r,body:r.body.trim()}))});
      rules=Array.isArray(saved)?saved:rules;status("✓ נשמר");
    }catch(e){status("שמירה נכשלה");console.warn(e);}
    finally{busy=false;drawRules();}
  });
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)syncReminders().catch(console.warn);});
  // Reuse the existing menu item instead of adding another permission prompt.
  enablePushNotifications=openSettings;
  document.addEventListener("DOMContentLoaded",()=>{syncReminders().catch(console.warn);});
  window.addEventListener("online",()=>{syncReminders(true).catch(console.warn);});
})();

