const ICONS = {
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 18 2 18 2c1.2 5.5-.5 10.6-5.1 12.5"/><path d="M2 21c0-3 1.85-5.36 5.08-6.94C9.2 13.02 12 12 16 9"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
  package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  sparkles: '<path d="m12 3-1.9 5.1L5 10l5.1 1.9L12 17l1.9-5.1L19 10l-5.1-1.9Z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  bluetooth: '<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',
  camera: '<path d="M14.5 4H9.5L8 6H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-4Z"/><circle cx="12" cy="13" r="3"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z"/><circle cx="12" cy="12" r="3"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
  fridge: '<path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="M5 10h14M9 6v1M9 14v2"/>',
  alert: '<path d="M10.3 2.9 1.8 17a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 2.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  chef: '<path d="M6 13.87A4 4 0 0 1 7.5 6a5 5 0 0 1 9 0 4 4 0 0 1 1.5 7.87V21H6Z"/><path d="M6 17h12"/>',
  refresh: '<path d="M20 11a8.1 8.1 0 0 0-15.5-2M4 4v5h5M4 13a8.1 8.1 0 0 0 15.5 2M20 20v-5h-5"/>',
  wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>',
  minus: '<path d="M5 12h14"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
};

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => htmlEntities[char]);
}

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.sparkles}</svg>`;
}

function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
    el.removeAttribute('data-icon');
  });
  root.querySelectorAll('.close-button:not([aria-label])').forEach((el) => el.setAttribute('aria-label', '关闭'));
}

const day = 86400000;
const isoIn = days => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
};

const defaultInventory = () => [
  { id:'spinach', name:'嫩菠菜', emoji:'🥬', category:'蔬菜', qty:1, unit:'袋', expiry:isoIn(1), stock:35, location:'冷藏上层' },
  { id:'salmon', name:'挪威三文鱼', emoji:'🐟', category:'肉类', qty:2, unit:'块', expiry:isoIn(1), stock:60, location:'冷藏下层' },
  { id:'tofu', name:'嫩豆腐', emoji:'◻️', category:'豆制品', qty:1, unit:'盒', expiry:isoIn(2), stock:70, location:'冷藏中层' },
  { id:'blueberry', name:'蓝莓', emoji:'🫐', category:'水果', qty:1, unit:'盒', expiry:isoIn(3), stock:45, location:'保鲜抽屉' },
  { id:'milk', name:'鲜牛奶', emoji:'🥛', category:'乳制品', qty:1, unit:'瓶', expiry:isoIn(3), stock:55, location:'冰箱门' },
  { id:'chicken', name:'鸡胸肉', emoji:'🍗', category:'肉类', qty:2, unit:'块', expiry:isoIn(4), stock:75, location:'冷藏下层' },
  { id:'tomato', name:'番茄', emoji:'🍅', category:'蔬菜', qty:4, unit:'个', expiry:isoIn(5), stock:80, location:'保鲜抽屉' },
  { id:'yogurt', name:'原味酸奶', emoji:'🥣', category:'乳制品', qty:3, unit:'杯', expiry:isoIn(6), stock:78, location:'冷藏中层' },
  { id:'eggs', name:'无菌鸡蛋', emoji:'🥚', category:'蛋类', qty:8, unit:'枚', expiry:isoIn(7), stock:67, location:'冰箱门' },
  { id:'broccoli', name:'西兰花', emoji:'🥦', category:'蔬菜', qty:1, unit:'颗', expiry:isoIn(8), stock:90, location:'保鲜抽屉' },
  { id:'avocado', name:'牛油果', emoji:'🥑', category:'水果', qty:2, unit:'个', expiry:isoIn(9), stock:82, location:'冷藏中层' },
  { id:'cheese', name:'帕玛森芝士', emoji:'🧀', category:'乳制品', qty:1, unit:'块', expiry:isoIn(16), stock:88, location:'冷藏上层' },
];

const baseState = {
  route: 'overview',
  inventoryFilter: 'all',
  inventoryQuery: '',
  foodMemory: [],
  family: { name:'Nick 的家', members:4, preferences:['清淡健康','亚洲风味'], dislikes:'香菜', allergies:'' },
  inventory: defaultInventory(),
  onboardingDone: false,
  dismissedReminders: [],
  cookedCount: 0,
};

let state;
try {
  const stored = localStorage.getItem('stocklens-state-v1');
  state = stored ? { ...baseState, ...JSON.parse(stored) } : baseState;
} catch {
  state = baseState;
}


function persist() {
  try {
    localStorage.setItem('stocklens-state-v1', JSON.stringify({
      family: state.family, inventory: state.inventory, onboardingDone: state.onboardingDone,
      dismissedReminders: state.dismissedReminders, cookedCount: state.cookedCount, foodMemory: state.foodMemory
    }));
  } catch {
    toast('浏览器存储不可用，本次修改仅在当前页面保留。');
  }
  updateChrome();
}

function daysUntil(date) {
  if (!date) return Infinity;
  return (Date.parse(date) - Date.parse(isoIn(0))) / day;
}

function storageLabel(item) {
  if (!item.added) return '';
  const age = -daysUntil(item.added);
  return age === 0 ? '今天放入' : age > 0 ? `已存放 ${age} 天` : '';
}

function reminderKey(item, days) {
  const stage = days < 0 ? 'expired' : days <= 1 ? 1 : days <= 3 ? 3 : 7;
  return `${item.id}-${item.expiry}-${stage}`;
}

function expiryInfo(item) {
  const d = daysUntil(item.expiry);
  if (!Number.isFinite(d)) return {days:d,label:'未记录到期日',className:''};
  if (d < 0) return { days:d, label:'已过期', className:'urgent' };
  if (d === 0) return { days:d, label:'今天到期', className:'urgent' };
  if (d === 1) return { days:d, label:'明天到期', className:'urgent' };
  if (d <= 3) return { days:d, label:`剩 ${d} 天`, className:'warning' };
  if (d <= 7) return { days:d, label:`剩 ${d} 天`, className:'warning' };
  return { days:d, label:'新鲜', className:'' };
}

function formatDate(date) {
  const d = new Date(`${date}T00:00:00`);
  return `${d.getMonth()+1}月${d.getDate()}日`;
}

function updateChrome() {
  document.querySelector('#inventory-badge').textContent = state.inventory.length;
  document.querySelector('#sidebar-family-name').textContent = state.family.name;
  document.querySelector('#sidebar-family-meta').textContent = `${state.family.members} 位成员`;
  const letter = state.family.name.trim().charAt(0).toUpperCase() || 'S';
  document.querySelector('.top-avatar').textContent = letter;
  document.querySelector('.avatar').textContent = letter;
  const reminders = activeReminders();
  document.querySelector('#notification-dot').classList.toggle('hidden', reminders.length === 0);
}

function activeReminders() {
  return state.inventory
    .map(item => ({ item, info:expiryInfo(item) }))
    .filter(({item,info}) => info.days <= 7 && !state.dismissedReminders.includes(reminderKey(item,info.days)))
    .sort((a,b) => a.info.days - b.info.days);
}

function render() {
  const page = document.querySelector('#page-content');
  const routes = { overview:renderOverview, inventory:renderInventory, recipes:renderRecipes, family:renderFamily };
  page.innerHTML = (routes[state.route] || renderOverview)();
  document.querySelectorAll('[data-nav]').forEach(el => {
    const active = el.dataset.nav === state.route;
    el.classList.toggle('active', active);
    if (el.closest('nav')) {
      if (active) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    }
  });
  hydrateIcons(page);
  updateChrome();
}

function pageHeading(eyebrow, title, subtitle, actions='') {
  return `<div class="page-heading"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${subtitle}</p></div>${actions ? `<div class="heading-actions">${actions}</div>`:''}</div>`;
}


function foodThumbnail(item, className = 'food-thumb') {
  const id = itemFoodId(item);
  const photo = ingredientImagePaths[id]
    ? `<img src="${ingredientImagePaths[id]}" alt="" width="48" height="48" />`
    : icon('package');
  return `<span class="${className}" aria-hidden="true">${photo}</span>`;
}

function inventorySection(days) {
  if (days < 0) return 'expired';
  return days <= 3 ? 'urgent' : 'fresh';
}

function groupInventory(items) {
  const groups = {urgent:[], fresh:[], expired:[]};
  for (const item of items) groups[inventorySection(daysUntil(item.expiry))].push(item);
  return groups;
}

let inventoryUpdate;

function inventoryRow(item) {
  const expiry = expiryInfo(item);
  const changed = inventoryUpdate?.ids.includes(item.id);
  const details = [storageLabel(item),expiry.label].filter(Boolean).join(' · ');
  return `<article class="fridge-row${changed ? ' changed' : ''}">
    ${foodThumbnail(item)}
    <div class="fridge-row-name"><strong>${escapeHtml(item.name)}</strong><small>${details}</small></div>
    <strong class="fridge-qty">${item.qty} ${escapeHtml(item.unit)}</strong>
    <button class="more-button" data-action="item-menu" data-id="${escapeHtml(item.id)}" aria-label="管理${escapeHtml(item.name)}">${icon('chevron')}</button>
  </article>`;
}

function recipeListRow(recipe) {
  const {lead,matched,available} = recipe;
  const note = available && lead.days <= 7
    ? `${foodCatalog[lead.id][0]} · ${expiryInfo(lead.item).label}`
    : available ? `可用 ${matched} 种库存食材` : '需补充食材';
  return `<article class="recipe-card"><button class="recipe-open" data-action="recipe-detail" data-id="${recipe.id}">
    ${recipePhoto(recipe,'recipe-photo')}
    <span class="recipe-card-body"><strong>${recipe.name}</strong><small class="${available && lead.days<=3 ? 'recipe-soon' : ''}">${note}</small><span class="recipe-meta-line">${icon('clock')} ${recipe.time} 分钟 <span>· ${state.family.members} 人份</span></span></span>
    ${icon('chevron')}
  </button></article>`;
}

function renderOverview() {
  const today = new Date().getHours();
  const greeting = today < 12 ? '早上好' : today < 18 ? '下午好' : '晚上好';
  const groups = groupInventory([...state.inventory].sort((a,b)=>daysUntil(a.expiry)-daysUntil(b.expiry)));
  const soon = groups.urgent;
  const stats = [['urgent','即将到期',soon.length],['fresh','在库',groups.fresh.length],['expired','已过期',groups.expired.length]];
  const recipes = recommendedRecipes().filter(recipe=>recipe.available).slice(0,3);
  return `<section class="page today-page">
    <header class="today-heading">
      <div><h1>${greeting}！</h1><p>${escapeHtml(state.family.name)} · 冰箱概览</p></div>
      <button class="button primary" data-action="open-scanner">${icon('scan')} 识别食材</button>
    </header>
    <article class="fridge-summary">
      <button class="fridge-summary-title" data-nav="inventory">${icon('fridge')}<span><strong>我的冰箱</strong><small>${state.inventory.length} 种食材</small></span>${icon('chevron')}</button>
      <div class="fridge-stats">${stats.map(([key,label,total])=>`<button class="fridge-stat ${key}" data-action="go-to-inventory" data-filter="${key}"><strong>${total}</strong><span>${label}</span></button>`).join('')}</div>
    </article>
    <div class="today-content">
      <section class="today-soon">
        <div class="section-heading"><h2>优先使用</h2><button class="text-button" data-action="go-to-inventory" data-filter="urgent">查看全部 ${icon('chevron')}</button></div>
        ${soon.length ? `<div class="soon-grid">${soon.slice(0,3).map(item=>`<button class="soon-tile" data-action="item-menu" data-id="${escapeHtml(item.id)}">${foodThumbnail(item)}<strong>${escapeHtml(item.name)}</strong><small>${expiryInfo(item).label}</small></button>`).join('')}</div>` : '<p class="section-empty">未来 3 天没有到期食材。</p>'}
      </section>
      <section class="today-recipes">
        <div class="section-heading"><h2>为你推荐</h2><button class="text-button" data-nav="recipes">全部食谱 ${icon('chevron')}</button></div>
        <div class="recipe-list">${recipes.length ? recipes.map(recipeListRow).join('') : '<p class="section-empty">暂无适合当前库存和饮食限制的食谱。</p>'}</div>
      </section>
    </div>
  </section>`;
}

function renderInventory() {
  const sections = [['urgent','优先使用'],['fresh','在库'],['expired','已过期']];
  const filters = [['all','全部'],['蔬菜','蔬菜'],['水果','水果'],['乳制品','乳品'],['肉类','肉类'],['蛋类','蛋类'],['豆制品','豆制品'],['水产','水产'],['主食','主食'],['坚果','坚果'],['urgent','即将到期'],['fresh','在库'],['expired','已过期']];
  const sorted = [...state.inventory].sort((a,b)=>daysUntil(a.expiry)-daysUntil(b.expiry));
  const list = sorted.filter(item => {
    const matchesFilter = state.inventoryFilter === 'all' || item.category === state.inventoryFilter ||
      inventorySection(daysUntil(item.expiry)) === state.inventoryFilter;
    const matchesQuery = !state.inventoryQuery || `${item.name} ${item.category}`.toLowerCase().includes(state.inventoryQuery.toLowerCase()) ||
      (itemFoodId(item) && itemFoodId(item) === catalogId(state.inventoryQuery,state.foodMemory));
    return matchesFilter && matchesQuery;
  });
  const groups = groupInventory(list);
  return `<section class="page fridge-page">
    <header class="view-heading"><h1>我的冰箱</h1><button class="button secondary" data-action="manual-add">${icon('plus')} 手动添加</button></header>
    ${inventoryUpdate ? `<p class="inventory-feedback" role="status">${escapeHtml(inventoryUpdate.message)}</p>` : ''}
    <button class="fridge-camera" data-action="open-scanner">
      <img src="assets/cam-s1-white.png" alt="" width="64" height="58" />
      <span><strong>冰箱摄像头</strong><small>CAM S1 · 打开扫描台</small></span>${icon('chevron')}
    </button>
    <div class="fridge-filters" role="group" aria-label="筛选库存">${filters.map(([id,label])=>{
      const count = id === 'all' ? sorted.length : sorted.filter(item=>item.category === id || inventorySection(daysUntil(item.expiry)) === id).length;
      return `<button class="filter-tab ${state.inventoryFilter===id?'active':''}" aria-pressed="${state.inventoryFilter===id}" data-action="filter-inventory" data-filter="${id}">${label} (${count})</button>`;
    }).join('')}</div>
    ${list.length ? sections.map(([id,label])=>groups[id]?.length ? `<section class="fridge-group ${id}"><h2>${label} (${groups[id].length})</h2><div>${groups[id].map(inventoryRow).join('')}</div></section>` : '').join('') :
      '<p class="section-empty">没有符合当前筛选的食材。</p>'}
  </section>`;
}

let recipeQuery = '';
function recipeResults() {
  const list = recommendedRecipes(recipeFilters,recipeQuery);
  return list.length ? list.map(recipeListRow).join('') : '<p class="section-empty">没有符合搜索和饮食限制的食谱。</p>';
}

function renderRecipes() {
  return `<section class="page recipes-page">
    <header class="view-heading"><h1>食谱</h1></header>
    <h2 class="recipe-subheading">用冰箱食材做一餐</h2>
    <p class="recipe-intro">临期食材优先 · ${state.family.members} 人份</p>
    <label class="recipe-search">${icon('search')}<input id="recipe-query" type="search" aria-label="搜索食材或菜名" placeholder="搜索食材或菜名" value="${escapeHtml(recipeQuery)}" /></label>
    <div class="recipe-filter" role="group" aria-label="筛选食谱">
      <button class="filter-tab ${!recipeFilters.size?'active':''}" aria-pressed="${!recipeFilters.size}" data-action="recipe-filter" data-value="">全部</button>
      ${recipeTags.map(tag => `<button class="filter-tab ${recipeFilters.has(tag)?'active':''}" aria-pressed="${recipeFilters.has(tag)}" data-action="recipe-filter" data-value="${tag}">${tag}</button>`).join('')}
    </div>
    <div class="recipe-list">${recipeResults()}</div>
  </section>`;
}
const preferenceOptions = recipeTags.map(tag => [tag,'']);

function renderFamily() {
  return `<section class="page">
    ${pageHeading('Household Profile','家庭与口味','让每一次推荐更适合你们家的真实需要。',`<button class="button primary" data-action="save-family" aria-label="保存家庭设置">${icon('check')}<span>保存设置</span></button>`)}
    <div class="settings-layout"><div>
      <article class="card settings-section"><div class="section-heading"><div><h2>家庭资料</h2><p>用于计算食谱份量和采购建议</p></div></div><div class="form-grid"><div class="field"><label for="family-name">家庭名称</label><input id="family-name" value="${escapeHtml(state.family.name)}" /></div><div class="field"><label>家庭人数</label><div class="stepper"><button data-action="member-minus">−</button><strong id="member-count">${state.family.members}</strong><button data-action="member-plus">＋</button></div></div></div></article>
      <article class="card settings-section"><div class="section-heading"><div><h2>口味偏好</h2><p>可多选，用于食谱排序</p></div></div><div class="preference-grid">${preferenceOptions.map(([name,emoji])=>`<button class="preference-option ${state.family.preferences.includes(name)?'active':''}" data-action="toggle-preference" data-value="${name}" data-emoji="${emoji}"><i>✓</i><span>${name}</span></button>`).join('')}</div><div class="form-grid" style="margin-top:18px"><div class="field"><label for="dislikes">不喜欢的食材</label><input id="dislikes" value="${escapeHtml(state.family.dislikes || '')}" placeholder="例如：香菜、芹菜" /></div><div class="field"><label for="allergies">过敏或饮食限制</label><input id="allergies" value="${escapeHtml(state.family.allergies || '')}" placeholder="例如：花生过敏" /></div></div></article>
    </div><aside><article class="card device-detail"><h2>摄像头与设备</h2><div class="device-visual"><img src="assets/cam-s1-white.png" width="132" height="100" alt="雾白 CAM S1，左侧镜窗、右侧冰蓝状态灯与顶部遮片" /></div><p>雾白 CAM S1、手机与本机摄像头</p><button class="button primary full" data-action="open-scanner">打开扫描台</button></article><button class="text-button" style="margin:18px auto 0;display:block;color:var(--muted)" data-action="replay-onboarding">重新体验首次设置</button></aside></div>
  </section>`;
}

function openOverlay(html, centered=false) {
  closeScanner();
  document.querySelectorAll('.popover').forEach(popover => popover.remove());
  const root = document.querySelector('#overlay-root');
  root.innerHTML = `<div class="overlay ${centered?'centered':''}" data-action="overlay-backdrop">${html}</div>`;
  hydrateIcons(root);
  document.body.style.overflow = 'hidden';
}

function closeOverlay() {
  closeScanner();
  document.querySelector('#overlay-root').innerHTML='';
  document.body.style.overflow='';
  document.querySelectorAll('.popover').forEach(p=>p.remove());
}

function toast(message) {
  const root=document.querySelector('#toast-root');
  const el=document.createElement('div');
  el.className='toast'; el.innerHTML=`${icon('check')}<span>${escapeHtml(message)}</span>`; root.append(el);
  setTimeout(()=>el.remove(),3200);
}

function finishOnboarding() {
  state.onboardingDone = true;
  persist();
  closeOverlay();
  render();
}

function showOnboarding() {
  const prefs = state.family.preferences;
  const content = `
    <h1>先认识一下你的家</h1><p>告诉 StockLens 家庭人数与饮食偏好，AI 才能给出真正合适的食谱。</p>
    <div class="onboarding-fields"><div class="field"><label for="setup-name">家庭名称</label><input id="setup-name" value="${escapeHtml(state.family.name)}" /></div><div class="field"><label>家庭人数</label><div class="stepper"><button data-action="member-minus">−</button><strong id="member-count">${state.family.members}</strong><button data-action="member-plus">＋</button></div></div><div class="field"><label>常用口味（可多选）</label><div class="preference-grid">${preferenceOptions.map(([n,e])=>`<button class="preference-option ${prefs.includes(n)?'active':''}" data-action="toggle-preference" data-value="${n}" data-emoji="${e}"><i>✓</i><span>${n}</span></button>`).join('')}</div></div></div>
    <div class="field"><label for="setup-allergies">过敏与饮食禁忌</label><input id="setup-allergies" value="${escapeHtml(state.family.allergies || '')}" placeholder="用逗号分开，例如牛奶、鸡蛋" /></div>
    <div class="setup-actions"><button class="text-button" data-action="skip-onboarding">稍后设置</button><button class="button primary" data-action="onboarding-next">保存并进入</button></div>`;
  openOverlay(`<div class="onboarding" role="dialog" aria-modal="true" aria-label="家庭设置"><div class="onboarding-art"><div class="brand"><span class="brand-copy"><img class="nav-primary-logo" src="assets/stocklens-primary.svg" alt="StockLens" /><small>厨棱</small></span></div><div class="art-copy"><h2>记住每一份食材，<br>留住每一餐的精彩。</h2><p></p></div></div><div class="onboarding-form">${content}</div></div>`,true);
}

function showNotifications() {
  const reminders=activeReminders();
  const content = reminders.length ? reminders.map(({item,info}) => {
    const note = [storageLabel(item),formatDate(item.expiry) + '到期',
      info.days < 0 ? '请检查并清理' : info.days <= 3 ? '建议优先使用' : '剩 3 天时再次提醒'].filter(Boolean).join(' · ');
    return `<article class="notification-item">${foodThumbnail(item)}<div>
      <h3>${escapeHtml(item.name)} · ${info.label}</h3><p>${item.qty} ${escapeHtml(item.unit)} · ${note}</p>
      <button class="text-button" data-action="dismiss-reminder" data-id="${escapeHtml(item.id)}">知道了</button>
    </div></article>`;
  }).join('') : '<p class="section-empty">提醒已全部处理</p>';
  openOverlay(`<aside class="drawer"><div class="drawer-head"><div><p class="eyebrow">7 / 3 / 1 day alerts</p><h2>食材提醒</h2></div><button class="close-button" data-action="close-overlay">${icon('x')}</button></div><div class="notification-list">${content}</div></aside>`);
}

function manualAddModal() {
  const choices = Object.entries(foodCatalog).map(([id,[name]])=>`<option value="${id}">${name}</option>`).join('');
  const suggestions = [...state.foodMemory.map(entry=>entry.name),...Object.values(foodCatalog).map(([name])=>name)];
  openOverlay(`<div class="modal" style="max-width:520px"><div class="modal-head"><h2>手动添加食材</h2>
    <button class="close-button" data-action="close-overlay">${icon('x')}</button></div>
    <div class="modal-body"><div class="form-grid">
      <div class="field full"><label for="add-name">食材名称</label>
        <input id="add-name" list="food-suggestions" placeholder="例如：生菜" autofocus />
        <datalist id="food-suggestions">${suggestions.map(name=>`<option value="${escapeHtml(name)}"></option>`).join('')}</datalist></div>
      <div class="field full"><label for="add-match">对应食材</label>
        <select id="add-match"><option value="">未匹配</option>${choices}</select></div>
      <div class="field"><label for="add-category">分类</label><input id="add-category" placeholder="蔬菜" /></div>
      <div class="field"><label for="add-qty">数量</label><input id="add-qty" type="number" min="1" value="1" /></div>
      <div class="field full"><label for="add-expiry">到期日期</label><input id="add-expiry" type="date" value="${isoIn(7)}" /></div>
    </div></div><div class="modal-foot"><button class="button ghost" data-action="close-overlay">取消</button>
      <button class="button primary" data-action="confirm-manual-add">${icon('plus')} 加入库存</button></div></div>`,true);
  const input = document.querySelector('#add-name');
  const match = document.querySelector('#add-match');
  function updateFields() {
    const [,category,unit] = foodCatalog[match.value] || ['', '', '份'];
    document.querySelector('#add-category').value = category;
    document.querySelector('[for="add-qty"]').textContent = `数量（${unit}）`;
  }
  match.onchange = updateFields;
  input.oninput = () => {
    match.value = catalogId(input.value,state.foodMemory) || '';
    match.disabled = Boolean(catalogId(input.value));
    updateFields();
  };
}

function showItemMenu(id, source) {
  document.querySelectorAll('.popover').forEach(p=>p.remove());
  const item=state.inventory.find(i=>i.id===id); if(!item) return;
  const r=source.getBoundingClientRect();
  const p=document.createElement('div'); p.className='popover'; p.style.top=`${Math.min(r.bottom+5,innerHeight-160)}px`; p.style.left=`${Math.max(8,Math.min(r.left-130,innerWidth-180))}px`;
  p.innerHTML=`<button data-action="consume-item" data-id="${id}">${icon('check')} 标记已吃完</button><button data-action="edit-expiry" data-id="${id}">${icon('calendar')} 修改到期日</button><button class="danger-text" data-action="remove-item" data-id="${id}">${icon('trash')} 移出库存</button>`; document.body.append(p);
}

function editExpiry(id) {
  const item = state.inventory.find(entry => entry.id === id);
  if (!item) return;
  openOverlay(`<form id="expiry-form" class="modal" role="dialog" aria-modal="true" aria-labelledby="expiry-title">
    <div class="modal-head">
      <h2 id="expiry-title">修改到期日</h2>
      <button class="close-button" type="button" data-action="close-overlay" aria-label="关闭">${icon('x')}</button>
    </div>
    <div class="modal-body">
      <div class="field">
        <label for="expiry-date">${escapeHtml(item.name)} · ${item.qty} ${escapeHtml(item.unit)}</label>
        <input id="expiry-date" type="date" required max="9999-12-31" value="${escapeHtml(item.expiry || '')}" />
      </div>
    </div>
    <div class="modal-foot">
      <button type="button" class="button ghost" data-action="close-overlay">取消</button>
      <button type="submit" class="button primary">${icon('check')} 保存</button>
    </div>
  </form>`,true);
  const input = document.querySelector('#expiry-date');
  input.form.addEventListener('submit', event => {
    event.preventDefault();
    if (item.expiry !== input.value) item.edited = Date.now();
    item.expiry = input.value;
    inventoryUpdate = null;
    persist();
    closeOverlay();
    render();
    toast(`${item.name}的到期日已更新为 ${item.expiry}`);
  });
  input.focus();
}

function recipeDetail(id, cooking=false) {
  const recipe = recommendedRecipes().find(item => item.id === id);
  if (!recipe) return;
  const ingredients = recipe.ingredients.map(([name,qty,unit]) =>
    `<li><span>${name}</span><b>${recipeQuantity(qty,unit)} ${unit}</b></li>`).join('');
  openOverlay(`<aside class="drawer recipe-tutorial" role="dialog" aria-modal="true" aria-label="${recipe.name}">
    <button class="close-button tutorial-close" aria-label="关闭教程" data-action="close-overlay">${icon('x')}</button>${recipePhoto(recipe,'tutorial-photo')}${recipePhotoCredit(recipe)}
    <h2>${recipe.name}</h2><p>${recipe.desc}</p><p>${recipe.time} 分钟 · ${state.family.members} 人份 · ${recipe.tags.join(' · ')}</p>
    <h3>备料用量</h3><ul class="tutorial-ingredients">${ingredients}</ul><h3>${cooking ? '正在烹饪' : '烹饪步骤'}</h3>
    <ol class="tutorial-steps">${recipe.steps.map(step=>`<li>${step}</li>`).join('')}</ol>
    ${recipe.technique ? `<section class="recipe-technique"><h3>烹饪技法</h3><p>${escapeHtml(recipe.technique.tip)}</p><a class="button secondary" href="${escapeHtml(recipe.technique.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(recipe.technique.label)} ↗</a></section>` : ''}
    <h3>找视频教学</h3>${cookingVideos(recipe)}
    <button class="button primary full" data-action="${cooking ? 'complete-cooking' : 'start-cooking'}" data-id="${id}">${cooking ? '完成烹饪' : '开始烹饪'}</button>
  </aside>`);
}

document.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || !event.target.closest('button:not(:disabled), a[href]') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ring = document.createElement('span');
  ring.className = 'stocklens-tap';
  ring.setAttribute('aria-hidden', 'true');
  ring.style.left = event.clientX + 'px';
  ring.style.top = event.clientY + 'px';
  document.body.append(ring);
  ring.addEventListener('animationend', () => ring.remove(), {once:true});
  setTimeout(() => ring.remove(), 650);
}, {passive:true});

function deductBatches(batches, used) {
  const changed = [];
  for (const batch of batches) {
    if (used <= 0) break;
    const amount = Math.min(batch.qty,used);
    batch.qty = Number((batch.qty-amount).toFixed(2));
    used = Number((used-amount).toFixed(2));
    changed.push(batch.id);
  }
  return changed;
}

function finishInventoryUpdate(message,ids) {
  state.inventory = state.inventory.filter(item=>item.qty>0);
  state.route='inventory';
  state.inventoryFilter='all';
  state.inventoryQuery='';
  document.querySelector('#global-search').value='';
  inventoryUpdate = {message,ids};
  persist();
  closeOverlay();
  render();
  window.scrollTo({top:0});
}

function confirmCooking(id) {
  const recipe = recommendedRecipes().find(item=>item.id === id);
  if (!recipe) return;
  const rows = recipe.ingredients.map(([name,qty,unit,key]) => {
    if (!key) return '';
    const available = inventoryMatches(key).filter(item=>item.unit===unit).reduce((total,item)=>total+item.qty,0);
    if (!available) return '';
    return `<label class="food-count"><span>${name}</span><input type="number" min="0" max="${available}" step="any" required value="${Math.min(available,recipeQuantity(qty,unit))}" data-consume-id="${key}" data-unit="${unit}" /><span>${unit}</span></label>`;
  }).join('');
  openOverlay(`<form id="consume-form" class="modal card-pad"><h2>确认本次用量</h2>${rows || '<p>无可扣减的现有库存。</p>'}<div class="scan-controls"><button type="button" class="button secondary" data-action="close-overlay">取消</button><button class="button primary">完成并更新</button></div></form>`,true);
  document.querySelector('#consume-form').addEventListener('submit', event=>{
    event.preventDefault();
    const changed = [];
    for (const input of event.target.querySelectorAll('[data-consume-id]')) {
      const batches = inventoryMatches(input.dataset.consumeId).filter(item=>item.unit===input.dataset.unit)
        .sort((a,b)=>daysUntil(a.expiry)-daysUntil(b.expiry));
      changed.push(...deductBatches(batches,input.valueAsNumber));
    }
    state.cookedCount += 1;
    finishInventoryUpdate(changed.length ? '已更新本次用量' : '已完成烹饪，库存未变',changed);
  });
}

function handleAction(action, el, event) {
  switch(action) {
    case 'close-overlay': closeOverlay(); break;
    case 'overlay-backdrop': if(el===event.target) closeOverlay(); break;
    case 'show-notifications': showNotifications(); break;
    case 'open-scanner': openScanner(); break;
    case 'start-camera': void startScannerCamera(); break;
    case 'connect-scanner': void connectScanner(el); break;
    case 'scan-foods': startObservation(scannerSession,scannerSession.source); break;
    case 'toggle-live': toggleLiveScan(el); break;
    case 'phone-pair': void pairPhone(el); break;
    case 'recipe-filter':
      if (!el.dataset.value) recipeFilters.clear();
      else if (!recipeFilters.delete(el.dataset.value)) recipeFilters.add(el.dataset.value);
      render();
      document.querySelector(`[data-action="recipe-filter"][data-value="${el.dataset.value}"]`)?.focus();
      break;
    case 'manual-add': manualAddModal(); break;
    case 'go-to-inventory':
      inventoryUpdate = null;
      state.route = 'inventory';
      state.inventoryQuery = '';
      document.querySelector('#global-search').value = '';
      state.inventoryFilter = el.dataset.filter;
      render();
      window.scrollTo({top:0});
      break;
    case 'filter-inventory': {
      const scrollLeft = el.parentElement.scrollLeft;
      state.inventoryFilter = el.dataset.filter;
      render();
      document.querySelector('.fridge-filters').scrollLeft = scrollLeft;
      document.querySelector('.fridge-filters [aria-pressed="true"]').focus({preventScroll:true});
      break;
    }
    case 'item-menu': showItemMenu(el.dataset.id,el); break;
    case 'consume-item':
    case 'remove-item': {
      const item=state.inventory.find(i=>i.id===el.dataset.id);
      if (!item) return;
      item.qty=0;
      finishInventoryUpdate(`已${action==='consume-item'?'吃完':'移出'}${item.name}`,[]);
      break;
    }
    case 'edit-expiry': editExpiry(el.dataset.id); break;
    case 'dismiss-reminder': { const item=state.inventory.find(i=>i.id===el.dataset.id); if(item) state.dismissedReminders.push(reminderKey(item,daysUntil(item.expiry))); persist(); showNotifications(); break; }
    case 'recipe-detail': recipeDetail(el.dataset.id); break;
    case 'start-cooking': recipeDetail(el.dataset.id,true); toast('烹饪模式已开启，跟着步骤来吧'); break;
    case 'complete-cooking': confirmCooking(el.dataset.id); break;
    case 'member-minus': state.family.members=Math.max(1,state.family.members-1); el.closest('.stepper').querySelector('strong').textContent=state.family.members; break;
    case 'member-plus': state.family.members=Math.min(12,state.family.members+1); el.closest('.stepper').querySelector('strong').textContent=state.family.members; break;
    case 'toggle-preference': { const v=el.dataset.value; const p=state.family.preferences; if(p.includes(v)) state.family.preferences=p.filter(x=>x!==v); else state.family.preferences=[...p,v]; el.classList.toggle('active'); break; }
    case 'save-family': {
      state.family.name=document.querySelector('#family-name').value.trim()||'我的家'; state.family.dislikes=document.querySelector('#dislikes').value.trim(); state.family.allergies=document.querySelector('#allergies').value.trim(); persist(); render(); toast('家庭资料已保存，AI 推荐会自动更新'); break;
    }
    case 'onboarding-next':
      state.family.name = document.querySelector('#setup-name').value.trim() || '我的家';
      state.family.allergies = document.querySelector('#setup-allergies').value.trim();
      finishOnboarding();
      break;
    case 'skip-onboarding': finishOnboarding(); break;
    case 'replay-onboarding': showOnboarding(); break;
    case 'confirm-manual-add': {
      const name=document.querySelector('#add-name').value.trim(); if(!name){document.querySelector('#add-name').focus();return;}
      const input = document.querySelector('#add-qty');
      if (!input.reportValidity() || !input.value) { input.focus(); return; }
      const foodId = document.querySelector('#add-match').value || undefined;
      if (!catalogId(name)) {
        state.foodMemory = state.foodMemory.filter(entry=>normalizeName(entry.name)!==normalizeName(name));
        if (foodId) state.foodMemory.unshift({name,foodId});
      }
      const [,category,unit] = foodCatalog[foodId] || [name,'其他','份'];
      const batch = {id:`manual-${Date.now()}`,foodId,name,category:document.querySelector('#add-category').value.trim()||category,
        qty:input.valueAsNumber,unit,added:isoIn(0),expiry:document.querySelector('#add-expiry').value,location:'手动添加'};
      state.inventory.push(batch);
      finishInventoryUpdate(`已放入 ${batch.qty} ${unit}${name}`,[batch.id]);
      break;
    }
  }
}

document.addEventListener('input', event => {
  if (event.target.id !== 'recipe-query') return;
  recipeQuery = event.target.value;
  document.querySelector('.recipes-page .recipe-list').innerHTML = recipeResults();
});

document.addEventListener('click',(event)=>{
  const nav=event.target.closest('[data-nav]');
  if (nav && state.route !== 'recipes') recipeQuery = '';
  if(nav){ inventoryUpdate=null; state.route=nav.dataset.nav; state.inventoryFilter='all'; state.inventoryQuery=''; document.querySelector('#global-search').value=''; closeOverlay(); render(); window.scrollTo({top:0,behavior:'smooth'}); return; }
  const actionEl=event.target.closest('[data-action]');
  if(actionEl){ handleAction(actionEl.dataset.action,actionEl,event); return; }
  if(!event.target.closest('.popover')) document.querySelectorAll('.popover').forEach(p=>p.remove());
});

document.addEventListener('keydown',(event)=>{
  if(event.key==='Escape') closeOverlay();
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();document.querySelector('#global-search')?.focus();}
});

document.querySelector('#notification-button').addEventListener('click',showNotifications);
document.querySelector('#global-search').addEventListener('input',(event)=>{
  state.inventoryQuery=event.target.value.trim();
  if(state.inventoryQuery){state.route='inventory';state.inventoryFilter='all';render();}
  else if(state.route==='inventory') render();
});

hydrateIcons();
render();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('./sw.js').catch(console.warn);
if (!state.onboardingDone) showOnboarding();
