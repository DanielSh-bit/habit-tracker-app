const STORAGE_KEY = "levelup_goals";
const PLAYER_NAME_KEY = "levelup_player_name";
const DEVICE_ID_KEY = "levelup_device_id";
const USER_BEST_SCORE_KEY = "levelup_user_best_streak";
const DEFAULT_ACTIVE_DAYS = [0, 1, 2, 3, 4, 5, 6];

const SUPABASE_URL = "https://gkkdwwprhfsgtzjpnwaj.supabase.co/rest/v1";
const SUPABASE_KEY = "sb_publishable_zgmgY6On7ttFUxsuXWrEKA_zTYwJmim";
const PUBLIC_VAPID_KEY = "BNhfN178NyuXgl92H2dc84zEmJy9AFERx6CmcAschHWrcLcCPLPsrahC0OI2fD4jDbLXSKyIuhmH1fg3yPEFJa0";

let currentScreenId = "homeScreen";
let currentGoalId = null;
let rankingSortMode = "current";
let rankingRenderId = 0;
let calendarDate = new Date();
let dailyCalendarDate = new Date();

let currentGalleryImages = [];
let currentGalleryIndex = 0;
let currentGalleryImageUrl = "";
let goalGalleryTouchStartX = 0;
let goalGalleryTouchStartY = 0;

let currentGalleryImageUrls = [];
let goalGalleryTouchStartTime = 0;
let goalGalleryTouchTracking = false;
let goalGalleryTouchDragging = false;
let goalGalleryPageWidth = 0;

let editGoalImageUrls = [];

let isReorderMode = false;
let draggedGoalId = null;
let longPressTimer = null;
let dragState = null;

let autoScrollAnimationId = null;
let autoScrollDirection = 0;
let lastAutoScrollStepTime = 0;
let lastPointerX = 0;
let lastPointerY = 0;
let suppressClickUntil = 0;
const limitFlashTimes = new WeakMap();
const COUNTER_EMOJI_BAG_KEY = "levelup_counter_emoji_bag";
const COUNTER_EMOJI_INDEX_KEY = "levelup_counter_emoji_index";

const COUNTER_EMOJI_POOL = [
  "🔥", "✨", "⭐", "🌟", "💫", "⚡", "🚀", "🏆", "💎", "🎯",
  "🥇", "🎉", "☄️", "🌋", "👑", "🛡️", "🐉", "🦅", "🦁", "🐺",
  "🐯", "🦊", "🐻", "🐼", "🐵", "🦄", "🐲", "🦖", "🦕", "🦋",
  "🌈", "☀️", "🌙", "🌍", "🪐", "🌌", "🌠", "💥", "💨", "🌪️",
  "🌊", "❄️", "🍀", "🌿", "🌱", "🌴", "🌵", "🌸", "🌺", "🌻",
  "🍎", "🍊", "🍋", "🍉", "🍓", "🍒", "🥝", "🍍", "🥥", "🍇",
  "🍕", "🍔", "🍟", "🌮", "🍣", "🍪", "🍩", "🍫", "🍿", "🥤",
  "⚽", "🏀", "🏈", "🎾", "🏐", "🏓", "🥊", "🏋️", "🚴", "🏄",
  "🎮", "🎲", "🎸", "🎧", "🎬", "📚", "🧠", "💡", "🔋", "🧲",
  "🧨", "🔮", "🪄", "🪙", "💰", "🎁", "🔔", "📣", "🧡", "💜"
];
const AVATAR_LEVEL_EMOJIS = [
  "🪱", "🦟", "🪰", "🪳", "🐛",
  "🐜", "🦗", "🐌", "🪲", "🐞",
  "🦋", "🐝", "🕷️", "🦎", "🐭",
  "🪼", "🍤", "🐡", "🐠", "🐟",
  "🦀", "🦞", "🐙", "🐸", "🐢",
  "🐹", "🐁", "🐿️", "🦔", "🐤",
  "🐦", "🐦‍⬛", "🐧", "🐤", "🪿",
  "🦆", "🐔", "🐓", "🕊️", "🐇",
  "🦜", "🦚", "🦢", "🦩", "🐈",
  "🐩", "🐶", "🐖", "🐑", "🐏",
  "🦙", "🦃", "🦤", "🦊", "🦝",
  "🦥", "🦫", "🦨", "🦡", "🐵",
  "🐨", "🐼", "🦌", "🫎", "🦘",
  "🫏", "🐴", "🐎", "🦉", "🦇",
  "🐂", "🐄", "🐃", "🦬", "🐫",
  "🦒", "🐗", "🐺", "🦂", "🐍",
  "🐊", "🦅", "🐬", "🦭", "🦈",
  "🐻", "🐻‍❄️", "🦧", "🦍", "🐆",
  "🐅", "🦁", "🐋", "🦏", "🦛",
  "🐘", "🦣", "🦖", "🦕", "🐉"
];

const SELECTED_AVATAR_LEVEL_KEY = "levelup_selected_avatar_level";
const SELECTED_NAME_STYLE_KEY = "levelup_selected_name_style";
const USER_COINS_KEY = "levelup_user_coins";
const DAILY_COIN_BUDGET = 40;
const DAILY_COIN_DATA_KEY = "levelup_daily_coin_data";

const HOME_DIVIDERS_KEY = "levelup_home_dividers";
const HOME_ORDER_KEY = "levelup_home_order";
const COLLECTIVE_HIDDEN_KEY = "levelup_collective_hidden";

const COLLECTIVE_CHALLENGES = [
  {
    id: "team",
    title: "Team",
    subtitle: "רצף משפחתי משותף",
    icon: "🤝",
    description: "כל המשפחה שומרת על רצף משותף. אם אחד המשתתפים שובר אותו, האתגר מתאפס."
  },
  {
    id: "survivor",
    title: "Survivor",
    subtitle: "האחרון שנשאר",
    icon: "🏆",
    description: "כולם מתחילים יחד. המשתתף ששומר על הרצף למשך הזמן הארוך ביותר מנצח."
  },
  {
    id: "risk",
    title: "Risk",
    subtitle: "חיזוי הרצף הבא",
    icon: "🎲",
    description: "כל משתתף בוחר מראש כמה ימים יצליח להתמיד. גובה הפרס וההפסד ייקבע בהמשך."
  }
];

const DIVIDER_BACKGROUND_COLORS = [
  "#111827", "#000000", "#7f1d1d", "#7c2d12",
  "#1e3a8a", "#064e3b", "#581c87", "#be123c",
  "#f59e0b", "#ffffff"
];

const DIVIDER_TEXT_COLORS = [
  "#ffffff", "#111827", "#facc15", "#22f3ff",
  "#f0abfc", "#bbf7d0", "#fecaca", "#000000"
];

const NAME_STYLES = [
  { id: "default", label: "Default", className: "name-style-default" },
  { id: "gold", label: "Gold", className: "name-style-gold" },
  { id: "neon-blue", label: "Neon Blue", className: "name-style-neon-blue" },
  { id: "fire", label: "Fire", className: "name-style-fire" },
  { id: "ice", label: "Ice", className: "name-style-ice" },
  { id: "purple-glow", label: "Purple Glow", className: "name-style-purple-glow" },
  { id: "rainbow", label: "Rainbow", className: "name-style-rainbow" },
  { id: "black-badge", label: "Black Badge", className: "name-style-black-badge" },
  { id: "royal-badge", label: "Royal Badge", className: "name-style-royal-badge" },
  { id: "shadow", label: "Shadow", className: "name-style-shadow" },
  { id: "outline", label: "Outline", className: "name-style-outline" },
  { id: "legendary", label: "Legendary", className: "name-style-legendary" }
];
const MAX_AVATAR_LEVEL = 100;
const MAX_LEVEL_STREAK_DAYS = 365;
let isAdminUnlocked = false;
let adminSessionPassword = "";
let lastChallengeActionElement = null;
let lastChallengeActionTime = 0;
let dayCompleteAnimationRunning = false;
let levelupAnimationDay = null;
let activeDayCompleteVideoFinish = null;
let quickSwipeStartX = 0;
let quickSwipeStartY = 0;
let quickSwipeStartTime = 0;
let quickSwipeTracking = false;
let quickSwipeDragging = false;
let quickSwipeFromScreen = "";
let quickSwipeTargetScreen = "";
let quickSwipeDirection = 0;
let quickSwipeProgress = 0;

const MAIN_SCREEN_ORDER = [
  "homeScreen",
  "profileScreen",
  "rankingScreen",
  "dailyCalendarScreen"
];

function isMainSwipeScreen(screenId) {
  return MAIN_SCREEN_ORDER.indexOf(screenId) !== -1;
}

function getSwipeTargetScreen(screenId, direction) {
  const currentIndex = MAIN_SCREEN_ORDER.indexOf(screenId);

  if (currentIndex === -1) {
    return "";
  }

  const nextIndex = direction === -1
    ? currentIndex + 1
    : currentIndex - 1;

  if (nextIndex < 0 || nextIndex >= MAIN_SCREEN_ORDER.length) {
    return "";
  }

  return MAIN_SCREEN_ORDER[nextIndex];
}

function cleanSwipeVisualState() {
  document.querySelectorAll(".screen").forEach(function(screen) {
    screen.classList.remove("swipe-screen-layer");
    screen.classList.remove("swipe-animate");
    screen.style.transform = "";
  });
}

let preloadedDayCompleteDragonVideo = null;
let dayCompleteDragonVideoReady = false;

function $(id) {
  return document.getElementById(id);
}

function on(id, eventName, handler) {
  const element = $(id);
  if (element) element.addEventListener(eventName, handler);
}

function clampNumber(value, min, max) {
  return Math.max(min, Math.min(max, Number(value)));
}

function getTodayKey() {
  return formatDateKey(new Date());
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  result.setHours(0, 0, 0, 0);
  return result;
}

function getCurrentMonthStart() {
  const date = new Date();
  date.setDate(1);
  date.setHours(0, 0, 0, 0);
  return date;
}

function getDateStart(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function parseDateKey(dateKey) {
  const parts = String(dateKey).split("-");
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  date.setHours(0, 0, 0, 0);
  return date;
}

function compareDateKeys(firstKey, secondKey) {
  if (firstKey < secondKey) return -1;
  if (firstKey > secondKey) return 1;
  return 0;
}

function getGoalStartDate(goal) {
  if (goal.createdAt) return parseDateKey(goal.createdAt);

  const recordDates = Object.keys(goal.records || {}).sort();
  if (recordDates.length > 0) return parseDateKey(recordDates[0]);

  return getDateStart(new Date());
}

function getGoalFirstMonthStart(goal) {
  const startDate = getGoalStartDate(goal);
  startDate.setDate(1);
  startDate.setHours(0, 0, 0, 0);
  return startDate;
}

function isSameMonth(firstDate, secondDate) {
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth()
  );
}

function isBeforeMonth(firstDate, secondDate) {
  if (firstDate.getFullYear() < secondDate.getFullYear()) return true;
  if (firstDate.getFullYear() > secondDate.getFullYear()) return false;
  return firstDate.getMonth() < secondDate.getMonth();
}

function isAfterMonth(firstDate, secondDate) {
  if (firstDate.getFullYear() > secondDate.getFullYear()) return true;
  if (firstDate.getFullYear() < secondDate.getFullYear()) return false;
  return firstDate.getMonth() > secondDate.getMonth();
}

function isFutureDate(date) {
  return getDateStart(date) > getDateStart(new Date());
}

function normalizeActiveDays(activeDays) {
  if (!Array.isArray(activeDays)) return [...DEFAULT_ACTIVE_DAYS];

  const cleanDays = activeDays
    .map(function(day) {
      return Number(day);
    })
    .filter(function(day) {
      return Number.isInteger(day) && day >= 0 && day <= 6;
    });

  const uniqueDays = Array.from(new Set(cleanDays)).sort(function(a, b) {
    return a - b;
  });

  return uniqueDays.length > 0 ? uniqueDays : [...DEFAULT_ACTIVE_DAYS];
}

function isLimitGoal(goal) { return goal && goal.type === "limit"; }

// Preserve legacy history; the live counter starts with this update.
const LIMIT_LIVE_FROM = localStorage.getItem("levelup_live_limit_from") || getTodayKey();
localStorage.setItem("levelup_live_limit_from", LIMIT_LIVE_FROM);
function limitAmount(goal,dateKey) {
  return Math.max(0, Number((goal.records || {})[dateKey]) || 0);
}
function limitDayTracked(goal,dateKey) {
  if (dateKey===getTodayKey() || limitReported(goal,dateKey)) return true;
  // A date that was never opened or recorded is not a free successful day.
  try {
    const snapshot=JSON.parse(localStorage.getItem(DAILY_COIN_DATA_KEY)||"{}")[dateKey];
    return !!snapshot?.goals?.some(item=>item.id===goal.id);
  } catch { return false; }
}
function hasActiveLimit(dateKey=getTodayKey()) {
  return getGoalsActiveOnDate(dateKey).some(g=>isLimitGoal(g)&&isGoalRequiredOnDate(g,dateKey));
}

function nextDateKey(dateKey = getTodayKey()) {
  return formatDateKey(addDays(parseDateKey(dateKey), 1));
}

function limitRuleOnDate(goal, dateKey) {
  const rules = Array.isArray(goal.limitRules) ? goal.limitRules : [];
  return [...rules].reverse().find(rule => rule.from <= dateKey) ||
    { from: goal.createdAt, target: goal.target, activeDays: goal.activeDays };
}

function goalPresentOnDate(goal, dateKey) {
  return (goal.createdAt || dateKey) <= dateKey &&
    (!goal.archivedAt || dateKey < goal.archivedAt);
}

function goalTargetOnDate(goal, dateKey) {
  return isLimitGoal(goal) ? Number(limitRuleOnDate(goal,dateKey).target) : Number(goal.target);
}

function limitReported(goal, dateKey) {
  const records = goal.records || {};
  const value = records[dateKey];
  return Object.prototype.hasOwnProperty.call(records,dateKey) &&
    value !== null && value !== "" && Number.isInteger(Number(value)) && Number(value) >= 0;
}

function isGoalRequiredOnDate(goal, dateKey) {
  if (isLimitGoal(goal) && !goalPresentOnDate(goal,dateKey)) return false;
  const rule = isLimitGoal(goal) ? limitRuleOnDate(goal,dateKey) : goal;
  const activeDays = normalizeActiveDays(rule.activeDays);
  const date = parseDateKey(dateKey);
  return activeDays.includes(date.getDay());
}

function isGoalRequiredToday(goal) {
  return isGoalRequiredOnDate(goal, getTodayKey());
}

function escapeHtml(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDescription(text) {
  const cleanText = String(text || "").trim();

  if (!cleanText) return "";

  return escapeHtml(cleanText);
}

function getDeviceId() {
  let deviceId = localStorage.getItem(DEVICE_ID_KEY);

  if (!deviceId) {
    deviceId = `device-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    localStorage.setItem(DEVICE_ID_KEY, deviceId);
  }

  return deviceId;
}

function getPlayerName() {
  return localStorage.getItem(PLAYER_NAME_KEY) || "";
}

function savePlayerName(name) {
  localStorage.setItem(PLAYER_NAME_KEY, name);
}

function getGoalImportance(goal) {
  const importance = Number(goal.importance || 3);
  if (!Number.isInteger(importance)) return 3;
  return clampNumber(importance, 1, 5);
}

function normalizeGoal(goal) {
  const type = goal.type === "yesno" ? "yesno" : goal.type === "limit" ? "limit" : "counter";
  const target = type === "yesno" ? 1 : type === "limit"
    ? Math.max(0, Math.min(9999, Math.floor(Number(goal.target) || 0)))
    : Math.max(2, Math.min(999, Number(goal.target) || 2));
  const recordDates = Object.keys(goal.records || {}).sort();
  const fallbackCreatedAt = recordDates.length > 0 ? recordDates[0] : getTodayKey();

  return {
    id: goal.id || `goal-${Date.now()}`,
    title: goal.title || "אתגר",
    type: type,
    target: target,
    description: goal.description || "",
    importance: getGoalImportance(goal),
    createdAt: goal.createdAt || fallbackCreatedAt,
    activeDays: normalizeActiveDays(goal.activeDays),
    records: goal.records || {},
    ...(type === "limit" ? {
      archivedAt: goal.archivedAt || null,
      limitRules: Array.isArray(goal.limitRules) && goal.limitRules.length
        ? goal.limitRules.map(rule => ({from:rule.from,target:Math.max(0,Math.min(9999,Math.floor(Number(rule.target)||0))),activeDays:normalizeActiveDays(rule.activeDays)})).sort((a,b)=>a.from.localeCompare(b.from))
        : [{from:goal.createdAt || fallbackCreatedAt,target,activeDays:normalizeActiveDays(goal.activeDays)}]
    } : {})
  };
}

function getDefaultGoals() {
  const today = getTodayKey();

  return [
    {
      id: "workout",
      title: "אימון",
      type: "yesno",
      target: 1,
      description: "",
      importance: 3,
      createdAt: today,
      activeDays: [...DEFAULT_ACTIVE_DAYS],
      records: {}
    },
    {
      id: "water",
      title: "מים",
      type: "counter",
      target: 8,
      description: "",
      importance: 3,
      createdAt: today,
      activeDays: [...DEFAULT_ACTIVE_DAYS],
      records: {}
    },
    {
      id: "sleep",
      title: "שינה",
      type: "counter",
      target: 8,
      description: "",
      importance: 3,
      createdAt: today,
      activeDays: [...DEFAULT_ACTIVE_DAYS],
      records: {}
    }
  ];
}

function loadGoals() {
  try {
    const savedGoals = localStorage.getItem(STORAGE_KEY);

    if (!savedGoals) {
      const defaultGoals = getDefaultGoals();
      saveGoals(defaultGoals);
      return defaultGoals;
    }

    const parsedGoals = JSON.parse(savedGoals);
    if (!Array.isArray(parsedGoals)) throw new Error("Invalid goals data");

    const normalizedGoals = parsedGoals.map(normalizeGoal);
    saveGoals(normalizedGoals);
    return normalizedGoals;
  } catch (error) {
    console.log("שגיאה בטעינת אתגרים:", error);

    const defaultGoals = getDefaultGoals();
    saveGoals(defaultGoals);
    return defaultGoals;
  }
}

function saveGoals(goalsToSave) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goalsToSave));
}

let goals = loadGoals();

function getTodayValue(goal) {
  if (isLimitGoal(goal)) return Math.max(0, Number((goal.records || {})[getTodayKey()] || 0));
  if (!isGoalRequiredToday(goal)) {
    return Number(goal.target);
  }

  return Number(goal.records[getTodayKey()] || 0);
}

function getTodayProgress(goal) {
  if (isLimitGoal(goal)) return isGoalSuccessOnDate(goal,getTodayKey()) ? 100 : 0;
  const value = getTodayValue(goal);

  if (goal.type === "yesno") {
    return value >= 1 ? 100 : 0;
  }

  return Math.min(Math.round((value / goal.target) * 100), 100);
}

function isGoalSuccessOnDate(goal, dateKey) {
  if (!goalPresentOnDate(goal,dateKey)) return false;
  if (!isGoalRequiredOnDate(goal, dateKey)) return true;
  if (isLimitGoal(goal)) {
    return dateKey <= getTodayKey() &&
      (dateKey >= LIMIT_LIVE_FROM ? limitDayTracked(goal,dateKey) : limitReported(goal,dateKey)) &&
      limitAmount(goal,dateKey) <= goalTargetOnDate(goal,dateKey);
  }
  return Number(goal.records[dateKey] || 0) >= Number(goal.target);
}

function getGoalsActiveOnDate(dateKey) {
  return goals.filter(function(goal) {
    return goalPresentOnDate(goal,dateKey);
  });
}

function isFullSuccessOnDate(dateKey) {
  const activeGoals = getGoalsActiveOnDate(dateKey);

  if (activeGoals.length === 0) return false;

  return activeGoals.every(function(goal) {
    return isGoalSuccessOnDate(goal, dateKey);
  });
}

function getPastCompletedStreak() {
  let streak = 0;
  let checkedDate = addDays(new Date(), -1);

  while (true) {
    const dateKey = formatDateKey(checkedDate);

    if (!isFullSuccessOnDate(dateKey)) break;

    streak++;
    checkedDate = addDays(checkedDate, -1);
  }

  return streak;
}

function getCurrentStreak() {
  const pastStreak = getPastCompletedStreak();
  const todayKey = getTodayKey();

  if (isFullSuccessOnDate(todayKey)) {
    return pastStreak + 1;
  }

  return pastStreak;
}

function getGoalPastCompletedStreak(goal) {
  let streak = 0;
  let checkedDate = addDays(new Date(), -1);

  while (true) {
    const dateKey = formatDateKey(checkedDate);

    if (compareDateKeys(dateKey, goal.createdAt || getTodayKey()) < 0) break;
    if (!isGoalSuccessOnDate(goal, dateKey)) break;

    streak++;
    checkedDate = addDays(checkedDate, -1);
  }

  return streak;
}

function getGoalCurrentStreak(goal) {
  const pastStreak = getGoalPastCompletedStreak(goal);
  const todayKey = getTodayKey();

  if (isGoalSuccessOnDate(goal, todayKey)) {
    return pastStreak + 1;
  }

  return pastStreak;
}

function getGoalBestStreak(goal) {
  const startDate = getGoalStartDate(goal);
  const today = getDateStart(new Date());

  let best = 0;
  let current = 0;

  for (let date = new Date(startDate); date <= today; date = addDays(date, 1)) {
    const dateKey = formatDateKey(date);

    if (isGoalSuccessOnDate(goal, dateKey)) {
      current++;
      if (current > best) best = current;
    } else {
      current = 0;
    }
  }

  return best;
}

function getUserCurrentScore() {
  return getCurrentStreak();
}

function getUserBestScore() {
  const currentScore = hasActiveLimit() ? getPastCompletedStreak() : getUserCurrentScore();
  const savedBestScore = Number(localStorage.getItem(USER_BEST_SCORE_KEY) || 0);
  const bestScore = Math.max(currentScore, savedBestScore);

  localStorage.setItem(USER_BEST_SCORE_KEY, String(bestScore));
  return bestScore;
}

function updateAppBadge() {
  const streak = getCurrentStreak();

  if (!("setAppBadge" in navigator)) return;

  if (streak > 0) {
    navigator.setAppBadge(streak).catch(function() {});
  } else if ("clearAppBadge" in navigator) {
    navigator.clearAppBadge().catch(function() {});
  }
}

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = `${base64String}${padding}`
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; i++) {
    outputArray[i] = rawData.charCodeAt(i);
  }

  return outputArray;
}

async function savePushSubscription(subscription) {
  const payload = {
    device_id: getDeviceId(),
    player_name: getPlayerName() || "משתמש",
    subscription_json: subscription.toJSON(),
    enabled: true,
    updated_at: new Date().toISOString(),
    last_seen_at: new Date().toISOString()
  };

  const response = await fetch(`${SUPABASE_URL}/levelup_push_subscriptions?on_conflict=device_id`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "resolution=merge-duplicates,return=minimal"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Supabase save failed: ${response.status} ${errorText}`);
  }
}

async function enablePushNotifications() {
  let step = "התחלה";

  try {
    closeMenu();

    step = "בדיקת Service Worker";
    if (!("serviceWorker" in navigator)) {
      alert("הדפדפן הזה לא תומך בהתראות דרך Service Worker");
      return;
    }

    step = "בדיקת Notification";
    if (!("Notification" in window)) {
      alert("הדפדפן הזה לא תומך בהתראות");
      return;
    }

    step = "בדיקת PushManager";
    if (!("PushManager" in window)) {
      alert("המכשיר או הדפדפן לא תומכים ב-Push notifications");
      return;
    }

    step = "בדיקת הרשאה";
    if (Notification.permission === "denied") {
      alert("ההתראות חסומות. צריך לאפשר אותן בהגדרות הדפדפן/האפליקציה.");
      return;
    }

    step = "בקשת הרשאה";
    const permission = Notification.permission === "granted"
      ? "granted"
      : await Notification.requestPermission();

    if (permission !== "granted") {
      alert("לא אושרו התראות");
      return;
    }

    step = "המתנה ל-Service Worker";
    const registration = await navigator.serviceWorker.ready;

    step = "בדיקת subscription קיים";
    let subscription = await registration.pushManager.getSubscription();

    if (!subscription) {
      step = "יצירת subscription חדש";

      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY)
      });
    }

    step = "שמירה ב-Supabase";
    await savePushSubscription(subscription);

    alert("ההתראות הופעלו בהצלחה");
  } catch (error) {
    console.log("שגיאה בהפעלת התראות:", {
      step: step,
      error: error
    });

    alert("לא הצלחנו להפעיל התראות כרגע. נסה שוב מאוחר יותר או בדוק שההתראות מאושרות בהגדרות.");
  }
}

async function syncPushPlayerName() {
  const name = getPlayerName();
  if (!name) return;

  try {
    await fetch(`${SUPABASE_URL}/levelup_push_subscriptions?device_id=eq.${encodeURIComponent(getDeviceId())}`, {
      method: "PATCH",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({
        player_name: name,
        updated_at: new Date().toISOString(),
        last_seen_at: new Date().toISOString()
      })
    });
  } catch (error) {
    console.log("שגיאה בעדכון שם בטבלת Push:", error);
  }
}

function prepareRenameForm() {
  const renameInput = $("renameNameInput");
  if (!renameInput) return;

  renameInput.value = getPlayerName();
}

function getToneClass(progress) {
  if (progress >= 100) return "tone-100";
  if (progress >= 90) return "tone-90";
  if (progress >= 75) return "tone-75";
  if (progress >= 60) return "tone-60";
  if (progress >= 45) return "tone-45";
  if (progress >= 30) return "tone-30";
  if (progress >= 15) return "tone-15";
  return "tone-0";
}

function applyBackground(progress) {
  document.body.classList.remove(
    "tone-0",
    "tone-15",
    "tone-30",
    "tone-45",
    "tone-60",
    "tone-75",
    "tone-90",
    "tone-100",
    "tone-not-required"
  );

  document.body.classList.add(getToneClass(progress));
}

function applyNotRequiredBackground() {
  document.body.classList.remove(
    "tone-0",
    "tone-15",
    "tone-30",
    "tone-45",
    "tone-60",
    "tone-75",
    "tone-90",
    "tone-100"
  );

  document.body.classList.add("tone-not-required");
}

function applyGeneralBackground() {
  applyBackground(Math.min(getUserCurrentScore() * 10, 100));
  updateAppBadge();
}

function getCurrentGoal() {
  return goals.find(function(goal) {
    return goal.id === currentGoalId;
  });
}

function getGoalTypeName(type) {
  if (type === "limit") return "הימנעות / מגבלה";
  if (type === "yesno") return "כן / לא";
  if (type === "counter") return "מספר";
  return "לא ידוע";
}

function shuffleArray(items) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const temporary = shuffled[i];

    shuffled[i] = shuffled[randomIndex];
    shuffled[randomIndex] = temporary;
  }

  return shuffled;
}

function createNewCounterEmojiBag() {
  const newBag = shuffleArray(COUNTER_EMOJI_POOL);

  localStorage.setItem(COUNTER_EMOJI_BAG_KEY, JSON.stringify(newBag));
  localStorage.setItem(COUNTER_EMOJI_INDEX_KEY, "0");

  return newBag;
}

function getCounterEmojiBag() {
  try {
    const savedBag = JSON.parse(localStorage.getItem(COUNTER_EMOJI_BAG_KEY) || "[]");

    if (Array.isArray(savedBag) && savedBag.length === COUNTER_EMOJI_POOL.length) {
      return savedBag;
    }
  } catch (error) {}

  return createNewCounterEmojiBag();
}

function getNextCounterEmoji() {
  let bag = getCounterEmojiBag();
  let index = Number(localStorage.getItem(COUNTER_EMOJI_INDEX_KEY) || 0);

  if (!Number.isInteger(index) || index < 0) {
    index = 0;
  }

  if (index >= bag.length) {
    bag = createNewCounterEmojiBag();
    index = 0;
  }

  const emoji = bag[index];

  localStorage.setItem(COUNTER_EMOJI_INDEX_KEY, String(index + 1));

  return emoji;
}

function popCounterScore() {
  const score = document.querySelector(".goal-counter-score");
  if (!score) return;

  score.classList.remove("counter-score-pop");
  void score.offsetWidth;
  score.classList.add("counter-score-pop");
}

function launchCounterPlusEffect(sourceElement, newValue) {
  if (!sourceElement) return;

  const rect = sourceElement.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const emoji = getNextCounterEmoji();
  const emojiCount = Math.min(15, Math.max(1, Number(newValue) || 1));

  const burst = document.createElement("div");
  burst.className = "counter-plus-burst";
  burst.style.left = `${originX}px`;
  burst.style.top = `${originY}px`;

  const plusOne = document.createElement("span");
  plusOne.className = "counter-plus-one";
  plusOne.textContent = "+1";
  burst.appendChild(plusOne);

  for (let i = 0; i < emojiCount; i++) {
    const floatingEmoji = document.createElement("span");
    floatingEmoji.className = "counter-floating-emoji";
    floatingEmoji.textContent = emoji;

    const sideMovement = 60 + Math.random() * 340;
    const travelUp = Math.max(260, originY - 24) + Math.random() * 110;
    const rotation = Math.random() * 100 - 50;
    const delay = Math.random() * 0.22;
    const size = 34 + Math.random() * 22;

    floatingEmoji.style.setProperty("--emoji-x", `${sideMovement}px`);
    floatingEmoji.style.setProperty("--emoji-y", `${-travelUp}px`);
    floatingEmoji.style.setProperty("--emoji-rotate", `${rotation}deg`);
    floatingEmoji.style.setProperty("--emoji-delay", `${delay}s`);
    floatingEmoji.style.setProperty("--emoji-size", `${size}px`);

    burst.appendChild(floatingEmoji);
  }

  document.body.appendChild(burst);

  window.setTimeout(function() {
    burst.remove();
  }, 1900);
}

function rememberChallengeActionElement(event) {
  const button = event.target.closest("button");

  if (!button) return;

  lastChallengeActionElement = button;
  lastChallengeActionTime = Date.now();
}

function getRecentChallengeActionElement() {
  if (!lastChallengeActionElement) return null;

  if (Date.now() - lastChallengeActionTime > 1200) {
    return null;
  }

  return lastChallengeActionElement;
}

function isGoalCompletedByValue(goal, value) {
  if (!goal) return false;

  const numericValue = Number(value) || 0;

  if (goal.type === "counter") {
    return numericValue >= Number(goal.target || 1);
  }

  return numericValue >= 1;
}

function shouldPlayChallengeCompleteEffect(goal, oldValue, newValue) {
  if (isLimitGoal(goal)) return false;
  if (!goal) return false;

  if (!isGoalRequiredToday(goal)) {
    return false;
  }

  return !isGoalCompletedByValue(goal, oldValue) && isGoalCompletedByValue(goal, newValue);
}

function launchChallengeCompleteEffect(sourceElement) {
  if (!sourceElement) return;

  const anchor =
    sourceElement.closest(".goal-card") ||
    sourceElement.closest(".goal-detail-card") ||
    sourceElement.closest(".detail-card") ||
    sourceElement.closest(".form-card") ||
    sourceElement;

  const rect = anchor.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  anchor.classList.remove("challenge-complete-card-flash");
  void anchor.offsetWidth;
  anchor.classList.add("challenge-complete-card-flash");

  window.setTimeout(function() {
    anchor.classList.remove("challenge-complete-card-flash");
  }, 1200);

  const burst = document.createElement("div");
  burst.className = "challenge-complete-burst";
  burst.style.left = `${centerX}px`;
  burst.style.top = `${centerY}px`;
  burst.style.width = `${Math.max(160, rect.width)}px`;
  burst.style.height = `${Math.max(120, rect.height)}px`;

  const aura = document.createElement("div");
  aura.className = "challenge-complete-aura";
  burst.appendChild(aura);

  const shockwave = document.createElement("div");
  shockwave.className = "challenge-complete-shockwave";
  burst.appendChild(shockwave);

  const check = document.createElement("div");
  check.className = "challenge-complete-check";
  check.textContent = "✓";
  burst.appendChild(check);

  for (let i = 0; i < 32; i++) {
    const particle = document.createElement("span");
    particle.className = "challenge-complete-particle";

    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 155;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    const size = 5 + Math.random() * 10;
    const delay = Math.random() * 0.16;
    const rotation = Math.random() * 220 - 110;

    particle.style.setProperty("--particle-x", `${x}px`);
    particle.style.setProperty("--particle-y", `${y}px`);
    particle.style.setProperty("--particle-size", `${size}px`);
    particle.style.setProperty("--particle-delay", `${delay}s`);
    particle.style.setProperty("--particle-rotate", `${rotation}deg`);

    burst.appendChild(particle);
  }

  document.body.appendChild(burst);

  window.setTimeout(function() {
    burst.remove();
  }, 1700);
}

function flashElement(element) {
  if (!element) return;

  element.classList.remove("field-error-flash");
  void element.offsetWidth;
  element.classList.add("field-error-flash");
}

function ensureDayCompleteOverlay() {
  let overlay = $("dayCompleteOverlay");

  if (overlay) return overlay;

  overlay = document.createElement("div");
  overlay.id = "dayCompleteOverlay";
  overlay.className = "day-complete-overlay";

  document.body.appendChild(overlay);

  return overlay;
}

function scheduleDayCompleteAnimation(delay) {
  if (dayCompleteAnimationRunning) return;

  dayCompleteAnimationRunning = true;

  window.setTimeout(function() {
    launchDayCompleteAnimation();
  }, delay);
}

function getDayCompleteMeterData() {
  const currentScore = Math.max(0, levelupAnimationDay ? getCompletedStreakEndingOnDate(levelupAnimationDay) : getUserCurrentScore());
  const bestScore = Math.max(1, getUserBestScore(), currentScore);
  const previousScore = Math.max(0, currentScore - 1);

  return {
    previousScore: previousScore,
    currentScore: currentScore,
    bestScore: bestScore,
    previousPercent: Math.min(100, Math.round((previousScore / bestScore) * 100)),
    currentPercent: Math.min(100, Math.round((currentScore / bestScore) * 100))
  };
}

function showDayCompleteMeter(overlay, instant = false) {
  if (!overlay) return;

  const data = getDayCompleteMeterData();

  overlay.classList.remove("show-dragon-video");
  overlay.classList.add("active");
  overlay.classList.add("black");
  overlay.classList.add("show-meter");

  overlay.innerHTML = `
    <div class="day-streak-meter-stage">
      <div class="day-streak-best-label">שיא ${data.bestScore}</div>

      <div class="day-streak-meter-shell">
        <div class="day-streak-meter-fill" id="dayStreakMeterFill"></div>
      </div>

      <div class="day-streak-current-number">${data.currentScore}</div>
    </div>
  `;

  const fill = $("dayStreakMeterFill");
  if (!fill) return;

  if (instant) {
    fill.style.transition = "none";
    fill.style.height = `${data.currentPercent}%`;

    window.requestAnimationFrame(function() {
      fill.style.transition = "";
    });

    return;
  }

  fill.style.height = `${data.previousPercent}%`;

  window.requestAnimationFrame(function() {
    window.requestAnimationFrame(function() {
      fill.style.height = `${data.currentPercent}%`;
    });
  });
}

function preloadDayCompleteDragonVideo() {
  if (preloadedDayCompleteDragonVideo) {
    return preloadedDayCompleteDragonVideo;
  }

  const video = document.createElement("video");

  video.src = "day-complete-dragon.mp4";
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";

  video.style.position = "fixed";
  video.style.left = "-9999px";
  video.style.top = "-9999px";
  video.style.width = "1px";
  video.style.height = "1px";
  video.style.opacity = "0";
  video.style.pointerEvents = "none";

  video.addEventListener("loadeddata", function() {
    dayCompleteDragonVideoReady = true;
  }, { once: true });

  video.addEventListener("canplay", function() {
    dayCompleteDragonVideoReady = true;
  }, { once: true });

  document.body.appendChild(video);

  try {
    video.load();
  } catch (error) {}

  preloadedDayCompleteDragonVideo = video;

  return video;
}

function playDayCompleteDragonVideo(overlay, onFinished) {
  if (!overlay) {
    onFinished();
    return;
  }

  const video = preloadDayCompleteDragonVideo();

  overlay.classList.remove("show-meter", "black", "show-dragon-video");
  overlay.innerHTML = "";

  let finished = false;
  let started = false;

  function finishVideo() {
    if (finished) return;
    if (activeDayCompleteVideoFinish !== finishVideo) return;
    
    finished = true;

    try {
      video.pause();
    } catch (error) {}

    overlay.classList.remove("show-dragon-video");
    overlay.innerHTML = "";
    overlay.classList.add("active");
    overlay.classList.add("black");

    window.setTimeout(function() {
      onFinished();
    }, 180);
  }

  function startVideo() {
    if (started || finished) return;

    started = true;

    try {
      video.pause();
      video.currentTime = 0;
    } catch (error) {}

    video.className = "day-complete-dragon-video";
    video.removeAttribute("style");

    overlay.innerHTML = "";
    overlay.appendChild(video);

    overlay.classList.add("active");
    overlay.classList.add("show-dragon-video");

    video.addEventListener("ended", finishVideo, { once: true });
    video.addEventListener("error", finishVideo, { once: true });

    const playPromise = video.play();

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function() {
        finishVideo();
      });
    }
    activeDayCompleteVideoFinish = finishVideo;
    
    window.setTimeout(function() {
      finishVideo();
    }, 8000);
  }

  if (dayCompleteDragonVideoReady || video.readyState >= 2) {
    startVideo();
    return;
  }

  video.addEventListener("loadeddata", startVideo, { once: true });
  video.addEventListener("canplay", startVideo, { once: true });

  window.setTimeout(function() {
    if (!started) {
      startVideo();
    }
  }, 900);
}

function launchDayCompleteAnimation() {
  showScreen("homeScreen", false);

  window.requestAnimationFrame(function() {
    const homeElements = Array.from(
      document.querySelectorAll("#homeScreen .home-header, #goalsGrid .goal-card, #openMenuButton")
    );

    const shuffledElements = shuffleArray(homeElements);
    const overlay = ensureDayCompleteOverlay();
    const timers = [];

    let skippedToFinalMeter = false;

    function addTimer(callback, delay) {
      const timerId = window.setTimeout(callback, delay);
      timers.push(timerId);
      return timerId;
    }

    function clearTimers() {
      timers.forEach(function(timerId) {
        clearTimeout(timerId);
      });

      timers.length = 0;
    }

    function cleanVanishedElements() {
      document.querySelectorAll(".day-complete-vanish").forEach(function(element) {
        element.classList.remove("day-complete-vanish");
        element.style.removeProperty("--day-complete-x");
        element.style.removeProperty("--day-complete-y");
        element.style.removeProperty("--day-complete-rotate");
      });
    }

    function finishDayCompleteAnimation() {
      clearTimers();

      overlay.removeEventListener("click", skipToFinalMeter);
      overlay.removeEventListener("click", finishDayCompleteAnimation);

      overlay.style.pointerEvents = "";
      overlay.classList.remove("active", "black", "flicker", "show-meter", "show-dragon-video");
      overlay.innerHTML = "";

      cleanVanishedElements();

      dayCompleteAnimationRunning = false;
      levelupAnimationDay = null;
      renderHome();
      applyGeneralBackground();
      window.levelupShowDailyRewardChest?.();
    }

    function switchClickToFinishMode() {
      overlay.removeEventListener("click", skipToFinalMeter);
      overlay.addEventListener("click", finishDayCompleteAnimation);
    }

    function showFinalMeterInstantly() {
      showDayCompleteMeter(overlay, true);
      switchClickToFinishMode();

      addTimer(function() {
        finishDayCompleteAnimation();
      }, 1500);
    }

    function skipToFinalMeter() {
      if (skippedToFinalMeter) return;

      skippedToFinalMeter = true;
      clearTimers();
      activeDayCompleteVideoFinish = null;
      
      const video = $("dayCompleteDragonVideo");

      if (video) {
        try {
          video.pause();
        } catch (error) {}
      }

      cleanVanishedElements();
      showFinalMeterInstantly();
    }

    overlay.innerHTML = "";
    overlay.classList.remove("show-meter", "show-dragon-video", "black", "flicker");
    overlay.classList.add("active");
    overlay.style.pointerEvents = "auto";

    overlay.removeEventListener("click", finishDayCompleteAnimation);
    overlay.addEventListener("click", skipToFinalMeter);

    shuffledElements.forEach(function(element, index) {
      const x = Math.random() * 220 - 110;
      const y = Math.random() * 180 - 90;
      const rotate = Math.random() * 34 - 17;
      const delay = index * 95 + Math.random() * 130;

      element.style.setProperty("--day-complete-x", `${x}px`);
      element.style.setProperty("--day-complete-y", `${y}px`);
      element.style.setProperty("--day-complete-rotate", `${rotate}deg`);

      addTimer(function() {
        element.classList.add("day-complete-vanish");
      }, delay);
    });

    const vanishTime = 780 + shuffledElements.length * 95;

    addTimer(function() {
      if (skippedToFinalMeter) return;

      playDayCompleteDragonVideo(overlay, function() {
        if (skippedToFinalMeter) return;

        showDayCompleteMeter(overlay, false);
        switchClickToFinishMode();

        addTimer(function() {
          finishDayCompleteAnimation();
        }, 2150);
      });
    }, vanishTime);
  });
}

function flashLimitElement(input) {
  if (!input) return;

  const now = Date.now();
  const lastFlash = limitFlashTimes.get(input) || 0;

  if (now - lastFlash < 650) return;

  limitFlashTimes.set(input, now);
  flashElement(input);
}

function flashInputLimit(input) {
  if (!input) return;

  const maxLength = Number(input.getAttribute("maxlength") || 0);

  if (maxLength > 0 && input.value.length >= maxLength) {
    flashLimitElement(input);
  }
}

function handleTextLimitBeforeInput(event) {
  const input = event.target;
  if (!input) return;

  const maxLength = Number(input.getAttribute("maxlength") || 0);
  if (!maxLength || maxLength <= 0) return;

  const inputType = event.inputType || "";

  if (
    inputType.startsWith("delete") ||
    inputType === "historyUndo" ||
    inputType === "historyRedo"
  ) {
    return;
  }

  const insertedText = typeof event.data === "string" ? event.data : "";

  if (!insertedText) return;

  const selectionStart = input.selectionStart ?? input.value.length;
  const selectionEnd = input.selectionEnd ?? input.value.length;
  const selectedLength = Math.max(0, selectionEnd - selectionStart);

  const currentLengthAfterSelectionRemoval = input.value.length - selectedLength;

  if (currentLengthAfterSelectionRemoval + insertedText.length > maxLength) {
    event.preventDefault();
    flashLimitElement(input);
  }
}

function enforceTextInputLimit(input) {
  if (!input) return;

  const maxLength = Number(input.getAttribute("maxlength") || 0);
  if (!maxLength || maxLength <= 0) return;

  if (input.value.length > maxLength) {
    input.value = input.value.slice(0, maxLength);
    flashLimitElement(input);
    return;
  }

  if (input.value.length === maxLength) {
    flashLimitElement(input);
  }
}

function setupLimitedTextInput(id) {
  const input = $(id);
  if (!input) return;

  input.addEventListener("beforeinput", handleTextLimitBeforeInput);

  input.addEventListener("input", function(event) {
    enforceTextInputLimit(event.target);
  });

  input.addEventListener("paste", function() {
    setTimeout(function() {
      enforceTextInputLimit(input);
    }, 0);
  });
}

function initializeTextLimits() {
  [
    "goalNameInput",
    "goalDescriptionInput",
    "editGoalNameInput",
    "editGoalDescriptionInput",
    "playerNameInput",
    "renameNameInput",
    "adminPasswordInput",
    "newAdminPasswordInput"
  ].forEach(setupLimitedTextInput);
}

function animateIntroNumber(targetNumber) {
  const numberElement = $("introStreakNumber");
  if (!numberElement) return;

  const target = Math.max(0, Number(targetNumber) || 0);
  const duration = 850;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.round(target * easedProgress);

    numberElement.textContent = String(currentValue);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function initializeIntroSequence() {
  const overlay = $("introOverlay");
  const video = $("introVideo");

  if (!overlay || !video) return;
  if (!getPlayerName()) return;

  let resultShown = false;
  let introCloseTimer = null;
  let introIsSeekingToFinalFrame = false;
  const streak = getUserCurrentScore();

  function scheduleIntroClose() {
  if (introCloseTimer) {
    clearTimeout(introCloseTimer);
  }

  introCloseTimer = window.setTimeout(function() {
    closeIntro();
  }, 2300);
}

function showResult() {
  if (resultShown) return;

  resultShown = true;
  overlay.classList.add("show-result");
  animateIntroNumber(streak);
  scheduleIntroClose();
}

function skipIntroToFinalState() {
  try {
    if (video.duration && !Number.isNaN(video.duration)) {
      const finalFrameTime = Math.max(0, video.duration - 0.08);

      introIsSeekingToFinalFrame = true;

      if (introCloseTimer) {
        clearTimeout(introCloseTimer);
        introCloseTimer = null;
      }

      overlay.classList.remove("show-result");
      video.pause();

      function revealAfterFinalFramePainted() {
        window.requestAnimationFrame(function() {
          window.requestAnimationFrame(function() {
            introIsSeekingToFinalFrame = false;
            showResult();
          });
        });
      }

      video.addEventListener("seeked", revealAfterFinalFramePainted, { once: true });
      video.currentTime = finalFrameTime;

      window.setTimeout(function() {
        if (!resultShown && introIsSeekingToFinalFrame) {
          revealAfterFinalFramePainted();
        }
      }, 700);

      return;
    }
  } catch (error) {}

  introIsSeekingToFinalFrame = false;
  showResult();
}

function closeIntro() {
  if (introCloseTimer) {
    clearTimeout(introCloseTimer);
    introCloseTimer = null;
  }

  overlay.classList.add("hidden");

  try {
    video.pause();
    video.currentTime = 0;
  } catch (error) {}
}
  overlay.classList.remove("hidden");
  overlay.classList.remove("show-result");

  video.currentTime = 0;

  const playPromise = video.play();

  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(function() {
      showResult();
    });
  }

    video.addEventListener("timeupdate", function() {
    if (!video.duration || Number.isNaN(video.duration)) return;

    if (!introIsSeekingToFinalFrame && video.duration - video.currentTime <= 2) {
      showResult();
    }
  });

video.addEventListener("ended", showResult, { once: true });

setTimeout(showResult, 4500);

  overlay.addEventListener("click", function() {
    if (resultShown) {
      closeIntro();
      return;
    }

    skipIntroToFinalState();
  }, { once: false });
}

function limitNumberInput(input, min, max) {
  if (!input) return;

  const originalValue = input.value;
  const maxLength = String(max).length;

  input.value = input.value.replace(/[^\d]/g, "");

  if (input.value.length > maxLength) {
    input.value = input.value.slice(0, maxLength);
  }

  if (Number(input.value) > max) {
    input.value = String(max);
  }

  if (input.value !== originalValue) {
    flashElement(input);
  }
}

function isMenuOpen() {
  return $("sideMenu") && $("sideMenu").classList.contains("open");
}

function isGoalOptionsOpen() {
  return $("goalOptionsMenu") && $("goalOptionsMenu").classList.contains("open");
}

function isDeleteConfirmOpen() {
  return $("deleteConfirmOverlay") && $("deleteConfirmOverlay").classList.contains("open");
}

function isDayDetailOpen() {
  return $("dayDetailOverlay") && $("dayDetailOverlay").classList.contains("open");
}

function hideImportanceFields() {
  ["goalImportanceInput", "editGoalImportanceInput"].forEach(function(id) {
    const input = $(id);
    if (!input) return;

    const wrapper =
      input.closest(".form-group") ||
      input.closest(".field-group") ||
      input.closest(".input-group") ||
      input.closest(".form-row") ||
      input.closest(".setting-row") ||
      input.closest(".field-block") ||
      input.parentElement;

    if (wrapper) wrapper.style.display = "none";
  });
}

function renderGoalInfoStreaks(goal) {
  const calendarGrid = $("goalCalendarGrid");
  if (!calendarGrid) return;

  let streakBox = $("goalInfoStreaks");

  if (!streakBox) {
    streakBox = document.createElement("div");
    streakBox.id = "goalInfoStreaks";
    streakBox.className = "goal-info-streaks";

    const monthTitle = $("calendarMonthTitle");

    if (monthTitle && monthTitle.parentElement) {
      monthTitle.parentElement.insertAdjacentElement("beforebegin", streakBox);
    } else if (calendarGrid.parentElement) {
      calendarGrid.parentElement.insertBefore(streakBox, calendarGrid);
    }
  }

  streakBox.innerHTML = `
    <div class="goal-streak-chip">
      <span>רצף נוכחי</span>
      <strong>${getGoalCurrentStreak(goal)}</strong>
    </div>

    <div class="goal-streak-chip">
      <span>שיא</span>
      <strong>${getGoalBestStreak(goal)}</strong>
    </div>
  `;
}

function getHomeCardElement(itemKey) {
  return Array.from(
    document.querySelectorAll("#goalsGrid .goal-card, #goalsGrid .home-divider-card")
  ).find(function(card) {
    return card.dataset.homeItemKey === itemKey;
  });
}

function reorderHomeDomToMatchGoals() {
  const goalsGrid = $("goalsGrid");
  if (!goalsGrid) return;

  getHomeOrder().forEach(function(item) {
    const card = getHomeCardElement(getHomeItemKey(item.type, item.id));

    if (card) {
      goalsGrid.appendChild(card);
    }
  });

  applyHomeDividerVisibility();
}

function getSafeDragY(y) {
  const goalsGrid = $("goalsGrid");

  if (!goalsGrid) {
    const topLimit = 96;
    const bottomLimit = Math.max(topLimit + 30, window.innerHeight - 96);
    return clampNumber(y, topLimit, bottomLimit);
  }

  const rect = goalsGrid.getBoundingClientRect();
  const topLimit = rect.top + 8;
  const bottomLimit = rect.bottom - 8;

  return clampNumber(y, topLimit, bottomLimit);
}

function updateDragGhostPosition() {
  if (!dragState || !dragState.ghost) return;

  const visualY = getSafeDragY(dragState.y);

  dragState.ghost.style.left = `${dragState.x - dragState.offsetX}px`;
  dragState.ghost.style.top = `${visualY - dragState.offsetY}px`;
}

function createDragGhost(goalId) {
  if (!dragState) return;

  const sourceCard = getHomeCardElement(goalId);
  if (!sourceCard) return;

  const rect = sourceCard.getBoundingClientRect();
  const ghost = sourceCard.cloneNode(true);

  dragState.offsetX = dragState.x - rect.left;
  dragState.offsetY = dragState.y - rect.top;
  dragState.ghost = ghost;

  ghost.classList.add("drag-ghost");
  ghost.style.position = "fixed";
  ghost.style.left = `${rect.left}px`;
  ghost.style.top = `${rect.top}px`;
  ghost.style.width = `${rect.width}px`;
  ghost.style.height = `${rect.height}px`;
  ghost.style.zIndex = "9999";
  ghost.style.pointerEvents = "none";
  ghost.style.transform = "scale(1.04)";
  ghost.style.opacity = "0.96";
  ghost.style.boxShadow = "0 26px 60px rgba(15, 23, 42, 0.34)";
  ghost.style.touchAction = "none";

  document.body.appendChild(ghost);
  updateDragGhostPosition();
}

function removeDragGhost() {
  if (dragState && dragState.ghost) {
    dragState.ghost.remove();
    dragState.ghost = null;
  }
}

function scrollDraggedCardIntoView(direction) {
  const goalsGrid = $("goalsGrid");
  if (!goalsGrid) return;

  const scrollStep = 118;

  goalsGrid.scrollTop += direction > 0 ? scrollStep : -scrollStep;
}

function moveDraggedGoalByStep(direction) {
  if (!isReorderMode || !draggedGoalId || direction === 0) return false;

  const order = getHomeOrder();

  const currentIndex = order.findIndex(function(item) {
    return getHomeItemKey(item.type, item.id) === draggedGoalId;
  });

  if (currentIndex === -1) return false;

  const nextIndex = clampNumber(currentIndex + direction, 0, order.length - 1);

  if (nextIndex === currentIndex) return false;

  const movedItem = order.splice(currentIndex, 1)[0];
  order.splice(nextIndex, 0, movedItem);

  saveHomeOrder(order);
  reorderHomeDomToMatchGoals();
  scrollDraggedCardIntoView(direction);
  updateDragGhostPosition();

  return true;
}
function moveDraggedGoalAtY(clientY) {
  if (!isReorderMode || !draggedGoalId) return;

  const safeY = getSafeDragY(clientY);
  const order = getHomeOrder();

  const currentIndex = order.findIndex(function(item) {
    return getHomeItemKey(item.type, item.id) === draggedGoalId;
  });

  if (currentIndex === -1) return;

  const draggedItem = order[currentIndex];

  const remainingItems = order.filter(function(item) {
    return getHomeItemKey(item.type, item.id) !== draggedGoalId;
  });

  const cards = Array.from(
    document.querySelectorAll("#goalsGrid .goal-card, #goalsGrid .home-divider-card")
  ).filter(function(card) {
    return card.dataset.homeItemKey !== draggedGoalId;
  });

  let insertIndex = remainingItems.length;

  for (const card of cards) {
    const targetKey = card.dataset.homeItemKey;

    const targetIndex = remainingItems.findIndex(function(item) {
      return getHomeItemKey(item.type, item.id) === targetKey;
    });

    if (targetIndex === -1) continue;

    const rect = card.getBoundingClientRect();
    const middleY = rect.top + rect.height / 2;

    if (safeY < middleY) {
      insertIndex = targetIndex;
      break;
    }
  }

  const newOrder = [...remainingItems];
  newOrder.splice(insertIndex, 0, draggedItem);

  const sameOrder = newOrder.every(function(item, index) {
    return order[index] &&
      getHomeItemKey(order[index].type, order[index].id) ===
      getHomeItemKey(item.type, item.id);
  });

  if (sameOrder) return;

  saveHomeOrder(newOrder);
  reorderHomeDomToMatchGoals();
  updateDragGhostPosition();
}

function stopReorderAutoScroll() {
  autoScrollDirection = 0;
  lastAutoScrollStepTime = 0;

  if (autoScrollAnimationId) {
    cancelAnimationFrame(autoScrollAnimationId);
    autoScrollAnimationId = null;
  }
}

function startReorderAutoScrollLoop() {
  if (autoScrollAnimationId) return;

  function loop(time) {
    if (!isReorderMode || !draggedGoalId || autoScrollDirection === 0) {
      autoScrollAnimationId = null;
      return;
    }

    if (!lastAutoScrollStepTime || time - lastAutoScrollStepTime > 230) {
      const moved = moveDraggedGoalByStep(autoScrollDirection);
      lastAutoScrollStepTime = time;

      if (!moved) {
        stopReorderAutoScroll();
        return;
      }
    }

    autoScrollAnimationId = requestAnimationFrame(loop);
  }

  autoScrollAnimationId = requestAnimationFrame(loop);
}

function updateReorderAutoScroll(clientY) {
  if (!isReorderMode || !draggedGoalId) {
    stopReorderAutoScroll();
    return;
  }

  const goalsGrid = $("goalsGrid");

  if (!goalsGrid) {
    stopReorderAutoScroll();
    return;
  }

  const rect = goalsGrid.getBoundingClientRect();
  const edgeSize = 115;

  if (clientY < rect.top + edgeSize) {
    autoScrollDirection = -1;
    startReorderAutoScrollLoop();
    return;
  }

  if (clientY > rect.bottom - edgeSize) {
    autoScrollDirection = 1;
    startReorderAutoScrollLoop();
    return;
  }

  stopReorderAutoScroll();
}

function forceEndDragOnRelease() {
  if (isReorderMode) {
    endSingleGoalDrag();
  }
}

function addForceReleaseListeners() {
  window.addEventListener("touchend", forceEndDragOnRelease, true);
  window.addEventListener("touchcancel", forceEndDragOnRelease, true);
  window.addEventListener("pointerup", forceEndDragOnRelease, true);
  window.addEventListener("pointercancel", forceEndDragOnRelease, true);
  window.addEventListener("mouseup", forceEndDragOnRelease, true);
}

function removeForceReleaseListeners() {
  window.removeEventListener("touchend", forceEndDragOnRelease, true);
  window.removeEventListener("touchcancel", forceEndDragOnRelease, true);
  window.removeEventListener("pointerup", forceEndDragOnRelease, true);
  window.removeEventListener("pointercancel", forceEndDragOnRelease, true);
  window.removeEventListener("mouseup", forceEndDragOnRelease, true);
}

function beginSingleGoalDrag(goalId) {
  if (!dragState || dragState.goalId !== goalId) return;

  const sourceCard = getHomeCardElement(goalId);
  if (!sourceCard) return;

  isReorderMode = true;
  draggedGoalId = goalId;
  dragState.isDragging = true;
  closeDividerEditor();

  suppressClickUntil = Date.now() + 1000;

  document.body.classList.add("is-reordering");
  addForceReleaseListeners();

  createDragGhost(goalId);

  sourceCard.classList.add("reorder-card");
  sourceCard.classList.add("dragging-card");

  if (navigator.vibrate) {
    navigator.vibrate(18);
  }
}

function endSingleGoalDrag() {
  clearTimeout(longPressTimer);
  removeForceReleaseListeners();

  const wasDragging = isReorderMode;

  removeDragGhost();
  stopReorderAutoScroll();

  isReorderMode = false;
  draggedGoalId = null;
  dragState = null;

  document.body.classList.remove("is-reordering");

  document.removeEventListener("touchmove", handleTouchMove);
  document.removeEventListener("touchend", handleTouchEnd);
  document.removeEventListener("touchcancel", handleTouchCancel);

  document.removeEventListener("pointermove", handlePointerMove);
  document.removeEventListener("pointerup", handlePointerEnd);
  document.removeEventListener("pointercancel", handlePointerCancel);

  if (wasDragging) {
    suppressClickUntil = Date.now() + 800;
    renderHome();
  }
}

function getActiveTouch(event) {
  if (!dragState) return null;

  for (const touch of event.touches) {
    if (touch.identifier === dragState.identifier) {
      return touch;
    }
  }

  return null;
}

function cancelPendingDragIfMoved(movedX, movedY) {
  if (!dragState || dragState.isDragging) return;

  if (movedX > 16 || movedY > 16) {
    clearTimeout(longPressTimer);
  }
}

function handleTouchMove(event) {
  if (!dragState) return;

  const touch = getActiveTouch(event);
  if (!touch) return;

  const movedX = Math.abs(touch.clientX - dragState.startX);
  const movedY = Math.abs(touch.clientY - dragState.startY);

  dragState.x = touch.clientX;
  dragState.y = touch.clientY;

  lastPointerX = touch.clientX;
  lastPointerY = touch.clientY;

  cancelPendingDragIfMoved(movedX, movedY);

  if (!dragState.isDragging) return;

  event.preventDefault();

  updateDragGhostPosition();
  moveDraggedGoalAtY(touch.clientY);
  updateReorderAutoScroll(touch.clientY);
}

function handleTouchEnd() {
  endSingleGoalDrag();
}

function handleTouchCancel() {
  if (isReorderMode) {
    endSingleGoalDrag();
    return;
  }

  clearTimeout(longPressTimer);
  dragState = null;

  document.removeEventListener("touchmove", handleTouchMove);
  document.removeEventListener("touchend", handleTouchEnd);
  document.removeEventListener("touchcancel", handleTouchCancel);
}

function handlePointerMove(event) {
  if (!dragState) return;

  const movedX = Math.abs(event.clientX - dragState.startX);
  const movedY = Math.abs(event.clientY - dragState.startY);

  dragState.x = event.clientX;
  dragState.y = event.clientY;

  lastPointerX = event.clientX;
  lastPointerY = event.clientY;

  cancelPendingDragIfMoved(movedX, movedY);

  if (!dragState.isDragging) return;

  event.preventDefault();

  updateDragGhostPosition();
  moveDraggedGoalAtY(event.clientY);
  updateReorderAutoScroll(event.clientY);
}

function handlePointerEnd() {
  endSingleGoalDrag();
}

function handlePointerCancel() {
  if (isReorderMode) {
    endSingleGoalDrag();
    return;
  }

  clearTimeout(longPressTimer);
  dragState = null;

  document.removeEventListener("pointermove", handlePointerMove);
  document.removeEventListener("pointerup", handlePointerEnd);
  document.removeEventListener("pointercancel", handlePointerCancel);
}

function setupCardReorderHandlers(card, goal) {
  card.addEventListener("touchstart", function(event) {
    if (event.target.closest(".home-goal-action, .divider-edit-button")) return;
    if (event.touches.length !== 1) return;

    const touch = event.touches[0];

    dragState = {
      goalId: goal.id,
      identifier: touch.identifier,
      startX: touch.clientX,
      startY: touch.clientY,
      x: touch.clientX,
      y: touch.clientY,
      offsetX: 0,
      offsetY: 0,
      ghost: null,
      isDragging: false
    };

    lastPointerX = touch.clientX;
    lastPointerY = touch.clientY;

    clearTimeout(longPressTimer);

    document.removeEventListener("touchmove", handleTouchMove);
    document.removeEventListener("touchend", handleTouchEnd);
    document.removeEventListener("touchcancel", handleTouchCancel);

    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("touchend", handleTouchEnd);
    document.addEventListener("touchcancel", handleTouchCancel);

    longPressTimer = setTimeout(function() {
      beginSingleGoalDrag(goal.id);
    }, 520);
  }, { passive: true });

  card.addEventListener("pointerdown", function(event) {
    if (event.target.closest(".home-goal-action, .divider-edit-button")) return;
    if (event.pointerType === "touch") return;
    if (event.button && event.button !== 0) return;

    dragState = {
      goalId: goal.id,
      identifier: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: event.clientX,
      y: event.clientY,
      offsetX: 0,
      offsetY: 0,
      ghost: null,
      isDragging: false
    };

    lastPointerX = event.clientX;
    lastPointerY = event.clientY;

    clearTimeout(longPressTimer);

    document.removeEventListener("pointermove", handlePointerMove);
    document.removeEventListener("pointerup", handlePointerEnd);
    document.removeEventListener("pointercancel", handlePointerCancel);

    document.addEventListener("pointermove", handlePointerMove, { passive: false });
    document.addEventListener("pointerup", handlePointerEnd);
    document.addEventListener("pointercancel", handlePointerCancel);

    longPressTimer = setTimeout(function() {
      beginSingleGoalDrag(goal.id);
    }, 520);
  });
}

function openMenu() {
  if (isReorderMode) {
    endSingleGoalDrag();
    return;
  }

  if (isMenuOpen()) return;

  $("sideMenu").classList.add("open");
  $("menuOverlay").classList.add("open");

  history.pushState(
    {
      screenId: currentScreenId,
      goalId: currentGoalId,
      menuOpen: true
    },
    "",
    ""
  );
}

function closeMenu() {
  if ($("sideMenu")) $("sideMenu").classList.remove("open");
  if ($("menuOverlay")) $("menuOverlay").classList.remove("open");
}

function openGoalOptionsMenu() {
  if (!currentGoalId || isGoalOptionsOpen()) return;

  $("goalOptionsMenu").classList.add("open");
  $("goalOptionsOverlay").classList.add("open");

  history.pushState(
    {
      screenId: currentScreenId,
      goalId: currentGoalId,
      goalOptionsOpen: true
    },
    "",
    ""
  );
}

function closeGoalOptionsMenu() {
  if ($("goalOptionsMenu")) $("goalOptionsMenu").classList.remove("open");
  if ($("goalOptionsOverlay")) $("goalOptionsOverlay").classList.remove("open");
}

function openDeleteConfirm() {
  if (!currentGoalId || !$("deleteConfirmOverlay")) return;
  $("deleteConfirmOverlay").classList.add("open");
}

function closeDeleteConfirm() {
  if ($("deleteConfirmOverlay")) $("deleteConfirmOverlay").classList.remove("open");
}

function openDayDetail(dateKey) {
  const goal = getCurrentGoal();

  if (!goal || !["counter","limit"].includes(goal.type)) return;
  if (isLimitGoal(goal)) {
    if (!$("dayDetailOverlay") || !$("dayDetailBox") || !$("dayDetailScore")) return;
    const amount=dateKey>=LIMIT_LIVE_FROM?String(limitAmount(goal,dateKey)):limitReported(goal,dateKey)?String(goal.records[dateKey]):"—";
    $("dayDetailScore").textContent=amount+" / "+goalTargetOnDate(goal,dateKey);
    $("dayDetailBox").classList.remove("success","fail","lu-limit-calendar-pending");
    if(dateKey===getTodayKey()&&limitStatus(goal,dateKey).state!=="failed")$("dayDetailBox").classList.add("lu-limit-calendar-pending");
    else $("dayDetailBox").classList.add(isGoalSuccessOnDate(goal,dateKey)?"success":"fail");
    $("dayDetailOverlay").classList.add("open");
    return;
  }

  const value = Number(goal.records[dateKey] || 0);
  const isSuccess = value >= Number(goal.target);

  if (!$("dayDetailOverlay") || !$("dayDetailBox") || !$("dayDetailScore")) return;

  $("dayDetailScore").textContent = `${value}/${goal.target}`;

  $("dayDetailBox").classList.remove("success", "fail", "lu-limit-calendar-pending");
  $("dayDetailBox").classList.add(isSuccess ? "success" : "fail");

  $("dayDetailOverlay").classList.add("open");
}

function closeDayDetail() {
  if ($("dayDetailOverlay")) $("dayDetailOverlay").classList.remove("open");
}

function closeMenuFromOverlay() {
  if (isMenuOpen() && history.state && history.state.menuOpen) {
    history.back();
    return;
  }

  closeMenu();
}

function closeGoalOptionsFromOverlay() {
  if (isGoalOptionsOpen() && history.state && history.state.goalOptionsOpen) {
    history.back();
    return;
  }

  closeGoalOptionsMenu();
}

function openScreenFromMenu(screenId) {
  if (history.state && history.state.menuOpen) {
    history.replaceState(
      {
        screenId: currentScreenId,
        goalId: currentGoalId
      },
      "",
      ""
    );
  }

  showScreen(screenId);
}

function openGoalScreenFromOptions(screenName) {
  if (!currentGoalId) return;

  if (history.state && history.state.goalOptionsOpen) {
    history.replaceState(
      {
        screenId: "goalScreen",
        goalId: currentGoalId
      },
      "",
      ""
    );
  }

  closeGoalOptionsMenu();

  if (screenName === "edit") {
    openGoalSettings(currentGoalId);
  }

  if (screenName === "info") {
    openGoalInfo(currentGoalId);
  }
}

function updateBottomTabs() {
  const bar = $("bottomTabBar");
  const goalsTab = $("bottomGoalsTab");
  const profileTab = $("bottomProfileTab");
  const scoresTab = $("bottomScoresTab");
  const calendarTab = $("bottomCalendarTab");

  if (!bar || !goalsTab || !profileTab || !scoresTab || !calendarTab) return;

  const shouldShow =
    currentScreenId === "homeScreen" ||
    currentScreenId === "profileScreen" ||
    currentScreenId === "rankingScreen" ||
    currentScreenId === "dailyCalendarScreen";

  bar.classList.toggle("visible", shouldShow);

  goalsTab.classList.toggle("active", currentScreenId === "homeScreen");
  profileTab.classList.toggle("active", currentScreenId === "profileScreen");
  scoresTab.classList.toggle("active", currentScreenId === "rankingScreen");
  calendarTab.classList.toggle("active", currentScreenId === "dailyCalendarScreen");
}

function showScreen(screenId, addToHistory = true) {
  cleanSwipeVisualState();
  closeMenu();
  closeGoalOptionsMenu();
  closeDeleteConfirm();
  closeDayDetail();
  closeCollectiveChallengeInfo();
  closeProfileCollection();

  if (!$(screenId)) return;

  if (screenId !== "homeScreen") {
    cancelHomeCoinsFlash();
  }
  
  currentScreenId = screenId;

  document.querySelectorAll(".screen").forEach(function(screen) {
    screen.classList.remove("active");
  });

  $(screenId).classList.add("active");
  updateBottomTabs();
  if (screenId === "homeScreen") {
    currentGoalId = null;
    applyGeneralBackground();
    renderHome();
    updateHomeCoinsDisplay();
  }

  if (screenId === "rankingScreen") {
    currentGoalId = null;
    applyGeneralBackground();
    renderRanking();
  }

  if (screenId === "profileScreen") {
    currentGoalId = null;
    applyGeneralBackground();
    renderProfile();
  }

  if (screenId === "addScreen" || screenId === "nameScreen" || screenId === "renameScreen" || screenId === "adminScreen") {
    currentGoalId = null;
    applyGeneralBackground();
  }

  if (screenId === "renameScreen") {
    prepareRenameForm();
  }

  if (screenId === "adminScreen") {
    prepareAdminScreen();
  }

  if (screenId === "goalSettingsScreen" || screenId === "goalInfoScreen") {
    const goal = getCurrentGoal();
    if (goal) applyBackground(getTodayProgress(goal));
  }

  if (screenId === "dailyCalendarScreen") {
    currentGoalId = null;
    applyGeneralBackground();
    renderDailyCalendar();
  }
  
  if (screenId === "goalGalleryScreen") {
    const goal = getCurrentGoal();

    if (goal) {
      applyBackground(getTodayProgress(goal));
      renderGoalGallery();
    }
  }
  
  if (addToHistory) {
    history.pushState(
      {
        screenId: screenId,
        goalId: currentGoalId
      },
      "",
      ""
    );
  }
}

function isQuickRankingSwipeAllowed(event) {
  if (isReorderMode) return false;
  if (dayCompleteAnimationRunning) return false;
  if (isMenuOpen()) return false;
  if (isGoalOptionsOpen()) return false;
  if (isDeleteConfirmOpen()) return false;
  if (isDayDetailOpen()) return false;
  if ($("collectiveChallengeOverlay") &&
    !$("collectiveChallengeOverlay").hidden) return false;
  if ($("dividerEditorBackdrop") || $("dividerDeleteConfirmOverlay")) return false;
  if ($("profileCollectionOverlay") && !$("profileCollectionOverlay").hidden) return false;
  
  if (!isMainSwipeScreen(currentScreenId)) {
    return;
  }

  const target = event.target;

  if (
    target.closest("button") ||
    target.closest("input") ||
    target.closest("textarea") ||
    target.closest("select") ||
    target.closest(".side-menu")
  ) {
    return false;
  }

  return true;
}

function getInteractiveSwipeScreens() {
  return {
    homeScreen: $("homeScreen"),
    rankingScreen: $("rankingScreen"),
    dailyCalendarScreen: $("dailyCalendarScreen")
  };
}

function renderScreenForSwipe(screenId) {
  if (screenId === "homeScreen") {
    renderHome();
  }

  if (screenId === "rankingScreen") {
    renderRanking();
  }

  if (screenId === "dailyCalendarScreen") {
    renderDailyCalendar();
  }
}

function prepareInteractiveSwipeScreens() {
  const fromScreen = $(quickSwipeFromScreen);
  const targetScreen = $(quickSwipeTargetScreen);

  if (!fromScreen || !targetScreen) return false;

  document.body.classList.add("interactive-page-swipe");

  fromScreen.classList.add("active", "swipe-screen-layer");
  targetScreen.classList.add("active", "swipe-screen-layer");

  fromScreen.classList.remove("swipe-animate");
  targetScreen.classList.remove("swipe-animate");

  renderScreenForSwipe(quickSwipeTargetScreen);

  return true;
}

function setInteractiveSwipeProgress(progress) {
  const fromScreen = $(quickSwipeFromScreen);
  const targetScreen = $(quickSwipeTargetScreen);

  if (!fromScreen || !targetScreen) return;

  quickSwipeProgress = clampNumber(progress, 0, 1);

  if (quickSwipeDirection === -1) {
    fromScreen.style.transform = `translateX(${-quickSwipeProgress * 100}%)`;
    targetScreen.style.transform = `translateX(${(1 - quickSwipeProgress) * 100}%)`;
  }

  if (quickSwipeDirection === 1) {
    fromScreen.style.transform = `translateX(${quickSwipeProgress * 100}%)`;
    targetScreen.style.transform = `translateX(${(-1 + quickSwipeProgress) * 100}%)`;
  }
}

function resetInteractiveSwipeState() {
  quickSwipeStartX = 0;
  quickSwipeStartY = 0;
  quickSwipeStartTime = 0;
  quickSwipeTracking = false;
  quickSwipeDragging = false;
  quickSwipeFromScreen = "";
  quickSwipeTargetScreen = "";
  quickSwipeDirection = 0;
  quickSwipeProgress = 0;
}

function cleanupInteractiveSwipe(finalScreenId, addToHistory) {
  const screens = getInteractiveSwipeScreens();

  if (finalScreenId) {
    showScreen(finalScreenId, addToHistory);
  }

  document.body.classList.remove("interactive-page-swipe");

  Object.values(screens).forEach(function(screen) {
    if (!screen) return;

    screen.classList.remove("swipe-screen-layer", "swipe-animate");
    screen.style.transform = "";
  });

  resetInteractiveSwipeState();
}

function animateInteractiveSwipeTo(progress, finalScreenId, addToHistory) {
  const fromScreen = $(quickSwipeFromScreen);
  const targetScreen = $(quickSwipeTargetScreen);

  if (fromScreen) fromScreen.classList.add("swipe-animate");
  if (targetScreen) targetScreen.classList.add("swipe-animate");

  setInteractiveSwipeProgress(progress);

  window.setTimeout(function() {
    cleanupInteractiveSwipe(finalScreenId, addToHistory);
  }, 260);
}

function beginInteractiveSwipe(direction) {
  quickSwipeDirection = direction;
  quickSwipeFromScreen = currentScreenId;

  quickSwipeTargetScreen = getSwipeTargetScreen(currentScreenId, direction);
  
  if (!quickSwipeTargetScreen) {
    resetInteractiveSwipeState();
    return;
  }

  quickSwipeDragging = prepareInteractiveSwipeScreens();

  if (!quickSwipeDragging) {
    resetInteractiveSwipeState();
    return;
  }

  setInteractiveSwipeProgress(0);
}

function handleQuickSwipeStart(event) {
  if (!event.touches || event.touches.length !== 1) return;
  if (!isQuickRankingSwipeAllowed(event)) return;

  const touch = event.touches[0];

  quickSwipeStartX = touch.clientX;
  quickSwipeStartY = touch.clientY;
  quickSwipeStartTime = Date.now();
  quickSwipeTracking = true;
  quickSwipeDragging = false;
}

function handleQuickSwipeMove(event) {
  if (!quickSwipeTracking) return;
  if (!event.touches || event.touches.length !== 1) return;

  const touch = event.touches[0];
  const deltaX = touch.clientX - quickSwipeStartX;
  const deltaY = touch.clientY - quickSwipeStartY;

  const absX = Math.abs(deltaX);
  const absY = Math.abs(deltaY);

  if (!quickSwipeDragging) {
    if (absY > 22 && absY > absX * 1.15) {
      resetInteractiveSwipeState();
      return;
    }

    if (absX < 18 || absX < absY * 1.35) {
      return;
    }

    if (deltaX < 0) {
      beginInteractiveSwipe(-1);
    } else if (deltaX > 0) {
      beginInteractiveSwipe(1);
    } else {
      quickSwipeTracking = false;
      return;
    } 
  }

  if (!quickSwipeDragging) return;

  event.preventDefault();

  const progress = Math.min(absX / window.innerWidth, 1);
  setInteractiveSwipeProgress(progress);
}

function handleQuickSwipeEnd(event) {
  if (!quickSwipeTracking) return;

  const wasDragging = quickSwipeDragging;

  if (!wasDragging) {
    resetInteractiveSwipeState();
    return;
  }

  quickSwipeTracking = false;

  let deltaX = 0;

  if (event.changedTouches && event.changedTouches.length === 1) {
    deltaX = event.changedTouches[0].clientX - quickSwipeStartX;
  }

  const elapsedTime = Date.now() - quickSwipeStartTime;
  const absX = Math.abs(deltaX);

  const isQuickSwipe = elapsedTime < 320 && absX > 70;
  const shouldComplete = quickSwipeProgress >= 0.34 || isQuickSwipe;

  if (shouldComplete) {
    animateInteractiveSwipeTo(1, quickSwipeTargetScreen, true);
  } else {
    animateInteractiveSwipeTo(0, quickSwipeFromScreen, false);
  }
}

function handleQuickSwipeCancel() {
  if (quickSwipeDragging) {
    animateInteractiveSwipeTo(0, quickSwipeFromScreen, false);
    return;
  }

  resetInteractiveSwipeState();
}

function initializeQuickRankingSwipe() {
  document.addEventListener("touchstart", handleQuickSwipeStart, { passive: true });
  document.addEventListener("touchmove", handleQuickSwipeMove, { passive: false });
  document.addEventListener("touchend", handleQuickSwipeEnd, { passive: true });
  document.addEventListener("touchcancel", handleQuickSwipeCancel, { passive: true });
}

function goBack() {
  if ($("collectiveChallengeOverlay") &&
      !$("collectiveChallengeOverlay").hidden) {
    closeCollectiveChallengeInfo();
    return;
  }
  if ($("profileCollectionOverlay") && !$("profileCollectionOverlay").hidden) {
    closeProfileCollection();
    return;
  }
  if (isReorderMode) {
    endSingleGoalDrag();
    return;
  }

  if (isDailyDayDetailOpen()) {
    closeDailyDayDetail();
    return;
  }
  
  if (isDayDetailOpen()) {
    closeDayDetail();
    return;
  }

  if (isDeleteConfirmOpen()) {
    closeDeleteConfirm();
    return;
  }

  if (isMenuOpen()) {
    if (history.state && history.state.menuOpen) {
      history.back();
    } else {
      closeMenu();
    }

    return;
  }

  if (isGoalOptionsOpen()) {
    if (history.state && history.state.goalOptionsOpen) {
      history.back();
    } else {
      closeGoalOptionsMenu();
    }

    return;
  }

  if (currentScreenId === "dailyCalendarScreen") {
    showScreen("homeScreen");
    return;
  }
  
  if (currentScreenId === "homeScreen") return;

  history.back();
}

const GOAL_IMAGES_DB_NAME = "levelup_goal_images_db";
const GOAL_IMAGES_DB_VERSION = 1;
const GOAL_IMAGES_STORE = "goal_images";
let goalImagesDbPromise = null;

function createLocalImageId(goalId) {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return `${goalId}_${crypto.randomUUID()}`;
  }

  return `${goalId}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function openGoalImagesDb() {
  if (goalImagesDbPromise) {
    return goalImagesDbPromise;
  }

  goalImagesDbPromise = new Promise(function(resolve, reject) {
    const request = indexedDB.open(GOAL_IMAGES_DB_NAME, GOAL_IMAGES_DB_VERSION);

    request.onerror = function() {
      reject(request.error);
    };

    request.onsuccess = function() {
      resolve(request.result);
    };

    request.onupgradeneeded = function() {
      const db = request.result;

      if (!db.objectStoreNames.contains(GOAL_IMAGES_STORE)) {
        const store = db.createObjectStore(GOAL_IMAGES_STORE, {
          keyPath: "id"
        });

        store.createIndex("goalId", "goalId", {
          unique: false
        });
      }
    };
  });

  return goalImagesDbPromise;
}

function compressGoalImageFile(file) {
  return new Promise(function(resolve, reject) {
    if (!file || !file.type || !file.type.startsWith("image/")) {
      reject(new Error("Invalid image file"));
      return;
    }

    const reader = new FileReader();

    reader.onerror = function() {
      reject(reader.error);
    };

    reader.onload = function() {
      const image = new Image();

      image.onerror = function() {
        reject(new Error("Could not load image"));
      };

      image.onload = function() {
        const maxSize = 1400;
        const originalWidth = image.width;
        const originalHeight = image.height;

        let targetWidth = originalWidth;
        let targetHeight = originalHeight;

        if (originalWidth > originalHeight && originalWidth > maxSize) {
          targetWidth = maxSize;
          targetHeight = Math.round((originalHeight * maxSize) / originalWidth);
        } else if (originalHeight >= originalWidth && originalHeight > maxSize) {
          targetHeight = maxSize;
          targetWidth = Math.round((originalWidth * maxSize) / originalHeight);
        }

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, targetWidth, targetHeight);

        canvas.toBlob(
          function(blob) {
            if (!blob) {
              reject(new Error("Could not compress image"));
              return;
            }

            resolve(blob);
          },
          "image/jpeg",
          0.82
        );
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

async function addGoalImage(goalId, file) {
  const db = await openGoalImagesDb();
  const blob = await compressGoalImageFile(file);

  const imageRecord = {
    id: createLocalImageId(goalId),
    goalId,
    blob,
    createdAt: Date.now()
  };

  return new Promise(function(resolve, reject) {
    const transaction = db.transaction(GOAL_IMAGES_STORE, "readwrite");
    const store = transaction.objectStore(GOAL_IMAGES_STORE);
    const request = store.put(imageRecord);

    request.onerror = function() {
      reject(request.error);
    };

    request.onsuccess = function() {
      resolve(imageRecord);
    };
  });
}

async function getGoalImages(goalId) {
  const db = await openGoalImagesDb();

  return new Promise(function(resolve, reject) {
    const transaction = db.transaction(GOAL_IMAGES_STORE, "readonly");
    const store = transaction.objectStore(GOAL_IMAGES_STORE);
    const index = store.index("goalId");
    const request = index.getAll(goalId);

    request.onerror = function() {
      reject(request.error);
    };

    request.onsuccess = function() {
      const images = request.result || [];

      images.sort(function(a, b) {
        return Number(a.createdAt) - Number(b.createdAt);
      });

      resolve(images);
    };
  });
}

async function deleteGoalImage(imageId) {
  const db = await openGoalImagesDb();

  return new Promise(function(resolve, reject) {
    const transaction = db.transaction(GOAL_IMAGES_STORE, "readwrite");
    const store = transaction.objectStore(GOAL_IMAGES_STORE);
    const request = store.delete(imageId);

    request.onerror = function() {
      reject(request.error);
    };

    request.onsuccess = function() {
      resolve();
    };
  });
}

async function deleteAllGoalImages(goalId) {
  const images = await getGoalImages(goalId);

  await Promise.all(
    images.map(function(image) {
      return deleteGoalImage(image.id);
    })
  );
}

function createGoalImageUrl(imageRecord) {
  if (!imageRecord || !imageRecord.blob) return "";
  return URL.createObjectURL(imageRecord.blob);
}

function clearCurrentGalleryImageUrl() {
  if (currentGalleryImageUrl) {
    URL.revokeObjectURL(currentGalleryImageUrl);
    currentGalleryImageUrl = "";
  }

  currentGalleryImageUrls.forEach(function(url) {
    URL.revokeObjectURL(url);
  });

  currentGalleryImageUrls = [];
}

async function openGoalGallery(goalId, addToHistory = true) {
  const goal = goals.find(function(item) {
    return item.id === goalId;
  });

  if (!goal) return;

  currentGoalId = goalId;
  currentGalleryIndex = 0;

  showScreen("goalGalleryScreen", addToHistory);
}

function updateGoalGalleryCounter() {
  const counter = $("goalGalleryFloatingCounter");
  if (!counter) return;

  if (!currentGalleryImages || currentGalleryImages.length === 0) {
    counter.textContent = "";
    counter.classList.add("hidden");
    return;
  }

  counter.textContent = `${currentGalleryIndex + 1}/${currentGalleryImages.length}`;
  counter.classList.remove("hidden");
}

function setGoalGalleryPagerPosition(animate = true) {
  const pager = $("goalGalleryViewPager");
  const stage = $("goalGalleryStage");
  if (!pager || !stage) return;

  goalGalleryPageWidth = stage.clientWidth || window.innerWidth;

  if (!animate) {
    pager.classList.add("no-transition");
  } else {
    pager.classList.remove("no-transition");
  }

  pager.style.transform = `translate3d(${-currentGalleryIndex * goalGalleryPageWidth}px, 0, 0)`;

  if (!animate) {
    window.requestAnimationFrame(function() {
      pager.classList.remove("no-transition");
    });
  }

  updateGoalGalleryCounter();
}

async function renderGoalGallery() {
  const goal = getCurrentGoal();

  if (!goal || !$("goalGalleryStage")) return;

  clearCurrentGalleryImageUrl();

  try {
    currentGalleryImages = await getGoalImages(goal.id);
  } catch (error) {
    currentGalleryImages = [];
  }

  if (currentGalleryImages.length === 0) {
    currentGalleryIndex = 0;

    $("goalGalleryStage").innerHTML = `
      <div class="goal-gallery-empty">
        אין עדיין תמונות
      </div>
    `;

    return;
  }

  currentGalleryIndex = clampNumber(currentGalleryIndex, 0, currentGalleryImages.length - 1);

  currentGalleryImageUrls = currentGalleryImages.map(function(imageRecord) {
    return createGoalImageUrl(imageRecord);
  });

  $("goalGalleryStage").innerHTML = `
    <div class="goal-gallery-floating-counter" id="goalGalleryFloatingCounter"></div>

    <div class="goal-gallery-viewpager no-transition" id="goalGalleryViewPager">
      ${currentGalleryImageUrls.map(function(imageUrl) {
        return `
          <div class="goal-gallery-page">
            <img class="goal-gallery-image" src="${imageUrl}" alt="תמונה של האתגר">
          </div>
        `;
      }).join("")}
    </div>
  `;

  setGoalGalleryPagerPosition(false);
}

function moveGoalGallery(direction) {
  if (!currentGalleryImages || currentGalleryImages.length === 0) return;

  const nextIndex = clampNumber(
    currentGalleryIndex + direction,
    0,
    currentGalleryImages.length - 1
  );

  if (nextIndex === currentGalleryIndex) return;

  currentGalleryIndex = nextIndex;
  setGoalGalleryPagerPosition(true);
}

function handleGoalGalleryTouchStart(event) {
  if (!event.touches || event.touches.length !== 1) return;
  if (!currentGalleryImages || currentGalleryImages.length <= 1) return;

  const touch = event.touches[0];

  goalGalleryTouchStartX = touch.clientX;
  goalGalleryTouchStartY = touch.clientY;
  goalGalleryTouchStartTime = Date.now();
  goalGalleryTouchTracking = true;
  goalGalleryTouchDragging = false;
}

function handleGoalGalleryTouchMove(event) {
  if (!goalGalleryTouchTracking) return;
  if (!event.touches || event.touches.length !== 1) return;

  const pager = $("goalGalleryViewPager");
  if (!pager) return;

  const touch = event.touches[0];
  const deltaX = touch.clientX - goalGalleryTouchStartX;
  const deltaY = touch.clientY - goalGalleryTouchStartY;

  const absX = Math.abs(deltaX);
  const absY = Math.abs(deltaY);

  if (!goalGalleryTouchDragging) {
    if (absY > 18 && absY > absX * 1.15) {
      goalGalleryTouchTracking = false;
      return;
    }

    if (absX < 10 || absX < absY * 1.25) {
      return;
    }

    goalGalleryTouchDragging = true;
    pager.classList.add("no-transition");
  }

  event.preventDefault();

  let limitedDeltaX = deltaX;

  if (currentGalleryIndex === 0 && deltaX > 0) {
    limitedDeltaX = deltaX * 0.28;
  }

  if (currentGalleryIndex === currentGalleryImages.length - 1 && deltaX < 0) {
    limitedDeltaX = deltaX * 0.28;
  }

  goalGalleryPageWidth = $("goalGalleryStage").clientWidth || window.innerWidth;
  pager.style.transform = `translate3d(${(-currentGalleryIndex * goalGalleryPageWidth) + limitedDeltaX}px, 0, 0)`;
}

function handleGoalGalleryTouchEnd(event) {
  if (!goalGalleryTouchTracking) return;

  const pager = $("goalGalleryViewPager");

  goalGalleryTouchTracking = false;

  if (!pager || !event.changedTouches || event.changedTouches.length !== 1) {
    goalGalleryTouchDragging = false;
    setGoalGalleryPagerPosition(true);
    return;
  }

  const touch = event.changedTouches[0];
  const deltaX = touch.clientX - goalGalleryTouchStartX;
  const elapsedTime = Date.now() - goalGalleryTouchStartTime;

  const absX = Math.abs(deltaX);
  const fastSwipe = elapsedTime < 280 && absX > 55;
  const passedEnough = absX > window.innerWidth * 0.23;

  pager.classList.remove("no-transition");

  if ((fastSwipe || passedEnough) && deltaX < 0 && currentGalleryIndex < currentGalleryImages.length - 1) {
    currentGalleryIndex++;
  } else if ((fastSwipe || passedEnough) && deltaX > 0 && currentGalleryIndex > 0) {
    currentGalleryIndex--;
  }

  goalGalleryTouchDragging = false;
  setGoalGalleryPagerPosition(true);
}

function handleGoalGalleryTouchCancel() {
  goalGalleryTouchTracking = false;
  goalGalleryTouchDragging = false;
  setGoalGalleryPagerPosition(true);
}

function clearEditGoalImageUrls() {
  editGoalImageUrls.forEach(function(url) {
    URL.revokeObjectURL(url);
  });

  editGoalImageUrls = [];
}

function ensureEditGoalImagesSection() {
  if ($("editGoalImagesSection")) return;

  const editForm = $("editGoalForm");
  if (!editForm) return;

  const section = document.createElement("section");
  section.id = "editGoalImagesSection";
  section.className = "edit-goal-images-section";

  section.innerHTML = `
    <div class="edit-goal-images-header">
      <div>
        <h3>תמונות</h3>
      </div>

      <button type="button" class="add-goal-image-button" id="addGoalImageButton">
        +
      </button>
    </div>

    <input type="file" id="editGoalImageInput" accept="image/*" multiple hidden>

    <div class="edit-goal-images-list" id="editGoalImagesList">
      <div class="edit-goal-images-empty">אין עדיין תמונות</div>
    </div>
  `;

  editForm.insertAdjacentElement("afterend", section);

  on("addGoalImageButton", "click", function() {
    const input = $("editGoalImageInput");
    if (input) input.click();
  });

  on("editGoalImageInput", "change", handleEditGoalImageInput);

  const list = $("editGoalImagesList");

  if (list) {
    list.addEventListener("click", async function(event) {
      const deleteButton = event.target.closest("[data-delete-goal-image-id]");
      if (!deleteButton) return;

      const imageId = deleteButton.getAttribute("data-delete-goal-image-id");
      if (!imageId) return;

      await deleteGoalImage(imageId);
      renderEditGoalImages();
    });
  }
}

async function renderEditGoalImages() {
  ensureEditGoalImagesSection();

  const list = $("editGoalImagesList");
  if (!list || !currentGoalId) return;

  clearEditGoalImageUrls();

  let images = [];

  try {
    images = await getGoalImages(currentGoalId);
  } catch (error) {
    images = [];
  }

  if (images.length === 0) {
    list.innerHTML = "";
    return;
  }

  list.innerHTML = images.map(function(image) {
    const imageUrl = createGoalImageUrl(image);
    editGoalImageUrls.push(imageUrl);

    return `
      <article class="edit-goal-image-item">
        <img src="${imageUrl}" alt="תמונה של האתגר">

        <button
          type="button"
          class="delete-goal-image-button"
          data-delete-goal-image-id="${escapeHtml(image.id)}"
        >
          ×
        </button>
      </article>
    `;
  }).join("");
}

async function handleEditGoalImageInput(event) {
  if (!currentGoalId) return;

  const input = event.target;
  const files = Array.from(input.files || []);

  if (files.length === 0) return;

  const addButton = $("addGoalImageButton");

  if (addButton) {
    addButton.disabled = true;
    addButton.textContent = "מוסיף...";
  }

  try {
    for (const file of files) {
      await addGoalImage(currentGoalId, file);
    }

    input.value = "";
    await renderEditGoalImages();
  } catch (error) {
    alert("לא הצלחנו להוסיף את התמונה");
  } finally {
    if (addButton) {
      addButton.disabled = false;
      addButton.textContent = "+";
    }
  }
}

function getDailyProgressPercent() {
  return getDailyProgressPercentForDate(getTodayKey());
}

function updateHomeProgressRing() {
  const ring = $("progressRingFill");
  const percentText = $("progressPercentValue");

  if (!ring || !percentText) return;

  const percent = getDailyProgressPercent();

  const hue = 225 - percent * 0.35;
  const lightness = 38 + percent * 0.42;
  const ringColor = `hsl(${hue}, 100%, ${lightness}%)`;

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percent / 100);

  ring.style.strokeDasharray = String(circumference);
  ring.style.strokeDashoffset = String(offset);
  ring.style.stroke = ringColor;
  ring.style.filter = `
    drop-shadow(0 0 8px ${ringColor})
    drop-shadow(0 0 18px ${ringColor})
  `;

  percentText.textContent = `${percent}%`;
  const badge=$("luDayCompleteStatus");
  if(badge){
    badge.hidden=!isFullSuccessOnDate(getTodayKey())||percent!==100;
    badge.textContent="✓ הושלם";
    badge.classList.toggle("lu-provisional",hasActiveLimit());
    badge.title=hasActiveLimit()?"זמני עד חצות":"";
  }
}

function getDailyProgressPercentForDate(dateKey) {
  const required = getGoalsActiveOnDate(dateKey).filter(goal => isGoalRequiredOnDate(goal,dateKey));
  if (!required.length) return 0;
  const total = required.reduce((sum,goal) => {
    if (isLimitGoal(goal)) return sum + (isGoalSuccessOnDate(goal,dateKey) ? 1 : 0);
    const value = Number((goal.records || {})[dateKey] || 0);
    return sum + Math.max(0,Math.min(1,value/(goal.type==="yesno"?1:Number(goal.target)||1)));
  },0);
  return Math.round(total * 100 / required.length);
}

function getCompletedStreakEndingOnDate(dateKey) {
  if (!isFullSuccessOnDate(dateKey)) {
    return 0;
  }

  let streak = 0;
  let checkedDate = parseDateKey(dateKey);

  while (true) {
    const checkedKey = formatDateKey(checkedDate);

    if (!isFullSuccessOnDate(checkedKey)) {
      break;
    }

    streak++;
    checkedDate = addDays(checkedDate, -1);
  }

  return streak;
}

function isDailyDayDetailOpen() {
  return $("dailyDayOverlay") && $("dailyDayOverlay").classList.contains("open");
}

function closeDailyDayDetail() {
  if ($("dailyDayOverlay")) {
    $("dailyDayOverlay").classList.remove("open");
  }
}

function openDailyDayDetail(dateKey) {
  const modal = $("dailyDayModal");
  const overlay = $("dailyDayOverlay");

  if (!modal || !overlay) return;

  const date = parseDateKey(dateKey);
  const dayText = date.toLocaleDateString("he-IL", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const success = isFullSuccessOnDate(dateKey);
  const awaitingLimit=dateKey===getTodayKey()&&getGoalsActiveOnDate(dateKey).some(g=>isLimitGoal(g)&&isGoalRequiredOnDate(g,dateKey))&&getGoalsActiveOnDate(dateKey).every(g=>isLimitGoal(g)?limitStatus(g,dateKey).state!=="failed":isGoalSuccessOnDate(g,dateKey));

  if(awaitingLimit){
    modal.innerHTML=`<h2>${dayText}</h2><p>היום הושלם · זמני</p><strong>${getCompletedStreakEndingOnDate(dateKey)}</strong><span>רצף ימים</span>`;
  } else if (success) {
    const streak = getCompletedStreakEndingOnDate(dateKey);

    modal.innerHTML = `
      <h2>${dayText}</h2>
      <p>היום הושלם בהצלחה</p>
      <strong>${streak}</strong>
      <span>רצף ימים באותו יום</span>
    `;
  } else {
    const percent = getDailyProgressPercentForDate(dateKey);

    modal.innerHTML = `
      <h2>${dayText}</h2>
      <p>היום לא הושלם</p>
      <strong>${percent}%</strong>
      <span>התקדמות יומית</span>
    `;
  }

  overlay.classList.add("open");
}

function renderDailyCalendar() {
  const calendarGrid = $("dailyCalendarGrid");
  if (!calendarGrid) return;

  const currentAllowedMonth = getCurrentMonthStart();
  const todayKey = getTodayKey();

  dailyCalendarDate.setDate(1);
  dailyCalendarDate.setHours(0, 0, 0, 0);

  if (isAfterMonth(dailyCalendarDate, currentAllowedMonth)) {
    dailyCalendarDate = new Date(currentAllowedMonth);
  }

  const monthName = dailyCalendarDate.toLocaleDateString("he-IL", { month: "long" });
  const yearName = dailyCalendarDate.toLocaleDateString("he-IL", { year: "numeric" });

  if ($("dailyCalendarMonthTitle")) {
    $("dailyCalendarMonthTitle").textContent = `${monthName}  ${yearName}`;
  }

  if ($("dailyNextMonthButton")) {
    $("dailyNextMonthButton").disabled = isSameMonth(dailyCalendarDate, currentAllowedMonth);
  }

  calendarGrid.innerHTML = "";

  const weekDays = ["א", "ב", "ג", "ד", "ה", "ו", "ש"];

  weekDays.forEach(function(day) {
    const dayName = document.createElement("div");
    dayName.className = "calendar-day-name";
    dayName.textContent = day;
    calendarGrid.appendChild(dayName);
  });

  const year = dailyCalendarDate.getFullYear();
  const month = dailyCalendarDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < startOffset; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "calendar-cell empty";
    calendarGrid.appendChild(emptyCell);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateKey = formatDateKey(date);
    const future = isFutureDate(date);
    const success = isFullSuccessOnDate(dateKey);

    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "calendar-cell daily-calendar-day-cell";
    cell.innerHTML = `<span>${day}</span>`;

    if (future) {
      cell.classList.add("future");
      cell.disabled = true;
    } else if (dateKey===todayKey && getGoalsActiveOnDate(dateKey).some(g=>isLimitGoal(g)&&isGoalRequiredOnDate(g,dateKey)) &&
      getGoalsActiveOnDate(dateKey).every(g=>isLimitGoal(g)?limitStatus(g,dateKey).state!=="failed":isGoalSuccessOnDate(g,dateKey))) {
      cell.classList.add("lu-limit-calendar-pending");
      cell.innerHTML += '<strong>⏳</strong>';
    } else if (success) {
      cell.classList.add("success");
      cell.innerHTML += `<strong>✓</strong>`;
    } else {
      cell.classList.add("fail");
      cell.innerHTML += `<strong>✕</strong>`;
    }

    if (dateKey === todayKey) {
      cell.classList.add("today");
    }

    if (!future) {
      cell.addEventListener("click", function() {
        openDailyDayDetail(dateKey);
      });
    }

    calendarGrid.appendChild(cell);
  }
}

function buildLevelDayRequirements() {
  const requirements = [0];

  for (let level = 1; level <= MAX_AVATAR_LEVEL; level++) {
    let requiredDays = 0;

    if (level <= 5) {
      requiredDays = level - 1;
    } else if (level <= 10) {
      requiredDays = 4 + (level - 5) * 2;
    } else {
      const progress = (level - 10) / 90;
      const curvedProgress = Math.pow(progress, 1.35);
      requiredDays = Math.round(14 + (MAX_LEVEL_STREAK_DAYS - 14) * curvedProgress);
    }

    if (level === MAX_AVATAR_LEVEL) {
      requiredDays = MAX_LEVEL_STREAK_DAYS;
    }

    const previousRequiredDays = requirements[level - 1] || 0;
    requiredDays = Math.max(requiredDays, previousRequiredDays + 1);

    if (level === 1) {
      requiredDays = 0;
    }

    requirements[level] = requiredDays;
  }

  requirements[MAX_AVATAR_LEVEL] = MAX_LEVEL_STREAK_DAYS;

  return requirements;
}

const LEVEL_DAY_REQUIREMENTS = buildLevelDayRequirements();

function getLevelForBestStreak(bestStreak) {
  const streak = Math.max(0, Number(bestStreak) || 0);

  let level = 1;

  for (let index = 1; index <= MAX_AVATAR_LEVEL; index++) {
    if (streak >= LEVEL_DAY_REQUIREMENTS[index]) {
      level = index;
    } else {
      break;
    }
  }

  return level;
}

function getUserLevel() {
  return getLevelForBestStreak(getUserBestScore());
}

function getAvatarEmojiByLevel(level) {
  const cleanLevel = clampNumber(level, 1, MAX_AVATAR_LEVEL);
  return AVATAR_LEVEL_EMOJIS[cleanLevel - 1] || AVATAR_LEVEL_EMOJIS[0];
}

function getSelectedAvatarLevel() {
  const userLevel = getUserLevel();
  const savedLevel = Number(localStorage.getItem(SELECTED_AVATAR_LEVEL_KEY) || userLevel);

  if (!Number.isInteger(savedLevel)) {
    return userLevel;
  }

  return clampNumber(savedLevel, 1, userLevel);
}

function saveSelectedAvatarLevel(level) {
  const userLevel = getUserLevel();
  const cleanLevel = clampNumber(level, 1, userLevel);

  localStorage.setItem(SELECTED_AVATAR_LEVEL_KEY, String(cleanLevel));
}

function getUserAvatarEmoji() {
  return getAvatarEmojiByLevel(getSelectedAvatarLevel());
}

function getNextLevelRequiredDays() {
  const currentLevel = getUserLevel();

  if (currentLevel >= MAX_AVATAR_LEVEL) {
    return MAX_LEVEL_STREAK_DAYS;
  }

  return LEVEL_DAY_REQUIREMENTS[currentLevel + 1];
}

function renderProfile() {
  const avatarCircle = $("profileAvatarCircle");
  const levelValue = $("profileLevelValue");
  const namePreview = $("profileNamePreview");
  const nextLevelText = $("profileNextLevelText");
  const progressFill = $("profileLevelProgressFill");
  const coinsValue = $("profileCoinsValue");

  if (!avatarCircle || !levelValue || !namePreview) return;

  const level = getUserLevel();
  const currentStreak = getUserCurrentScore();
  const nextRequiredDays = getNextLevelRequiredDays();

  avatarCircle.textContent = getUserAvatarEmoji();
  levelValue.textContent = String(level);
  namePreview.textContent = getPlayerName() || "משתמש";
  applyNameStyle(namePreview, getSelectedNameStyleId());

  if (coinsValue) {
    coinsValue.textContent = String(getUserCoins());
  }

  if (level >= MAX_AVATAR_LEVEL) {
    if (nextLevelText) {
      nextLevelText.textContent = "הגעת לרמה המקסימלית";
    }

    if (progressFill) {
      progressFill.style.width = "100%";
    }

    return;
  }

  const displayedStreak = Math.min(currentStreak, nextRequiredDays);

  const percent = nextRequiredDays > 0
    ? Math.min(100, (displayedStreak / nextRequiredDays) * 100)
    : 100;

  if (progressFill) {
    progressFill.style.width = `${percent}%`;
  }

  if (nextLevelText) {
    nextLevelText.textContent =
      `${displayedStreak} מתוך ${nextRequiredDays}`;
  }
}


let homeCoinsDisplayedValue = null;
let homeCoinsFlashTimer = null;

function cancelHomeCoinsFlash() {
  if (homeCoinsFlashTimer !== null) {
    clearTimeout(homeCoinsFlashTimer);
    homeCoinsFlashTimer = null;
  }

  const display = $("homeCoinsDisplay");

  if (display) {
    display.classList.remove("home-coins-flash");
  }
}

function updateHomeCoinsDisplay() {
  const display = $("homeCoinsDisplay");
  const valueElement = $("homeCoinsValue");

  if (!display || !valueElement) return;

  const currentCoins = getUserCoins();

  // First load - show the balance without animation.
  if (homeCoinsDisplayedValue === null) {
    homeCoinsDisplayedValue = currentCoins;
    valueElement.textContent = String(currentCoins);
    return;
  }

  // Don't update outside the home screen.
  if (
    currentScreenId !== "homeScreen" ||
    !$("homeScreen").classList.contains("active")
  ) {
    return;
  }

  // No change or an animation is already running.
  if (
    currentCoins === homeCoinsDisplayedValue ||
    homeCoinsFlashTimer !== null
  ) {
    return;
  }

  // Flash twice before changing the displayed number.
  display.classList.add("home-coins-flash");

  homeCoinsFlashTimer = setTimeout(function() {
    homeCoinsFlashTimer = null;
    display.classList.remove("home-coins-flash");

    if (
      currentScreenId !== "homeScreen" ||
      !$("homeScreen").classList.contains("active")
    ) {
      return;
    }

    homeCoinsDisplayedValue = getUserCoins();

    valueElement.textContent = String(homeCoinsDisplayedValue);
  }, 700);
}


function getUserCoins() {
  return Math.max(0, Number(localStorage.getItem(USER_COINS_KEY) || 0));
}

function saveUserCoins(coins) {
  const cleanCoins = Math.max(0, Math.floor(Number(coins) || 0));

  localStorage.setItem(USER_COINS_KEY, String(cleanCoins));

  updateHomeCoinsDisplay();
}

function addUserCoins(amount) {
  const currentCoins = getUserCoins();
  saveUserCoins(currentCoins + amount);
}


function getDailyCoinState() {
  const today = getTodayKey();

  let data;

  try {
    data = JSON.parse(
      localStorage.getItem(DAILY_COIN_DATA_KEY) || "{}"
    );

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      data = {};
    }
  } catch (error) {
    data = {};
  }

  // Freeze today's eligible goals and their targets.
  // If there were no eligible goals, allow the first one to be added.
  if (
    !data[today] ||
    (data[today].goals.length === 0 && data[today].paid === 0)
  ) {
    data[today] = {
      paid: 0,
      goals: goals
        .filter(goal => goalPresentOnDate(goal,today) && isGoalRequiredOnDate(goal,today))
        .map(goal => ({
          id: goal.id,
          type: goal.type,
          target: goalTargetOnDate(goal,today),
          value: Math.max(0,Number((goal.records||{})[today]||0)),
          ...(isLimitGoal(goal) ? {reported:limitReported(goal,today)} : {})
        }))
    };

    localStorage.setItem(
      DAILY_COIN_DATA_KEY,
      JSON.stringify(data)
    );
  }

  for (const goal of goals.filter(g=>isLimitGoal(g)&&goalPresentOnDate(g,today)&&isGoalRequiredOnDate(g,today))) {
    if (!data[today].goals.some(item=>item.id===goal.id)) {
      data[today].goals.push({id:goal.id,type:"limit",target:goalTargetOnDate(goal,today),value:limitAmount(goal,today),reported:limitReported(goal,today)});
    }
  }
  localStorage.setItem(DAILY_COIN_DATA_KEY,JSON.stringify(data));
  return {
    today: today,
    data: data,
    day: data[today]
  };
}


function updateDailyCoins() {
  const state = getDailyCoinState();
  const day = state.day;

  // Update progress, but keep the day's original
  // tasks and targets unchanged.
  day.goals.forEach(function(item) {
    const goal = goals.find(function(g) {
      return g.id === item.id;
    });

    if (goal) {
      item.value = Math.max(
        0,
        Number((goal.records || {})[state.today] || 0)
      );
    }
  });

  let totalProgress = 0;

  day.goals.forEach(function(item) {
    const target = item.type === "yesno"
      ? 1
      : item.target;

    const progress = Math.min(
      1,
      Math.max(0, item.value / target)
    );

    totalProgress += progress;
  });

  const earned = day.goals.length > 0
    ? Math.floor(
        DAILY_COIN_BUDGET * totalProgress / day.goals.length + 1e-9
      )
    : 0;

  const difference = earned - day.paid;

  day.paid = earned;

  localStorage.setItem(
    DAILY_COIN_DATA_KEY,
    JSON.stringify(state.data)
  );

  if (difference !== 0) {
    saveUserCoins(getUserCoins() + difference);
  }

  return difference;
}

function getHomeDividers() {
  try {
    return JSON.parse(localStorage.getItem(HOME_DIVIDERS_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

function saveHomeDividers(dividers) {
  localStorage.setItem(HOME_DIVIDERS_KEY, JSON.stringify(dividers));
}

function getHomeItemKey(type, id) {
  return type + ":" + id;
}

function saveHomeOrder(order) {
  localStorage.setItem(HOME_ORDER_KEY, JSON.stringify(order));
}

function getHomeOrder() {
  const dividers = getHomeDividers().map(function(divider) {
    return { type: "divider", id: divider.id };
  });

  const goalItems = goals.filter(goal=>!goal.archivedAt||goal.archivedAt>getTodayKey()).map(function(goal) {
    return { type: "goal", id: goal.id };
  });

  const availableItems = [...dividers, ...goalItems];

  const availableKeys = new Set(availableItems.map(function(item) {
    return getHomeItemKey(item.type, item.id);
  }));

  let savedOrder = [];

  try {
    const stored = JSON.parse(localStorage.getItem(HOME_ORDER_KEY) || "[]");
    if (Array.isArray(stored)) savedOrder = stored;
  } catch (error) {}

  const usedKeys = new Set();

  const validSavedOrder = savedOrder.filter(function(item) {
    if (!item || !item.type || typeof item.id !== "string") return false;

    const key = getHomeItemKey(item.type, item.id);

    if (!availableKeys.has(key) || usedKeys.has(key)) return false;

    usedKeys.add(key);
    return true;
  }).map(function(item) {
    return { type: item.type, id: item.id };
  });

  const newDividers = dividers.filter(function(item) {
    return !usedKeys.has(getHomeItemKey(item.type, item.id));
  });

  const newGoals = goalItems.filter(function(item) {
    return !usedKeys.has(getHomeItemKey(item.type, item.id));
  });

  const order = [...newDividers, ...validSavedOrder, ...newGoals];

  if (JSON.stringify(order) !== JSON.stringify(savedOrder)) {
    saveHomeOrder(order);
  }

  return order;
}

function createDividerId() {
  return "divider_" + Date.now() + "_" + Math.floor(Math.random() * 100000);
}

function getNextDividerName() {
  const dividers = getHomeDividers();
  const names = dividers.map(function(divider) {
    return divider.name;
  });

  let number = 1;

  while (names.includes("חוצץ " + number)) {
    number++;
  }

  return "חוצץ " + number;
}

function addHomeDivider() {
  const dividers = getHomeDividers();

  dividers.unshift({
    id: createDividerId(),
    name: getNextDividerName(),
    backgroundColor: "#111827",
    textColor: "#ffffff"
  });

  saveHomeDividers(dividers);
  closeDividerEditor();

  if (currentScreenId === "homeScreen") {
    renderHome();
  } else {
    showScreen("homeScreen");
  }
}

function updateHomeDivider(dividerId, changes) {
  const dividers = getHomeDividers();

  const updatedDividers = dividers.map(function(divider) {
    if (divider.id !== dividerId) {
      return divider;
    }

    return {
      ...divider,
      ...changes
    };
  });

  saveHomeDividers(updatedDividers);
}

function deleteHomeDivider(dividerId) {
  const dividers = getHomeDividers().filter(function(divider) {
    return divider.id !== dividerId;
  });

  saveHomeDividers(dividers);
  closeDividerEditor();
  renderHome();
}

function getSelectedNameStyleId() {
  return localStorage.getItem(SELECTED_NAME_STYLE_KEY) || "default";
}

function saveSelectedNameStyleId(styleId) {
  localStorage.setItem(SELECTED_NAME_STYLE_KEY, styleId);
}

function getNameStyleById(styleId) {
  return NAME_STYLES.find(function(style) {
    return style.id === styleId;
  }) || NAME_STYLES[0];
}

function clearNameStyleClasses(element) {
  NAME_STYLES.forEach(function(style) {
    element.classList.remove(style.className);
  });
}

function applyNameStyle(element, styleId) {
  const style = getNameStyleById(styleId);

  clearNameStyleClasses(element);

  element.classList.add("styled-player-name");
  element.classList.add(style.className);
}

function renderAvatarCollection() {
  const grid = $("avatarCollectionGrid");
  if (!grid) return;

  const userLevel = getUserLevel();
  const selectedLevel = getSelectedAvatarLevel();

  grid.innerHTML = "";

  AVATAR_LEVEL_EMOJIS.forEach(function(emoji, index) {
    const level = index + 1;
    const button = document.createElement("button");

    button.type = "button";
    button.className = "avatar-level-item";

    if (level <= userLevel) {
      button.innerHTML = `
        <strong>${emoji}</strong>
        <span>${level}</span>
      `;

      button.addEventListener("click", function() {
        saveSelectedAvatarLevel(level);
        syncPlayer();
        renderProfile();
        renderAvatarCollection();
      });
    } else {
      button.classList.add("locked");
      button.disabled = true;

      button.innerHTML = `
        <strong>?</strong>
        <span>${level}</span>
      `;
    }

    if (level === selectedLevel) {
      button.classList.add("selected");
    }

    grid.appendChild(button);
  });
}

function closeProfileCollection() {
  const overlay = $("profileCollectionOverlay");

  if (overlay) {
    overlay.hidden = true;
  }
}

function showProfileCollection(panelId) {
  let overlay = $("profileCollectionOverlay");

  if (!overlay) {
    const avatarPanel = $("avatarCollectionPanel");
    const namePanel = $("nameStylesPanel");

    if (!avatarPanel || !namePanel) return;

    overlay = document.createElement("div");
    overlay.id = "profileCollectionOverlay";
    overlay.className = "profile-collection-overlay";
    overlay.hidden = true;

    overlay.innerHTML = `
      <div class="profile-collection-dialog"
           role="dialog"
           aria-modal="true"
           id="profileCollectionDialog">

        <div class="profile-collection-toolbar">
          <button type="button"
                  id="profileCollectionClose"
                  aria-label="סגירה">×</button>
        </div>

        <div class="profile-collection-content"
             id="profileCollectionContent"></div>
      </div>
    `;

    document.body.appendChild(overlay);

    const content = $("profileCollectionContent");

    [avatarPanel, namePanel].forEach(function(panel) {
      panel.classList.remove("hidden");
      content.appendChild(panel);
    });

    overlay.addEventListener("click", function(event) {
      if (event.target === overlay) {
        closeProfileCollection();
      }
    });

    $("profileCollectionClose").addEventListener(
      "click",
      closeProfileCollection
    );
  }

  overlay.querySelectorAll(".profile-collection-panel").forEach(function(panel) {
    panel.hidden = panel.id !== panelId;
  });

  const dialog = $("profileCollectionDialog");

  dialog.setAttribute(
    "aria-label",
    panelId === "avatarCollectionPanel" ? "בחירת דמות" : "עיצוב שם"
  );

  $("profileCollectionContent").scrollTop = 0;
  overlay.hidden = false;
}

function openAvatarCollection() {
  showProfileCollection("avatarCollectionPanel");
  renderAvatarCollection();
}

function renderNameStylesCollection() {
  const grid = $("nameStylesGrid");
  if (!grid) return;

  const selectedStyleId = getSelectedNameStyleId();

  grid.innerHTML = "";

  NAME_STYLES.forEach(function(style) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "name-style-item";

    if (style.id === selectedStyleId) {
      button.classList.add("selected");
    }

    button.innerHTML = `
      <span class="name-style-preview ${style.className}">
        ${escapeHtml(getPlayerName() || "משתמש")}
      </span>
      <small>${style.label}</small>
    `;

    button.addEventListener("click", function() {
      saveSelectedNameStyleId(style.id);
      syncPlayer();
      renderProfile();
      renderNameStylesCollection();
    });

    grid.appendChild(button);
  });
}

function openNameStylesCollection() {
  showProfileCollection("nameStylesPanel");
  renderNameStylesCollection();
}

function renderHomeDividers() {
  const goalsGrid = $("goalsGrid");
  if (!goalsGrid) return;

  const dividers = getHomeDividers();

  dividers.forEach(function(divider) {
    const dividerCard = document.createElement("article");

    dividerCard.className = "home-divider-card";
    dividerCard.dataset.dividerId = divider.id;
    dividerCard.dataset.homeItemKey = getHomeItemKey("divider", divider.id);
    dividerCard.style.backgroundColor = divider.backgroundColor || "#111827";
    dividerCard.style.color = divider.textColor || "#ffffff";

    dividerCard.innerHTML = `
      <span class="divider-title">${escapeHtml(divider.name || "חוצץ")}</span>
    `;
    
        let singleTapTimer = null;

        dividerCard.addEventListener("click", function() {
          if (isReorderMode || Date.now() < suppressClickUntil) return;
    
          if (singleTapTimer !== null) {
            clearTimeout(singleTapTimer);
            singleTapTimer = null;
    
            openDividerEditor(divider.id, dividerCard);
            return;
          }
    
          singleTapTimer = setTimeout(function() {
            singleTapTimer = null;
    
            if (isReorderMode || Date.now() < suppressClickUntil) return;
    
            toggleHomeDividerCollapsed(divider.id);
          }, 380);
        });

    setupCardReorderHandlers(dividerCard, {
      id: getHomeItemKey("divider", divider.id)
    });
    
    goalsGrid.appendChild(dividerCard);
  });
}
function toggleHomeDividerCollapsed(dividerId) {
  const divider = getHomeDividers().find(function(item) {
    return item.id === dividerId;
  });

  if (!divider) return;

  updateHomeDivider(dividerId, {
    collapsed: !Boolean(divider.collapsed)
  });

  applyHomeDividerVisibility();
}

function applyHomeDividerVisibility() {
  const grid = $("goalsGrid");
  if (!grid) return;

  const collapsedDividers = new Map(
    getHomeDividers().map(function(divider) {
      return [divider.id, Boolean(divider.collapsed)];
    })
  );

  let hideGoals = false;

  Array.from(grid.children).forEach(function(card) {
    if (card.classList.contains("home-divider-card")) {
      hideGoals = collapsedDividers.get(card.dataset.dividerId) || false;

      card.classList.toggle("is-collapsed", hideGoals);
      card.setAttribute("aria-expanded", String(!hideGoals));

    } else if (card.classList.contains("goal-card")) {
      card.classList.toggle("hidden-by-divider", hideGoals);
    }
  });
}
function closeDividerEditor() {
  const editor = $("dividerEditorPopup");
  const backdrop = $("dividerEditorBackdrop");

  if (editor) editor.remove();
  if (backdrop) backdrop.remove();
}

function updateDividerPreview(dividerId, changes) {
  const dividerCard = document.querySelector(`[data-divider-id="${dividerId}"]`);

  if (!dividerCard) return;

  if (changes.name !== undefined) {
    const title = dividerCard.querySelector(".divider-title");

    if (title) {
      title.textContent = changes.name || "חוצץ";
    }
  }

  if (changes.backgroundColor !== undefined) {
    dividerCard.style.backgroundColor = changes.backgroundColor;
  }

  if (changes.textColor !== undefined) {
    dividerCard.style.color = changes.textColor;
  }
}

function createColorButtons(colors, activeColor, onChooseColor) {
  return colors.map(function(color) {
    const selectedClass = color === activeColor ? " selected" : "";

    return `
      <button
        type="button"
        class="divider-color-dot${selectedClass}"
        data-color="${color}"
        style="background:${color};"
      ></button>
    `;
  }).join("");
}

function positionDividerEditor(editor, anchorElement) {
  const grid = $("goalsGrid");
  const nav = $("bottomTabBar");

  const topLimit = 12;
  const navTop = nav && nav.classList.contains("visible")
    ? nav.getBoundingClientRect().top
    : window.innerHeight;

  const bottomLimit = Math.min(window.innerHeight - 12, navTop - 8);
  const gap = 10;

  const maxHeight = Math.max(160, bottomLimit - topLimit - 60);

  editor.style.maxHeight = maxHeight + "px";
  editor.style.visibility = "hidden";

  const height = editor.offsetHeight;
  const rect = anchorElement.getBoundingClientRect();

  const neededBelow = Math.max(0, rect.bottom + gap + height - bottomLimit);
  const neededAbove = Math.max(0, topLimit + height + gap - rect.top);

  const availableDown = grid
    ? Math.max(0, grid.scrollHeight - grid.clientHeight - grid.scrollTop)
    : 0;

  const availableUp = grid ? grid.scrollTop : 0;

  const scrollDown = Math.min(neededBelow, availableDown);
  const scrollUp = Math.min(neededAbove, availableUp);

  const remainingBelow = neededBelow - scrollDown;
  const remainingAbove = neededAbove - scrollUp;

  const preferBelow =
    remainingBelow < remainingAbove ||
    (remainingBelow === remainingAbove && scrollDown <= scrollUp);

  // גלילה אוטומטית למיקום הקרוב ביותר
  if (grid) {
    grid.scrollTop += preferBelow ? scrollDown : -scrollUp;
  }

  requestAnimationFrame(function() {
    if (!editor.isConnected || !anchorElement.isConnected) return;

    const updatedRect = anchorElement.getBoundingClientRect();

    const spaceBelow = Math.max(0, bottomLimit - updatedRect.bottom - gap);
    const spaceAbove = Math.max(0, updatedRect.top - topLimit - gap);

    const showBelow = preferBelow
      ? spaceBelow >= 140 || spaceBelow >= spaceAbove
      : spaceAbove < 140 && spaceBelow > spaceAbove;

    const availableSpace = showBelow ? spaceBelow : spaceAbove;

    editor.style.maxHeight =
      Math.max(70, Math.min(maxHeight, availableSpace)) + "px";

    const actualHeight = editor.offsetHeight;

    const top = showBelow
      ? updatedRect.bottom + gap
      : updatedRect.top - actualHeight - gap;

    const left = Math.max(
      12,
      Math.min(updatedRect.left, window.innerWidth - editor.offsetWidth - 12)
    );

    editor.style.top = top + "px";
    editor.style.left = left + "px";
    editor.style.visibility = "visible";
  });
}

function dividerHexToHsv(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;

  if (delta > 0) {
    if (max === r) h = 60 * (((g - b) / delta) % 6);
    else if (max === g) h = 60 * ((b - r) / delta + 2);
    else h = 60 * ((r - g) / delta + 4);
  }

  if (h < 0) h += 360;

  return {
    h: h,
    s: max === 0 ? 0 : delta / max * 100,
    v: max * 100
  };
}

function dividerHsvToHex(h, s, v) {
  const c = (v / 100) * (s / 100);
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = v / 100 - c;

  let rgb;

  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];

  return "#" + rgb.map(function(value) {
    return Math.round((value + m) * 255)
      .toString(16)
      .padStart(2, "0");
  }).join("");
}

function openDividerEditor(dividerId, anchorElement) {
  closeDividerEditor();

  const divider = getHomeDividers().find(function(item) {
    return item.id === dividerId;
  });

  if (!divider) return;

  const backgroundColor = /^#[0-9a-f]{6}$/i.test(divider.backgroundColor || "")
    ? divider.backgroundColor : "#111827";

  const textColor = /^#[0-9a-f]{6}$/i.test(divider.textColor || "")
    ? divider.textColor : "#ffffff";

  const backdrop = document.createElement("div");
  backdrop.id = "dividerEditorBackdrop";
  backdrop.className = "divider-editor-backdrop";

  backdrop.addEventListener("click", closeDividerEditor);

  backdrop.addEventListener("touchmove", function(event) {
    event.preventDefault();
  }, { passive: false });

  backdrop.addEventListener("wheel", function(event) {
    event.preventDefault();
  }, { passive: false });

  document.body.appendChild(backdrop);

  const editor = document.createElement("div");
  editor.id = "dividerEditorPopup";
  editor.className = "divider-editor-popup";

  editor.innerHTML = `
    <div class="divider-editor-content">
      <label class="divider-editor-label" for="dividerNameInput">
        שם
      </label>
  
      <input
        class="divider-name-input"
        id="dividerNameInput"
        type="text"
        maxlength="24"
      >
  
      <div class="divider-color-heading" id="dividerBackgroundColorRow">
        <span class="divider-editor-label">צבע רקע</span>
  
        <button
          type="button"
          class="divider-custom-swatch"
          id="dividerBackgroundSwatch"
          style="background:${backgroundColor}"
          aria-label="בחירת צבע רקע"
        ></button>
      </div>
  
      <div class="divider-color-heading" id="dividerTextColorRow">
        <span class="divider-editor-label">צבע כתב</span>
  
        <button
          type="button"
          class="divider-custom-swatch"
          id="dividerTextSwatch"
          style="background:${textColor}"
          aria-label="בחירת צבע כתב"
        ></button>
      </div>
  
      <div class="divider-custom-color-panel" id="dividerCustomColorPanel" hidden>
        <div class="divider-color-field" id="dividerColorField">
          <span class="divider-color-marker" id="dividerColorMarker"></span>
        </div>
  
        <input
          type="range"
          min="0"
          max="360"
          value="0"
          class="divider-hue-slider"
          id="dividerHueSlider"
          aria-label="בחירת גוון"
        >
      </div>
    </div>
  
    <div class="divider-editor-footer">
      <button
        type="button"
        class="divider-delete-button"
        id="deleteDividerButton"
        aria-label="מחיקת חוצץ"
      >
        🗑️
      </button>
    </div>
  `;

  document.body.appendChild(editor);

  const nameInput = $("dividerNameInput");
  nameInput.value = divider.name || "";

  nameInput.addEventListener("input", function() {
    updateHomeDivider(dividerId, {
      name: nameInput.value
    });

    updateDividerPreview(dividerId, {
      name: nameInput.value
    });
  });

  const colorPanel = $("dividerCustomColorPanel");
  const colorField = $("dividerColorField");
  const colorMarker = $("dividerColorMarker");
  const hueSlider = $("dividerHueSlider");
  
  const currentColors = {
    backgroundColor: backgroundColor,
    textColor: textColor
  };
  
  let activeColorProperty = "";
  let currentHsv = { h: 0, s: 100, v: 100 };
  let draggingColorField = false;
  
  function renderCustomPicker() {
    colorField.style.backgroundColor =
      `hsl(${currentHsv.h}, 100%, 50%)`;
  
    colorMarker.style.left = currentHsv.s + "%";
    colorMarker.style.top = (100 - currentHsv.v) + "%";
  
    hueSlider.value = String(Math.round(currentHsv.h));
  }
  
  function applyCustomPickerColor() {
    if (!activeColorProperty) return;
  
    const color = dividerHsvToHex(
      currentHsv.h,
      currentHsv.s,
      currentHsv.v
    );
  
    currentColors[activeColorProperty] = color;
  
    const swatch = activeColorProperty === "backgroundColor"
      ? $("dividerBackgroundSwatch")
      : $("dividerTextSwatch");
  
    swatch.style.backgroundColor = color;
  
    updateHomeDivider(dividerId, {
      [activeColorProperty]: color
    });
  
    updateDividerPreview(dividerId, {
      [activeColorProperty]: color
    });
  }
  
  function toggleCustomPicker(property, rowId) {
    if (activeColorProperty === property && !colorPanel.hidden) {
      colorPanel.hidden = true;
      activeColorProperty = "";
      positionDividerEditor(editor, anchorElement);
      return;
    }
  
    activeColorProperty = property;
    currentHsv = dividerHexToHsv(currentColors[property]);
  
    colorPanel.hidden = false;
  
    $(rowId).insertAdjacentElement("afterend", colorPanel);
  
    renderCustomPicker();
    positionDividerEditor(editor, anchorElement);
  
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        if (!colorPanel.isConnected || colorPanel.hidden) return;
  
        const content = editor.querySelector(".divider-editor-content");
        const panelRect = colorPanel.getBoundingClientRect();
        const contentRect = content.getBoundingClientRect();
  
        if (panelRect.bottom > contentRect.bottom) {
          content.scrollTop += panelRect.bottom - contentRect.bottom + 8;
        }
      });
    });
  }
  
  $("dividerBackgroundSwatch").addEventListener("click", function() {
    toggleCustomPicker("backgroundColor", "dividerBackgroundColorRow");
  });
  
  $("dividerTextSwatch").addEventListener("click", function() {
    toggleCustomPicker("textColor", "dividerTextColorRow");
  });
  
  function chooseColorFromField(event) {
    const rect = colorField.getBoundingClientRect();
  
    currentHsv.s = clampNumber(
      ((event.clientX - rect.left) / rect.width) * 100,
      0,
      100
    );
  
    currentHsv.v = clampNumber(
      100 - ((event.clientY - rect.top) / rect.height) * 100,
      0,
      100
    );
  
    renderCustomPicker();
    applyCustomPickerColor();
  }
  
  colorField.addEventListener("pointerdown", function(event) {
    event.preventDefault();
    draggingColorField = true;
    colorField.setPointerCapture(event.pointerId);
    chooseColorFromField(event);
  });
  
  colorField.addEventListener("pointermove", function(event) {
    if (!draggingColorField) return;
    chooseColorFromField(event);
  });
  
  colorField.addEventListener("pointerup", function() {
    draggingColorField = false;
  });
  
  colorField.addEventListener("pointercancel", function() {
    draggingColorField = false;
  });
  
  hueSlider.addEventListener("input", function() {
    currentHsv.h = Number(hueSlider.value);
    renderCustomPicker();
    applyCustomPickerColor();
  });

  $("deleteDividerButton").addEventListener("click", function() {
    if ($("dividerDeleteConfirmOverlay")) return;

    const confirmation = document.createElement("div");
    confirmation.id = "dividerDeleteConfirmOverlay";
    confirmation.className = "divider-delete-confirm-overlay";

    confirmation.innerHTML = `
      <div
        class="divider-delete-confirm-box"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dividerDeleteQuestion"
      >
        <p id="dividerDeleteQuestion">למחוק את החוצץ?</p>

        <div class="divider-delete-confirm-actions">
          <button type="button" id="dividerDeleteCancel">לא</button>
          <button type="button" id="dividerDeleteApprove">כן</button>
        </div>
      </div>
    `;

    document.body.appendChild(confirmation);

    $("dividerDeleteCancel").addEventListener("click", function() {
      confirmation.remove();
    });

    $("dividerDeleteApprove").addEventListener("click", function() {
      confirmation.remove();
      deleteHomeDivider(dividerId);
    });
  });

  positionDividerEditor(editor, anchorElement);
}

function closeCollectiveChallengeInfo() {
  const overlay = $("collectiveChallengeOverlay");
  if (overlay) overlay.hidden = true;
}

function openCollectiveChallengeInfo(challenge) {
  let overlay = $("collectiveChallengeOverlay");

  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "collectiveChallengeOverlay";
    overlay.className = "collective-challenge-overlay";
    overlay.hidden = true;

    overlay.innerHTML = `
      <section class="collective-challenge-dialog"
               role="dialog"
               aria-modal="true"
               aria-labelledby="collectiveDialogTitle">

        <button type="button"
                class="collective-dialog-close"
                aria-label="סגירה">×</button>

        <span class="collective-dialog-icon"
              id="collectiveDialogIcon"></span>

        <h2 id="collectiveDialogTitle"></h2>

        <p id="collectiveDialogDescription"></p>

        <small>Coming soon · מטבעות בתוך האפליקציה בלבד</small>
      </section>
    `;

    document.body.appendChild(overlay);

    overlay.addEventListener("click", function(event) {
      if (event.target === overlay) {
        closeCollectiveChallengeInfo();
      }
    });

    overlay.querySelector(".collective-dialog-close")
      .addEventListener("click", closeCollectiveChallengeInfo);
  }

  $("collectiveDialogIcon").textContent = challenge.icon;
  $("collectiveDialogTitle").textContent = challenge.title;
  $("collectiveDialogDescription").textContent = challenge.description;

  overlay.hidden = false;
}


function initializeRiskScreen() {
  const daysValue = $("riskDaysValue");
  const minusButton = $("riskMinusButton");
  const plusButton = $("riskPlusButton");
  const startButton = $("riskStartButton");
  const wagerPanel = $("riskWagerPanel");
  const progressPanel = $("riskProgressPanel");

  if (!daysValue || !minusButton || !plusButton ||
      !startButton || !wagerPanel || !progressPanel) return;

  const daysKey = "levelup_risk_selected_days";
  const startedKey = "levelup_risk_started";

  let selectedDays = Number(localStorage.getItem(daysKey));

  if (!Number.isInteger(selectedDays)) {
    selectedDays = 5;
  }

  selectedDays = Math.max(5, Math.min(99, selectedDays));

  let started = localStorage.getItem(startedKey) === "true";

  function renderRisk() {
    daysValue.textContent = String(selectedDays);

    minusButton.disabled = selectedDays <= 5;
    plusButton.disabled = selectedDays >= 99;

    // Temporary demonstration amounts
    $("riskRewardAmount").textContent = String(selectedDays * 10);
    $("riskPenaltyAmount").textContent = String(selectedDays * 5);

    wagerPanel.hidden = started;
    progressPanel.hidden = !started;

    $("riskProgressValue").textContent = `0/${selectedDays}`;
  }

  minusButton.addEventListener("click", function() {
    if (started || selectedDays <= 5) return;

    selectedDays--;
    localStorage.setItem(daysKey, String(selectedDays));
    renderRisk();
  });

  plusButton.addEventListener("click", function() {
    if (started || selectedDays >= 99) return;

    selectedDays++;
    localStorage.setItem(daysKey, String(selectedDays));
    renderRisk();
  });

  startButton.addEventListener("click", function() {
    if (started) return;

    started = true;
    localStorage.setItem(daysKey, String(selectedDays));
    localStorage.setItem(startedKey, "true");

    renderRisk();
  });

  renderRisk();
}


function renderCollectiveChallenges() {
  const grid = $("goalsGrid");
  if (!grid) return;

  const group = document.createElement("div");
  group.id = "collectiveChallengesGroup";
  group.className = "collective-challenges-group";

  group.classList.toggle(
    "is-hidden",
    localStorage.getItem(COLLECTIVE_HIDDEN_KEY) === "true"
  );

  // Clicking the LevelUp title toggles the collective challenges
  const logoButton = $("collectiveToggleTitle");

  if (logoButton) {
    function updateLogoState() {
      const hidden = group.classList.contains("is-hidden");

      logoButton.setAttribute("aria-expanded", String(!hidden));
      logoButton.setAttribute(
        "aria-label",
        hidden ? "הצג אתגרים משותפים" : "הסתר אתגרים משותפים"
      );
    }

    logoButton.onclick = function() {
      const hidden = group.classList.toggle("is-hidden");

      localStorage.setItem(
        COLLECTIVE_HIDDEN_KEY,
        String(hidden)
      );

      updateLogoState();
    };

    updateLogoState();
  }

  COLLECTIVE_CHALLENGES.forEach(function(challenge) {
    const card = document.createElement("button");

    card.type = "button";
    card.className =
      `collective-challenge-card collective-${challenge.id}`;

    card.dataset.collectiveId = challenge.id;

    card.innerHTML = `
      <span class="collective-challenge-copy">
        <strong>${challenge.title}</strong>
      </span>

      <span class="collective-challenge-symbol">
        ${challenge.icon}
      </span>
    `;

    card.addEventListener("click", function() {
      if (isReorderMode || Date.now() < suppressClickUntil) return;
    
      if (challenge.id === "team") {
        showScreen("teamScreen");
      } else if (challenge.id === "survivor") {
        showScreen("survivorScreen");
      } else if (challenge.id === "risk") {
        showScreen("riskScreen");
      }
    });

    group.appendChild(card);
  });

  grid.prepend(group);
}

function limitStatus(goal,dateKey = getTodayKey()) {
  if (!goalPresentOnDate(goal,dateKey)) return {state:"off",label:goal.archivedAt&&goal.archivedAt<=dateKey?"הסתיים":"מתחיל מחר"};
  if (!isGoalRequiredOnDate(goal,dateKey)) return {state:"off",label:"יום מנוחה"};
  if (!isGoalSuccessOnDate(goal,dateKey)) return {state:"failed",label:"נכשל"};
  return {state:"pending",label:"תקין"};
}
function changeLimitCount(id,delta,expectedDay=getTodayKey()) {
  const goal=goals.find(g=>g.id===id);
  if (!goal || !isLimitGoal(goal) || !goalPresentOnDate(goal,getTodayKey()) || !isGoalRequiredToday(goal) || expectedDay!==getTodayKey()) return false;
  setTodayValue(id,Math.max(0,Math.min(99999,getTodayValue(goal)+delta)));
  return true;
}
function renderLimitHomeCard(goal,grid) {
  const today=getTodayKey(),status=limitStatus(goal,today);
  const card=document.createElement("article");
  card.className="goal-card lu-limit-card lu-limit-"+status.state;
  card.dataset.goalId=goal.id;
  card.dataset.homeItemKey=getHomeItemKey("goal",goal.id);
  if(isReorderMode&&draggedGoalId===card.dataset.homeItemKey)card.classList.add("reorder-card","dragging-card");
  const target=goalTargetOnDate(goal,today);
  card.innerHTML='<div class="goal-title"><h2>'+escapeHtml(goal.title)+'</h2><small class="lu-limit-status">'+escapeHtml(status.label)+'</small></div><div class="lu-limit-count"><b>'+getTodayValue(goal)+'</b><small> / '+target+'</small></div><button type="button" class="home-goal-action lu-limit-action" aria-label="הוסף 1" '+(status.state==="off"?"disabled":"")+'>+</button>';
  const open=()=>{if(Date.now()>=suppressClickUntil&&!isReorderMode)openGoal(goal.id);};
  card.querySelector("button").addEventListener("click",e=>{
    e.stopPropagation();if(isReorderMode||Date.now()<suppressClickUntil)return;
    if(changeLimitCount(goal.id,1,today)){renderHome();applyGeneralBackground();}
  });
  card.addEventListener("click",open);
  setupCardReorderHandlers(card,{id:getHomeItemKey("goal",goal.id)});
  grid.append(card);
}
function openLimitGoal(goal,addToHistory=true) {
  currentGoalId=goal.id;
  applyGeneralBackground();
  const today=getTodayKey(),status=limitStatus(goal,today),required=status.state!=="off";
  const value=getTodayValue(goal),target=goalTargetOnDate(goal,today);
  $("goalDetails").innerHTML='<div class="detail-card modern-goal-card lu-limit-detail lu-limit-'+status.state+'"><header class="simple-goal-header"><div class="goal-heading-text"><h1>'+escapeHtml(goal.title)+'</h1><p class="goal-type-label">הימנעות</p>'+(goal.description?'<p class="goal-description">'+formatDescription(goal.description)+'</p>':'')+'</div></header><section class="lu-limit-detail-body"><div class="lu-limit-state"><strong>'+(status.state==="pending"?"✓ ":status.state==="failed"?"✕ ":"")+escapeHtml(status.label)+'</strong></div><div class="lu-live-limit-counter"><strong>'+value+'</strong><span> / '+target+'</span></div>'+(required?'<div class="lu-limit-controls"><button type="button" id="luLimitMinus" aria-label="הפחת 1" '+(value===0?"disabled":"")+'>−</button><button type="button" id="luLimitPlus" aria-label="הוסף 1">+</button></div>':'')+'</section></div><button type="button" class="goal-camera-button" id="openGoalGalleryButton" aria-label="גלריה">📷</button>';
  showScreen("goalScreen",addToHistory);
  on("openGoalGalleryButton","click",()=>openGoalGallery(goal.id));
  for(const [id,delta] of [["luLimitMinus",-1],["luLimitPlus",1]])on(id,"click",()=>{
    changeLimitCount(goal.id,delta,today);openGoal(goal.id,false);
  });
}

function renderHome() {
  const goalsGrid = $("goalsGrid");
  if (!goalsGrid) return;

  goalsGrid.innerHTML = "";
  renderHomeDividers();
  goalsGrid.classList.remove("reorder-mode");

  goals.forEach(function(goal) {
    if (goal.archivedAt && goal.archivedAt <= getTodayKey()) return;
    if (isLimitGoal(goal)) {
      renderLimitHomeCard(goal,goalsGrid);
      return;
    }
    const value = getTodayValue(goal);
    const todayProgress = getTodayProgress(goal);
    const requiredToday = isGoalRequiredToday(goal);
    const card = document.createElement("article");
    card.className = "goal-card";
    card.dataset.goalId = goal.id;
    card.dataset.homeItemKey = getHomeItemKey("goal", goal.id);
    
    if (!requiredToday) {
      card.classList.add("home-goal-not-required");
    }
    
    if (isReorderMode && draggedGoalId === getHomeItemKey("goal", goal.id)) {
      card.classList.add("reorder-card");
      card.classList.add("dragging-card");
    }

    if (goal.type === "yesno" && value >= 1) {
      card.classList.add("home-goal-complete");
    }

    if (goal.type === "counter") {
      card.classList.add("home-counter-card");
      card.style.setProperty("--water-level", `${todayProgress}%`);

      if (todayProgress >= 100) {
        card.classList.add("home-counter-complete");
        card.classList.add("home-goal-complete");
      }
    }

    const counterReachedTarget = goal.type === "counter" && requiredToday && value >= goal.target;

    const actionSymbol = goal.type === "yesno" || counterReachedTarget ? "✓" : "+";
    const actionClass = goal.type === "yesno" || counterReachedTarget ? "home-goal-check" : "home-goal-plus";
    
    const waterHtml = goal.type === "counter" ? `<div class="home-water-fill"></div>` : "";

    card.innerHTML = `
      ${waterHtml}

      <div class="goal-title">
        <h2>${escapeHtml(goal.title)}</h2>
      </div>

      <button type="button" class="home-goal-action ${actionClass}">
        ${actionSymbol}
      </button>
    `;

    const actionButton = card.querySelector(".home-goal-action");
    
    if (!requiredToday) {
      actionButton.disabled = true;
    }
    
    actionButton.addEventListener("click", function(event) {
      event.stopPropagation();

      if (Date.now() < suppressClickUntil) return;
      if (isReorderMode) return;
      if (!requiredToday) return;
      
      if (goal.type === "yesno") {
        setTodayValue(goal.id, value >= 1 ? 0 : 1);
      } else {
        if (value >= goal.target) {
          setTodayValue(goal.id, Math.max(0, value - 1));
        } else {
          const newValue = Math.min(goal.target, value + 1);

          if (newValue > value) {
            launchCounterPlusEffect(actionButton, newValue);
          }

          setTodayValue(goal.id, newValue);
        }
      }

      renderHome();
      applyGeneralBackground();
    });

    card.addEventListener("click", function() {
      if (Date.now() < suppressClickUntil) return;
      if (isReorderMode) return;

      openGoal(goal.id);
    });

    setupCardReorderHandlers(card, {
      id: getHomeItemKey("goal", goal.id)
    });

    goalsGrid.appendChild(card);
  });

  reorderHomeDomToMatchGoals();
  renderCollectiveChallenges();
  updateHomeProgressRing();
}

function openGoal(goalId, addToHistory = true) {
  const goal = goals.find(function(item) {
    return item.id === goalId;
  });

  if (!goal || !$("goalDetails")) return;
  if (isLimitGoal(goal)) {openLimitGoal(goal,addToHistory);return;}

  currentGoalId = goalId;

  const value = getTodayValue(goal);
  const progress = getTodayProgress(goal);
  const requiredToday = isGoalRequiredToday(goal);

  const descriptionText = goal.description
    ? `<p class="goal-description">${formatDescription(goal.description)}</p>`
    : "";

  if (requiredToday) {
    applyBackground(progress);
  } else {
    applyNotRequiredBackground();
  }

  let actionHtml = "";

  if (!requiredToday) {
    if (goal.type === "yesno") {
      actionHtml = `
        <section class="yesno-action-area">
          <div class="yesno-bottom-bar">
            <button class="yesno-bottom-check yesno-disabled-button" disabled>✓</button>
          </div>
        </section>
      `;
    } else {
      actionHtml = `
        <section class="counter-action-area">
          <button class="big-add-button disabled-goal-button" disabled>+</button>
          <button class="small-minus-button disabled-goal-button" disabled>−</button>
        </section>
      `;
    }
  } else if (goal.type === "yesno") {
    actionHtml = `
      <section class="yesno-action-area">
        <div class="yesno-bottom-bar">
          <button class="yesno-bottom-check" id="toggleYesNoButton">✓</button>
        </div>
      </section>
    `;
  } else if (value >= goal.target) {
    actionHtml = `
      <section class="yesno-action-area">
        <div class="yesno-bottom-bar">
          <button class="yesno-bottom-check" id="counterCompleteUndoButton">✓</button>
        </div>
      </section>
    `;
  } else {
    actionHtml = `
      <section class="counter-action-area">
        <button class="big-add-button" id="increaseButton">+</button>
        <button class="small-minus-button" id="decreaseButton">−</button>
      </section>
    `;
  }

  $("goalDetails").innerHTML = `
  <div class="detail-card modern-goal-card goal-detail-${goal.type} ${goal.type === "counter" && value >= goal.target ? "goal-detail-counter-completed" : ""} ${requiredToday ? "" : "detail-not-required-today"}">
    <header class="simple-goal-header">
      <div class="goal-heading-text">
        <h1>${escapeHtml(goal.title)}</h1>
        <p class="goal-type-label">${getGoalTypeName(goal.type)}</p>
        ${descriptionText}
      </div>

      ${goal.type === "counter" ? `<strong class="goal-counter-score">${value}/${goal.target}</strong>` : ""}
    </header>

    ${actionHtml}
  </div>

  <button type="button" class="goal-camera-button" id="openGoalGalleryButton" aria-label="גלריה">
    📷
  </button>
`;

  showScreen("goalScreen", addToHistory);

  on("openGoalGalleryButton", "click", function() {
    openGoalGallery(goal.id);
  });
  
  if (!requiredToday) return;

  if (goal.type === "yesno") {
    on("toggleYesNoButton", "click", function() {
      setTodayValue(goal.id, value >= 1 ? 0 : 1);
      openGoal(goal.id, false);
    });
  } else {
    on("counterCompleteUndoButton", "click", function() {
      setTodayValue(goal.id, Math.max(0, value - 1));
      openGoal(goal.id, false);
    });
    
      on("increaseButton", "click", function() {
      const increaseButton = $("increaseButton");
      const newValue = Math.min(goal.target, value + 1);

      if (newValue > value) {
        launchCounterPlusEffect(increaseButton, newValue);
      }

      setTodayValue(goal.id, newValue);
      openGoal(goal.id, false);

      window.requestAnimationFrame(popCounterScore);
    });

    on("decreaseButton", "click", function() {
      setTodayValue(goal.id, Math.max(0, value - 1));
      openGoal(goal.id, false);
    });
  }
}

function openGoalSettings(goalId, addToHistory = true) {
  const goal = goals.find(function(item) {
    return item.id === goalId;
  });

  if (!goal) return;

  currentGoalId = goalId;
  applyBackground(getTodayProgress(goal));

  if ($("editGoalNameInput")) $("editGoalNameInput").value = goal.title;
  if ($("editGoalDescriptionInput")) $("editGoalDescriptionInput").value = goal.description || "";

  setEditGoalType(goal.type, getGoalTypeName(goal.type), false);

  if ($("editGoalTargetInput")) {
    $("editGoalTargetInput").value = goal.type === "counter" || isLimitGoal(goal) ? goal.target : "";
  }
  setSelectedDaysInPicker("editGoalSchedulePicker", goal.activeDays);
  if ($("editGoalTypeOptions")) $("editGoalTypeOptions").querySelectorAll("button").forEach(button => {
    button.disabled = isLimitGoal(goal) ? button.dataset.value!=="limit" : button.dataset.value==="limit";
  });
  showScreen("goalSettingsScreen", addToHistory);
  renderEditGoalImages();
}

function openGoalInfo(goalId, addToHistory = true) {
  const goal = goals.find(function(item) {
    return item.id === goalId;
  });

  if (!goal) return;

  currentGoalId = goalId;
  calendarDate = getCurrentMonthStart();

  applyBackground(getTodayProgress(goal));
  renderGoalInfo();

  showScreen("goalInfoScreen", addToHistory);
}

function renderGoalInfo() {
  const goal = getCurrentGoal();
  if (!goal || !$("goalCalendarGrid")) return;

  const firstAllowedMonth = getGoalFirstMonthStart(goal);
  const currentAllowedMonth = getCurrentMonthStart();
  const todayKey = getTodayKey();

  if (isBeforeMonth(calendarDate, firstAllowedMonth)) {
    calendarDate = new Date(firstAllowedMonth);
  }

  if (isAfterMonth(calendarDate, currentAllowedMonth)) {
    calendarDate = new Date(currentAllowedMonth);
  }

  if ($("goalInfoTitle")) {
    $("goalInfoTitle").textContent = goal.title;
  }

  renderGoalInfoStreaks(goal);

  const monthName = calendarDate.toLocaleDateString("he-IL", { month: "long" });
  const yearName = calendarDate.toLocaleDateString("he-IL", { year: "numeric" });

  if ($("calendarMonthTitle")) {
    $("calendarMonthTitle").textContent = `${monthName}  ${yearName}`;
  }

  if ($("prevMonthButton")) {
    $("prevMonthButton").disabled = isSameMonth(calendarDate, firstAllowedMonth);
  }

  if ($("nextMonthButton")) {
    $("nextMonthButton").disabled = isSameMonth(calendarDate, currentAllowedMonth);
  }

  const grid = $("goalCalendarGrid");
  grid.innerHTML = "";

  const weekDays = ["א", "ב", "ג", "ד", "ה", "ו", "ש"];

  weekDays.forEach(function(day) {
    const dayName = document.createElement("div");
    dayName.className = "calendar-day-name";
    dayName.textContent = day;
    grid.appendChild(dayName);
  });

  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < startOffset; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "calendar-cell empty";
    grid.appendChild(emptyCell);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateKey = formatDateKey(date);
    const future = isFutureDate(date);
    const success = isGoalSuccessOnDate(goal, dateKey);
    const requiredOnDate = isGoalRequiredOnDate(goal, dateKey);

    const cell = document.createElement("div");
    cell.className = "calendar-cell";
    if (!future && !requiredOnDate) {
      cell.classList.add("not-required-day");
    }
    cell.innerHTML = `<span>${day}</span>`;

    if (future || !goalPresentOnDate(goal,dateKey)) {
      cell.classList.add("future");
    } else if (isLimitGoal(goal) && dateKey===todayKey && requiredOnDate && limitStatus(goal,dateKey).state!=="failed") {
      cell.classList.add("lu-limit-calendar-pending");
      cell.innerHTML += '<strong>⏳</strong>';
    } else if (success) {
      cell.classList.add("success");
      cell.innerHTML += `<strong>✓</strong>`;
    } else {
      cell.classList.add("fail");
      cell.innerHTML += `<strong>✕</strong>`;
    }

    if (dateKey === todayKey) {
      cell.classList.add("today");
    }

    if (!future && goalPresentOnDate(goal,dateKey) && (goal.type === "counter"||isLimitGoal(goal))) {
      cell.addEventListener("click", function() {
        openDayDetail(dateKey);
      });
    }

    grid.appendChild(cell);
  }
}

function setTodayValue(goalId, newValue) {
  const today = getTodayKey();

  goals = goals.map(function(goal) {
    if (goal.id !== goalId) return goal;

    return {
      ...goal,
      records: {
        ...goal.records,
        [today]: newValue
      }
    };
  });

  saveGoals(goals);
  updateDailyCoins();
  syncPlayer();
  updateAppBadge();
  updateHomeProgressRing();
}

const originalSetTodayValue = setTodayValue;

setTodayValue = function(goalId, value) {
  const todayKey = getTodayKey();
  const wasDayCompleteBefore = isFullSuccessOnDate(todayKey);

  const goal = goals.find(function(item) {
    return item.id === goalId;
  });

  const oldValue = goal ? getTodayValue(goal) : 0;

  originalSetTodayValue(goalId, value);

  const isDayCompleteNow = isFullSuccessOnDate(todayKey);
  const sourceElement = getRecentChallengeActionElement();

  const shouldPlaySingleChallengeEffect =
    sourceElement && shouldPlayChallengeCompleteEffect(goal, oldValue, value);

  if (shouldPlaySingleChallengeEffect) {
    launchChallengeCompleteEffect(sourceElement);
  }

  if (!wasDayCompleteBefore && isDayCompleteNow) {
    scheduleDayCompleteAnimation(shouldPlaySingleChallengeEffect ? 750 : 350);
  }
};

async function syncPlayer() {
  const name = getPlayerName();
  if (!name) return;

  const playerData = {
    device_id: getDeviceId(),
    name: name,
    current_score: getUserCurrentScore(),
    best_score: getUserBestScore(),
    selected_avatar_level: getSelectedAvatarLevel(),
    name_style_id: getSelectedNameStyleId(),
    coins: getUserCoins(),
    updated_at: new Date().toISOString()
  };

  try {
    await fetch(`${SUPABASE_URL}/levelup_players?on_conflict=device_id`, {
      method: "POST",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify(playerData)
    });
  } catch (error) {
    console.log("שגיאה בסנכרון שחקן:", error);
  }
}

async function fetchPlayers() {
  try {
    const response = await fetch(`${SUPABASE_URL}/levelup_players?select=name,current_score,best_score,selected_avatar_level,name_style_id,updated_at`, {
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`
      }
    });

    if (!response.ok) throw new Error("Supabase fetch failed");

    return await response.json();
  } catch (error) {
    console.log("שגיאה בקריאת דירוג:", error);

    return [
      {
        name: getPlayerName() || "אתה",
        current_score: getUserCurrentScore(),
        best_score: getUserBestScore(),
        selected_avatar_level: getSelectedAvatarLevel(),
        name_style_id: getSelectedNameStyleId()
      }
    ];
  }
}
async function fetchAdminPassword() {
  try {
    const response = await fetch(`${SUPABASE_URL}/levelup_admin_settings?id=eq.1&select=admin_password`, {
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`
      }
    });

    if (!response.ok) throw new Error("Admin password fetch failed");

    const rows = await response.json();
    return rows[0] && rows[0].admin_password ? String(rows[0].admin_password) : "1234";
  } catch (error) {
    console.log("שגיאה בקריאת סיסמת מנהל:", error);
    return "1234";
  }
}

async function updateAdminPassword(newPassword) {
  const response = await fetch(`${SUPABASE_URL}/levelup_admin_settings?id=eq.1`, {
    method: "PATCH",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify({
      admin_password: newPassword,
      updated_at: new Date().toISOString()
    })
  });

  if (!response.ok) {
    throw new Error("Admin password update failed");
  }
}

async function fetchAdminPlayers() {
  const response = await fetch(`${SUPABASE_URL}/levelup_players?select=device_id,name,current_score,best_score,updated_at&order=updated_at.desc`, {
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`
    }
  });

  if (!response.ok) {
    throw new Error("Admin players fetch failed");
  }

  return await response.json();
}

async function updateAdminPlayerName(deviceId, newName) {
  const response = await fetch(`${SUPABASE_URL}/levelup_players?device_id=eq.${encodeURIComponent(deviceId)}`, {
    method: "PATCH",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify({
      name: newName,
      updated_at: new Date().toISOString()
    })
  });

  if (!response.ok) {
    throw new Error("Player rename failed");
  }

  try {
    await fetch(`${SUPABASE_URL}/levelup_push_subscriptions?device_id=eq.${encodeURIComponent(deviceId)}`, {
      method: "PATCH",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({
        player_name: newName,
        updated_at: new Date().toISOString()
      })
    });
  } catch (error) {
    console.log("שם עודכן בדירוג, אבל לא בטבלת Push:", error);
  }

  if (deviceId === getDeviceId()) {
    savePlayerName(newName);
  }
}

async function deleteAdminPlayer(deviceId) {
  const response = await fetch(`${SUPABASE_URL}/levelup_players?device_id=eq.${encodeURIComponent(deviceId)}`, {
    method: "DELETE",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Prefer": "return=minimal"
    }
  });

  if (!response.ok) {
    throw new Error("Player delete failed");
  }
}

function setAdminPanelState(unlocked) {
  const loginBox = $("adminLoginBox");
  const adminPanel = $("adminPanel");

  if (loginBox) {
    loginBox.style.display = unlocked ? "none" : "block";
  }

  if (adminPanel) {
    adminPanel.style.display = unlocked ? "block" : "none";
  }
}

function prepareAdminScreen() {
  const passwordInput = $("adminPasswordInput");
  const newPasswordInput = $("newAdminPasswordInput");

  if (passwordInput) passwordInput.value = "";
  if (newPasswordInput) newPasswordInput.value = "";

  setAdminPanelState(isAdminUnlocked);

  if (isAdminUnlocked) {
    renderAdminUsers();
    window.levelupRenderReminderAdmin?.();
  }
}

async function handleAdminLogin(event) {
  event.preventDefault();

  const passwordInput = $("adminPasswordInput");
  if (!passwordInput) return;

  const enteredPassword = passwordInput.value.trim();

  if (!enteredPassword) {
    flashElement(passwordInput);
    return;
  }

  const savedPassword = await fetchAdminPassword();

  if (enteredPassword !== savedPassword) {
    flashElement(passwordInput);
    alert("סיסמה שגויה");
    return;
  }

  isAdminUnlocked = true;
  adminSessionPassword = enteredPassword;
  prepareAdminScreen();
}

async function saveNewAdminPassword(event) {
  event.preventDefault();

  const passwordInput = $("newAdminPasswordInput");
  if (!passwordInput) return;

  const newPassword = passwordInput.value.trim();

  if (!newPassword) {
    flashElement(passwordInput);
    return;
  }

  try {
    await updateAdminPassword(newPassword);
    adminSessionPassword = newPassword;
    passwordInput.value = "";
    alert("הסיסמה עודכנה");
  } catch (error) {
    console.log("שגיאה בעדכון סיסמת מנהל:", error);
    alert("לא הצלחנו לעדכן סיסמה");
  }
}

async function renderAdminUsers() {
  const list = $("adminUsersList");
  if (!list) return;

  list.innerHTML = `<p class="admin-empty-text">טוען משתמשים...</p>`;

  try {
    const players = await fetchAdminPlayers();

    if (!players.length) {
      list.innerHTML = `<p class="admin-empty-text">אין משתמשים להצגה</p>`;
      return;
    }

    list.innerHTML = "";

    players.forEach(function(player) {
      const row = document.createElement("article");
      row.className = "admin-user-row";

      const isThisDevice = player.device_id === getDeviceId();

      row.innerHTML = `
        <div class="admin-user-info">
          <strong>${escapeHtml(player.name)}${isThisDevice ? " · המכשיר הזה" : ""}</strong>
          <span>נוכחי: ${Number(player.current_score || 0)} · שיא: ${Number(player.best_score || 0)}</span>
        </div>

        <div class="admin-user-actions">
          <button type="button" class="admin-rename-button">שם</button>
          <button type="button" class="admin-delete-button">מחק</button>
        </div>
      `;

      row.querySelector(".admin-rename-button").addEventListener("click", function() {
        renameAdminPlayer(player.device_id, player.name);
      });

      row.querySelector(".admin-delete-button").addEventListener("click", function() {
        deleteAdminPlayerFromList(player.device_id, player.name);
      });

      list.appendChild(row);
    });
  } catch (error) {
    console.log("שגיאה בטעינת משתמשים לניהול:", error);
    list.innerHTML = `<p class="admin-empty-text">לא הצלחנו לטעון משתמשים</p>`;
  }
}

async function renameAdminPlayer(deviceId, currentName) {
  const newName = prompt("שם חדש:", currentName || "");

  if (newName === null) return;

  const cleanName = newName.trim();

  if (!cleanName) {
    alert("שם לא יכול להיות ריק");
    return;
  }

  try {
    await updateAdminPlayerName(deviceId, cleanName);
    await renderAdminUsers();
    syncPlayer();

    if (currentScreenId === "rankingScreen") {
      renderRanking();
    }
  } catch (error) {
    console.log("שגיאה בשינוי שם משתמש:", error);
    alert("לא הצלחנו לשנות שם");
  }
}

async function deleteAdminPlayerFromList(deviceId, playerName) {
  const approved = confirm(`למחוק את ${playerName}?`);

  if (!approved) return;

  try {
    await deleteAdminPlayer(deviceId);
    await renderAdminUsers();
    syncPlayer();
  } catch (error) {
    console.log("שגיאה במחיקת משתמש:", error);
    alert("לא הצלחנו למחוק משתמש");
  }
}

function getRankingNameHtml(player) {
  const cleanName = escapeHtml(player.name || "משתמש");

  const avatarLevel = Number(player.selected_avatar_level || 1);
  const avatar = getAvatarEmojiByLevel(avatarLevel);

  const playerLevel = getLevelForBestStreak(
    Number(player.best_score || 0)
  );

  const styleId = player.name_style_id || "default";
  const nameStyleClass = getNameStyleById(styleId).className;

  return `
    <div class="ranking-name ranking-name-with-avatar">
      <div class="ranking-avatar-stack">
        <span class="ranking-avatar">${avatar}</span>
        <span class="ranking-avatar-level">Lv ${playerLevel}</span>
      </div>

      <span class="styled-player-name ${nameStyleClass}">
        ${cleanName}
      </span>
    </div>
  `;
}

async function renderRanking() {
  if (!$("rankingList")) return;

  const renderId = ++rankingRenderId;
  const rankingList = $("rankingList");

  rankingList.innerHTML = "";

  await syncPlayer();

  if (renderId !== rankingRenderId) return;

  let players = await fetchPlayers();

  if (renderId !== rankingRenderId) return;

  rankingList.innerHTML = "";

  players.sort(function(a, b) {
    if (rankingSortMode === "best") {
      return Number(b.best_score) - Number(a.best_score);
    }

    return Number(b.current_score) - Number(a.current_score);
  });

  players.forEach(function(player, index) {
    const row = document.createElement("article");
    row.className = `ranking-row rank-${index + 1}`;

    const activeValue = rankingSortMode === "current"
      ? Number(player.current_score)
      : Number(player.best_score);

    row.innerHTML = `
      ${getRankingNameHtml(player)}

      <div class="ranking-scores">
        <div class="score-box active-score single-score">
          <strong>${activeValue}</strong>
        </div>
      </div>
    `;

    rankingList.appendChild(row);
  });

  if ($("toggleRankingSortButton")) {
    $("toggleRankingSortButton").textContent = rankingSortMode === "current" ? "נוכחי" : "שיא";
  }
}

function setGoalType(type, label) {
  if (!$("goalTypeInput") || !$("goalTypeButton") || !$("goalTargetWrapper") || !$("goalTargetInput")) return;

  $("goalTypeInput").value = type;
  $("goalTypeButton").textContent = label;

  if ($("goalTypePicker")) {
    $("goalTypePicker").classList.remove("open");
  }

  if (type === "counter" || type === "limit") {
    $("goalTargetWrapper").classList.remove("hidden");
    $("goalTargetInput").required = true;
    $("goalTargetInput").min = type==="limit"?"0":"2";
    $("goalTargetInput").max = type==="limit"?"9999":"999";
    $("goalTargetWrapper").querySelector("label span").textContent=type==="limit"?"מקסימום יומי":"יעד";
    $("goalTargetInput").value = "";
  } else {
    $("goalTargetWrapper").classList.add("hidden");
    $("goalTargetInput").required = false;
    $("goalTargetInput").value = "";
  }
}

function setEditGoalType(type, label, clearFields = true) {
  if (!$("editGoalTypeInput") || !$("editGoalTypeButton") || !$("editGoalTargetWrapper") || !$("editGoalTargetInput")) return;

  $("editGoalTypeInput").value = type;
  $("editGoalTypeButton").textContent = label;

  if ($("editGoalTypePicker")) {
    $("editGoalTypePicker").classList.remove("open");
  }

  if (type === "counter" || type === "limit") {
    $("editGoalTargetWrapper").classList.remove("hidden");
    $("editGoalTargetInput").required = true;
    $("editGoalTargetInput").min=type==="limit"?"0":"2";
    $("editGoalTargetInput").max=type==="limit"?"9999":"999";
    $("editGoalTargetWrapper").querySelector("label span").textContent=type==="limit"?"מקסימום יומי (חל ממחר)":"יעד";

    if (clearFields) {
      $("editGoalTargetInput").value = "";
    }
  } else {
    $("editGoalTargetWrapper").classList.add("hidden");
    $("editGoalTargetInput").required = false;
    $("editGoalTargetInput").value = "";
  }
}

function resetAddGoalForm() {
  if ($("addGoalForm")) $("addGoalForm").reset();
  if ($("goalTypeInput")) $("goalTypeInput").value = "";
  if ($("goalTypeButton")) $("goalTypeButton").textContent = "";
  if ($("goalTypePicker")) $("goalTypePicker").classList.remove("open");
  if ($("goalTargetWrapper")) $("goalTargetWrapper").classList.add("hidden");
  if ($("goalTargetInput")) $("goalTargetInput").required = false;
  if ($("goalDescriptionInput")) $("goalDescriptionInput").value = "";
  setSelectedDaysInPicker("goalSchedulePicker", DEFAULT_ACTIVE_DAYS);
}

function initializeGoalTypePickers() {
  const goalTypePicker = $("goalTypePicker");
  const goalTypeButton = $("goalTypeButton");
  const goalTypeOptions = $("goalTypeOptions");

  const editGoalTypePicker = $("editGoalTypePicker");
  const editGoalTypeButton = $("editGoalTypeButton");
  const editGoalTypeOptions = $("editGoalTypeOptions");

  if (goalTypeButton && goalTypePicker) {
    goalTypeButton.addEventListener("click", function(event) {
      event.stopPropagation();

      if (editGoalTypePicker) {
        editGoalTypePicker.classList.remove("open");
      }

      goalTypePicker.classList.toggle("open");
    });
  }

  if (goalTypeOptions) {
    goalTypeOptions.querySelectorAll("button").forEach(function(optionButton) {
      optionButton.addEventListener("click", function(event) {
        event.stopPropagation();
        setGoalType(optionButton.dataset.value, optionButton.textContent.trim());
      });
    });
  }

  if (editGoalTypeButton && editGoalTypePicker) {
    editGoalTypeButton.addEventListener("click", function(event) {
      event.stopPropagation();

      if (goalTypePicker) {
        goalTypePicker.classList.remove("open");
      }

      editGoalTypePicker.classList.toggle("open");
    });
  }

  if (editGoalTypeOptions) {
    editGoalTypeOptions.querySelectorAll("button").forEach(function(optionButton) {
      optionButton.addEventListener("click", function(event) {
        event.stopPropagation();
        setEditGoalType(optionButton.dataset.value, optionButton.textContent.trim(), true);
      });
    });
  }

  document.addEventListener("click", function() {
    if (goalTypePicker) goalTypePicker.classList.remove("open");
    if (editGoalTypePicker) editGoalTypePicker.classList.remove("open");
  });
}

function getSelectedDaysFromPicker(pickerId) {
  const picker = $(pickerId);
  if (!picker) return [...DEFAULT_ACTIVE_DAYS];

  const selectedDays = Array.from(picker.querySelectorAll("button.active")).map(function(button) {
    return Number(button.dataset.day);
  });

  return normalizeActiveDays(selectedDays);
}

function setSelectedDaysInPicker(pickerId, activeDays) {
  const picker = $(pickerId);
  if (!picker) return;

  const cleanDays = normalizeActiveDays(activeDays);

  picker.querySelectorAll("button").forEach(function(button) {
    const day = Number(button.dataset.day);

    if (cleanDays.includes(day)) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });
}

function initializeSchedulePickers() {
  ["goalSchedulePicker", "editGoalSchedulePicker"].forEach(function(pickerId) {
    const picker = $(pickerId);
    if (!picker) return;

    picker.querySelectorAll("button").forEach(function(button) {
      button.addEventListener("click", function() {
        const activeButtons = picker.querySelectorAll("button.active");

        if (button.classList.contains("active") && activeButtons.length <= 1) {
          flashElement(button);
          return;
        }

        button.classList.toggle("active");
      });
    });
  });
}

function addGoal(event) {
  event.preventDefault();

  const titleInput = $("goalNameInput");
  const descriptionInput = $("goalDescriptionInput");
  const typeInput = $("goalTypeInput");
  const typeButton = $("goalTypeButton");
  const targetInput = $("goalTargetInput");

  if (!titleInput || !descriptionInput || !typeInput || !targetInput) return;

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const type = typeInput.value;

  let hasError = false;

  if (!title) {
    flashElement(titleInput);
    hasError = true;
  }

  if (!type) {
    flashElement(typeButton);
    hasError = true;
  }

  if ((type === "counter" || type === "limit") && !targetInput.value.trim()) {
    flashElement(targetInput);
    hasError = true;
  }

  if (hasError) return;

  let target = 1;

  if (type === "counter" || type === "limit") {
    target = Number(targetInput.value);
    const min=type==="limit"?0:2,max=type==="limit"?9999:999;
    if (!Number.isInteger(target) || target < min || target > max) {
      alert("הזן מספר שלם בין "+min+" ל־"+max);
      return;
    }
  }

  const newGoal = {
    id: `goal-${Date.now()}`,
    title: title,
    type: type,
    target: target,
    description: description,
    importance: 3,
    createdAt: getTodayKey(),
    activeDays: getSelectedDaysFromPicker("goalSchedulePicker"),
    records: {}
  };
  if(type==="limit") newGoal.limitRules=[{from:newGoal.createdAt,target,activeDays:newGoal.activeDays}];

  getDailyCoinState();
  goals.push(newGoal);
  saveGoals(goals);
  updateDailyCoins();
  syncPlayer();
  applyGeneralBackground();

  resetAddGoalForm();
  showScreen("homeScreen");
}

function saveName(event) {
  event.preventDefault();

  const nameInput = $("playerNameInput");
  if (!nameInput) return;

  const name = nameInput.value.trim();

  if (!name) {
    flashElement(nameInput);
    return;
  }

  savePlayerName(name);
  syncPlayer();
  showScreen("homeScreen");
}

async function saveRenamedPlayerName(event) {
  event.preventDefault();

  const nameInput = $("renameNameInput");
  if (!nameInput) return;

  const name = nameInput.value.trim();

  if (!name) {
    flashElement(nameInput);
    return;
  }

  savePlayerName(name);

  await syncPlayer();
  await syncPushPlayerName();

  showScreen("homeScreen");
}

function editGoal(event) {
  event.preventDefault();

  if (!currentGoalId) return;

  const currentGoal = getCurrentGoal();
  if (!currentGoal) return;

  const titleInput = $("editGoalNameInput");
  const descriptionInput = $("editGoalDescriptionInput");
  const typeInput = $("editGoalTypeInput");
  const typeButton = $("editGoalTypeButton");
  const targetInput = $("editGoalTargetInput");

  if (!titleInput || !descriptionInput || !typeInput || !targetInput) return;

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const type = typeInput.value;

  let hasError = false;

  if (!title) {
    flashElement(titleInput);
    hasError = true;
  }

  if (!type) {
    flashElement(typeButton);
    hasError = true;
  }

  if ((type === "counter" || type === "limit") && !targetInput.value.trim()) {
    flashElement(targetInput);
    hasError = true;
  }

  if (hasError) return;

  let target = 1;

  if (type === "counter" || type === "limit") {
    target = Number(targetInput.value);
    const min=type==="limit"?0:2,max=type==="limit"?9999:999;
    if (!Number.isInteger(target) || target < min || target > max) {
      alert("הזן מספר שלם בין "+min+" ל־"+max);
      return;
    }
  }

  if ((currentGoal.type==="limit") !== (type==="limit")) {
    alert("לא ניתן להמיר אתגר רגיל לאתגר מגבלה או להפך. צור אתגר חדש כדי לשמור על ההיסטוריה.");
    return;
  }
  getDailyCoinState();

  goals = goals.map(function(goal) {
    if (goal.id !== currentGoalId) return goal;
    if (isLimitGoal(goal)) {
      const from=nextDateKey(),activeDays=getSelectedDaysFromPicker("editGoalSchedulePicker");
      const rules=(goal.limitRules||[{from:goal.createdAt,target:goal.target,activeDays:goal.activeDays}]).filter(rule=>rule.from<from);
      rules.push({from,target,activeDays});
      return {...goal,title,description,target,activeDays,limitRules:rules};
    }

    return {
      ...goal,
      title: title,
      type: type,
      target: target,
      description: description,
      importance: currentGoal.importance || 3,
      activeDays: getSelectedDaysFromPicker("editGoalSchedulePicker")
    };
  });

  saveGoals(goals);
  syncPlayer();
  openGoal(currentGoalId, false);
}

async function deleteCurrentGoal() {
  if (!currentGoalId) return;

  const goalIdToDelete = currentGoalId;
  getDailyCoinState();
  const deleting=goals.find(g=>g.id===goalIdToDelete);
  if(isLimitGoal(deleting)){
    deleting.archivedAt=nextDateKey();
    saveGoals(goals);
    closeDeleteConfirm();
    syncPlayer();
    showScreen("homeScreen");
    alert("האתגר יוסר מחר.");
    return;
  }
  
  try {
    await deleteAllGoalImages(goalIdToDelete);
  } catch (error) {}
  
  goals = goals.filter(function(goal) {
    return goal.id !== goalIdToDelete;
  });

  closeDeleteConfirm();
  saveGoals(goals);
  syncPlayer();
  showScreen("homeScreen");
}

function toggleRankingSort() {
  rankingSortMode = rankingSortMode === "current" ? "best" : "current";
  renderRanking();
}

window.addEventListener("popstate", function(event) {
  const state = event.state;

  if (isReorderMode) {
    endSingleGoalDrag();
    return;
  }

  if (isDayDetailOpen()) {
    closeDayDetail();
    return;
  }

  if (isDeleteConfirmOpen()) {
    closeDeleteConfirm();
    return;
  }

  if (isMenuOpen()) {
    closeMenu();
    return;
  }

  if (isGoalOptionsOpen()) {
    closeGoalOptionsMenu();
    return;
  }

  if (!state || state.screenId === "homeScreen") {
    showScreen("homeScreen", false);
    return;
  }

  if (state.menuOpen || state.goalOptionsOpen) return;

  if (state.screenId === "goalScreen" && state.goalId) {
    openGoal(state.goalId, false);
    return;
  }

  if (state.screenId === "goalSettingsScreen" && state.goalId) {
    openGoalSettings(state.goalId, false);
    return;
  }

  if (state.screenId === "goalInfoScreen" && state.goalId) {
    openGoalInfo(state.goalId, false);
    return;
  }

  if (state.screenId === "goalGalleryScreen" && state.goalId) {
    openGoalGallery(state.goalId, false);
    return;
  }
  
  showScreen(state.screenId, false);
});

document.addEventListener("DOMContentLoaded", function() {
  document.addEventListener("click", rememberChallengeActionElement, true);
  history.replaceState(
    {
      screenId: "homeScreen",
      goalId: null
    },
    "",
    ""
  );

  hideImportanceFields();
  applyGeneralBackground();
  preloadDayCompleteDragonVideo();
  initializeQuickRankingSwipe();
  updateDailyCoins();
  updateHomeCoinsDisplay();
  
  if (!getPlayerName()) {
    showScreen("nameScreen", false);
  } else {
    renderHome();
    syncPlayer();
    initializeIntroSequence();
  }

  initializeGoalTypePickers();
  initializeSchedulePickers();
  initializeTextLimits();

  on("bottomGoalsTab", "click", function() {
    showScreen("homeScreen");
  });

  on("bottomProfileTab", "click", function() {
    showScreen("profileScreen");
  });
  
  on("openDailyCalendarFromMenu", "click", function() {
    openScreenFromMenu("dailyCalendarScreen");
  });

  on("openProfileFromMenu", "click", function() {
    openScreenFromMenu("profileScreen");
  });

  on("openAvatarCollectionButton", "click", function() {
    openAvatarCollection();
  });
  
  on("openNameStylesButton", "click", function() {
    openNameStylesCollection();
  });
    
  on("dailyPrevMonthButton", "click", function() {
    dailyCalendarDate.setMonth(dailyCalendarDate.getMonth() - 1);
    renderDailyCalendar();
  });
  
  on("dailyNextMonthButton", "click", function() {
    dailyCalendarDate.setMonth(dailyCalendarDate.getMonth() + 1);
    renderDailyCalendar();
  });

  on("dailyDayOverlay", "click", function(event) {
    if (event.target.id === "dailyDayOverlay") {
      closeDailyDayDetail();
    }
  });

  on("addDividerFromMenu", "click", function() {
    addHomeDivider();
  });
    
  on("bottomScoresTab", "click", function() {
    showScreen("rankingScreen");
  });

  on("dailyCalendarBackButton", "click", function() {
    showScreen("homeScreen");
  });

  on("profileBackButton", "click", function() {
    showScreen("homeScreen");
  });

  on("teamBackButton", "click", function() {
    showScreen("homeScreen");
  });

  on("survivorBackButton", "click", function() {
    showScreen("homeScreen");
  });
  
  on("riskBackButton", "click", function() {
    showScreen("homeScreen");
  });

  initializeRiskScreen();
  
  on("bottomCalendarTab", "click", function() {
    showScreen("dailyCalendarScreen");
  });
  
  updateBottomTabs();

  on("galleryPrevButton", "click", function() {
    moveGoalGallery(-1);
  });

  on("galleryNextButton", "click", function() {
    moveGoalGallery(1);
  });

  if ($("goalGalleryStage")) {
    $("goalGalleryStage").addEventListener("touchstart", handleGoalGalleryTouchStart, { passive: true });
    $("goalGalleryStage").addEventListener("touchmove", handleGoalGalleryTouchMove, { passive: false });
    $("goalGalleryStage").addEventListener("touchend", handleGoalGalleryTouchEnd, { passive: true });
    $("goalGalleryStage").addEventListener("touchcancel", handleGoalGalleryTouchCancel, { passive: true });
  }
  
  on("openMenuButton", "click", function(event) {
    event.preventDefault();
    event.stopPropagation();
    openMenu();
  });
  
  on("menuOverlay", "click", closeMenuFromOverlay);
  
  on("goalGalleryBackButton", "click", goBack);
  
  on("openGoalOptionsButton", "click", function(event) {
    event.stopPropagation();
    openGoalOptionsMenu();
  });

  on("goalOptionsOverlay", "click", closeGoalOptionsFromOverlay);

  on("openGoalEditFromMenu", "click", function() {
    openGoalScreenFromOptions("edit");
  });

  on("openGoalInfoFromMenu", "click", function() {
    openGoalScreenFromOptions("info");
  });
    
  on("openRankingFromMenu", "click", function() {
    openScreenFromMenu("rankingScreen");
  });

  on("openAddFromMenu", "click", function() {
    openScreenFromMenu("addScreen");
  });

  on("openRenameFromMenu", "click", function() {
    openScreenFromMenu("renameScreen");
  });

  on("openAdminFromMenu", "click", function() {
    openScreenFromMenu("adminScreen");
  });
  
  on("enableNotificationsFromMenu", "click", enablePushNotifications);
  
  on("prevMonthButton", "click", function() {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderGoalInfo();
  });

  on("nextMonthButton", "click", function() {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
    renderGoalInfo();
  });

  on("dayDetailOverlay", "click", function(event) {
    if (event.target.id === "dayDetailOverlay") {
      closeDayDetail();
    }
  });

  on("toggleRankingSortButton", "click", toggleRankingSort);

  document.querySelectorAll(".back-button").forEach(function(button) {
    button.addEventListener("click", goBack);
  });

  on("goalNameInput", "input", function(event) {
    flashInputLimit(event.target);
  });

  on("editGoalNameInput", "input", function(event) {
    flashInputLimit(event.target);
  });

  on("goalDescriptionInput", "input", function(event) {
    flashInputLimit(event.target);
  });

  on("editGoalDescriptionInput", "input", function(event) {
    flashInputLimit(event.target);
  });

  on("playerNameInput", "input", function(event) {
    flashInputLimit(event.target);
  });

  on("renameNameInput", "input", function(event) {
    flashInputLimit(event.target);
  });
  
  on("goalTargetInput", "input", function(event) {
    const isLimit=$("goalTypeInput").value==="limit";
    limitNumberInput(event.target,isLimit?0:2,isLimit?9999:999);
  });

  on("editGoalTargetInput", "input", function(event) {
    const isLimit=$("editGoalTypeInput").value==="limit";
    limitNumberInput(event.target,isLimit?0:2,isLimit?9999:999);
  });

  on("addGoalForm", "submit", addGoal);
  on("editGoalForm", "submit", editGoal);

  on("deleteGoalButton", "click", openDeleteConfirm);
  on("cancelDeleteButton", "click", closeDeleteConfirm);
  on("confirmDeleteButton", "click", deleteCurrentGoal);

  on("deleteConfirmOverlay", "click", function(event) {
    if (event.target.id === "deleteConfirmOverlay") {
      closeDeleteConfirm();
    }
  });

  on("nameForm", "submit", saveName);
  on("renameForm", "submit", saveRenamedPlayerName);
  on("adminLoginForm", "submit", handleAdminLogin);
  on("adminPasswordForm", "submit", saveNewAdminPassword);
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function() {
    navigator.serviceWorker
      .register("service-worker.js")
      .then(function() {
        console.log("Service Worker נרשם בהצלחה");
      })
      .catch(function(error) {
        console.log("שגיאה ברישום Service Worker:", error);
      });
  });
}


