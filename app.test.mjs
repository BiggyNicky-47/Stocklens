import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = vm.createContext({});
for (const file of ['devices.js', 'vision.js', 'recipes.js']) {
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

test('only the matching dish uses the verified photograph', () => {
  assert.equal(vm.runInContext("recipes.filter(recipe => recipe.image).map(recipe => recipe.id).join(',')", context), 'avocado-egg');
  assert.ok(readFileSync(new URL('assets/avocado-egg.jpg', import.meta.url)).length > 0);
});
