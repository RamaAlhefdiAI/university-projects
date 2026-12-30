const STORAGE_KEY = 'smart_pantry_data_v1';
const LANG_KEY = 'smart_pantry_lang_v1';

const CATEGORIES = ['dairy', 'produce', 'grains', 'protein', 'pantry', 'snacks', 'other'];
const UNITS = ['pcs', 'g', 'kg', 'ml', 'l', 'pack', 'cup', 'can'];

const RECIPES = [
  {
    id: 'labneh-flatbread',
    en: 'Labneh & Tomato Flatbread',
    ar: 'خبز باللبنة والطماطم',
    minutes: 5,
    ingredients: ['labneh', 'bread', 'tomato', 'olive oil']
  },
  {
    id: 'veg-omelette',
    en: 'Spinach & Cheese Omelette',
    ar: 'أومليت بالسبانخ والجبن',
    minutes: 10,
    ingredients: ['egg', 'spinach', 'cheese', 'olive oil']
  },
  {
    id: 'garlic-pasta',
    en: 'Garlic Tomato Pasta',
    ar: 'مكرونة بالطماطم والثوم',
    minutes: 20,
    ingredients: ['pasta', 'tomato', 'garlic', 'olive oil']
  },
  {
    id: 'banana-oat-bowl',
    en: 'Yogurt, Oats & Banana Bowl',
    ar: 'زبادي بالشوفان والموز',
    minutes: 5,
    ingredients: ['yogurt', 'oats', 'banana']
  },
  {
    id: 'chickpea-rice',
    en: 'Chickpea & Tomato Rice Bowl',
    ar: 'أرز بالحمص والطماطم',
    minutes: 18,
    ingredients: ['rice', 'chickpea', 'tomato', 'garlic']
  },
  {
    id: 'egg-fried-rice',
    en: 'Quick Egg Fried Rice',
    ar: 'أرز مقلي بالبيض',
    minutes: 15,
    ingredients: ['rice', 'egg', 'garlic', 'olive oil']
  },
  {
    id: 'tuna-wrap',
    en: 'Simple Tuna Wrap',
    ar: 'ساندويتش تونة بسيط',
    minutes: 7,
    ingredients: ['tuna', 'bread', 'tomato', 'yogurt']
  },
  {
    id: 'pancake-mix',
    en: 'Banana Oat Pancakes',
    ar: 'بانكيك الموز والشوفان',
    minutes: 15,
    ingredients: ['banana', 'oats', 'egg', 'milk']
  },
  {
    id: 'grilled-cheese',
    en: 'Cheese & Tomato Toast',
    ar: 'توست بالجبن والطماطم',
    minutes: 8,
    ingredients: ['bread', 'cheese', 'tomato']
  }
];

const TEXT = {
  en: {
    langBtn: 'العربية',
    title: 'Smart Home Pantry Manager',
    subtitle: 'Track expiry dates, spot low stock, and pick meals from what you already have.',
    statTotal: 'Items in pantry',
    statExpiring: 'Expiring or expired',
    statLow: 'Low stock',
    statMeals: 'Meals ready now',
    tabPantry: 'Pantry',
    tabShopping: 'Shopping List',
    tabMeals: 'Meal Ideas',
    addHeading: 'Add pantry item',
    editHeading: 'Edit pantry item',
    lblName: 'Item name',
    namePlaceholder: 'e.g. Milk, Eggs, Spinach',
    lblCategory: 'Category',
    lblQty: 'Quantity',
    lblUnit: 'Unit',
    lblMin: 'Min stock',
    lblExpiry: 'Expiry date',
    addBtn: 'Add item',
    saveBtn: 'Save changes',
    cancelEdit: 'Cancel edit',
    searchPlaceholder: 'Search pantry...',
    allCategories: 'All categories',
    statusAll: 'All statuses',
    statusExpiring: 'Expiring / expired',
    statusLow: 'Low stock',
    sortExpiry: 'Sort: Expiry first',
    sortName: 'Sort: Name A-Z',
    sortCategory: 'Sort: Category',
    loadDemo: 'Load sample data',
    clearPantry: 'Clear pantry',
    clearConfirm: 'Click again to clear',
    shoppingHeading: 'Shopping list',
    shoppingNote: 'Low-stock and expired items are added here automatically.',
    copyList: 'Copy list',
    manualPlaceholder: 'Add an extra item (e.g. Olive oil)',
    manualAdd: 'Add',
    autoHeading: 'Auto-suggested from pantry',
    manualHeading: 'Extra items',
    mealsHeading: 'Meal ideas from your pantry',
    mealsNote: 'Simple rule-based ingredient matching runs locally in your browser — no external API or AI call. Recipes that use expiring items appear first.',
    footer: 'Saved locally in your browser (localStorage). Built with plain HTML, CSS, and JavaScript.',
    emptyPantry: 'No items match this view yet. Add an item above or adjust filters.',
    emptyAuto: 'Nothing is low or expired right now.',
    emptyManual: 'No extra items added yet.',
    restock: 'Restock',
    edit: 'Edit',
    remove: 'Remove',
    buy: 'Buy',
    min: 'min',
    qtyWord: 'Qty',
    reasonLow: 'Low stock',
    reasonExpired: 'Expired — replace',
    reasonBoth: 'Expired & low stock',
    readyBadge: 'Ready to cook',
    missingLabel: 'Add missing',
    mins: 'min',
    usesExpiring: 'Uses expiring',
    addedMsg: 'Item added.',
    updatedMsg: 'Item updated.',
    removedMsg: 'Item removed.',
    restockedMsg: 'Restocked and updated.',
    demoLoadedMsg: 'Sample starter pantry loaded.',
    clearedMsg: 'Pantry cleared.',
    copiedMsg: 'Shopping list copied to clipboard.',
    copyFailMsg: 'Could not copy automatically. Select and copy manually.',
    missingAddedMsg: 'Added missing ingredients to extra items.',
    nothingMissingMsg: 'Everything for this meal is already in your shopping list.',
    errName: 'Please enter an item name.',
    errQty: 'Quantity must be 0 or higher.',
    errMin: 'Minimum stock must be 0 or higher.',
    errDate: 'Please choose a valid expiry date.',
    errManual: 'Type an item name first.',
    statusLabels: {
      expired: 'Expired',
      today: 'Expires today',
      soon: 'Expiring soon',
      week: 'Use this week',
      fresh: 'Fresh',
      none: 'No date'
    },
    categories: {
      dairy: 'Dairy',
      produce: 'Produce',
      grains: 'Grains',
      protein: 'Protein',
      pantry: 'Pantry',
      snacks: 'Snacks',
      other: 'Other'
    },
    units: {
      pcs: 'pcs',
      g: 'g',
      kg: 'kg',
      ml: 'ml',
      l: 'L',
      pack: 'pack',
      cup: 'cup',
      can: 'can'
    }
  },
  ar: {
    langBtn: 'EN',
    title: 'مدير مؤونة المنزل الذكي',
    subtitle: 'تابع تواريخ الانتهاء، ونقص المخزون، واقتراحات الوجبات مما لديك فعليًا.',
    statTotal: 'أصناف في المؤونة',
    statExpiring: 'قريب الانتهاء أو منتهي',
    statLow: 'مخزون منخفض',
    statMeals: 'وجبات جاهزة الآن',
    tabPantry: 'المؤونة',
    tabShopping: 'قائمة التسوق',
    tabMeals: 'أفكار وجبات',
    addHeading: 'إضافة صنف للمؤونة',
    editHeading: 'تعديل صنف',
    lblName: 'اسم الصنف',
    namePlaceholder: 'مثال: حليب، بيض، سبانخ',
    lblCategory: 'الفئة',
    lblQty: 'الكمية',
    lblUnit: 'الوحدة',
    lblMin: 'الحد الأدنى',
    lblExpiry: 'تاريخ الانتهاء',
    addBtn: 'إضافة',
    saveBtn: 'حفظ التعديل',
    cancelEdit: 'إلغاء التعديل',
    searchPlaceholder: 'ابحث في المؤونة...',
    allCategories: 'كل الفئات',
    statusAll: 'كل الحالات',
    statusExpiring: 'قريب الانتهاء / منتهي',
    statusLow: 'مخزون منخفض',
    sortExpiry: 'الترتيب: الأقرب انتهاءً',
    sortName: 'الترتيب: الاسم',
    sortCategory: 'الترتيب: الفئة',
    loadDemo: 'تحميل بيانات تجريبية',
    clearPantry: 'مسح المؤونة',
    clearConfirm: 'اضغط مرة أخرى للمسح',
    shoppingHeading: 'قائمة التسوق',
    shoppingNote: 'تُضاف الأصناف المنخفضة والمنتهية هنا تلقائيًا.',
    copyList: 'نسخ القائمة',
    manualPlaceholder: 'إضافة صنف إضافي (مثال: زيت زيتون)',
    manualAdd: 'إضافة',
    autoHeading: 'مقترحة تلقائيًا من المؤونة',
    manualHeading: 'أصناف إضافية',
    mealsHeading: 'أفكار وجبات من مؤونتك',
    mealsNote: 'مطابقة المكونات تعمل بقواعد بسيطة محليًا داخل المتصفح بدون أي اتصال خارجي أو ذكاء اصطناعي. تظهر الوصفات التي تستهلك أصنافًا قريبة الانتهاء أولًا.',
    footer: 'تُحفظ البيانات محليًا في متصفحك (localStorage). مبني بـ HTML و CSS و JavaScript فقط.',
    emptyPantry: 'لا توجد أصناف مطابقة حاليًا. أضف صنفًا بالأعلى أو غيّر التصفية.',
    emptyAuto: 'لا يوجد نقص أو انتهاء صلاحية حاليًا.',
    emptyManual: 'لم تُضف أصناف إضافية بعد.',
    restock: 'إعادة تعبئة',
    edit: 'تعديل',
    remove: 'حذف',
    buy: 'شراء',
    min: 'الحد',
    qtyWord: 'الكمية',
    reasonLow: 'مخزون منخفض',
    reasonExpired: 'منتهي — يُفضّل استبداله',
    reasonBoth: 'منتهي ومخزون منخفض',
    readyBadge: 'جاهزة للطبخ',
    missingLabel: 'إضافة الناقص',
    mins: 'دقيقة',
    usesExpiring: 'يستخدم صنفًا قريب الانتهاء',
    addedMsg: 'تمت إضافة الصنف.',
    updatedMsg: 'تم تحديث الصنف.',
    removedMsg: 'تم حذف الصنف.',
    restockedMsg: 'تمت إعادة التعبئة.',
    demoLoadedMsg: 'تم تحميل البيانات التجريبية.',
    clearedMsg: 'تم مسح المؤونة.',
    copiedMsg: 'تم نسخ قائمة التسوق.',
    copyFailMsg: 'تعذر النسخ التلقائي. يمكنك نسخها يدويًا.',
    missingAddedMsg: 'تمت إضافة المكونات الناقصة إلى القائمة الإضافية.',
    nothingMissingMsg: 'كل مكونات هذه الوجبة مضافة بالفعل.',
    errName: 'اكتب اسم الصنف أولًا.',
    errQty: 'يجب أن تكون الكمية 0 أو أكثر.',
    errMin: 'يجب أن يكون الحد الأدنى 0 أو أكثر.',
    errDate: 'اختر تاريخ انتهاء صحيح.',
    errManual: 'اكتب اسم الصنف أولًا.',
    statusLabels: {
      expired: 'منتهي',
      today: 'ينتهي اليوم',
      soon: 'قريب الانتهاء',
      week: 'يُستهلك هذا الأسبوع',
      fresh: 'جديد',
      none: 'بدون تاريخ'
    },
    categories: {
      dairy: 'ألبان',
      produce: 'خضار وفواكه',
      grains: 'حبوب ومكرونة',
      protein: 'بروتين',
      pantry: 'أساسيات',
      snacks: 'وجبات خفيفة',
      other: 'أخرى'
    },
    units: {
      pcs: 'حبة',
      g: 'جم',
      kg: 'كجم',
      ml: 'مل',
      l: 'لتر',
      pack: 'عبوة',
      cup: 'كوب',
      can: 'علبة'
    }
  }
};

// simple date helpers using local midnight to avoid UTC off-by-one shifts
function formatLocalDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(baseDate, delta) {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  d.setDate(d.getDate() + delta);
  return formatLocalDate(d);
}

function parseDateStrict(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const parsed = new Date(y, m - 1, d);
  if (parsed.getFullYear() !== y || parsed.getMonth() !== m - 1 || parsed.getDate() !== d) {
    return null;
  }
  return parsed;
}

function daysUntil(expiryStr, todayDate) {
  const target = parseDateStrict(expiryStr);
  if (!target) return null;
  const ref = todayDate || new Date();
  const today = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
  const msPerDay = 86400000;
  return Math.round((target.getTime() - today.getTime()) / msPerDay);
}

function getExpiryStatus(expiryStr, todayDate) {
  const days = daysUntil(expiryStr, todayDate);
  if (days === null) return { code: 'none', days: null };
  if (days < 0) return { code: 'expired', days };
  if (days === 0) return { code: 'today', days };
  if (days <= 3) return { code: 'soon', days };
  if (days <= 7) return { code: 'week', days };
  return { code: 'fresh', days };
}

function isLowStock(item) {
  return Number(item.qty) <= Number(item.minQty);
}

function isUrgentExpiry(statusCode) {
  return statusCode === 'expired' || statusCode === 'today' || statusCode === 'soon';
}

function validateItemInput(raw) {
  const name = String(raw.name || '').trim();
  const qty = Number(raw.qty);
  const minQty = Number(raw.minQty);
  const expiry = String(raw.expiry || '').trim();

  if (!name) return { ok: false, errorKey: 'errName' };
  if (Number.isNaN(qty) || qty < 0) return { ok: false, errorKey: 'errQty' };
  if (Number.isNaN(minQty) || minQty < 0) return { ok: false, errorKey: 'errMin' };
  if (expiry && !parseDateStrict(expiry)) return { ok: false, errorKey: 'errDate' };

  const category = CATEGORIES.includes(raw.category) ? raw.category : 'other';
  const unit = UNITS.includes(raw.unit) ? raw.unit : 'pcs';

  return {
    ok: true,
    value: { name: name.slice(0, 60), category, qty, unit, minQty, expiry }
  };
}

function normalizeName(text) {
  let clean = String(text || '').toLowerCase().trim();
  clean = clean.replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ');
  // handle common English plurals so "eggs" matches "egg" and "tomatoes" matches "tomato"
  return clean
    .split(' ')
    .map(word => {
      if (word.length > 4 && word.endsWith('oes')) return word.slice(0, -2);
      if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
      if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
      return word;
    })
    .join(' ');
}

function buildShoppingList(items, todayDate) {
  const list = [];
  for (const item of items) {
    const low = isLowStock(item);
    const status = getExpiryStatus(item.expiry, todayDate);
    const expired = status.code === 'expired';
    if (!low && !expired) continue;

    const targetQty = Math.max(1, Number(item.minQty) * 2);
    const suggestedBuy = expired
      ? Math.max(1, Number(item.minQty) || 1)
      : Math.max(1, Math.ceil(targetQty - Number(item.qty)));

    let reasonKey = 'reasonLow';
    if (low && expired) reasonKey = 'reasonBoth';
    else if (expired) reasonKey = 'reasonExpired';

    list.push({
      itemId: item.id,
      name: item.name,
      unit: item.unit,
      qtyToBuy: suggestedBuy,
      reasonKey
    });
  }
  return list;
}

const INGREDIENT_ALIASES = {
  flatbread: 'bread',
  'arabic bread': 'bread',
  'pita bread': 'bread',
  'cheddar cheese': 'cheese',
  'greek yogurt': 'yogurt'
};

function hasPhrase(haystack, needle) {
  return ` ${haystack} `.includes(` ${needle} `);
}

function matchRecipes(items, recipes, todayDate) {
  const usable = [];
  for (const item of items) {
    const status = getExpiryStatus(item.expiry, todayDate);
    // expired items or zero stock should not count as usable ingredients
    if (Number(item.qty) <= 0 || status.code === 'expired') continue;
    const rawNorm = normalizeName(item.name);
    usable.push({
      norm: INGREDIENT_ALIASES[rawNorm] || rawNorm,
      name: item.name,
      urgent: status.code === 'today' || status.code === 'soon'
    });
  }

  return recipes
    .map(recipe => {
      const matched = [];
      const missing = [];
      const urgentHits = [];

      for (const ing of recipe.ingredients) {
        const ingNorm = normalizeName(ing);
        const found = usable.find(u => u.norm === ingNorm || hasPhrase(u.norm, ingNorm));
        if (found) {
          matched.push(ing);
          if (found.urgent) urgentHits.push(found.name);
        } else {
          missing.push(ing);
        }
      }

      return {
        ...recipe,
        matched,
        missing,
        urgentHits,
        ready: missing.length === 0,
        ratio: matched.length / recipe.ingredients.length
      };
    })
    .filter(r => r.matched.length > 0)
    .sort((a, b) => {
      if (a.ready !== b.ready) return a.ready ? -1 : 1;
      if (a.urgentHits.length !== b.urgentHits.length) return b.urgentHits.length - a.urgentHits.length;
      if (a.ratio !== b.ratio) return b.ratio - a.ratio;
      return a.minutes - b.minutes;
    });
}

function safeParseState(rawJson) {
  if (!rawJson) return null;
  try {
    const parsed = JSON.parse(rawJson);
    if (!parsed || !Array.isArray(parsed.items)) return null;
    const validItems = parsed.items.filter(it =>
      it &&
      typeof it.id === 'string' &&
      typeof it.name === 'string' &&
      it.name.trim().length > 0 &&
      !Number.isNaN(Number(it.qty)) &&
      Number(it.qty) >= 0
    ).map(it => ({
      id: it.id,
      name: it.name.trim().slice(0, 60),
      category: CATEGORIES.includes(it.category) ? it.category : 'other',
      qty: Number(it.qty),
      unit: UNITS.includes(it.unit) ? it.unit : 'pcs',
      minQty: Number.isNaN(Number(it.minQty)) ? 1 : Math.max(0, Number(it.minQty)),
      expiry: parseDateStrict(it.expiry) ? it.expiry : ''
    }));

    const validExtras = Array.isArray(parsed.extras)
      ? parsed.extras.filter(ex => ex && typeof ex.id === 'string' && typeof ex.name === 'string').map(ex => ({
          id: ex.id,
          name: ex.name.trim().slice(0, 60),
          done: Boolean(ex.done)
        }))
      : [];

    return { items: validItems, extras: validExtras };
  } catch {
    return null;
  }
}

function makeStarterData(todayDate) {
  const ref = todayDate || new Date();
  return {
    items: [
      { id: 's1', name: 'Milk', category: 'dairy', qty: 1, unit: 'l', minQty: 1, expiry: addDays(ref, 2) },
      { id: 's2', name: 'Spinach', category: 'produce', qty: 1, unit: 'pack', minQty: 1, expiry: addDays(ref, 1) },
      { id: 's3', name: 'Eggs', category: 'protein', qty: 6, unit: 'pcs', minQty: 4, expiry: addDays(ref, 9) },
      { id: 's4', name: 'Tomatoes', category: 'produce', qty: 4, unit: 'pcs', minQty: 3, expiry: addDays(ref, 4) },
      { id: 's5', name: 'Labneh', category: 'dairy', qty: 2, unit: 'pack', minQty: 1, expiry: addDays(ref, 5) },
      { id: 's6', name: 'Flatbread', category: 'grains', qty: 1, unit: 'pack', minQty: 2, expiry: addDays(ref, -1) },
      { id: 's7', name: 'Cheddar Cheese', category: 'dairy', qty: 2, unit: 'pack', minQty: 1, expiry: addDays(ref, 14) },
      { id: 's8', name: 'Olive Oil', category: 'pantry', qty: 2, unit: 'l', minQty: 1, expiry: addDays(ref, 180) },
      { id: 's9', name: 'Pasta', category: 'grains', qty: 2, unit: 'pack', minQty: 1, expiry: addDays(ref, 210) },
      { id: 's10', name: 'Garlic', category: 'produce', qty: 3, unit: 'pcs', minQty: 2, expiry: addDays(ref, 18) },
      { id: 's11', name: 'Rice', category: 'grains', qty: 2, unit: 'kg', minQty: 1, expiry: '' },
      { id: 's12', name: 'Yogurt', category: 'dairy', qty: 3, unit: 'cup', minQty: 2, expiry: addDays(ref, 3) }
    ],
    extras: [
      { id: 'e1', name: 'Lemon', done: false }
    ]
  };
}

// --- browser UI wiring ---
if (typeof document !== 'undefined') {
  let lang = localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
  let state = safeParseState(localStorage.getItem(STORAGE_KEY));
  if (!state) {
    state = makeStarterData(new Date());
    saveState();
  }
  let activeTab = 'pantry';
  let feedbackTimer = null;
  let confirmClear = false;
  let confirmClearTimer = null;

  const $ = id => document.getElementById(id);

  function t() {
    return TEXT[lang];
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showFeedback(msg, isError) {
    const el = $('feedback');
    el.textContent = msg;
    el.classList.toggle('error', Boolean(isError));
    el.hidden = false;
    if (feedbackTimer) clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      el.hidden = true;
    }, 3200);
  }

  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function fillSelect(selectEl, options, keepValue) {
    const prev = keepValue !== undefined ? keepValue : selectEl.value;
    const nodes = options.map(opt => {
      const o = document.createElement('option');
      o.value = opt.value;
      o.textContent = opt.label;
      return o;
    });
    selectEl.replaceChildren(...nodes);
    if (options.some(o => o.value === prev)) {
      selectEl.value = prev;
    }
  }

  function applyLanguage() {
    const d = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = d.title;

    $('lang-btn').textContent = d.langBtn;
    $('title').textContent = d.title;
    $('subtitle').textContent = d.subtitle;
    $('lbl-stat-total').textContent = d.statTotal;
    $('lbl-stat-expiring').textContent = d.statExpiring;
    $('lbl-stat-low').textContent = d.statLow;
    $('lbl-stat-meals').textContent = d.statMeals;
    $('tab-pantry').textContent = d.tabPantry;
    $('tab-shopping').textContent = d.tabShopping;
    $('tab-meals').textContent = d.tabMeals;
    $('form-heading').textContent = $('edit-id').value ? d.editHeading : d.addHeading;
    $('lbl-name').textContent = d.lblName;
    $('item-name').placeholder = d.namePlaceholder;
    $('lbl-category').textContent = d.lblCategory;
    $('lbl-qty').textContent = d.lblQty;
    $('lbl-unit').textContent = d.lblUnit;
    $('lbl-min').textContent = d.lblMin;
    $('lbl-expiry').textContent = d.lblExpiry;
    $('submit-btn').textContent = $('edit-id').value ? d.saveBtn : d.addBtn;
    $('cancel-edit-btn').textContent = d.cancelEdit;
    $('search-input').placeholder = d.searchPlaceholder;
    $('reset-demo-btn').textContent = d.loadDemo;
    $('clear-all-btn').textContent = confirmClear ? d.clearConfirm : d.clearPantry;
    $('shopping-heading').textContent = d.shoppingHeading;
    $('shopping-note').textContent = d.shoppingNote;
    $('copy-list-btn').textContent = d.copyList;
    $('manual-item').placeholder = d.manualPlaceholder;
    $('manual-add-btn').textContent = d.manualAdd;
    $('auto-heading').textContent = d.autoHeading;
    $('manual-heading').textContent = d.manualHeading;
    $('meals-heading').textContent = d.mealsHeading;
    $('meals-note').textContent = d.mealsNote;
    $('footer-text').textContent = d.footer;

    fillSelect($('item-category'), CATEGORIES.map(c => ({ value: c, label: d.categories[c] })));
    fillSelect($('item-unit'), UNITS.map(u => ({ value: u, label: d.units[u] })));
    fillSelect($('filter-category'), [
      { value: 'all', label: d.allCategories },
      ...CATEGORIES.map(c => ({ value: c, label: d.categories[c] }))
    ]);
    fillSelect($('filter-status'), [
      { value: 'all', label: d.statusAll },
      { value: 'expiring', label: d.statusExpiring },
      { value: 'low', label: d.statusLow }
    ]);
    fillSelect($('sort-by'), [
      { value: 'expiry', label: d.sortExpiry },
      { value: 'name', label: d.sortName },
      { value: 'category', label: d.sortCategory }
    ]);

    renderAll();
  }

  function statusBadgeText(status) {
    const d = t();
    const label = d.statusLabels[status.code];
    if (status.days === null) return label;
    if (status.code === 'expired') {
      const abs = Math.abs(status.days);
      return lang === 'ar' ? `${label} (منذ ${abs} يوم)` : `${label} (${abs}d ago)`;
    }
    if (status.code === 'today') return label;
    return lang === 'ar' ? `${label} (${status.days} يوم)` : `${label} (${status.days}d)`;
  }

  function renderStats() {
    const today = new Date();
    const expiringCount = state.items.filter(it => isUrgentExpiry(getExpiryStatus(it.expiry, today).code)).length;
    const lowCount = state.items.filter(isLowStock).length;
    const readyMeals = matchRecipes(state.items, RECIPES, today).filter(r => r.ready).length;

    $('stat-total').textContent = String(state.items.length);
    $('stat-expiring').textContent = String(expiringCount);
    $('stat-low').textContent = String(lowCount);
    $('stat-meals').textContent = String(readyMeals);
  }

  function getFilteredItems() {
    const q = $('search-input').value.trim().toLowerCase();
    const cat = $('filter-category').value;
    const st = $('filter-status').value;
    const sort = $('sort-by').value;
    const today = new Date();

    const filtered = state.items.filter(it => {
      if (q && !it.name.toLowerCase().includes(q)) return false;
      if (cat !== 'all' && it.category !== cat) return false;
      if (st === 'expiring' && !isUrgentExpiry(getExpiryStatus(it.expiry, today).code)) return false;
      if (st === 'low' && !isLowStock(it)) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'category') return a.category.localeCompare(b.category) || a.name.localeCompare(b.name);
      const da = daysUntil(a.expiry, today);
      const db = daysUntil(b.expiry, today);
      if (da === null && db === null) return a.name.localeCompare(b.name);
      if (da === null) return 1;
      if (db === null) return -1;
      return da - db;
    });

    return filtered;
  }

  function renderPantry() {
    const d = t();
    const container = $('pantry-list');
    const items = getFilteredItems();
    const today = new Date();

    if (items.length === 0) {
      container.replaceChildren(makeEl('div', 'empty-state', d.emptyPantry));
      return;
    }

    const cards = items.map(item => {
      const status = getExpiryStatus(item.expiry, today);
      const low = isLowStock(item);

      const card = makeEl('article', 'item-card');
      const main = makeEl('div', 'item-main');
      const titleRow = makeEl('div', 'item-title-row');
      titleRow.append(makeEl('h3', 'item-name', item.name));
      titleRow.append(makeEl('span', `badge badge-${status.code}`, statusBadgeText(status)));
      if (low) {
        titleRow.append(makeEl('span', 'badge badge-low', d.reasonLow));
      }

      const unitLabel = d.units[item.unit] || item.unit;
      const catLabel = d.categories[item.category] || item.category;
      const expPart = item.expiry ? ` • ${item.expiry}` : '';
      const meta = makeEl(
        'p',
        'item-meta',
        `${catLabel} • ${d.min}: ${item.minQty} ${unitLabel}${expPart}`
      );
      main.append(titleRow, meta);

      const controls = makeEl('div', 'item-controls');
      const qtyGroup = makeEl('div', 'qty-group');
      const minus = makeEl('button', 'qty-btn', '-');
      minus.type = 'button';
      minus.setAttribute('aria-label', `Decrease ${item.name}`);
      minus.addEventListener('click', () => changeQty(item.id, -1));

      const qtyVal = makeEl('span', 'qty-val', `${item.qty} ${unitLabel}`);
      const plus = makeEl('button', 'qty-btn', '+');
      plus.type = 'button';
      plus.setAttribute('aria-label', `Increase ${item.name}`);
      plus.addEventListener('click', () => changeQty(item.id, 1));
      qtyGroup.append(minus, qtyVal, plus);

      const editBtn = makeEl('button', 'btn btn-ghost btn-sm', d.edit);
      editBtn.type = 'button';
      editBtn.addEventListener('click', () => startEdit(item.id));

      const delBtn = makeEl('button', 'btn btn-danger-ghost btn-sm', d.remove);
      delBtn.type = 'button';
      delBtn.addEventListener('click', () => deleteItem(item.id));

      controls.append(qtyGroup, editBtn, delBtn);
      card.append(main, controls);
      return card;
    });

    container.replaceChildren(...cards);
  }

  function renderShopping() {
    const d = t();
    const today = new Date();
    const autoList = buildShoppingList(state.items, today);

    const autoEl = $('auto-shopping-list');
    if (autoList.length === 0) {
      autoEl.replaceChildren(makeEl('li', 'empty-state', d.emptyAuto));
    } else {
      const rows = autoList.map(entry => {
        const li = makeEl('li', 'shop-row');
        const left = makeEl('div', 'shop-left');
        const textWrap = makeEl('div');
        const unitLabel = d.units[entry.unit] || entry.unit;
        textWrap.append(
          makeEl('div', 'shop-text', `${entry.name} (${d.buy}: ${entry.qtyToBuy} ${unitLabel})`),
          makeEl('div', 'shop-reason', d[entry.reasonKey])
        );
        left.append(textWrap);

        const restockBtn = makeEl('button', 'btn btn-outline btn-sm', d.restock);
        restockBtn.type = 'button';
        restockBtn.addEventListener('click', () => restockItem(entry.itemId, entry.qtyToBuy));
        li.append(left, restockBtn);
        return li;
      });
      autoEl.replaceChildren(...rows);
    }

    const manualEl = $('manual-shopping-list');
    if (state.extras.length === 0) {
      manualEl.replaceChildren(makeEl('li', 'empty-state', d.emptyManual));
    } else {
      const rows = state.extras.map(ex => {
        const li = makeEl('li', 'shop-row');
        const left = makeEl('div', 'shop-left');
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = ex.done;
        check.setAttribute('aria-label', ex.name);
        check.addEventListener('change', () => {
          ex.done = check.checked;
          saveState();
          renderShopping();
        });
        left.append(check, makeEl('span', ex.done ? 'shop-text done' : 'shop-text', ex.name));

        const delBtn = makeEl('button', 'btn btn-danger-ghost btn-sm', d.remove);
        delBtn.type = 'button';
        delBtn.addEventListener('click', () => {
          state.extras = state.extras.filter(x => x.id !== ex.id);
          saveState();
          renderShopping();
        });
        li.append(left, delBtn);
        return li;
      });
      manualEl.replaceChildren(...rows);
    }
  }

  function renderMeals() {
    const d = t();
    const today = new Date();
    const matches = matchRecipes(state.items, RECIPES, today);
    const grid = $('meal-list');

    if (matches.length === 0) {
      grid.replaceChildren(makeEl('div', 'empty-state', d.emptyPantry));
      return;
    }

    const cards = matches.map(r => {
      const card = makeEl('article', r.ready ? 'meal-card ready' : 'meal-card');
      const top = makeEl('div', 'meal-top');
      const titleBox = makeEl('div');
      titleBox.append(
        makeEl('h3', 'meal-title', lang === 'ar' ? r.ar : r.en),
        makeEl('div', 'meal-time', `${r.minutes} ${d.mins} • ${r.matched.length}/${r.ingredients.length}`)
      );
      top.append(titleBox);
      if (r.ready) {
        top.append(makeEl('span', 'badge badge-fresh', d.readyBadge));
      }
      card.append(top);

      if (r.urgentHits.length > 0) {
        card.append(makeEl('span', 'badge badge-expired', `${d.usesExpiring}: ${r.urgentHits.join(', ')}`));
      }

      const tags = makeEl('div', 'ing-tags');
      for (const ing of r.ingredients) {
        const has = r.matched.includes(ing);
        tags.append(makeEl('span', has ? 'ing-tag ing-have' : 'ing-tag ing-miss', ing));
      }
      card.append(tags);

      if (r.missing.length > 0) {
        const actions = makeEl('div', 'meal-actions');
        const addMissBtn = makeEl('button', 'btn btn-outline btn-sm', `${d.missingLabel} (${r.missing.length})`);
        addMissBtn.type = 'button';
        addMissBtn.addEventListener('click', () => addMissingToExtras(r.missing));
        actions.append(addMissBtn);
        card.append(actions);
      }

      return card;
    });

    grid.replaceChildren(...cards);
  }

  function renderAll() {
    renderStats();
    renderPantry();
    renderShopping();
    renderMeals();
  }

  function switchTab(tabName) {
    activeTab = tabName;
    for (const btn of document.querySelectorAll('.tab')) {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    }
    $('panel-pantry').hidden = tabName !== 'pantry';
    $('panel-shopping').hidden = tabName !== 'shopping';
    $('panel-meals').hidden = tabName !== 'meals';
  }

  function resetForm() {
    $('edit-id').value = '';
    $('item-form').reset();
    $('item-qty').value = '1';
    $('item-min').value = '1';
    $('form-heading').textContent = t().addHeading;
    $('submit-btn').textContent = t().addBtn;
    $('cancel-edit-btn').hidden = true;
  }

  function startEdit(id) {
    const item = state.items.find(it => it.id === id);
    if (!item) return;
    $('edit-id').value = item.id;
    $('item-name').value = item.name;
    $('item-category').value = item.category;
    $('item-qty').value = String(item.qty);
    $('item-unit').value = item.unit;
    $('item-min').value = String(item.minQty);
    $('item-expiry').value = item.expiry;
    $('form-heading').textContent = t().editHeading;
    $('submit-btn').textContent = t().saveBtn;
    $('cancel-edit-btn').hidden = false;
    $('item-name').focus();
  }

  function changeQty(id, delta) {
    const item = state.items.find(it => it.id === id);
    if (!item) return;
    item.qty = Math.max(0, Math.round((item.qty + delta) * 10) / 10);
    saveState();
    renderAll();
  }

  function deleteItem(id) {
    state.items = state.items.filter(it => it.id !== id);
    if ($('edit-id').value === id) resetForm();
    saveState();
    renderAll();
    showFeedback(t().removedMsg, false);
  }

  function restockItem(id, amount) {
    const item = state.items.find(it => it.id === id);
    if (!item) return;
    const status = getExpiryStatus(item.expiry, new Date());
    if (status.code === 'expired') {
      item.qty = amount;
      item.expiry = addDays(new Date(), 7);
    } else {
      item.qty = Math.round((item.qty + amount) * 10) / 10;
    }
    saveState();
    renderAll();
    showFeedback(t().restockedMsg, false);
  }

  function addMissingToExtras(missingList) {
    const existing = new Set(state.extras.map(e => normalizeName(e.name)));
    let added = 0;
    for (const ing of missingList) {
      if (existing.has(normalizeName(ing))) continue;
      state.extras.push({ id: `ex_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, name: ing, done: false });
      added++;
    }
    if (added > 0) {
      saveState();
      renderShopping();
      showFeedback(t().missingAddedMsg, false);
    } else {
      showFeedback(t().nothingMissingMsg, false);
    }
  }

  function copyShoppingList() {
    const d = t();
    const auto = buildShoppingList(state.items, new Date());
    const lines = [];
    for (const entry of auto) {
      lines.push(`- ${entry.name} (${entry.qtyToBuy} ${d.units[entry.unit] || entry.unit}) — ${d[entry.reasonKey]}`);
    }
    for (const ex of state.extras) {
      if (!ex.done) lines.push(`- ${ex.name}`);
    }
    const text = lines.length ? lines.join('\n') : d.emptyAuto;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showFeedback(d.copiedMsg, false))
        .catch(() => showFeedback(d.copyFailMsg, true));
    } else {
      showFeedback(d.copyFailMsg, true);
    }
  }

  $('item-form').addEventListener('submit', e => {
    e.preventDefault();
    const result = validateItemInput({
      name: $('item-name').value,
      category: $('item-category').value,
      qty: $('item-qty').value,
      unit: $('item-unit').value,
      minQty: $('item-min').value,
      expiry: $('item-expiry').value
    });
    if (!result.ok) {
      showFeedback(t()[result.errorKey], true);
      return;
    }
    const editId = $('edit-id').value;
    if (editId) {
      const idx = state.items.findIndex(it => it.id === editId);
      if (idx !== -1) state.items[idx] = { id: editId, ...result.value };
      showFeedback(t().updatedMsg, false);
    } else {
      state.items.unshift({
        id: `it_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        ...result.value
      });
      showFeedback(t().addedMsg, false);
    }
    saveState();
    resetForm();
    renderAll();
  });

  $('cancel-edit-btn').addEventListener('click', resetForm);

  $('manual-form').addEventListener('submit', e => {
    e.preventDefault();
    const val = $('manual-item').value.trim();
    if (!val) {
      showFeedback(t().errManual, true);
      return;
    }
    state.extras.push({ id: `ex_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, name: val.slice(0, 60), done: false });
    $('manual-item').value = '';
    saveState();
    renderShopping();
    showFeedback(t().addedMsg, false);
  });

  $('copy-list-btn').addEventListener('click', copyShoppingList);
  $('search-input').addEventListener('input', renderPantry);
  $('filter-category').addEventListener('change', renderPantry);
  $('filter-status').addEventListener('change', renderPantry);
  $('sort-by').addEventListener('change', renderPantry);

  $('lang-btn').addEventListener('click', () => {
    lang = lang === 'en' ? 'ar' : 'en';
    localStorage.setItem(LANG_KEY, lang);
    applyLanguage();
  });

  for (const btn of document.querySelectorAll('.tab')) {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  }

  $('reset-demo-btn').addEventListener('click', () => {
    state = makeStarterData(new Date());
    saveState();
    resetForm();
    renderAll();
    showFeedback(t().demoLoadedMsg, false);
  });

  $('clear-all-btn').addEventListener('click', () => {
    if (!confirmClear) {
      confirmClear = true;
      $('clear-all-btn').textContent = t().clearConfirm;
      if (confirmClearTimer) clearTimeout(confirmClearTimer);
      confirmClearTimer = setTimeout(() => {
        confirmClear = false;
        $('clear-all-btn').textContent = t().clearPantry;
      }, 3500);
      return;
    }
    confirmClear = false;
    if (confirmClearTimer) clearTimeout(confirmClearTimer);
    state.items = [];
    saveState();
    resetForm();
    $('clear-all-btn').textContent = t().clearPantry;
    renderAll();
    showFeedback(t().clearedMsg, false);
  });

  applyLanguage();
  switchTab(activeTab);
}

// expose pure helpers for Node unit checks
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    RECIPES,
    addDays,
    parseDateStrict,
    daysUntil,
    getExpiryStatus,
    isLowStock,
    validateItemInput,
    normalizeName,
    buildShoppingList,
    matchRecipes,
    safeParseState,
    makeStarterData
  };
}
