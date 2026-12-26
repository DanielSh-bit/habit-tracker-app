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
    let remaining=0,limits=0,unreported=0;
    for(const g of required){
      if(isLimitGoal(g)){
        if(!limitReported(g,day)){limits++;unreported++;}
        else if(Number(g.records[day])<=goalTargetOnDate(g,day))limits++;
      }else if(!isGoalSuccessOnDate(g,day))remaining++;
    }
    return {total:required.length,remaining,limits,unreported};
  }
  function schedule(today){
    const result={};
    for(let i=0;i<8;i++){
      const d=formatDateKey(addDays(parseDateKey(today),i));
      result[d]=getGoalsActiveOnDate(d).filter(g=>isGoalRequiredOnDate(g,d)).length;
    }
    return result;
  }
  async function syncReminders(force=false){
    if(!getPlayerName())return;
    if(pending){await pending;if(force)return syncReminders(false);return;}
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
      const payload={p_device_id:getDeviceId(),p_day:today,p_enabled:enabled,p_remaining:c.remaining,p_limits:c.limits,p_unreported:c.unreported,p_total:c.total,p_schedule:schedule(today)};
      const signature=JSON.stringify(payload);
      if(!force&&signature===lastPayload&&Date.now()-lastSent<300000)return;
      const response=await fetch(SUPABASE_URL+"/rpc/levelup_update_reminder_status",{method:"POST",headers:hdr(),body:signature});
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
    host.innerHTML='<section class="lu-dialog" role="dialog" aria-modal="true" aria-label="התראות"><div class="lu-reward-emoji">🔔</div><h2>התראות ותזכורות</h2><p>20:30 — אם נותרו משימות או לא דווח על מגבלה.<br>22:30 — תזכורת אחרונה לפי מצב המשימות והמגבלות.<br>עד שתי תזכורות ביום, ללא התראה אם סיימת הכול (מגבלות נסגרות בחצות).</p><p id="luReminderState" role="status">בודק את מצב ההתראות…</p><button type="button" class="lu-main-btn" id="luReminderOn">הפעל התראות</button><button type="button" class="lu-secondary-btn" id="luReminderOff">כבה התראות</button><button type="button" class="lu-secondary-btn" id="luReminderClose">סגור</button></section>';
    const status=$("luReminderState"),onButton=$("luReminderOn"),offButton=$("luReminderOff");
    const paint=async(msg)=>{
      const sub=await subscription().catch(()=>null);
      const enabled=!!sub&&localStorage.getItem(PREF)!=="off";
      status.textContent=msg||(enabled?"התראות מופעלות במכשיר הזה":"התראות כבויות במכשיר הזה");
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
        await paint("ההתראות והתזכורות הופעלו");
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
      }catch(e){console.warn(e);await paint("ההעדפה נשמרה במכשיר; הסנכרון ייבדק שוב בחיבור הבא.");}
    };
    await paint();
  }
  // Reuse the existing menu item instead of adding another permission prompt.
  enablePushNotifications=openSettings;
  document.addEventListener("DOMContentLoaded",()=>{syncReminders().catch(console.warn);});
  window.addEventListener("online",()=>{syncReminders(true).catch(console.warn);});
})();
