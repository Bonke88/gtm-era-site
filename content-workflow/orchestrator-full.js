#!/usr/bin/env node

/**
 * Full SEO Content Workflow Orchestrator (Steps 1-10)
 *
 * Complete automation: SERP analysis → Content brief → Writing → Publication
 *
 * Usage:
 *   node orchestrator-full.js --keyword "n8n workflow automation" --type guide
 */

import { createWorkflowState, saveState, startStep, completeStep, printProgress } from './lib/workflow-engine.js';
import { printCostSummary, saveCostData, checkBudget } from './lib/cost-tracker.js';
import { analyzeSERP, getSERPUrls } from './steps/01-serp-analysis.js';
import { scrapeContent, getContentStats } from './steps/02-content-scraping.js';
import { identifyGaps, printGapSummary } from './steps/03-gap-identification.js';
import { generateBrief, printBriefSummary } from './steps/04-brief-generation.js';
import { conductResearch } from './steps/05-deep-research.js';
import { writeArticles } from './steps/06-dual-writing.js';
import { evaluateArticles, printEvaluationSummary } from './steps/07-evaluation.js';
import { synthesizeArticle } from './steps/08-synthesis.js';
import { finalizeArticle } from './steps/09-finalization.js';
import { publishArticle } from './steps/10-publication.js';

/**
 * Parse command line arguments
 */
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    keyword: null,
    type: 'guide',
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--keyword' && args[i + 1]) {
      options.keyword = args[i + 1];
      i++;
    } else if (args[i] === '--type' && args[i + 1]) {
      options.type = args[i + 1];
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
  console.log('🚀 FULL SEO CONTENT WORKFLOW (Steps 1-10)');
  console.log('='.repeat(60) + '\n');

  const options = parseArgs();

  // Validate inputs
  if (!options.keyword) {
    console.error('❌ Error: --keyword is required');
    console.log('\nUsage: node orchestrator-full.js --keyword "your keyword" --type guide\n');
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
    // ═══════════════════════════════════════════════════════════════
    // STEP 0: Initialize Workflow
    // ═══════════════════════════════════════════════════════════════
    const state = createWorkflowState(options.keyword, options.type);
    saveState(state);

    console.log(`✓ Workflow initialized: ${state.slug}`);

    // ═══════════════════════════════════════════════════════════════
    // STEP 1: SERP Analysis
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'serp-analysis');
    const serpData = await analyzeSERP(state);
    completeStep(state, 'serp-analysis');
    console.log(`✓ Step 1 complete: Found ${serpData.results.length} SERP results\n`);

    // ═══════════════════════════════════════════════════════════════
    // STEP 2: Content Scraping
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'content-scraping');
    const serpUrls = getSERPUrls(serpData);
    const scrapedData = await scrapeContent(state, serpUrls);
    const stats = getContentStats(scrapedData);
    completeStep(state, 'content-scraping');
    console.log(`✓ Step 2 complete: Scraped ${stats.successful}/${stats.totalArticles} articles\n`);

    // ═══════════════════════════════════════════════════════════════
    // STEP 3: Gap Identification
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'gap-identification');
    const { gaps } = await identifyGaps(state, serpData, scrapedData);
    printGapSummary(gaps);
    completeStep(state, 'gap-identification');
    console.log(`✓ Step 3 complete: Identified ${gaps.gaps.length} content gaps\n`);
    checkBudget();

    // ═══════════════════════════════════════════════════════════════
    // STEP 4: Brief Generation
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'brief-generation');
    const { brief } = await generateBrief(state, serpData, gaps);
    printBriefSummary(brief);
    completeStep(state, 'brief-generation');
    console.log(`✓ Step 4 complete: Content brief generated\n`);
    checkBudget();

    // ═══════════════════════════════════════════════════════════════
    // STEP 5: Deep Research
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'deep-research');
    const { research } = await conductResearch(state, brief, gaps);
    completeStep(state, 'deep-research');
    console.log(`✓ Step 5 complete: Research conducted\n`);
    checkBudget();

    // ═══════════════════════════════════════════════════════════════
    // STEP 6: Dual Article Writing
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'dual-writing');
    const { articleA, articleB } = await writeArticles(state, brief, research);
    completeStep(state, 'dual-writing');
    console.log(`✓ Step 6 complete: Articles written\n`);
    checkBudget();

    // ═══════════════════════════════════════════════════════════════
    // STEP 7: Article Evaluation
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'evaluation');
    const { evaluation } = await evaluateArticles(state, articleA, articleB, serpData);
    printEvaluationSummary(evaluation);
    completeStep(state, 'evaluation');
    console.log(`✓ Step 7 complete: Articles evaluated\n`);
    checkBudget();

    // ═══════════════════════════════════════════════════════════════
    // STEP 8: Article Synthesis
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'synthesis');
    const { synthesizedArticle } = await synthesizeArticle(state, articleA, articleB, evaluation);
    completeStep(state, 'synthesis');
    console.log(`✓ Step 8 complete: Article synthesized (${synthesizedArticle.wordCount} words)\n`);
    checkBudget();

    // ═══════════════════════════════════════════════════════════════
    // STEP 9: Article Finalization
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'finalization');
    const { finalArticle } = await finalizeArticle(state, synthesizedArticle);
    completeStep(state, 'finalization');
    console.log(`✓ Step 9 complete: Article finalized and validated\n`);

    // ═══════════════════════════════════════════════════════════════
    // STEP 10: Publication
    // ═══════════════════════════════════════════════════════════════
    startStep(state, 'publication');
    const { filepath, published } = await publishArticle(state, finalArticle);
    completeStep(state, 'publication');
    console.log(`✓ Step 10 complete: Article ${published ? 'published' : 'written'}\n`);

    // ═══════════════════════════════════════════════════════════════
    // Workflow Complete!
    // ═══════════════════════════════════════════════════════════════
    printProgress(state, 10);
    printCostSummary();
    saveCostData(options.keyword, state.slug);

    console.log('🎉 FULL WORKFLOW COMPLETE!');
    console.log('\nFinal Article:');
    console.log(`  Location: ${filepath}`);
    console.log(`  Word Count: ${finalArticle.wordCount}`);
    console.log(`  Title: ${finalArticle.frontmatter.title}`);
    console.log(`  Published: ${published ? 'Yes' : 'No (manual push required)'}`);
    console.log('');

  } catch (error) {
    console.error('\n❌ Workflow failed:', error.message);
    console.error(error.stack);
    printCostSummary();
    process.exit(1);
  }
}

// Run the workflow
runWorkflow();
