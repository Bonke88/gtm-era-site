/**
 * Step 7: Article Evaluation
 * Uses Claude Opus to evaluate which article is better for ranking
 */

import fs from 'fs';
import path from 'path';
import config from '../config.js';
import { callClaudeJSON } from '../lib/llm-client.js';
import { trackStepCost } from '../lib/cost-tracker.js';
import { saveArtifact } from '../lib/workflow-engine.js';

/**
 * Evaluate both articles and determine winner
 */
export async function evaluateArticles(state, articleA, articleB, serpData) {
  const { keyword, slug } = state;

  console.log(`\n⚖️  Step 7: Article Evaluation for "${keyword}"`);
  console.log('─'.repeat(60));

  // If only one article (dual writing disabled), skip evaluation
  if (!articleB) {
    console.log(`⏭️  Only one article written, skipping evaluation`);
    return {
      evaluation: {
        winner: 'A',
        skipped: true,
        note: 'Dual writing was disabled',
      },
      artifactPath: null,
      cost: 0,
    };
  }

  // Load evaluation rubric template
  const rubricTemplate = fs.readFileSync(
    path.join(config.paths.prompts, 'evaluation-rubric.md'),
    'utf-8'
  );

  // Format SERP summary
  const serpSummary = serpData.results
    .map((r, i) => `${i + 1}. ${r.title} (${r.domain})`)
    .join('\n');

  // Replace placeholders
  const prompt = rubricTemplate
    .replace(/{{KEYWORD}}/g, keyword)
    .replace('{{MODEL_A}}', articleA.model)
    .replace('{{MODEL_B}}', articleB.model)
    .replace('{{ARTICLE_A}}', articleA.content.substring(0, 12000)) // Limit to save tokens
    .replace('{{ARTICLE_B}}', articleB.content.substring(0, 12000))
    .replace('{{SERP_SUMMARY}}', serpSummary);

  // Call Claude Opus for evaluation
  console.log(`🤖 Evaluating articles with Claude Opus...`);

  const response = await callClaudeJSON({
    model: config.models.evaluation,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    system: 'You are an expert SEO content evaluator. Judge articles objectively based on ranking potential.',
    maxTokens: 4096,
  });

  const evaluation = response.data;

  // Track cost
  trackStepCost('evaluation', response.cost);

  console.log(`✓ Evaluation complete`);
  console.log(`   Winner: Article ${evaluation.winner}`);
  console.log(`   Score A: ${evaluation.weightedScores.articleA.toFixed(2)}`);
  console.log(`   Score B: ${evaluation.weightedScores.articleB.toFixed(2)}`);
  console.log(`   Cost: $${response.cost.toFixed(4)}`);

  // Save artifact
  const artifactPath = saveArtifact(slug, 'evaluation', evaluation);

  return {
    evaluation,
    artifactPath,
    cost: response.cost,
  };
}

/**
 * Print evaluation summary
 */
export function printEvaluationSummary(evaluation) {
  if (evaluation.skipped) {
    console.log('\n⏭️  Evaluation skipped (only one article written)\n');
    return;
  }

  console.log('\n' + '='.repeat(60));
  console.log('⚖️  ARTICLE EVALUATION RESULTS');
  console.log('='.repeat(60));

  console.log(`\n🏆 WINNER: Article ${evaluation.winner}`);
  console.log(`\nScores:`);
  console.log(`  Article A: ${evaluation.weightedScores.articleA.toFixed(2)}/10`);
  console.log(`  Article B: ${evaluation.weightedScores.articleB.toFixed(2)}/10`);

  console.log(`\nReasoning:`);
  console.log(`  ${evaluation.winnerReasoning}`);

  console.log(`\nStrengths of Losing Article:`);
  evaluation.losingArticleStrengths.forEach((strength, i) => {
    console.log(`  ${i + 1}. ${strength}`);
  });

  console.log(`\nSynthesis Suggestions:`);
  evaluation.synthesisSuggestions.forEach((suggestion, i) => {
    console.log(`  ${i + 1}. ${suggestion}`);
  });

  console.log('\n' + '='.repeat(60) + '\n');
}
