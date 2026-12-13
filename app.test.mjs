import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = vm.createContext({});
for (const file of ['food-library.js','devices.js', 'stock-agent.js', 'vision.js', 'recipes.js', 'pantry-recipes.js', 'ingredient-images.js']) {
  vm.runInContext(readFileSync(new URL(file, import.meta.url), 'utf8'), context);
}

test('Bluetooth frames can span notifications and reject overruns', () => {
  const frames = [];
  const read = vm.runInContext('phoneFrameReader', context)(frame => frames.push([...frame]));
  for (const packet of [[0,4,0],[1,12,13],[1,14,15],[0,2,0],[1,30,31,32]]) {
    read(new DataView(Uint8Array.from(packet).buffer));
  }
  assert.deepEqual(frames, [[12,13,14,15]]);
});

test('every food has its own detector label', () => {
  assert.ok(vm.runInContext('Object.keys(foodLabels).length === Object.keys(foodCatalog).length && Object.keys(foodLabels).length >= 141', context));
  for (const id of ['tomato','napa','salmon','chicken','tofu','milk','eggs']) {
    assert.equal(vm.runInContext(`Object.values(foodLabels).includes('${id}')`, context), true);
  }
});

test('each recipe has its own image and a source', () => {
  const rows = vm.runInContext('recipes.map(recipe => [recipe.id, recipePhoto(recipe), recipePhotoSources[recipe.id]])', context);
  assert.equal(rows.length, 10);
  assert.equal(new Set(rows.map(([id]) => id)).size, rows.length);
  for (const [id, markup, source] of rows) {
    const path = `assets/${id}.jpg`;
    assert.ok(markup.includes(`src="${path}"`));
    assert.equal(readFileSync(new URL(path, import.meta.url)).readUInt16BE(0), 0xffd8);
    assert.equal(new URL(source[1]).protocol, 'https:');
  }
});

test('the original ingredient photos are still available offline', () => {
  const paths = vm.runInContext('Object.values(ingredientImagePaths)', context);
  assert.ok(paths.length >= 59);
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    assert.ok(path, 'ingredient has a thumbnail path');
    const signature = readFileSync(new URL(path, import.meta.url)).readUInt16BE(0);
    assert.equal(signature, path.endsWith('.png') ? 0x8950 : 0xffd8);
  }
});

test('every catalog food can independently lead the menu and has a valid method', () => {
  const foodCatalog = vm.runInContext('foodCatalog',context);
  const menu = vm.runInContext('recommendedRecipes',context);
  const plans = vm.runInContext('pantryRecipes',context);
  assert.equal(plans.length,Object.keys(foodCatalog).length);
  context.daysUntil = date=>date ?? Infinity;
  context.state = {family:{preferences:[]},inventory:[]};
  for (const [id,[name]] of Object.entries(foodCatalog)) {
    context.state.inventory = [{id:'legacy',name,qty:1,expiry:1}];
    const top = menu()[0];
    assert.ok(top.available && top.lead.id===id,name);
    const plan = plans.find(recipe=>recipe.main===id);
    assert.ok(plan.name.includes(name) && plan.steps.length>=3,name);
    for (const [,qty,,key] of plan.ingredients) assert.ok(qty>0 && (!key || foodCatalog[key]),name);
  }
});

test('dates reprioritize the menu with no quota per ingredient, preserving restrictions', () => {
  const menu = vm.runInContext('recommendedRecipes',context);
  context.daysUntil = date=>date ?? Infinity;
  const avocado = {id:'avocado',qty:1,expiry:8};
  context.state = {family:{preferences:['高蛋白']},inventory:[avocado,{id:'eggplant',qty:1,expiry:2}]};
  assert.equal(menu()[0].lead.id,'eggplant');
  avocado.expiry=1;
  assert.equal(menu()[0].lead.id,'avocado');
  assert.equal(menu()[1].lead.id,'avocado');
  avocado.expiry=3;
  assert.equal(menu()[0].lead.id,'eggplant');
  avocado.expiry=-1;
  assert.ok(!menu().some(recipe=>recipe.available && recipe.lead.id==='avocado'));
  context.state.inventory.push({foodId:'avocado',qty:1,expiry:0});
  assert.equal(menu()[0].lead.id,'avocado');
  context.state.family.allergies='鸡蛋过敏';
  assert.ok(!menu().some(recipe=>recipe.id==='avocado-egg'));
  assert.equal(menu(new Set(),'鳄梨')[0].main,'avocado');
  assert.ok(menu(new Set(['微辣','高蛋白'])).every(r=>r.tags.includes('微辣') && r.tags.includes('高蛋白')));
});

test('common names and saved custom aliases resolve to the same catalog item',()=>{
  const lookup = vm.runInContext('catalogId',context);
  for (const name of ['牛油果',' 鳄梨 ','Avocado']) assert.equal(lookup(name),'avocado');
  assert.equal(lookup('星星果',[{name:'星星果',foodId:'starfruit'}]),'starfruit');
  assert.equal(lookup('星星果'),undefined);
});

function observer() {
  const agent = vm.runInContext('new StockAgent()',context);
  let now = 0;
  return (counts,n=3,options={}) => {
    let result;
    for (let i=0; i<n; i++) result = agent.observe(counts,{now:now+=1000,...options});
    if (result.snapshot) agent.accept(result.snapshot);
    return result;
  };
}

test('stable census, additions and removals are each recorded once', () => {
  const observe = observer();
  assert.equal(observe({milk:1}).census,true);
  assert.equal(observe({milk:1,tomato:2}).changes[0].delta,2);
  assert.ok(!observe({tomato:2,milk:1},6).snapshot);
  assert.ok(!observe({tomato:2},3).snapshot);
  assert.ok(!observe({tomato:2,milk:1}).snapshot);
  const taken = observe({tomato:2},4);
  assert.equal(taken.changes[0].id,'milk');
  assert.equal(taken.changes[0].delta,-1);
  assert.ok(!taken.reason);
  assert.ok(observe({},4).reason);
});

test('partial BLE reports keep omitted items and accept explicit zeroes', () => {
  const observe = observer();
  const ble = {partial:true};
  observe({milk:1,eggs:6},3,ble);
  const added = observe({durian:1},3,ble);
  assert.equal(added.snapshot.counts.eggs,6);
  const removed = observe({milk:0},4,ble);
  assert.equal(removed.changes.length,1);
  assert.equal(removed.changes[0].delta,-1);
});

test('dark frames, moved camera and possible relabelling do not silently change stock', () => {
  const observe = observer();
  const scene = value=>({sample:Array(192).fill(value)});
  observe({tomato:2},3,scene(100));
  assert.ok(!observe({},7,scene(0)).snapshot);
  const moved = observe({milk:1},4,scene(180));
  assert.ok(moved.reason && moved.census);
  assert.ok(observe({eggs:1},4,scene(180)).reason);
});

test('first count conflicts and overdraw require review', () => {
  const decide = vm.runInContext('inventoryDecision',context);
  const observe = observer();
  const stock = [{id:'tomato',unit:'个',qty:1}];
  assert.ok(decide(stock,observe({tomato:3})).reason);
  assert.ok(decide(stock,observe({tomato:1},4)).reason);
  assert.equal(stock[0].qty,1);
});

test('repeated callbacks for the same instant cannot establish a baseline', () => {
  const agent = vm.runInContext('new StockAgent()',context);
  for (let i=0;i<10;i++) assert.ok(!agent.observe({milk:1},{now:5}).snapshot);
});
