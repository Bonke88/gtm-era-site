#!/usr/bin/env node

/**
 * SEO Content Workflow Orchestrator
 *
 * Runs the 10-step workflow to create high-ranking content
 *
 * Usage:
 *   node orchestrator.js --keyword "zapier data enrichment" --type guide
 *
 * Options:
 *   --keyword    Target keyword for the article
 *   --type       Content type: guide|comparison|playbook
 *   --resume     Resume from saved state using slug
 */

import { createWorkflowState, saveState, startStep, completeStep, printProgress } from './lib/workflow-engine.js';
import { printCostSummary, saveCostData } from './lib/cost-tracker.js';
import { analyzeSERP, formatSERPForAnalysis, getSERPUrls } from './steps/01-serp-analysis.js';
import { scrapeContent, formatArticlesForAnalysis, getContentStats } from './steps/02-content-scraping.js';
import { identifyGaps, printGapSummary } from './steps/03-gap-identification.js';
import { generateBrief, printBriefSummary, promptBriefApproval } from './steps/04-brief-generation.js';

/**
 * Parse command line arguments
 */
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    keyword: null,
    type: 'guide',
    resume: null,
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--keyword' && args[i + 1]) {
      options.keyword = args[i + 1];
      i++;
    } else if (args[i] === '--type' && args[i + 1]) {
      options.type = args[i + 1];
      i++;
    } else if (args[i] === '--resume' && args[i + 1]) {
      options.resume = args[i + 1];
      i++;
    }
  }

  return options;
}

/**
 * Main workflow execution
 */
async function runWorkflow() {
  console.log('\n' + '='.repeat(60));
  console.log('🚀 SEO CONTENT WORKFLOW - MVP (Steps 1-4)');
  console.log('='.repeat(60) + '\n');

  const options = parseArgs();

  // Validate inputs
  if (!options.keyword) {
    console.error('❌ Error: --keyword is required');
    console.log('\nUsage: node orchestrator.js --keyword "your keyword" --type guide\n');
    process.exit(1);
  }

  if (!['guide', 'comparison', 'playbook'].includes(options.type)) {
    console.error('❌ Error: --type must be guide, comparison, or playbook');
    process.exit(1);
  }

  console.log(`📌 Keyword: "${options.keyword}"`);
  console.log(`📌 Type: ${options.type}`);
  console.log('');

  try {
    // Step 0: Create workflow state
    const state = createWorkflowState(options.keyword, options.type);
    saveState(state);

    console.log(`✓ Workflow initialized: ${state.slug}`);
    console.log(`  State file: .state/${state.slug}.json`);
    console.log(`  Cache dir: .cache/`);

    // ─────────────────────────────────────────────────────────────
    // Step 1: SERP Analysis
    // ─────────────────────────────────────────────────────────────
    startStep(state, 'serp-analysis');

    const serpData = await analyzeSERP(state);

    completeStep(state, 'serp-analysis', `cache/${state.slug}-serp.json`);
    console.log(`✓ Step 1 complete: Found ${serpData.results.length} SERP results`);

    // ─────────────────────────────────────────────────────────────
    // Step 2: Content Scraping
    // ─────────────────────────────────────────────────────────────
    startStep(state, 'content-scraping');

    const serpUrls = getSERPUrls(serpData);
    const scrapedData = await scrapeContent(state, serpUrls);

    const stats = getContentStats(scrapedData);
    console.log(`✓ Step 2 complete: Scraped ${stats.successful}/${stats.totalArticles} articles`);
    console.log(`  Avg word count: ${stats.avgWordCount}`);
    console.log(`  Avg H2 sections: ${stats.avgH2Count}`);

    completeStep(state, 'content-scraping', `cache/${state.slug}-scraped.json`);

    // ─────────────────────────────────────────────────────────────
    // Step 3: Gap Identification
    // ─────────────────────────────────────────────────────────────
    startStep(state, 'gap-identification');

    const { gaps } = await identifyGaps(state, serpData, scrapedData);

    printGapSummary(gaps);
    completeStep(state, 'gap-identification', `cache/${state.slug}-gaps.json`);
    console.log(`✓ Step 3 complete: Identified ${gaps.gaps.length} content gaps`);

    // ─────────────────────────────────────────────────────────────
    // Step 4: Brief Generation
    // ─────────────────────────────────────────────────────────────
    startStep(state, 'brief-generation');

    const { brief } = await generateBrief(state, serpData, gaps);

    printBriefSummary(brief);
    completeStep(state, 'brief-generation', `cache/${state.slug}-brief.json`);
    console.log(`✓ Step 4 complete: Content brief generated`);

    // ─────────────────────────────────────────────────────────────
    // Workflow Complete (MVP)
    // ─────────────────────────────────────────────────────────────
    printProgress(state, 4);
    printCostSummary();
    saveCostData(options.keyword, state.slug);

    console.log('✅ MVP Workflow Complete (Steps 1-4)');
    console.log('\nNext steps:');
    console.log('  1. Review the content brief above');
    console.log('  2. If satisfied, build Steps 5-10 (research, writing, evaluation, etc.)');
    console.log(`  3. All artifacts saved in: .cache/${state.slug}-*.json`);
    console.log(`  4. State saved in: .state/${state.slug}.json\n`);

  } catch (error) {
    console.error('\n❌ Workflow failed:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run the workflow
runWorkflow();
