/**
 * Step 3: Gap Identification
 *
 * Uses Claude Sonnet to analyze top 10 articles and identify content gaps
 */

import fs from 'fs';
import path from 'path';
import config from '../config.js';
import { callClaudeJSON } from '../lib/llm-client.js';
import { trackStepCost } from '../lib/cost-tracker.js';
import { saveArtifact } from '../lib/workflow-engine.js';

/**
 * Identify content gaps in top 10 SERP results
 */
export async function identifyGaps(state, serpData, scrapedData) {
  const { keyword, slug } = state;

  console.log(`\n🔍 Step 3: Gap Identification for "${keyword}"`);
  console.log('─'.repeat(60));

  // Load prompt template
  const promptTemplate = fs.readFileSync(
    path.join(config.paths.prompts, 'gap-analysis.md'),
    'utf-8'
  );

  // Format SERP results for analysis
  const serpSummary = formatSERPSummary(serpData);
  const articleContent = formatArticlesForGaps(scrapedData);

  // Replace placeholders in prompt
  const prompt = promptTemplate
    .replace('{{KEYWORD}}', keyword)
    .replace('{{SERP_RESULTS}}', serpSummary + '\n\n' + articleContent);

  // Call Claude for gap analysis
  console.log(`🤖 Analyzing content gaps with Claude Sonnet...`);

  const response = await callClaudeJSON({
    model: config.models.gapAnalysis,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    system: 'You are an expert SEO content strategist. Analyze SERP results to find specific content gaps.',
    maxTokens: 4096,
  });

  const gaps = response.data;

  // Track cost
  trackStepCost('gap-identification', response.cost);

  // Validate gap structure
  if (!gaps.gaps || !Array.isArray(gaps.gaps)) {
    throw new Error('Invalid gaps format from Claude');
  }

  console.log(`✓ Identified ${gaps.gaps.length} content gaps`);
  gaps.gaps.forEach((gap, i) => {
    console.log(`  ${i + 1}. [Score: ${gap.opportunityScore}/10] ${gap.gap}`);
  });

  // Save artifact
  const artifactPath = saveArtifact(slug, 'gaps', gaps);

  return {
    gaps,
    artifactPath,
    cost: response.cost,
  };
}

/**
 * Format SERP summary for gap analysis
 */
function formatSERPSummary(serpData) {
  const { keyword, results } = serpData;

  let summary = `## SERP Overview for "${keyword}"\n\n`;
  summary += `Top ${results.length} organic results:\n\n`;

  results.forEach((result) => {
    summary += `**#${result.position} - ${result.domain}**\n`;
    summary += `- Title: ${result.title}\n`;
    summary += `- URL: ${result.url}\n`;
    summary += `- Description: ${result.description}\n\n`;
  });

  return summary;
}

/**
 * Format articles with focus on identifying gaps
 */
function formatArticlesForGaps(scrapedData) {
  const { articles } = scrapedData;

  let formatted = `## Article Content Analysis\n\n`;

  articles.forEach((article, i) => {
    if (article.error) {
      formatted += `### Article #${i + 1}: ERROR\n`;
      formatted += `${article.error}\n\n`;
      return;
    }

    formatted += `### Article #${i + 1}: ${article.title}\n`;
    formatted += `**URL**: ${article.url}\n`;
    formatted += `**Word Count**: ${article.wordCount}\n`;
    formatted += `**Structure**: ${article.headings.slice(0, 10).join(' → ')}${article.headings.length > 10 ? '...' : ''}\n\n`;

    // Include content excerpt (first 4000 chars to save tokens)
    const contentExcerpt = article.content.substring(0, 4000);
    formatted += `**Content Excerpt**:\n${contentExcerpt}...\n\n`;
    formatted += `${'─'.repeat(60)}\n\n`;
  });

  return formatted;
}

/**
 * Print gap analysis summary
 */
export function printGapSummary(gaps) {
  console.log('\n' + '='.repeat(60));
  console.log('🔍 CONTENT GAPS IDENTIFIED');
  console.log('='.repeat(60));

  gaps.gaps
    .sort((a, b) => b.opportunityScore - a.opportunityScore)
    .forEach((gap, i) => {
      console.log(`\n${i + 1}. [Score: ${gap.opportunityScore}/10]`);
      console.log(`   Gap: ${gap.gap}`);
      console.log(`   Reasoning: ${gap.reasoning}`);
      console.log(`   Evidence:`);
      gap.evidence.forEach((e) => {
        console.log(`     - ${e}`);
      });
    });

  console.log('\n' + '='.repeat(60) + '\n');
}
