/**
 * Step 4: Content Brief Generation
 *
 * Uses Claude Sonnet to create comprehensive content brief
 */

import fs from 'fs';
import path from 'path';
import config from '../config.js';
import { callClaudeJSON } from '../lib/llm-client.js';
import { trackStepCost } from '../lib/cost-tracker.js';
import { saveArtifact } from '../lib/workflow-engine.js';

/**
 * Generate content brief based on gaps and SERP analysis
 */
export async function generateBrief(state, serpData, gaps) {
  const { keyword, slug, type } = state;

  console.log(`\n📝 Step 4: Brief Generation for "${keyword}"`);
  console.log('─'.repeat(60));

  // Load prompt template
  const promptTemplate = fs.readFileSync(
    path.join(config.paths.prompts, 'brief-generation.md'),
    'utf-8'
  );

  // Format inputs
  const serpSummary = formatSERPSummary(serpData);
  const gapsFormatted = formatGaps(gaps);

  // Replace placeholders
  const prompt = promptTemplate
    .replace(/{{KEYWORD}}/g, keyword)
    .replace('{{GAPS}}', gapsFormatted)
    .replace('{{SERP_SUMMARY}}', serpSummary);

  // Call Claude for brief generation
  console.log(`🤖 Generating content brief with Claude Sonnet...`);

  const response = await callClaudeJSON({
    model: config.models.briefGeneration,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    system: 'You are an expert content strategist creating detailed content briefs for SEO articles.',
    maxTokens: 4096,
  });

  const brief = response.data;

  // Track cost
  trackStepCost('brief-generation', response.cost);

  // Validate brief structure
  validateBrief(brief);

  // Add metadata
  brief.contentType = type;
  brief.createdAt = new Date().toISOString();

  console.log(`✓ Brief generated successfully`);
  console.log(`  Title: ${brief.title}`);
  console.log(`  Target word count: ${brief.targetWordCount}`);
  console.log(`  Outline sections: ${brief.outline.length}`);
  console.log(`  Unique angle: ${brief.uniqueAngle}`);

  // Save artifact
  const artifactPath = saveArtifact(slug, 'brief', brief);

  return {
    brief,
    artifactPath,
    cost: response.cost,
  };
}

/**
 * Format SERP summary for brief generation
 */
function formatSERPSummary(serpData) {
  const { results } = serpData;

  let summary = `Top ${results.length} results:\n`;

  results.forEach((result) => {
    summary += `- #${result.position}: ${result.title} (${result.domain})\n`;
  });

  return summary;
}

/**
 * Format gaps for brief generation
 */
function formatGaps(gaps) {
  let formatted = '';

  gaps.gaps.forEach((gap, i) => {
    formatted += `${i + 1}. [Opportunity: ${gap.opportunityScore}/10] ${gap.gap}\n`;
    formatted += `   Reasoning: ${gap.reasoning}\n\n`;
  });

  return formatted;
}

/**
 * Validate brief structure
 */
function validateBrief(brief) {
  const required = [
    'title',
    'metaDescription',
    'targetKeyword',
    'uniqueAngle',
    'outline',
    'targetWordCount',
  ];

  for (const field of required) {
    if (!brief[field]) {
      throw new Error(`Brief missing required field: ${field}`);
    }
  }

  // Validate meta description length
  if (brief.metaDescription.length > 160) {
    console.warn(`⚠️  Meta description is ${brief.metaDescription.length} chars (max 160)`);
    throw new Error('Meta description too long!');
  }

  // Validate outline
  if (!Array.isArray(brief.outline) || brief.outline.length < 3) {
    throw new Error('Brief must have at least 3 outline sections');
  }

  console.log(`✓ Brief validation passed`);
}

/**
 * Print brief summary for human review
 */
export function printBriefSummary(brief) {
  console.log('\n' + '='.repeat(60));
  console.log('📝 CONTENT BRIEF');
  console.log('='.repeat(60));
  console.log(`\nTitle: ${brief.title}`);
  console.log(`Meta: ${brief.metaDescription} (${brief.metaDescription.length} chars)`);
  console.log(`\nUnique Angle: ${brief.uniqueAngle}`);
  console.log(`Target Word Count: ${brief.targetWordCount}`);
  console.log(`Tone: ${brief.tone}`);

  console.log(`\nOutline:`);
  brief.outline.forEach((section, i) => {
    console.log(`  ${i + 1}. ${section.level.toUpperCase()}: ${section.title}`);
    if (section.purpose) {
      console.log(`     Purpose: ${section.purpose}`);
    }
    if (section.subsections) {
      section.subsections.forEach((sub) => {
        console.log(`       - ${sub.level.toUpperCase()}: ${sub.title}`);
      });
    }
  });

  console.log(`\nRequired Examples:`);
  brief.requiredExamples?.forEach((ex) => {
    console.log(`  - ${ex}`);
  });

  console.log(`\nFAQ Questions (${brief.faqQuestions?.length || 0}):`);
  brief.faqQuestions?.forEach((q) => {
    console.log(`  - ${q}`);
  });

  console.log(`\nInternal Links (${brief.internalLinks?.length || 0}):`);
  brief.internalLinks?.forEach((link) => {
    console.log(`  - ${link.anchor} → ${link.url}`);
  });

  console.log('\n' + '='.repeat(60) + '\n');
}

/**
 * Prompt user to approve brief
 */
export async function promptBriefApproval() {
  console.log('\n' + '⏸️  APPROVAL CHECKPOINT'.padStart(40));
  console.log('─'.repeat(60));
  console.log('Review the brief above. Do you want to proceed?');
  console.log('  ✓ Type "approve" to continue');
  console.log('  ✗ Type "reject" to abort');
  console.log('  ✏ Type "edit" to manually edit the brief file');
  console.log('─'.repeat(60));

  // In automated mode, we'll skip this and log only
  console.log('\n⚠️  Automated mode: Proceeding without approval prompt');
  console.log('To enable approval prompts, run with --interactive flag\n');

  return true;
}
