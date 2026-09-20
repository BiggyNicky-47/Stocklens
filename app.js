const ICONS = {
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 18 2 18 2c1.2 5.5-.5 10.6-5.1 12.5"/><path d="M2 21c0-3 1.85-5.36 5.08-6.94C9.2 13.02 12 12 16 9"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
  package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  sparkles: '<path d="m12 3-1.9 5.1L5 10l5.1 1.9L12 17l1.9-5.1L19 10l-5.1-1.9Z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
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
const isoIn = (days) => {
  const d = new Date(Date.now() + days * day);
  d.setHours(12, 0, 0, 0);
  return d.toISOString().slice(0, 10);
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
  family: { name:'Nick 的家', members:4, preferences:['清淡健康','亚洲风味'], dislikes:'香菜', allergies:'' },
  inventory: defaultInventory(),
  cameraConnected: true,
  onboardingDone: false,
  dismissedReminders: [],
  cookedCount: 0,
};

const stored = localStorage.getItem('stocklens-state-v1');
let state;
try { state = stored ? { ...baseState, ...JSON.parse(stored) } : structuredClone(baseState); }
catch { state = structuredClone(baseState); }

const recipes = [
  {
    id:'salmon-bowl', name:'香煎三文鱼菠菜碗', emoji:'🍛', art:'#dce9d6', match:96, time:25, difficulty:'简单', calories:486,
    desc:'优先消耗今日临期的三文鱼和嫩菠菜，清爽但有满足感。', tags:['高蛋白','清淡健康'], uses:['salmon','spinach','eggs'],
    ingredients:[['salmon','三文鱼 2 块'],['spinach','嫩菠菜 1 袋'],['eggs','鸡蛋 2 枚'],[null,'米饭 2 碗'],[null,'低盐酱油 1 勺']],
    steps:['三文鱼擦干，撒少量盐和黑胡椒，静置 5 分钟。','平底锅中火加热，将三文鱼每面煎 3–4 分钟。','菠菜快速炒软，鸡蛋煮至溏心。','铺好米饭，依次放上菠菜、三文鱼和溏心蛋，淋少量酱汁。']
  },
  {
    id:'tomato-tofu', name:'番茄滑蛋豆腐煲', emoji:'🍲', art:'#f5e4d5', match:92, time:20, difficulty:'简单', calories:368,
    desc:'柔软暖胃的一锅料理，番茄自然酸甜，适合全家共享。', tags:['亚洲风味','一锅料理'], uses:['tomato','tofu','eggs'],
    ingredients:[['tomato','番茄 3 个'],['tofu','嫩豆腐 1 盒'],['eggs','鸡蛋 3 枚'],[null,'葱花 少许'],[null,'盐 适量']],
    steps:['番茄切块，豆腐切成大块，鸡蛋打散备用。','锅中少油炒软番茄，加半碗水煮沸。','轻轻放入豆腐焖 5 分钟。','沿锅边淋入蛋液，凝固后轻推，调味即可。']
  },
  {
    id:'blueberry-yogurt', name:'蓝莓酸奶早餐杯', emoji:'🫐', art:'#e8e3f3', match:89, time:8, difficulty:'零难度', calories:245,
    desc:'8 分钟完成的清爽早餐，刚好用掉临期蓝莓和酸奶。', tags:['早餐','低负担'], uses:['blueberry','yogurt'],
    ingredients:[['blueberry','蓝莓 1 盒'],['yogurt','原味酸奶 2 杯'],[null,'即食燕麦 40g'],[null,'蜂蜜 1 小勺']],
    steps:['蓝莓洗净并吸干表面水分。','杯底铺一层酸奶，再加入燕麦和蓝莓。','重复分层，顶部点缀蓝莓，按口味淋少量蜂蜜。']
  },
  {
    id:'chicken-broccoli', name:'黑椒鸡胸西兰花', emoji:'🥗', art:'#e3eddb', match:85, time:28, difficulty:'简单', calories:412,
    desc:'高蛋白家常搭配，清爽脆嫩，工作日晚餐很合适。', tags:['高蛋白','健身友好'], uses:['chicken','broccoli'],
    ingredients:[['chicken','鸡胸肉 2 块'],['broccoli','西兰花 1 颗'],[null,'蒜末 1 勺'],[null,'黑胡椒 适量']],
    steps:['鸡胸肉切片，用黑胡椒和少量盐腌 10 分钟。','西兰花焯水 1 分钟捞出。','热锅少油将鸡胸肉煎熟，加入蒜末。','倒入西兰花快速翻炒均匀即可。']
  },
  {
    id:'avocado-egg', name:'牛油果溏心蛋吐司', emoji:'🥑', art:'#e8edcf', match:82, time:12, difficulty:'零难度', calories:330,
    desc:'奶油般绵密的牛油果，搭配溏心蛋做快速早午餐。', tags:['早午餐','西式'], uses:['avocado','eggs'],
    ingredients:[['avocado','牛油果 1 个'],['eggs','鸡蛋 2 枚'],[null,'全麦吐司 2 片'],[null,'黑胡椒 少许']],
    steps:['鸡蛋水开后煮 6 分钟，捞出过冷水。','牛油果压泥，加少量盐和黑胡椒。','吐司烤至金黄，涂上牛油果泥。','溏心蛋切半放上，撒黑胡椒即可。']
  },
  {
    id:'cheese-omelet', name:'芝士蔬菜烘蛋', emoji:'🍳', art:'#f3e7c9', match:78, time:22, difficulty:'中等', calories:395,
    desc:'把冰箱零散蔬菜一次用完，蓬松咸香，适合周末早午餐。', tags:['减少浪费','西式'], uses:['eggs','cheese','tomato','spinach'],
    ingredients:[['eggs','鸡蛋 4 枚'],['cheese','芝士 40g'],['tomato','番茄 1 个'],['spinach','嫩菠菜 半袋']],
    steps:['鸡蛋打散，加入芝士碎和少量黑胡椒。','蔬菜切小块，平底锅炒至断生。','倒入蛋液，小火加盖焖 6–8 分钟。','蛋液凝固后关火，静置 2 分钟再切块。']
  }
];

function persist() {
  localStorage.setItem('stocklens-state-v1', JSON.stringify({
    family: state.family, inventory: state.inventory, cameraConnected: state.cameraConnected,
    onboardingDone: state.onboardingDone, dismissedReminders: state.dismissedReminders, cookedCount: state.cookedCount
  }));
  updateChrome();
}

function daysUntil(date) {
  const today = new Date(); today.setHours(0,0,0,0);
  const target = new Date(`${date}T00:00:00`);
  return Math.ceil((target - today) / day);
}

function expiryInfo(item) {
  const d = daysUntil(item.expiry);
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
    .filter(({item,info}) => info.days <= 7 && !state.dismissedReminders.includes(`${item.id}-${item.expiry}`))
    .sort((a,b) => a.info.days - b.info.days);
}

function render() {
  const page = document.querySelector('#page-content');
  const routes = { overview:renderOverview, inventory:renderInventory, recipes:renderRecipes, family:renderFamily };
  page.innerHTML = (routes[state.route] || renderOverview)();
  document.querySelectorAll('[data-nav]').forEach(el => el.classList.toggle('active', el.dataset.nav === state.route));
  hydrateIcons(page);
  updateChrome();
}

function pageHeading(eyebrow, title, subtitle, actions='') {
  return `<div class="page-heading"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${subtitle}</p></div>${actions ? `<div class="heading-actions">${actions}</div>`:''}</div>`;
}

function inventoryRow(item) {
  const e = expiryInfo(item);
  return `<div class="inventory-row">
    <div class="food-cell"><div class="food-thumb"><span>${item.emoji}</span></div><span><strong>${item.name}</strong><small>${item.category} · ${item.location}</small></span></div>
    <div class="stock-meter"><div><i style="width:${item.stock}%"></i></div><span>${item.qty}${item.unit} · 约 ${item.stock}%</span></div>
    <div class="expiry-cell"><span class="status-badge ${e.className}">${e.label}</span><small>${formatDate(item.expiry)} 到期</small></div>
    <button class="more-button" data-action="item-menu" data-id="${item.id}" aria-label="管理${item.name}">${icon('more')}</button>
  </div>`;
}

function renderOverview() {
  const sorted = [...state.inventory].sort((a,b)=>daysUntil(a.expiry)-daysUntil(b.expiry));
  const expiring = sorted.filter(i => daysUntil(i.expiry) <= 3).slice(0,3);
  const urgentCount = state.inventory.filter(i => daysUntil(i.expiry) <= 3).length;
  return `<section class="page">
    ${pageHeading('StockLens · Today', `早上好，${state.family.name.replace(' 的家','')} 👋`, '冰箱状态良好，今天可以优先处理几样临期食材。',
      `<button class="button secondary" data-action="manual-add" aria-label="手动添加食材">${icon('plus')}<span>手动添加</span></button><button class="button primary" data-action="open-scanner" aria-label="扫描冰箱">${icon('scan')}<span>扫描冰箱</span></button>`)}
    <div class="stats-grid">
      <article class="stat-card"><span class="icon-wrap">${icon('package')}</span><strong class="stat-value">${state.inventory.length}<small>种</small></strong><p class="stat-label">当前食材</p><p class="stat-trend">刚刚通过摄像头同步</p></article>
      <article class="stat-card"><span class="icon-wrap orange">${icon('alert')}</span><strong class="stat-value">${urgentCount}<small>种</small></strong><p class="stat-label">3 天内到期</p><p class="stat-trend" style="color:#b56a2d">建议优先使用</p></article>
      <article class="stat-card"><span class="icon-wrap lime">${icon('trend')}</span><strong class="stat-value">18<small>天</small></strong><p class="stat-label">连续零浪费</p><p class="stat-trend">比上月减少 21%</p></article>
      <article class="stat-card"><span class="icon-wrap blue">${icon('chef')}</span><strong class="stat-value">${recipes.length}<small>份</small></strong><p class="stat-label">今日 AI 食谱</p><p class="stat-trend">已按家庭偏好生成</p></article>
    </div>
    ${expiring.length ? `<div class="alert-strip"><span class="alert-symbol">${icon('bell')}</span><span class="alert-copy"><strong>${urgentCount} 样食材即将过期</strong><small>已按 7 / 3 / 1 天设置提醒</small></span><div class="expiry-pills">${expiring.map(i=>`<div class="expiry-pill"><span class="food-emoji">${i.emoji}</span><span>${i.name}<b>${expiryInfo(i).label}</b></span></div>`).join('')}</div><button class="text-button" data-action="show-notifications">查看提醒 →</button></div>`:''}
    <div class="overview-grid">
      <article class="card card-pad">
        <div class="section-heading"><div><h2>近期食材</h2><p>按过期时间智能排序</p></div><button class="text-button" data-nav="inventory">查看全部 →</button></div>
        <div class="inventory-rows">${sorted.slice(0,5).map(inventoryRow).join('')}</div>
      </article>
      <article class="card recipe-feature">
        <div class="card-pad"><span class="ai-label">${icon('sparkles')} AI 今日推荐</span><div class="recipe-hero-art"><span>${recipes[0].emoji}</span></div><h2>${recipes[0].name}</h2><p>${recipes[0].desc}</p><div class="recipe-meta"><span>${icon('clock')} ${recipes[0].time} 分钟</span><span>${icon('chef')} ${recipes[0].difficulty}</span></div><div class="match-row"><b class="match-ring">${recipes[0].match}%</b><span>匹配现有食材<br>可优先消耗 ${recipes[0].uses.filter(id=>state.inventory.some(i=>i.id===id)).length} 样库存</span><button class="button" data-action="recipe-detail" data-id="${recipes[0].id}">查看食谱 ${icon('arrow')}</button></div></div>
      </article>
    </div>
    <div class="quick-actions">
      <button class="quick-action" data-action="open-scanner"><span>${icon('camera')}</span><span><strong>扫描冰箱</strong><small>自动识别新增食材</small></span></button>
      <button class="quick-action" data-nav="recipes"><span>${icon('sparkles')}</span><span><strong>生成晚餐食谱</strong><small>根据库存与口味推荐</small></span></button>
      <button class="quick-action" data-nav="family"><span>${icon('users')}</span><span><strong>更新家庭偏好</strong><small>${state.family.members} 人 · ${state.family.preferences.join(' / ')}</small></span></button>
    </div>
  </section>`;
}

function renderInventory() {
  const filters = [['all','全部'],['urgent','临期'],['蔬菜','蔬菜'],['水果','水果'],['乳制品','乳制品'],['肉类','肉类']];
  let list = [...state.inventory].sort((a,b)=>daysUntil(a.expiry)-daysUntil(b.expiry));
  if (state.inventoryFilter === 'urgent') list = list.filter(i=>daysUntil(i.expiry)<=7);
  else if (state.inventoryFilter !== 'all') list = list.filter(i=>i.category===state.inventoryFilter);
  if (state.inventoryQuery) list = list.filter(i=>`${i.name}${i.category}`.toLowerCase().includes(state.inventoryQuery.toLowerCase()));
  return `<section class="page">
    ${pageHeading('Smart Inventory','智能库存','来自冰箱摄像头的实时食材记录与保质期管理。',`<button class="button secondary" data-action="manual-add" aria-label="手动添加食材">${icon('plus')}<span>手动添加</span></button><button class="button primary" data-action="open-scanner" aria-label="扫描更新库存">${icon('scan')}<span>扫描更新</span></button>`)}
    <div class="toolbar"><div class="filter-tabs">${filters.map(([v,l])=>`<button class="filter-tab ${state.inventoryFilter===v?'active':''}" data-action="filter-inventory" data-filter="${v}">${l}${v==='all'?` · ${state.inventory.length}`:''}</button>`).join('')}</div><span class="toolbar-spacer"></span><div class="view-toggle"><button class="active" aria-label="卡片视图">${icon('grid')}</button><button aria-label="列表视图">${icon('list')}</button></div></div>
    <div class="inventory-grid">${list.length ? list.map(item=>{
      const e=expiryInfo(item);
      return `<article class="food-card"><div class="food-card-head"><div class="food-thumb"><span>${item.emoji}</span></div><button class="more-button" data-action="item-menu" data-id="${item.id}">${icon('more')}</button></div><h3>${item.name}</h3><small>${item.category} · ${item.location}</small><div class="food-card-bottom"><span>${item.qty}${item.unit} · 约 ${item.stock}%</span><b class="status-badge ${e.className}">${e.label}</b></div></article>`;
    }).join('') : `<div class="empty-state"><div><span class="icon-wrap">${icon('search')}</span><h3>没有找到食材</h3><p>换个分类，或扫描冰箱添加新食材。</p><button class="button primary" data-action="open-scanner">${icon('scan')} 扫描冰箱</button></div></div>`}</div>
  </section>`;
}

function recipeCard(r) {
  const available = r.uses.filter(id=>state.inventory.some(i=>i.id===id));
  return `<article class="recipe-card" data-action="recipe-detail" data-id="${r.id}" tabindex="0"><div class="recipe-art" style="--art-bg:${r.art}"><span class="ai-chip">${icon('sparkles')} AI 匹配</span><span class="recipe-match">${r.match}%</span><span class="dish">${r.emoji}</span></div><div class="recipe-card-body"><h3>${r.name}</h3><p>${r.desc}</p><div class="ingredient-tags">${available.slice(0,3).map(id=>{const i=state.inventory.find(x=>x.id===id);return `<span class="${daysUntil(i.expiry)<=3?'expiring':''}">${i.emoji} ${i.name}</span>`}).join('')}</div><div class="recipe-card-foot"><span>${icon('clock')} ${r.time} 分钟</span><span>${icon('chef')} ${r.difficulty}</span><b>查看 →</b></div></div></article>`;
}

function renderRecipes() {
  return `<section class="page">
    ${pageHeading('AI Recipe Lab','食谱灵感','用现有库存，做更合口味、也更少浪费的一餐。',`<button class="button secondary" data-nav="family" aria-label="调整家庭偏好">${icon('settings')}<span>调整偏好</span></button><button class="button primary" data-action="regenerate-recipes" aria-label="重新生成食谱">${icon('refresh')}<span>重新生成</span></button>`)}
    <div class="taste-summary"><span>${icon('sparkles')}</span><span><strong>已为 ${state.family.members} 人家庭个性化生成</strong><small>偏好：${state.family.preferences.join('、') || '尚未选择'}${state.family.dislikes ? ` · 不喜欢：${state.family.dislikes}`:''}</small></span><button class="text-button" data-nav="family">编辑偏好</button></div>
    <div class="recipe-grid">${recipes.map(recipeCard).join('')}</div>
  </section>`;
}

const preferenceOptions = [['清淡健康','🥗'],['亚洲风味','🍜'],['高蛋白','🥩'],['快手料理','⏱️'],['素食为主','🥦'],['儿童友好','🧒']];

function renderFamily() {
  return `<section class="page">
    ${pageHeading('Household Profile','家庭与口味','让每一次推荐更适合你们家的真实需要。',`<button class="button primary" data-action="save-family" aria-label="保存家庭设置">${icon('check')}<span>保存设置</span></button>`)}
    <div class="settings-layout"><div>
      <article class="card settings-section"><div class="section-heading"><div><h2>家庭资料</h2><p>用于计算食谱份量和采购建议</p></div></div><div class="form-grid"><div class="field"><label for="family-name">家庭名称</label><input id="family-name" value="${state.family.name}" /></div><div class="field"><label>家庭人数</label><div class="stepper"><button data-action="member-minus">−</button><strong id="member-count">${state.family.members}</strong><button data-action="member-plus">＋</button></div></div></div></article>
      <article class="card settings-section"><div class="section-heading"><div><h2>口味偏好</h2><p>可多选，AI 会综合匹配</p></div></div><div class="preference-grid">${preferenceOptions.map(([name,emoji])=>`<button class="preference-option ${state.family.preferences.includes(name)?'active':''}" data-action="toggle-preference" data-value="${name}" data-emoji="${emoji}"><i>✓</i><span>${name}</span></button>`).join('')}</div><div class="form-grid" style="margin-top:18px"><div class="field"><label for="dislikes">不喜欢的食材</label><input id="dislikes" value="${state.family.dislikes || ''}" placeholder="例如：香菜、芹菜" /></div><div class="field"><label for="allergies">过敏或饮食限制</label><input id="allergies" value="${state.family.allergies || ''}" placeholder="例如：花生过敏" /></div></div></article>
    </div><aside><article class="card device-detail"><div class="section-heading"><div><h2>配套摄像头</h2><p>StockLens Cam S1</p></div><span class="status-badge">在线</span></div><div class="device-illustration"><span class="live-chip">● LIVE</span>${icon('camera')}<i class="scan-line"></i></div><div class="device-info-list"><div class="device-info-row"><span>连接状态</span><b class="online">● 已连接</b></div><div class="device-info-row"><span>上次同步</span><b>刚刚</b></div><div class="device-info-row"><span>网络</span><b>Home_5G · 良好</b></div><div class="device-info-row"><span>固件版本</span><b>v1.4.2</b></div></div><button class="button secondary full" data-action="open-scanner">${icon('eye')} 查看摄像头</button></article><button class="text-button" style="margin:18px auto 0;display:block;color:var(--muted)" data-action="replay-onboarding">重新体验首次设置</button></aside></div>
  </section>`;
}

function openOverlay(html, centered=false) {
  const root = document.querySelector('#overlay-root');
  root.innerHTML = `<div class="overlay ${centered?'centered':''}" data-action="overlay-backdrop">${html}</div>`;
  hydrateIcons(root);
  document.body.style.overflow = 'hidden';
}

function closeOverlay() {
  document.querySelector('#overlay-root').innerHTML='';
  document.body.style.overflow='';
  document.querySelectorAll('.popover').forEach(p=>p.remove());
}

function toast(message) {
  const root=document.querySelector('#toast-root');
  const el=document.createElement('div');
  el.className='toast'; el.innerHTML=`${icon('check')}<span>${message}</span>`; root.append(el);
  setTimeout(()=>el.remove(),3200);
}

function showOnboarding(step=1) {
  const prefs = state.family.preferences;
  const content = step===1 ? `
    <div class="setup-progress"><b>01</b><i style="--progress:50%"></i><span>02</span></div><h1>先认识一下你的家</h1><p>告诉 StockLens 家庭人数与饮食偏好，AI 才能给出真正合适的食谱。</p>
    <div class="onboarding-fields"><div class="field"><label for="setup-name">家庭名称</label><input id="setup-name" value="${state.family.name}" /></div><div class="field"><label>家庭人数</label><div class="stepper"><button data-action="member-minus">−</button><strong id="member-count">${state.family.members}</strong><button data-action="member-plus">＋</button></div></div><div class="field"><label>常用口味（可多选）</label><div class="preference-grid">${preferenceOptions.slice(0,4).map(([n,e])=>`<button class="preference-option ${prefs.includes(n)?'active':''}" data-action="toggle-preference" data-value="${n}" data-emoji="${e}"><i>✓</i><span>${n}</span></button>`).join('')}</div></div></div>
    <div class="setup-actions"><button class="text-button" data-action="finish-demo">使用演示数据</button><button class="button primary" data-action="onboarding-next">下一步 ${icon('arrow')}</button></div>` : `
    <div class="setup-progress"><b>01</b><i style="--progress:100%"></i><b>02</b></div><h1>连接 StockLens 摄像头</h1><p>把配套摄像头固定在冰箱内侧，StockLens 会在开关门时自动识别食材变化。</p>
    <div class="camera-pairing"><span>${icon('camera')}</span><div><strong>StockLens Cam S1</strong><small>已发现附近设备 · 信号良好</small></div><b class="pairing-code">SL-7K2</b></div>
    <div style="padding:13px;border-radius:12px;background:var(--green-soft);color:var(--green-dark);font-size:9px;line-height:1.7">${icon('wifi')} 摄像头画面仅用于食材识别，隐私区域不会上传到云端。</div>
    <div class="setup-actions"><button class="text-button" data-action="onboarding-back">返回</button><button class="button primary" data-action="connect-camera">${icon('wifi')} 连接摄像头</button></div>`;
  openOverlay(`<div class="onboarding"><div class="onboarding-art"><div class="brand"><span class="brand-mark">${icon('leaf')}</span><span class="brand-copy"><strong>StockLens</strong><small>SMART PANTRY</small></span></div><div class="art-copy"><h2>看得见库存，<br>想得到下一餐。</h2><p>从摄像头识别到 AI 食谱，让每一样食材都被好好使用。</p></div><div class="workflow-dots"><span class="active"></span><span class="${step===2?'active':''}"></span></div></div><div class="onboarding-form">${content}</div></div>`,true);
}

function openScanner() {
  openOverlay(`<div class="modal scanner-modal"><div class="scanner-layout"><section class="camera-feed"><div class="camera-header"><span class="live-label"><i></i> LIVE · CAM S1</span><small>1080p · 自动对焦</small></div><div class="target-frame"></div><div class="camera-footer"><p>确认冰箱内部清晰可见后开始识别</p><button class="shutter" data-action="run-scan" aria-label="开始扫描"><span>${icon('scan')}</span></button></div></section><section class="scan-results" id="scan-results"><div class="drawer-head"><div><p class="eyebrow">Visual Recognition</p><h2>识别食材</h2></div><button class="close-button" data-action="close-overlay">${icon('x')}</button></div><div class="scan-idle"><span>${icon('camera')}</span><h3>准备扫描</h3><p>AI 将自动识别食材名称、数量<br>并估算建议保质期。</p></div></section></div></div>`,true);
}

const scannedFoods = [
  {id:'carrot',name:'胡萝卜',emoji:'🥕',category:'蔬菜',qty:3,unit:'根',expiry:isoIn(12),stock:100,location:'保鲜抽屉',confidence:98},
  {id:'strawberry',name:'草莓',emoji:'🍓',category:'水果',qty:1,unit:'盒',expiry:isoIn(4),stock:100,location:'冷藏上层',confidence:96},
  {id:'oatmilk',name:'燕麦奶',emoji:'🥛',category:'饮品',qty:1,unit:'瓶',expiry:isoIn(9),stock:100,location:'冰箱门',confidence:93}
];

function runScan() {
  const panel=document.querySelector('#scan-results');
  panel.innerHTML=`<div class="drawer-head"><div><p class="eyebrow">Visual Recognition</p><h2>正在分析画面</h2></div><button class="close-button" data-action="close-overlay">${icon('x')}</button></div><div class="scan-idle"><div class="progress-orb">${icon('sparkles')}</div><h3 style="margin-top:18px">AI 正在识别食材…</h3><p>匹配食材种类与建议保质期</p></div>`;
  setTimeout(()=>{
    if(!document.querySelector('#scan-results')) return;
    panel.innerHTML=`<div class="drawer-head"><div><p class="eyebrow">3 items found</p><h2>确认识别结果</h2></div><button class="close-button" data-action="close-overlay">${icon('x')}</button></div><p>检查名称与预计到期日，然后加入库存。</p><div class="detection-list">${scannedFoods.map(f=>`<div class="detection-row"><span class="food-emoji">${f.emoji}</span><span><strong>${f.name} · ${f.qty}${f.unit}</strong><small>预计到期 <input type="date" data-scan-date="${f.id}" value="${f.expiry}" style="border:0;background:transparent;color:inherit;font-size:8px" /></small></span><b class="confidence">${f.confidence}%</b></div>`).join('')}</div><div class="scan-result-actions"><button class="button ghost" data-action="run-scan">重新扫描</button><button class="button primary" data-action="confirm-scan">${icon('check')} 加入 3 样食材</button></div>`;
    hydrateIcons(panel);
  },1400);
}

function confirmScan() {
  scannedFoods.forEach(food=>{
    const input=document.querySelector(`[data-scan-date="${food.id}"]`);
    const item={...food,expiry:input?.value||food.expiry}; delete item.confidence;
    const existing=state.inventory.find(i=>i.id===item.id);
    if(existing){ existing.qty+=item.qty; existing.stock=100; existing.expiry=item.expiry; }
    else state.inventory.push(item);
  });
  persist(); closeOverlay(); state.route='inventory'; state.inventoryFilter='all'; render();
  toast('已识别并加入 3 样食材，库存已同步');
}

function showNotifications() {
  const reminders=activeReminders();
  const content=reminders.length ? reminders.map(({item,info})=>`<article class="notification-item"><span class="notification-icon ${info.days<=1?'red':''}">${icon('alert')}</span><div><h3>${item.name}${info.days<=1?'即将到期':`还有 ${info.days} 天到期`}</h3><p>${item.qty}${item.unit} ${item.name}将在 ${formatDate(item.expiry)} 到期。${info.days<=3?'建议优先加入下一餐。':'我们会在剩 3 天和 1 天时再次提醒。'}</p><time>${info.days<=1?'1 天提醒':info.days<=3?'3 天提醒':'7 天提醒'}</time> · <button class="text-button" data-action="dismiss-reminder" data-id="${item.id}">知道了</button></div></article>`).join('') : `<div class="empty-state" style="min-height:300px"><div><span class="icon-wrap">${icon('check')}</span><h3>提醒已全部处理</h3><p>新的临期提醒会出现在这里。</p></div></div>`;
  openOverlay(`<aside class="drawer"><div class="drawer-head"><div><p class="eyebrow">7 / 3 / 1 day alerts</p><h2>食材提醒</h2></div><button class="close-button" data-action="close-overlay">${icon('x')}</button></div><div class="notification-list">${content}</div></aside>`);
}

function manualAddModal() {
  openOverlay(`<div class="modal" style="max-width:520px"><div class="modal-head"><h2>手动添加食材</h2><button class="close-button" data-action="close-overlay">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="field full"><label for="add-name">食材名称</label><input id="add-name" placeholder="例如：生菜" autofocus /></div><div class="field"><label for="add-category">分类</label><input id="add-category" placeholder="蔬菜" /></div><div class="field"><label for="add-qty">数量</label><input id="add-qty" type="number" min="1" value="1" /></div><div class="field full"><label for="add-expiry">到期日期</label><input id="add-expiry" type="date" value="${isoIn(7)}" /></div></div></div><div class="modal-foot"><button class="button ghost" data-action="close-overlay">取消</button><button class="button primary" data-action="confirm-manual-add">${icon('plus')} 加入库存</button></div></div>`,true);
}

function showItemMenu(id, source) {
  document.querySelectorAll('.popover').forEach(p=>p.remove());
  const item=state.inventory.find(i=>i.id===id); if(!item) return;
  const r=source.getBoundingClientRect();
  const p=document.createElement('div'); p.className='popover'; p.style.top=`${Math.min(r.bottom+5,innerHeight-160)}px`; p.style.left=`${Math.min(r.left-130,innerWidth-180)}px`;
  p.innerHTML=`<button data-action="consume-item" data-id="${id}">${icon('check')} 标记已吃完</button><button data-action="edit-expiry" data-id="${id}">${icon('calendar')} 修改到期日</button><button class="danger-text" data-action="remove-item" data-id="${id}">${icon('trash')} 移出库存</button>`; document.body.append(p);
}

function recipeDetail(id, cooking=false) {
  const r=recipes.find(x=>x.id===id); if(!r) return;
  const ingredients=r.ingredients.map(([iid,label])=>`<label class="ingredient-check"><input type="checkbox" ${iid&&state.inventory.some(i=>i.id===iid)?'checked':''} data-used-id="${iid||''}" /> <span>${label}</span><small>${iid&&state.inventory.some(i=>i.id===iid)?'库存已有':'需准备'}</small></label>`).join('');
  openOverlay(`<aside class="drawer"><div class="recipe-detail-hero" style="--art-bg:${r.art}"><span>${r.emoji}</span></div><div class="detail-title-row"><div><p class="eyebrow">AI PERSONALIZED RECIPE</p><h2>${r.name}</h2><p>${r.desc}</p></div><b class="score-pill">${r.match}%<br>匹配</b></div><div class="detail-meta"><span><b>${r.time} 分钟</b>总用时</span><span><b>${state.family.members} 人份</b>家庭份量</span><span><b>${r.calories} kcal</b>每人约</span></div><section class="detail-section"><h3>所需食材</h3><div class="ingredient-checklist">${ingredients}</div></section><section class="detail-section"><h3>烹饪步骤</h3><ol class="steps">${r.steps.map(s=>`<li>${s}</li>`).join('')}</ol></section><div style="height:82px"></div><div style="position:sticky;bottom:-25px;margin:0 -25px -25px;padding:16px 25px;background:white;border-top:1px solid var(--line)"><button class="button primary full" data-action="${cooking?'complete-cooking':'start-cooking'}" data-id="${r.id}">${icon(cooking?'check':'chef')} ${cooking?'完成烹饪并更新库存':'开始烹饪'}</button></div></aside>`);
}

function confirmCooking(id) {
  const r=recipes.find(x=>x.id===id); if(!r) return;
  const used=r.uses.filter(i=>state.inventory.some(x=>x.id===i));
  openOverlay(`<div class="modal" style="max-width:500px"><div class="modal-body cook-complete"><span class="success-mark">${icon('check')}</span><h2>完成一道好菜！</h2><p>StockLens 可以同步扣减本次使用的食材，让下次识别和食谱推荐更准确。</p><div class="ingredient-checklist" style="margin:20px 0;text-align:left">${used.map(id=>{const i=state.inventory.find(x=>x.id===id);return `<label class="ingredient-check"><input type="checkbox" checked data-consume-id="${id}" /><span>${i.emoji} ${i.name}</span><small>本次已使用</small></label>`}).join('')}</div><button class="button primary full" data-action="confirm-consumption" data-recipe="${id}">${icon('refresh')} 确认并同步库存</button><button class="text-button" style="margin-top:14px;color:var(--muted)" data-action="close-overlay">稍后再同步</button></div></div>`,true);
}

function handleAction(action, el, event) {
  switch(action) {
    case 'close-overlay': closeOverlay(); break;
    case 'overlay-backdrop': if(el===event.target) closeOverlay(); break;
    case 'show-notifications': showNotifications(); break;
    case 'open-scanner': openScanner(); break;
    case 'run-scan': runScan(); break;
    case 'confirm-scan': confirmScan(); break;
    case 'manual-add': manualAddModal(); break;
    case 'filter-inventory': state.inventoryFilter=el.dataset.filter; render(); break;
    case 'item-menu': showItemMenu(el.dataset.id,el); break;
    case 'consume-item':
    case 'remove-item': { const item=state.inventory.find(i=>i.id===el.dataset.id); state.inventory=state.inventory.filter(i=>i.id!==el.dataset.id); persist(); render(); document.querySelectorAll('.popover').forEach(p=>p.remove()); toast(`${item?.name||'食材'}已移出当前库存`); break; }
    case 'edit-expiry': { const item=state.inventory.find(i=>i.id===el.dataset.id); document.querySelectorAll('.popover').forEach(p=>p.remove()); const value=prompt(`修改「${item.name}」的到期日期（YYYY-MM-DD）`,item.expiry); if(value&&/^\d{4}-\d{2}-\d{2}$/.test(value)){item.expiry=value;persist();render();toast('到期日期已更新');} break; }
    case 'dismiss-reminder': { const item=state.inventory.find(i=>i.id===el.dataset.id); if(item) state.dismissedReminders.push(`${item.id}-${item.expiry}`); persist(); showNotifications(); break; }
    case 'recipe-detail': recipeDetail(el.dataset.id); break;
    case 'start-cooking': recipeDetail(el.dataset.id,true); toast('烹饪模式已开启，跟着步骤来吧'); break;
    case 'complete-cooking': confirmCooking(el.dataset.id); break;
    case 'confirm-consumption': {
      document.querySelectorAll('[data-consume-id]:checked').forEach(input=>{
        const item=state.inventory.find(i=>i.id===input.dataset.consumeId);
        if(item){ item.stock=Math.max(0,item.stock-35); if(item.qty>1) item.qty-=1; else if(item.stock===0) state.inventory=state.inventory.filter(i=>i.id!==item.id); }
      });
      state.cookedCount+=1; persist(); closeOverlay(); state.route='overview'; render(); toast('已同步食材用量，库存与推荐已更新'); break;
    }
    case 'regenerate-recipes': { el.disabled=true; el.innerHTML=`${icon('refresh')} 正在生成…`; setTimeout(()=>{render();toast(`已根据 ${state.inventory.length} 样库存生成 6 份新食谱`);},900); break; }
    case 'member-minus': state.family.members=Math.max(1,state.family.members-1); document.querySelector('#member-count').textContent=state.family.members; break;
    case 'member-plus': state.family.members=Math.min(12,state.family.members+1); document.querySelector('#member-count').textContent=state.family.members; break;
    case 'toggle-preference': { const v=el.dataset.value; const p=state.family.preferences; if(p.includes(v)) state.family.preferences=p.filter(x=>x!==v); else state.family.preferences=[...p,v]; el.classList.toggle('active'); break; }
    case 'save-family': {
      state.family.name=document.querySelector('#family-name').value.trim()||'我的家'; state.family.dislikes=document.querySelector('#dislikes').value.trim(); state.family.allergies=document.querySelector('#allergies').value.trim(); persist(); render(); toast('家庭资料已保存，AI 推荐会自动更新'); break;
    }
    case 'onboarding-next': { const input=document.querySelector('#setup-name'); if(input) state.family.name=input.value.trim()||'我的家'; showOnboarding(2); break; }
    case 'onboarding-back': showOnboarding(1); break;
    case 'connect-camera': { el.disabled=true; el.innerHTML=`<span class="connecting">正在安全配对…</span>`; setTimeout(()=>{state.cameraConnected=true;state.onboardingDone=true;persist();closeOverlay();render();toast('摄像头连接成功，欢迎使用 StockLens');},1300); break; }
    case 'finish-demo': state.onboardingDone=true;persist();closeOverlay();render();toast('演示数据已准备好，开始探索 StockLens');break;
    case 'replay-onboarding': showOnboarding(1);break;
    case 'confirm-manual-add': {
      const name=document.querySelector('#add-name').value.trim(); if(!name){document.querySelector('#add-name').focus();return;}
      state.inventory.push({id:`manual-${Date.now()}`,name,emoji:'🥡',category:document.querySelector('#add-category').value.trim()||'其他',qty:Number(document.querySelector('#add-qty').value)||1,unit:'份',expiry:document.querySelector('#add-expiry').value,stock:100,location:'手动添加'});
      persist();closeOverlay();state.route='inventory';render();toast(`${name}已加入库存`);break;
    }
  }
}

document.addEventListener('click',(event)=>{
  const nav=event.target.closest('[data-nav]');
  if(nav){ state.route=nav.dataset.nav; state.inventoryQuery=''; closeOverlay(); render(); window.scrollTo({top:0,behavior:'smooth'}); return; }
  const actionEl=event.target.closest('[data-action]');
  if(actionEl){ handleAction(actionEl.dataset.action,actionEl,event); return; }
  if(!event.target.closest('.popover')) document.querySelectorAll('.popover').forEach(p=>p.remove());
});

document.addEventListener('keydown',(event)=>{
  if(event.key==='Escape') closeOverlay();
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();document.querySelector('#global-search')?.focus();}
  const card=event.target.closest('.recipe-card'); if(card&&(event.key==='Enter'||event.key===' ')){event.preventDefault();recipeDetail(card.dataset.id);}
});

document.querySelector('#notification-button').addEventListener('click',showNotifications);
document.querySelector('#global-search').addEventListener('input',(event)=>{
  state.inventoryQuery=event.target.value.trim();
  if(state.inventoryQuery){state.route='inventory';state.inventoryFilter='all';render();}
  else if(state.route==='inventory') render();
});

hydrateIcons();
render();
if(!state.onboardingDone) setTimeout(()=>showOnboarding(1),180);
