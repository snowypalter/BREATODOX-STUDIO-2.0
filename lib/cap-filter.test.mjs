import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const code = fs.readFileSync(path.resolve('public/js/cap-filter-logic.js'), 'utf8');
const hostRoot = {};
new Function('globalThis', 'window', code)(hostRoot, hostRoot);
const { resolveCapFilterState, formatCapFilterStatus } = hostRoot.CapFilterLogic;

test('default "all" domain shows all 4 pillars and 12 tools without dimming', () => {
  const state = resolveCapFilterState({ mode: 'domain', value: 'all' });
  assert.equal(state.isFiltering, false);
  assert.equal(state.activeDomain, 'all');
  assert.equal(state.activeTool, null);
  assert.deepEqual(state.highlightedCards, []);
  assert.deepEqual(state.dimmedCards, []);
  assert.equal(state.cardCount, 4);
  assert.equal(state.toolCount, 12);
  assert.equal(formatCapFilterStatus(state, 'id'), '4 PILAR · 12 ALAT AKTIF');
  assert.equal(formatCapFilterStatus(state, 'en'), '4 PILLARS · 12 TOOLS ACTIVE');
});

test('pharmacy domain filter highlights pharmacy pillar and matches 3 clinical tools', () => {
  const state = resolveCapFilterState({ mode: 'domain', value: 'pharmacy' });
  assert.equal(state.isFiltering, true);
  assert.deepEqual(state.highlightedCards, ['pharmacy']);
  assert.deepEqual(state.dimmedCards, ['webapps', 'content', 'hosting']);
  assert.deepEqual(state.matchedBadges, ['dispensing', 'pio', 'fifo']);
  assert.equal(state.cardCount, 1);
  assert.equal(state.toolCount, 3);
  assert.equal(formatCapFilterStatus(state, 'en'), '1 PILLAR · 3 TOOLS MATCHED');
});

test('creative domain filter groups content and hosting pillars (6 tools)', () => {
  const state = resolveCapFilterState({ mode: 'domain', value: 'creative' });
  assert.equal(state.isFiltering, true);
  assert.deepEqual(state.highlightedCards, ['content', 'hosting']);
  assert.deepEqual(state.dimmedCards, ['pharmacy', 'webapps']);
  assert.equal(state.cardCount, 2);
  assert.equal(state.toolCount, 6);
  assert.equal(formatCapFilterStatus(state, 'id'), '2 PILAR · 6 ALAT COCOK');
});

test('specific tool filter spotlights exact card and tool badge', () => {
  const state = resolveCapFilterState({ mode: 'tool', value: 'tensi-care' });
  assert.equal(state.isFiltering, true);
  assert.equal(state.mode, 'tool');
  assert.equal(state.activeDomain, 'webapps');
  assert.equal(state.activeTool, 'tensi-care');
  assert.deepEqual(state.highlightedCards, ['webapps']);
  assert.deepEqual(state.dimmedCards, ['pharmacy', 'content', 'hosting']);
  assert.deepEqual(state.matchedBadges, ['tensi-care']);
  assert.equal(formatCapFilterStatus(state, 'id'), '1 ALAT DISOROT');
  assert.equal(formatCapFilterStatus(state, 'en'), '1 TOOL SPOTLIGHTED');
});

test('unknown tool or domain falls back safely to all', () => {
  const unknownTool = resolveCapFilterState({ mode: 'tool', value: 'non-existent' });
  assert.equal(unknownTool.isFiltering, false);
  assert.equal(unknownTool.activeDomain, 'all');

  const unknownDomain = resolveCapFilterState({ mode: 'domain', value: 'non-existent' });
  assert.equal(unknownDomain.isFiltering, false);
  assert.equal(unknownDomain.activeDomain, 'all');
});
