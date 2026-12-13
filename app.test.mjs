import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = vm.createContext({});
for (const file of ['devices.js', 'vision.js', 'recipes.js', 'ingredient-images.js']) {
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
  assert.equal(vm.runInContext('Object.keys(foodLabels).length', context), 57);
  for (const id of ['tomato','napa','salmon','chicken','tofu','milk','eggs']) {
    assert.equal(vm.runInContext(`Object.values(foodLabels).includes('${id}')`, context), true);
  }
});

test('each recipe has its own image and a source', () => {
  const rows = vm.runInContext('recipes.map(recipe => [recipe.id, recipePhoto(recipe), recipePhotoSources[recipe.id]])', context);
  assert.equal(rows.length, 9);
  assert.equal(new Set(rows.map(([id]) => id)).size, rows.length);
  for (const [id, markup, source] of rows) {
    const path = `assets/${id}.jpg`;
    assert.ok(markup.includes(`src="${path}"`));
    assert.equal(readFileSync(new URL(path, import.meta.url)).readUInt16BE(0), 0xffd8);
    assert.equal(new URL(source[1]).protocol, 'https:');
  }
});

test('each supported ingredient has a distinct local thumbnail', () => {
  const paths = vm.runInContext('Object.keys(foodCatalog).concat("cheese").map(id => ingredientImagePaths[id])', context);
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    assert.ok(path, 'ingredient has a thumbnail path');
    const signature = readFileSync(new URL(path, import.meta.url)).readUInt16BE(0);
    assert.equal(signature, path.endsWith('.png') ? 0x8950 : 0xffd8);
  }
});
