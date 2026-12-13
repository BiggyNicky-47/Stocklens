// Two-serving recipes. A profile specifies both preparation and the units used for stock deduction.
const pantryRecipes = [];
function dishes(rows, title, minutes, tags, extras, steps) {
  for (const row of rows.split(' ')) {
    const [id,qty] = row.split(':');
    const [name,,unit] = foodCatalog[id];
    const replace = text=>text.replaceAll('$',name);
    pantryRecipes.push({
      id:'pantry-'+id, main:id, name:replace(title), time:minutes, tags:tags.split(' '),
      ingredients:[[name,Number(qty),unit,id],...extras],
      desc:replace(steps[0]), steps:steps.slice(1).map(step=>replace(typeof step==='function' ? step(id) : step))
    });
  }
}

const oilSalt = [['食用油',1,'大勺'],['盐',0.25,'小勺']];
const withGarlic = [...oilSalt,['大蒜',2,'瓣','garlic']];
const light = '素食为主 清淡健康';
const quick = '快手料理 亚洲风味 素食为主';

dishes('bokchoy:2 lettuce:1 spinach:1 cabbage:0.5 napa:0.5 kale:1 choysum:1 gaiLan:1 waterSpinach:1 sprouts:1',
  '蒜蓉炒$',12,quick,withGarlic,[
    '蒜末炝锅，菜梗和叶片分开下锅。','洗净$，沥干水分，切段，较厚的梗斜切薄片。蒜切末。','热锅下油，中火炒香蒜末约 15 秒，先下厚梗翻炒 1 分钟。','加入其余部分，大火翻炒 2–4 分钟至熟透，豆芽须彻底加热。撒盐拌匀。']);
dishes('carrot:1 pepper:1 onion:1 celery:1 zucchini:1 lotus:1 celtuce:1 leek:1 redCabbage:0.5 fennel:1 asparagus:8 snowpeas:1 bitterMelon:1 luffa:1',
  '清炒$片',15,quick,withGarlic,[
    '切成均匀薄片，蒜香提味。','洗净$，按需去皮、去籽或撕去老筋，切薄片或斜段。蒜切碎。','中火热油，放入蒜末炒香，加入$翻炒 2 分钟。','加两勺水焖 3–5 分钟，较硬的食材煮至筷子能穿透，再加盐收汁。']);
dishes('greenbeans:1 edamame:1 peas:1 broccoli:1 cauliflower:1 brussels:1 okra:8 corn:1',
  '盐水煮$',20,light,[['盐',0.5,'小勺']],[
    '用淡盐水煮出自然甜味。',
    id=>({corn:'玉米去皮洗净，切成小段。',greenbeans:'四季豆洗净，摘去两端和老筋，切段。',edamame:'毛豆搓洗干净，保留外荚。',broccoli:'西兰花洗净切小朵，较粗的茎切成薄片。',cauliflower:'菜花洗净切小朵。'})[id] || '洗净$，沥干水分。',
    id=>'锅中加足量水和盐，煮沸后下料。保持沸腾煮'+(id==='greenbeans'?'至少 15 分钟':['corn','edamame'].includes(id)?'12–15 分钟':'5–8 分钟')+'，确保内外熟透。',
    id=>id==='edamame'?'捞出沥水，剥壳后食用。':'捞出沥干，趁热装盘。']);
dishes('potato:2 pumpkin:0.5 sweetpotato:2 beet:1 taro:2 yam:1 radish:1 winterMelon:1 eggplant:1',
  '蒜香蒸$',30,light,withGarlic,[
    '蒸软后淋上热蒜油。','洗净$，去皮切 1.5 厘米厚块，平铺在浅盘里。处理芋头和山药时戴手套。','水开后大火蒸 15–25 分钟，筷子能轻松穿透再关火，芋头务必完全蒸熟。','蒜末用油小火炒至浅金黄，加盐后浇在$上。']);
dishes('mushroom:6 shiitake:6 enoki:1 kingOyster:2 oysterMushroom:5 driedTofu:2 tofu:1',
  '微辣香煎$',18,quick+' 微辣',[...withGarlic,['辣椒',1,'根','chili']],[
    '煎出焦香，再用鲜椒和蒜末提味。','$切片或拆成小束，沥干。鲜椒去籽切圈，蒜切末。','热油中火煎 3 分钟，翻面，加入蒜末和椒圈炒香。','加少量水，盖锅焖 6–8 分钟至中心熟透，开盖加盐收汁。']);
dishes('tomato:2 scallion:3 chives:1 cilantro:0.5 basil:0.5 parsley:0.5 chili:1',
  '$炒蛋',12,quick+' 高蛋白',[['鸡蛋',3,'枚','eggs'],...oilSalt],[
    '用$搭配金黄滑蛋。','洗净$并切碎，鸡蛋打散，加入盐搅匀。','热锅下油，先将$炒香，番茄要炒至出汁。','中火倒入蛋液，从边缘向中间推炒约 2 分钟，至蛋液完全凝固。']);
dishes('ginger:0.5 garlic:0.5', '$拌饭',12,quick,[['米饭',2,'碗','rice'],...oilSalt],[
  '小火炒香，拌入热米饭。','将$去皮切成细末。','锅里倒油，小火炒香约 1 分钟，避免焦黑。','加入刚煮好的米饭和盐，翻炒均匀，趁热盛出。']);

dishes('apple:1 banana:1 strawberry:8 pear:1 kiwi:2 mango:1 peach:1 plum:2 blueberry:20 grape:12 pineapple:0.25 watermelon:0.25 dragonfruit:1 pomegranate:0.5 pomelo:0.25 cherry:12 durian:0.25 orange:1 passionfruit:2 cantaloupe:0.25 papaya:0.5 apricot:4 raspberry:1 blackberry:1 fig:3 persimmon:1 lychee:8 longan:10 mandarin:2 grapefruit:1 mangosteen:4 guava:1 starfruit:1 jackfruit:1 coconut:1',
  '$酸奶杯',10,light+' 快手料理',[['原味酸奶',2,'杯','yogurt'],['燕麦片',30,'克','oats']],[
    '用新鲜$搭配原味酸奶和燕麦。','洗净$，按需去壳、去皮、去核，取可食果肉切小块。','把即食燕麦分入两只杯中，各加半杯酸奶，拌匀静置 5 分钟。','依次铺上果肉和剩余的酸奶，留几块果肉点缀。']);
dishes('lemon:1 lime:1 mint:0.25 cucumber:1','清爽$水',10,light+' 快手料理',[['饮用水',500,'毫升']],[
  '用$给凉开水增添清香。','洗净$，切薄片或轻拍叶片释放香气。','放入干净的玻璃壶，注入凉开水。','浸泡 8 分钟，分杯后尽快饮用。']);
dishes('avocado:1','牛油果番茄沙拉',8,light+' 快手料理',[['番茄',2,'个','tomato'],['柠檬',0.5,'个','lemon'],['盐',0.25,'小勺']],[
  '用柠檬汁衬托牛油果的绵密口感。','番茄洗净切丁，沥掉多余汁水。','牛油果对半切开，去核，挖出果肉切丁，拌上柠檬汁。','加入番茄和盐，用勺子轻轻翻拌后装盘。']);

dishes('chicken:2 drumstick:2 wing:6 duck:1 pork:1 ribs:6 mince:1 lamb:2 beef:1 sausage:2',
  '姜香焖$',45,'亚洲风味 高蛋白',[...oilSalt,['生姜',0.5,'块','ginger']],[
    '先煎香，再加姜片小火焖熟。','生姜切片。$切成适口大小，带骨肉保留整块，肉末捏成小丸子。生熟食材分板处理。','热锅下油，中火将肉两面各煎约 2 分钟，加入姜片。','加热水至食材一半高度，煮开后转小火焖 20–35 分钟，水少时补水。','最厚处中心达到 74°C 再开盖，加盐收汁，带骨肉可延长焖煮时间。']);
dishes('salmon:2 cod:2 tuna:2 mackerel:1 seabass:1 squid:1 shrimp:10 scallop:6 crab:2 lobster:1',
  '葱姜清蒸$',25,'亚洲风味 高蛋白 清淡健康',[['生姜',0.5,'块','ginger'],['葱',2,'根','scallion'],...oilSalt],[
    '葱姜去腥，保留海鲜的鲜甜。','$去除不可食部分，沥水，较厚处划刀。姜切丝，葱切段。','盘底铺姜丝和葱段，放上$，撒盐。蒸锅水开后上锅。','薄片或虾蒸约 6–8 分钟，整鱼或大件蒸 12–20 分钟，按大小延长。中心至少达到 63°C，虾蟹肉应完全不透明。','倒掉盘底多余汤汁，淋上热油。']);
dishes('clam:24 mussel:12','蒜香煮$',20,'亚洲风味 高蛋白',withGarlic,[
  '蒜末和清汤突出贝肉鲜味。','刷净贝壳，丢弃破损或敲击后不闭合的贝类。','油热后爆香蒜末，加水煮开，放入$。','开壳后继续沸煮 3–5 分钟，丢弃未开壳者，少量盐调味。']);
dishes('eggs:3 quailEgg:10','水煮$',15,'高蛋白 快手料理 素食为主',[['盐',0.25,'小勺']],[
  '白煮至蛋黄凝固，适合配早餐。','将$放入锅内，冷水没过蛋壳。','煮沸后保持小沸，鹌鹑蛋煮 6 分钟，鸡蛋煮 10–12 分钟。','捞出过凉水，去壳切开，确认完全凝固后撒盐。']);
dishes('bacon:3 ham:3 rice:2 noodles:2 pasta:2 bun:2 dumplings:10',
  '$配蒜香青菜',25,'亚洲风味',[['小白菜',2,'颗','bokchoy'],...withGarlic],[
    '搭配现炒的小白菜。','小白菜洗净切段，蒜切碎。',
    id=>({rice:'备好新煮的米饭，盛入碗里保温。',bun:'馒头放入蒸锅，水开后蒸约 10 分钟至中心热透。',
      noodles:'面条放入沸水中，按包装标注时间煮熟，捞出沥水。',pasta:'意面放入沸水中煮熟，沥水。',
      dumplings:'水沸后放入饺子，按包装说明煮至馅心熟透，含肉饺子中心达到 74°C。'})[id] || '$切片，小火煎至两面金黄、中心达到 74°C。',
    '起锅热油，爆香蒜末，加小白菜翻炒 3 分钟至熟，撒盐后和$一起装盘。']);
dishes('cheese:0.25 mozzarella:0.5 butter:0.25 bread:2','香烤$'+ '配番茄',15,'快手料理 素食为主',[['番茄',2,'个','tomato']],[
  '烘烤让番茄的甜味更集中。','烤箱预热到 190°C。番茄洗净切成厚片，吸去表面水分。','将$切成小块或薄片，和番茄交错铺在耐热盘中。','烤 8–10 分钟至表面微黄，趁热食用。']);
dishes('milk:1 soyMilk:1 cream:0.25 oats:0.25 yogurt:1 almonds:0.25 peanuts:0.25 walnuts:6 cashews:0.25',
  '$香蕉碗',10,light+' 快手料理',[['香蕉',2,'根','banana']],[
    '香蕉压成泥，搭配$做一碗早餐。','香蕉剥皮，一根切片，一根用叉子压泥。',
    id=>foodCatalog[id][1]==='坚果'?'选用熟的$，去壳后切碎。':id==='oats'?'即食燕麦片用少量热水浸泡 3 分钟。':'准备可直接食用的$，搅拌均匀。',
    '把香蕉泥分到两只碗里，加适量$拌匀，铺上香蕉片。']);
