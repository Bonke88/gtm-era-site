/**
 * Cost Tracker - Track API costs across workflow steps
 */

import config from '../config.js';
import fs from 'fs';
import path from 'path';

// In-memory cost accumulator for current session
let sessionCosts = {
  total: 0,
  byProvider: { openai: 0, anthropic: 0 },
  byModel: {},
  byStep: {},
};

/**
 * Calculate cost for an API call
 */
export function trackCost(provider, model, inputTokens, outputTokens) {
  const costs = config.costs[provider]?.[model];

  if (!costs) {
    console.warn(`⚠ No cost data for ${provider}/${model}, using $0`);
    return 0;
  }

  // Calculate cost (rates are per 1M tokens)
  const inputCost = (inputTokens / 1_000_000) * costs.input;
  const outputCost = (outputTokens / 1_000_000) * costs.output;
  const totalCost = inputCost + outputCost;

  // Track in session
  sessionCosts.total += totalCost;
  sessionCosts.byProvider[provider] += totalCost;
  sessionCosts.byModel[model] = (sessionCosts.byModel[model] || 0) + totalCost;

  return totalCost;
}

/**
 * Track cost for a specific workflow step
 */
export function trackStepCost(stepName, cost) {
  sessionCosts.byStep[stepName] = (sessionCosts.byStep[stepName] || 0) + cost;
}

/**
 * Get current session costs
 */
export function getSessionCosts() {
  return { ...sessionCosts };
}

/**
 * Reset session costs
 */
export function resetSessionCosts() {
  sessionCosts = {
    total: 0,
    byProvider: { openai: 0, anthropic: 0 },
    byModel: {},
    byStep: {},
  };
}

/**
 * Check if we're exceeding budget limits
 */
export function checkBudget() {
  const { maxCostPerArticle, alertThreshold } = config.budgets;

  if (sessionCosts.total > maxCostPerArticle) {
    throw new Error(
      `❌ Budget exceeded: $${sessionCosts.total.toFixed(2)} > $${maxCostPerArticle} per article limit`
    );
  }

  if (sessionCosts.total > alertThreshold / 10) {
    console.warn(
      `⚠ High cost: $${sessionCosts.total.toFixed(2)} (${((sessionCosts.total / maxCostPerArticle) * 100).toFixed(0)}% of article limit)`
    );
  }
}

/**
 * Print cost summary
 */
export function printCostSummary() {
  console.log('\n' + '='.repeat(60));
  console.log('💰 COST SUMMARY');
  console.log('='.repeat(60));
  console.log(`Total: $${sessionCosts.total.toFixed(4)}`);
  console.log(`\nBy Provider:`);
  console.log(`  OpenAI:    $${sessionCosts.byProvider.openai.toFixed(4)}`);
  console.log(`  Anthropic: $${sessionCosts.byProvider.anthropic.toFixed(4)}`);

  if (Object.keys(sessionCosts.byModel).length > 0) {
    console.log(`\nBy Model:`);
    Object.entries(sessionCosts.byModel)
      .sort((a, b) => b[1] - a[1])
      .forEach(([model, cost]) => {
        console.log(`  ${model}: $${cost.toFixed(4)}`);
      });
  }

  if (Object.keys(sessionCosts.byStep).length > 0) {
    console.log(`\nBy Step:`);
    Object.entries(sessionCosts.byStep)
      .sort((a, b) => b[1] - a[1])
      .forEach(([step, cost]) => {
        console.log(`  ${step}: $${cost.toFixed(4)}`);
      });
  }

  const percentOfLimit = ((sessionCosts.total / config.budgets.maxCostPerArticle) * 100).toFixed(1);
  console.log(`\nBudget Usage: ${percentOfLimit}% of $${config.budgets.maxCostPerArticle}/article limit`);
  console.log('='.repeat(60) + '\n');
}

/**
 * Save cost data to file for historical tracking
 */
export function saveCostData(keyword, slug) {
  const costFile = path.join(config.paths.state, `costs-${slug}.json`);

  const data = {
    keyword,
    slug,
    timestamp: new Date().toISOString(),
    costs: sessionCosts,
  };

  fs.writeFileSync(costFile, JSON.stringify(data, null, 2));
  console.log(`💾 Cost data saved: ${costFile}`);
}
