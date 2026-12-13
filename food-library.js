const foodCatalog = {
  tomato:['番茄','蔬菜','个','tomato'], broccoli:['西兰花','蔬菜','颗','broccoli'],
  carrot:['胡萝卜','蔬菜','根','carrot'], cucumber:['黄瓜','蔬菜','根','cucumber'],
  pepper:['彩椒','蔬菜','个','bell pepper'], onion:['洋葱','蔬菜','个','onion'],
  potato:['土豆','蔬菜','个','potato'], lettuce:['生菜','蔬菜','棵','lettuce'],
  durian:['榴莲','水果','个','spiky durian fruit'],
  apple:['苹果','水果','个','apple'], banana:['香蕉','水果','根','banana'],
  orange:['橙子','水果','个','orange'], lemon:['柠檬','水果','个','lemon'],
  avocado:['牛油果','水果','个','avocado'], strawberry:['草莓','水果','颗','strawberry'],
  pear:['梨','水果','个','pear'], kiwi:['猕猴桃','水果','个','kiwi fruit'],
  eggs:['鸡蛋','蛋类','枚','egg in shell'], mushroom:['蘑菇','蔬菜','个','mushroom'],
  mango:['芒果','水果','个','mango'], corn:['玉米','蔬菜','根','ear of corn'],
  cabbage:['卷心菜','蔬菜','颗','green cabbage'], napa:['大白菜','蔬菜','颗','napa cabbage'],
  bokchoy:['小白菜','蔬菜','颗','bok choy'], cauliflower:['菜花','蔬菜','颗','white cauliflower'],
  spinach:['菠菜','蔬菜','把','bunch of spinach leaves'], celery:['芹菜','蔬菜','把','bunch of celery'],
  scallion:['葱','蔬菜','根','scallion with white stem'], garlic:['大蒜','蔬菜','头','garlic bulb'],
  ginger:['生姜','蔬菜','块','ginger root'], chili:['辣椒','蔬菜','根','chili pepper'],
  zucchini:['西葫芦','蔬菜','根','zucchini'],
  pumpkin:['南瓜','蔬菜','个','pumpkin'], sweetpotato:['红薯','蔬菜','个','sweet potato'],
  radish:['白萝卜','蔬菜','根','white daikon radish'], greenbeans:['四季豆','蔬菜','根','green bean pod'],
  okra:['秋葵','蔬菜','根','okra pod'], lotus:['莲藕','蔬菜','节','lotus root'],
  peach:['桃子','水果','个','peach'], plum:['李子','水果','个','plum'],
  blueberry:['蓝莓','水果','颗','blueberry'], grape:['葡萄','水果','串','bunch of grapes'],
  pineapple:['菠萝','水果','个','pineapple'], watermelon:['西瓜','水果','个','watermelon'],
  dragonfruit:['火龙果','水果','个','dragon fruit'], pomegranate:['石榴','水果','个','pomegranate'],
  pomelo:['柚子','水果','个','pomelo'], cherry:['樱桃','水果','颗','cherry'],
  shrimp:['虾','水产','只','raw whole shrimp'], salmon:['三文鱼','肉类','块','raw salmon fillet'],
  chicken:['鸡胸肉','肉类','块','raw boneless chicken breast'], drumstick:['鸡腿','肉类','只','raw chicken drumstick'],
  pork:['猪五花','肉类','块','raw pork belly with skin'], beef:['牛排','肉类','块','raw beef steak'],
  tofu:['豆腐','豆制品','块','plain block of white tofu'], milk:['牛奶','乳制品','瓶','milk bottle or carton'],
  yogurt:['酸奶','乳制品','杯','yogurt pot'], butter:['黄油','乳制品','块','block of butter'],
  cheese:['芝士','乳制品','块','wedge of cheese'], cream:['淡奶油','乳制品','盒','carton of whipping cream'],
  mozzarella:['马苏里拉','乳制品','袋','ball of mozzarella cheese'],
  eggplant:['茄子','蔬菜','根','purple eggplant'], asparagus:['芦笋','蔬菜','根','asparagus spear'],
  kale:['羽衣甘蓝','蔬菜','把','curly kale leaves'], choysum:['菜心','蔬菜','把','choy sum greens'],
  gaiLan:['芥兰','蔬菜','把','Chinese broccoli stalks'], waterSpinach:['空心菜','蔬菜','把','water spinach leaves'],
  sprouts:['豆芽','蔬菜','袋','mung bean sprouts'], snowpeas:['荷兰豆','蔬菜','袋','flat snow peas'],
  peas:['豌豆','蔬菜','袋','green peas'], edamame:['毛豆','豆制品','袋','edamame pods'],
  beet:['甜菜根','蔬菜','个','red beetroot'], leek:['韭葱','蔬菜','根','leek'],
  fennel:['茴香头','蔬菜','个','fennel bulb'], chives:['韭菜','蔬菜','把','garlic chives'],
  cilantro:['香菜','蔬菜','把','cilantro leaves'], basil:['罗勒','蔬菜','把','basil leaves'],
  mint:['薄荷','蔬菜','把','mint leaves'], parsley:['欧芹','蔬菜','把','parsley leaves'],
  bitterMelon:['苦瓜','蔬菜','根','green bitter melon'], luffa:['丝瓜','蔬菜','根','ridge gourd'],
  winterMelon:['冬瓜','蔬菜','块','winter melon wedge'], taro:['芋头','蔬菜','个','taro root'],
  yam:['山药','蔬菜','根','Chinese yam root'], celtuce:['莴笋','蔬菜','根','celtuce stem'],
  brussels:['抱子甘蓝','蔬菜','袋','brussels sprouts'], redCabbage:['紫甘蓝','蔬菜','颗','red cabbage'],
  shiitake:['香菇','蔬菜','朵','shiitake mushroom'], enoki:['金针菇','蔬菜','袋','enoki mushrooms'],
  kingOyster:['杏鲍菇','蔬菜','根','king oyster mushroom'], oysterMushroom:['平菇','蔬菜','朵','oyster mushroom'],
  lime:['青柠','水果','个','lime fruit'], passionfruit:['百香果','水果','个','passion fruit'],
  cantaloupe:['哈密瓜','水果','个','cantaloupe melon'], coconut:['椰子','水果','个','coconut'],
  papaya:['木瓜','水果','个','papaya fruit'], apricot:['杏','水果','个','apricot'],
  raspberry:['覆盆子','水果','盒','raspberries'], blackberry:['黑莓','水果','盒','blackberries'],
  fig:['无花果','水果','个','fresh fig'], persimmon:['柿子','水果','个','persimmon'],
  lychee:['荔枝','水果','颗','fresh lychee'], longan:['龙眼','水果','颗','longan fruit'],
  mandarin:['橘子','水果','个','mandarin orange'], grapefruit:['西柚','水果','个','grapefruit'],
  mangosteen:['山竹','水果','个','mangosteen'], guava:['番石榴','水果','个','guava'],
  starfruit:['杨桃','水果','个','star fruit'], jackfruit:['菠萝蜜','水果','盒','yellow jackfruit pods'],
  wing:['鸡翅','肉类','只','raw chicken wing'], ribs:['排骨','肉类','块','pork spare ribs'],
  mince:['猪肉末','肉类','盒','minced pork'], bacon:['培根','肉类','片','bacon strip'],
  sausage:['香肠','肉类','根','sausage'], ham:['火腿','肉类','片','slice of ham'],
  lamb:['羊排','肉类','块','lamb chop'], duck:['鸭胸','肉类','块','duck breast'],
  cod:['鳕鱼','水产','块','raw cod fillet'], tuna:['金枪鱼','水产','块','tuna steak'],
  mackerel:['鲭鱼','水产','条','whole mackerel'], seabass:['鲈鱼','水产','条','whole sea bass'],
  squid:['鱿鱼','水产','只','squid'], scallop:['扇贝','水产','只','scallop'],
  crab:['螃蟹','水产','只','crab'], clam:['蛤蜊','水产','只','clam shell'],
  mussel:['青口','水产','只','mussel shell'], lobster:['龙虾','水产','只','lobster'],
  quailEgg:['鹌鹑蛋','蛋类','枚','speckled quail egg'], driedTofu:['豆干','豆制品','块','pressed dried tofu'],
  soyMilk:['豆浆','豆制品','盒','soy milk carton'], bread:['吐司','主食','片','slice of toast bread'],
  rice:['米饭','主食','碗','bowl of cooked rice'], noodles:['面条','主食','份','uncooked wheat noodles'],
  pasta:['意面','主食','份','dry spaghetti'], bun:['馒头','主食','个','Chinese steamed bun'],
  dumplings:['饺子','主食','个','Chinese dumpling'], oats:['燕麦片','主食','袋','rolled oats'],
  almonds:['杏仁','坚果','袋','almonds'], peanuts:['花生','坚果','袋','peanuts'],
  walnuts:['核桃','坚果','颗','walnut'], cashews:['腰果','坚果','袋','cashew nuts']
};

const foodNames = new Map();
const normalizeName = name => String(name || '').normalize('NFKC').trim().toLowerCase();
for (const [id,[name,,,english]] of Object.entries(foodCatalog)) {
  for (const term of [id,name,english]) foodNames.set(normalizeName(term),id);
}
const foodAliases = {
  西红柿:'tomato', 蕃茄:'tomato', 鳄梨:'avocado', 酪梨:'avocado', 牛油菓:'avocado',
  西蘭花:'broccoli', 花椰菜:'cauliflower', 青花菜:'broccoli', 椰菜花:'cauliflower',
  嫩菠菜:'spinach', 挪威三文鱼:'salmon', 鲑鱼:'salmon', 嫩豆腐:'tofu', 老豆腐:'tofu',
  鲜牛奶:'milk', 鲜奶:'milk', 纯牛奶:'milk', 原味酸奶:'yogurt', 酸乳:'yogurt', 无菌鸡蛋:'eggs',
  帕玛森芝士:'cheese', 帕尔马干酪:'cheese', 乳酪:'cheese', 奶酪:'cheese', 干酪:'cheese',
  马铃薯:'potato', 薯仔:'potato', 番薯:'sweetpotato', 地瓜:'sweetpotato', 青瓜:'cucumber',
  包菜:'cabbage', 圆白菜:'cabbage', 高丽菜:'cabbage', 椰菜:'cabbage', 大葱:'scallion', 小葱:'scallion',
  芫荽:'cilantro', 香葱:'scallion', 蒜:'garlic', 蒜头:'garlic', 姜:'ginger', 甜椒:'pepper', 灯笼椒:'pepper',
  小米椒:'chili', 青椒:'pepper', 玉米棒:'corn', 粟米:'corn', 藕:'lotus', 青豆:'peas', 绿豆芽:'sprouts',
  车厘子:'cherry', 奇异果:'kiwi', 菠萝果:'pineapple', 凤梨:'pineapple', 提子:'grape', 红提:'grape',
  葡萄柚:'grapefruit', 柳橙:'orange', 柑橘:'mandarin', 桔子:'mandarin', 芭乐:'guava', 桂圆:'longan',
  鸡胸:'chicken', 鸡柳:'chicken', 鸡翼:'wing', 五花肉:'pork', 猪绞肉:'mince', 肉末:'mince',
  大虾:'shrimp', 鲜虾:'shrimp', 虾仁:'shrimp', 明虾:'shrimp', 鮭魚:'salmon', 花甲:'clam', 淡菜:'mussel',
  面包:'bread', 多士:'bread', 白饭:'rice', 白米饭:'rice', 意大利面:'pasta', 即食燕麦:'oats', 燕麦:'oats',
  egg:'eggs', yoghurt:'yogurt', prawns:'shrimp', aubergine:'eggplant', coriander:'cilantro'
};
for (const [name,id] of Object.entries(foodAliases)) foodNames.set(normalizeName(name),id);

function catalogId(name, memory = []) {
  const key = normalizeName(name);
  const remembered = memory.find(entry=>normalizeName(entry.name) === key)?.foodId;
  return foodNames.get(key) || (Object.hasOwn(foodCatalog,remembered) ? remembered : undefined);
}

function itemFoodId(item) {
  return [item.foodId,item.id].find(id=>Object.hasOwn(foodCatalog,id)) || catalogId(item.name);
}
