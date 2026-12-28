import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateEconomy, healthSummary } from '../src/index.js';

test('simulation is deterministic with the same seed', () => {
  const a = simulateEconomy({ players: 20, days: 5, seed: 7 });
  const b = simulateEconomy({ players: 20, days: 5, seed: 7 });
  assert.deepEqual(a.history, b.history);
});

test('supply accounting remains non-negative', () => {
  const result = simulateEconomy({ players: 10, days: 10 });
  assert.ok(result.final.totalSupply >= 0);
  assert.ok(result.minted >= result.final.totalSupply);
});

test('health summary returns usable metrics', () => {
  const summary = healthSummary(simulateEconomy({ players: 25, days: 7 }));
  assert.equal(typeof summary.inflation, 'number');
  assert.equal(typeof summary.warning, 'string');
});

test('inflation uses the configured starting supply', () => {
  const result = simulateEconomy({ players: 2, days: 1, startingBalance: 100, dailyReward: 50, rewardVariance: 0, sinkChance: 0, taxRate: 0 });
  assert.equal(result.final.totalSupply, 300);
  assert.equal(healthSummary(result).inflation, 50);
  assert.equal(result.minted - result.removed, result.final.totalSupply);
});

test('zero starting supply has undefined percentage inflation', () => {
  const result = simulateEconomy({ players: 2, days: 1, startingBalance: 0, dailyReward: 50, rewardVariance: 0, sinkChance: 0, taxRate: 0 });
  assert.equal(result.final.totalSupply, 100);
  assert.equal(healthSummary(result).inflation, null);
  assert.match(healthSummary(result).warning, /undefined/);
});
