const recipeTags = ['微辣', '高蛋白', '快手料理', '素食为主', '清淡健康', '亚洲风味', '儿童友好'];
let recipeFilters = new Set();

const recipePhotoSources = {
  'tomato-eggs': ["Avocado Pesto · 番茄豆腐滑蛋局部","https://avocadopesto.com/stir-fry-tomato-tofu-and-egg-recipe/"],
  'tomato-chicken': ["C.HerCreations","https://chawjcreations.com/chicken-tomato-stir-fry-nqaj-qab-kib-ntsug-txiv-lwg-suav/"],
  'spicy-tofu-eggs': ["Avocado Pesto","https://avocadopesto.com/stir-fry-tomato-tofu-and-egg-recipe/"],
  'spicy-salmon': ["Chelle’s Recipes","https://chellesrecipes.com/lemon-pepper-salmon-broccoli-sheet-pan-delight/"],
  'salmon-bowl': ["Solin","https://www.solin.stream/recipes/525079/seared-salmon-with-garlic-spinach-and-brown-rice"],
  'tomato-tofu': ["Dash of Soy","https://www.dashofsoy.com/recipes/tomatotofusoup"],
  'chicken-broccoli': ["The Sudden Cook","https://thesuddencook.com/chicken-broccoli-black-pepper-stir-fry/"],
  'blueberry-yogurt': ["Sweet Savory and Steph","https://sweetsavoryandsteph.com/blueberry-overnight-oat-and-yogurt-parfaits/"],
  'avocado-egg': ["Sannidhishetty","https://commons.wikimedia.org/wiki/File:Avocado_Toast_with_Boiled_Eggs_%26_Berry_Seed_Bowl.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
  'cheese-omelet': ["TABASCO","https://www.tabasco.com/recipe/spinach-tomato-and-parmesan-frittata/"],
};

function recipePhoto(recipe, className = '') {
  if (recipe.main) {
    const src = ingredientImagePaths[recipe.main];
    if (src) return `<img class="${className}" src="${src}" alt="${foodCatalog[recipe.main][0]}食材" loading="lazy" />`;
    return `<span class="${className} food-label">${foodCatalog[recipe.main][0]}</span>`;
  }
  return `<img class="${className}" src="assets/${recipe.id}.jpg" alt="${recipe.name}" loading="lazy" />`;
}

function recipePhotoCredit(recipe) {
  if (recipe.main) return ingredientImagePaths[recipe.main] ? '<p class="tutorial-credit">主食材参考图</p>' : '';
  const [name, source, license, licenseUrl] = recipePhotoSources[recipe.id];
  return `<p class="tutorial-credit">成品参考图 · <a href="${source}" target="_blank" rel="noopener noreferrer">${name}</a>${license ? ` · <a href="${licenseUrl}" target="_blank" rel="noopener noreferrer">${license}</a>` : ''}</p>`;
}

const recipes = [
  {
    id:'tomato-eggs', name:'番茄炒蛋', time:12, tags:['高蛋白','快手料理','亚洲风味','素食为主'],
    desc:'番茄炒出汁，再拌入金黄的鸡蛋。',
    ingredients:[['番茄',2,'个','tomato'],['鸡蛋',3,'枚','eggs'],['盐',0.5,'小勺'],['食用油',1,'大勺']],
    steps:['番茄洗净去蒂，切成小块。鸡蛋加一半盐，打到蛋白和蛋黄融合。','中火热锅，倒入大部分油。蛋液下锅后从边缘向中心轻推，刚凝固便盛出。','锅里补余油，放入番茄和余盐，翻炒 3–4 分钟。轻压番茄，让汁水裹住锅铲。','倒回鸡蛋，翻炒约 1 分钟，确认没有流动蛋液后出锅。'],
    technique:{tip:'先盛出鸡蛋，等番茄汁收浓再回锅，口感更嫩。',label:'番茄炒蛋视频 · Made With Lau',url:'https://www.youtube.com/watch?v=Wn8ox93Qhus'}
  },
  {
    id:'tomato-chicken', name:'微辣番茄鸡胸', time:25, tags:['微辣','高蛋白','亚洲风味'],
    desc:'番茄收成酸甜浓汁，小米椒带一点后劲。',
    ingredients:[['鸡胸肉',300,'克','chicken'],['番茄',2,'个','tomato'],['小米椒',1,'个'],['大蒜',2,'瓣'],['玉米淀粉',1,'小勺'],['盐',0.5,'小勺']],
    steps:['鸡胸肉逆纹切成约 1 厘米厚的条，拌入盐和淀粉，静置 10 分钟。番茄切成小块，小米椒去籽切碎。','锅烧热后放少量油，中大火将鸡肉铺成一层，每面煎约 2 分钟至微黄，盛出。','转中火炒蒜和小米椒 20 秒，加入番茄炒 4–5 分钟。用锅铲压碎番茄，锅底太干时加少量水。','鸡肉回锅，翻匀后焖 2–3 分钟。最厚的鸡肉中心达到 74°C 后关火。']
  },
  {
    id:'spicy-tofu-eggs', name:'微辣番茄豆腐滑蛋', time:20, tags:['微辣','高蛋白','素食为主','快手料理','亚洲风味'],
    technique:{
      tip:'先把番茄炒出汁，再轻放豆腐。蛋液沿锅边淋入，等边缘凝固后用锅铲轻推，煮至蛋液完全凝固。',
      label:'看番茄炒蛋基础技法 · Made With Lau',
      url:'https://www.youtube.com/watch?v=Wn8ox93Qhus'
    },
    desc:'嫩豆腐和滑蛋吸收番茄汁，适合配饭。',
    ingredients:[['嫩豆腐',1,'盒','tofu'],['鸡蛋',3,'枚','eggs'],['番茄',2,'个','tomato'],['干辣椒',1,'个'],['盐',0.5,'小勺']],
    steps:['番茄切成约 2 厘米的小块，豆腐切块并沥水。鸡蛋加一点盐打匀，干辣椒剪开去籽。','锅中加少量油，中火炒辣椒 15 秒。放番茄炒 5 分钟，加少量水，待汤汁冒泡后轻放豆腐。','中小火加盖煮 4 分钟，期间轻晃锅底，避免把豆腐炒碎。','把蛋液沿锅边淋入，等边缘开始凝固再轻推。蛋液完全凝固后关火。']
  },
  {
    id:'spicy-salmon', name:'微辣烤三文鱼西兰花', time:30, tags:['微辣','高蛋白'],
    desc:'用椒粉和柠檬调味，鱼和蔬菜分区同烤。',
    ingredients:[['三文鱼',2,'块','salmon'],['西兰花',1,'颗','broccoli'],['柠檬',0.5,'个'],['辣椒粉',0.5,'小勺'],['橄榄油',1,'大勺']],
    steps:['烤箱预热至 210°C。西兰花分成大小接近的小朵，洗净并擦干。','西兰花拌一半的油，铺在烤盘一侧，先烤 8 分钟。三文鱼擦干，抹剩余的油和辣椒粉。','把鱼皮朝下放到烤盘另一侧，继续烤约 10–14 分钟，按鱼块厚度调整。','鱼肉中心达到 63°C 即可出炉。挤柠檬汁，搭配西兰花趁热吃。']
  },
  {
    id:'salmon-bowl', name:'香煎三文鱼菠菜碗', time:25, tags:['高蛋白','清淡健康'],
    desc:'煎鱼、嫩菠菜和米饭做成一碗。',
    ingredients:[['三文鱼',2,'块','salmon'],['嫩菠菜',1,'袋','spinach'],['米饭',2,'碗'],['酱油',1,'小勺']],
    steps:['菠菜洗净沥干，鲑鱼表面用厨房纸吸干，米饭保持温热。','锅中薄铺油，中火鱼皮朝下煎 4–6 分钟。鱼皮容易离锅时翻面，再煎 2–4 分钟至中心 63°C。','将鱼盛出。倒入菠菜翻炒 1 分钟至刚软，用少量酱油调味。','米饭分入碗，摆上菠菜和鱼。鱼稍凉后可顺纹理分成易入口的小块。']
  },
  {
    id:'tomato-tofu', name:'清汤番茄豆腐煲', time:20, tags:['清淡健康','快手料理','素食为主','儿童友好'],
    desc:'用成熟番茄熬汤底，豆腐吸汁后软嫩。',
    ingredients:[['番茄',3,'个','tomato'],['嫩豆腐',1,'盒','tofu'],['葱',1,'根'],['水',350,'毫升']],
    steps:['番茄切丁，嫩豆腐切成 2 厘米方块。葱白和葱绿分开切。','中火炒葱白 20 秒，放番茄丁炒 4 分钟直到锅底有红汁。','加水煮沸，轻轻推入豆腐，转小火煮 7 分钟。','尝过后加少量盐，最后撒葱绿。给孩子盛时切小块并放温。']
  },
  {
    id:'chicken-broccoli', name:'黑椒鸡胸西兰花', time:22, tags:['高蛋白','快手料理','亚洲风味'],
    desc:'西兰花焯到鲜绿，鸡胸分批煎出焦香。',
    ingredients:[['鸡胸肉',300,'克','chicken'],['西兰花',1,'颗','broccoli'],['大蒜',2,'瓣'],['黑胡椒',0.5,'小勺']],
    steps:['鸡胸切成粗细一致的小条。西兰花分小朵，蒜切末。','盐水滚开后放西兰花，焯 75–90 秒即捞出沥水。','中大火加油，将鸡肉铺成一层，煎两面至上色。最厚一块中心达到 74°C 后转中火。','加入蒜末、黑胡椒和西兰花，翻炒 30–45 秒后出锅。']
  },
  {
    id:'blueberry-yogurt', name:'蓝莓酸奶燕麦杯', time:8, tags:['快手料理','素食为主','儿童友好'],
    desc:'酸奶、蓝莓和燕麦分层，冷藏后更浓稠。',
    ingredients:[['蓝莓',1,'盒','blueberry'],['原味酸奶',2,'杯','yogurt'],['即食燕麦',40,'克']],
    steps:['蓝莓冲洗后充分沥水。给幼儿食用时将蓝莓切为小块。','取一半酸奶与即食燕麦拌匀，静置 5 分钟，让燕麦吸水。','用勺子在杯中交替装入燕麦酸奶和蓝莓，再加剩余酸奶。','冷食可加盖放入冰箱冷藏 20 分钟。现做现吃时可直接食用。']
  },
  {
    id:'avocado-egg', name:'牛油果鸡蛋吐司', time:15, tags:['快手料理','素食为主','高蛋白'],
    desc:'牛油果捣成粗泥，配鸡蛋和烤脆的吐司。',
    ingredients:[['牛油果',1,'个','avocado'],['鸡蛋',2,'枚','eggs'],['全麦吐司',2,'片'],['柠檬',0.5,'个']],
    steps:['水沸后放鸡蛋，保持小沸约 10 分钟至蛋黄凝固，再用冷水冷却。','烤吐司至表面金黄。牛油果对半切、去核，用叉子粗略捣碎。','在果泥中拌入柠檬汁，均匀抹到吐司上。','鸡蛋剥壳切片，放到吐司上。按口味加适量盐和黑胡椒。']
  },
  {
    id:'cheese-omelet', name:'芝士番茄菠菜烘蛋', time:30, tags:['素食为主','高蛋白','儿童友好'],
    desc:'用烤箱烤出柔嫩的鸡蛋和微焦芝士。',
    ingredients:[['鸡蛋',4,'枚','eggs'],['帕玛森芝士',40,'克','cheese'],['番茄',1,'个','tomato'],['嫩菠菜',0.5,'袋','spinach']],
    steps:['烤箱预热至 190°C。番茄切小丁，菠菜洗净后沥干水分。','中火炒番茄丁约 3 分钟收汁，加入菠菜翻炒至变软。','鸡蛋打散并拌入三分之二的碎芝士。将蔬菜和蛋液加入抹油烤盘，撒剩余芝士。','烤 12–16 分钟，直到中心凝固，轻晃烤盘时没有流动蛋液。静置 3 分钟再切。']
  }
];

const restrictionGroups = [
  ['奶','乳','乳糖','乳制品','奶制品','酸奶','芝士','黄油','牛奶'],
  ['蛋','鸡蛋','蛋类','蛋白','蛋清','蛋黄','鹌鹑蛋'],
  ['豆','大豆','豆腐','豆制品','酱油','黄豆','毛豆','豆干','豆浆'],
  ['鱼','鱼类','海鲜','水产','三文鱼','鲑鱼'],
  ['麸质','小麦','面包','吐司','燕麦','酱油'],
  ['辣','辣椒','小米椒','干辣椒','辣椒粉','辛辣'],
  ['禽肉','鸡肉','鸡胸','鸡胸肉','鸡腿','鸡翅','鸭胸'],
  ['坚果','核桃','花生','杏仁','腰果'],
  ['奶','乳','乳糖','奶制品','乳制品','马苏里拉','奶油'],
  ['海鲜','水产','虾','螃蟹','蛤蜊','青口','龙虾','鱿鱼','扇贝','鲈鱼','鲭鱼','金枪鱼','鳕鱼'],
  ['鱼','鱼类','鲈鱼','鲭鱼','金枪鱼','鳕鱼'],
  ['麸质','小麦','面条','意面','馒头','饺子'],
  ['猪肉','猪五花','火腿','香肠','培根','排骨','猪肉末']
];

function restrictionTerms(text) {
  return text.toLowerCase().split(/[、，,；;。\n]+/).map(term =>
    term.trim().replace(/^(?:对|避免|不吃|不能吃|忌口?)\s*/, '').replace(/(?:过敏|不耐受)$/,'').trim()
  ).filter(Boolean);
}

function recipeAllowed(recipe) {
  const terms = restrictionTerms(state.family.allergies || '');
  const categories = recipe.ingredients.map(([, , , id])=>foodCatalog[id]?.[1]);
  if (terms.some(term=>categories.includes(term) || (term==='海鲜' && categories.includes('水产')))) return false;
  const ingredients = recipe.ingredients.flatMap(([name,,,id]) =>
    id ? [name,foodCatalog[id][0]] : [name]);
  if (terms.some(term => ['素食','蛋奶素'].includes(term)) && !recipe.tags.includes('素食为主')) return false;
  if (terms.some(term => ['纯素','全素'].includes(term))) {
    terms.push('素食','蛋类','乳制品');
    if (!recipe.tags.includes('素食为主')) return false;
  }
  return !terms.some(term => ingredients.some(name =>
    name.includes(term) || (catalogId(term) && catalogId(term) === catalogId(name)) ||
    restrictionGroups.some(group => group.includes(term) &&
      group.some(alias => name === alias || (alias.length > 1 && name.includes(alias))))
  ));
}

function inventoryMatches(id) {
  return state.inventory.filter(item => item.qty > 0 && itemFoodId(item) === id &&
    (!item.expiry || daysUntil(item.expiry) >= 0));
}

function recommendedRecipes(filters = new Set(), query = '') {
  const stock = new Map();
  const expired = new Set();
  for (const item of state.inventory) {
    const key = itemFoodId(item);
    if (!key || item.qty <= 0) continue;
    const days = daysUntil(item.expiry);
    if (days < 0) { expired.add(key); continue; }
    const saved = stock.get(key);
    if (!saved || days < saved.days || (days === saved.days && (item.edited || 0) > saved.edited)) {
      stock.set(key,{id:key,days,edited:item.edited || 0,item});
    }
  }
  const dislikes = restrictionTerms(state.family.dislikes || '');
  const search = normalizeName(query);
  const key = search && catalogId(search,state.foodMemory);
  const results = [];
  for (const recipe of [...recipes,...pantryRecipes]) {
    const ids = [...new Set(recipe.ingredients.map(row=>row[3]).filter(Boolean))];
    if (search && !recipe.name.includes(search) && !ids.includes(key) &&
        !recipe.ingredients.some(([name])=>name.includes(search))) continue;
    if (![...filters].every(tag=>recipe.tags.includes(tag)) || !recipeAllowed(recipe)) continue;
    const matches = ids.map(id=>stock.get(id)).filter(Boolean)
      .sort((a,b)=>a.days-b.days || b.edited-a.edited);
    const lead = matches[0];
    const mainAvailable = !recipe.main || stock.has(recipe.main);
    const expiredOnly = ids.some(id=>expired.has(id) && !stock.has(id));
    const prefs = state.family.preferences.filter(tag=>recipe.tags.includes(tag)).length;
    const avoided = recipe.ingredients.some(([name,,,id])=>dislikes.some(term=>
      name.includes(term) || (id && catalogId(term) === id)));
    const score = prefs*3 + matches.length*2 + (matches.length===ids.length ? 5 : 0)
      - (avoided ? 10 : 0) + (recipe.main ? 0 : 2);
    results.push({...recipe, lead, matched:matches.length, score,
      available:mainAvailable && !expiredOnly && matches.length>0});
  }
  return results.sort((a,b)=>Number(b.available)-Number(a.available) ||
    (a.available && (a.lead.days-b.lead.days || b.lead.edited-a.lead.edited)) ||
    b.score-a.score);
}

function recipeQuantity(quantity, unit) {
  const scaled = quantity * state.family.members / 2;
  return quantity >= 1 && ['个','枚','瓣','块','片','根','只','棵','颗','朵'].includes(unit) ? Math.ceil(scaled) : Number(scaled.toFixed(2));
}

function cookingVideos(recipe) {
  const topic = encodeURIComponent(recipe.name + ' 做法');
  return `<div class="video-links"><a href="https://www.youtube.com/results?search_query=${topic}" target="_blank" rel="noopener noreferrer">YouTube 搜索 ↗</a><a href="https://www.xiaohongshu.com/search_result?keyword=${topic}" target="_blank" rel="noopener noreferrer">小红书搜索 ↗</a></div>`;
}
