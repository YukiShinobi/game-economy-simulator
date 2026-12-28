import { simulateEconomy, healthSummary } from './index.js';

// Compare policies on the same synthetic input and seed.
const common = { players: 100, days: 30, startingBalance: 200, seed: 42 };
const scenarios = [['baseline', {}], ['larger sinks', { averageSink: 180 }]];
console.table(scenarios.map(([name, changes]) => {
  const result = simulateEconomy({ ...common, ...changes });
  return { scenario: name, initialSupply: common.players * common.startingBalance,
    finalSupply: result.final.totalSupply, ...healthSummary(result) };
}));
