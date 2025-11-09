/**
 * Step 5: Deep Research
 * Uses OpenAI O1-preview for thorough research on the topic
 */

import fs from 'fs';
import path from 'path';
import config from '../config.js';
import { callOpenAI } from '../lib/llm-client.js';
import { trackStepCost } from '../lib/cost-tracker.js';
import { saveArtifact } from '../lib/workflow-engine.js';

/**
 * Conduct deep research using O1-preview
 */
export async function conductResearch(state, brief, gaps) {
  const { keyword, slug } = state;

  console.log(`\n🔬 Step 5: Deep Research for "${keyword}"`);
  console.log('─'.repeat(60));

  // Check if we should skip research (cost-saving option)
  if (config.workflow.skipResearch) {
    console.log(`⏭️  Skipping research step (config.workflow.skipResearch = true)`);
    return {
      research: {
        skipped: true,
        note: 'Research step skipped to save costs',
      },
      artifactPath: null,
      cost: 0,
    };
  }

  // Load prompt template
  const promptTemplate = fs.readFileSync(
    path.join(config.paths.prompts, 'deep-research.md'),
    'utf-8'
  );

  // Format inputs
  const briefFormatted = formatBrief(brief);
  const gapsFormatted = formatGaps(gaps);

  // Replace placeholders
  const prompt = promptTemplate
    .replace(/{{KEYWORD}}/g, keyword)
    .replace('{{BRIEF}}', briefFormatted)
    .replace('{{GAPS}}', gapsFormatted);

  // Call O1-preview for deep research
  console.log(`🤖 Conducting deep research with OpenAI O1-preview...`);
  console.log(`⚠️  This may take 1-2 minutes and cost ~$1-2`);

  const response = await callOpenAI({
    model: config.models.research,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    maxTokens: 16000, // O1 can generate extensive research
  });

  const research = {
    keyword,
    conductedAt: new Date().toISOString(),
    model: config.models.research,
    content: response.content,
    tokenUsage: response.usage,
  };

  // Track cost
  trackStepCost('deep-research', response.cost);

  console.log(`✓ Research complete`);
  console.log(`  Output: ${response.usage.completion_tokens} tokens`);
  console.log(`  Cost: $${response.cost.toFixed(4)}`);

  // Save artifact
  const artifactPath = saveArtifact(slug, 'research', research);

  return {
    research,
    artifactPath,
    cost: response.cost,
  };
}

/**
 * Format brief for research prompt
 */
function formatBrief(brief) {
  let formatted = `**Title**: ${brief.title}\n\n`;
  formatted += `**Unique Angle**: ${brief.uniqueAngle}\n\n`;
  formatted += `**Target Word Count**: ${brief.targetWordCount}\n\n`;
  formatted += `**Outline**:\n`;

  brief.outline.forEach((section, i) => {
    formatted += `${i + 1}. ${section.level.toUpperCase()}: ${section.title}\n`;
    if (section.purpose) {
      formatted += `   Purpose: ${section.purpose}\n`;
    }
    if (section.subsections) {
      section.subsections.forEach((sub) => {
        formatted += `   - ${sub.level.toUpperCase()}: ${sub.title}\n`;
      });
    }
  });

  return formatted;
}

/**
 * Format gaps for research prompt
 */
function formatGaps(gaps) {
  let formatted = '';

  gaps.gaps.forEach((gap, i) => {
    formatted += `${i + 1}. [Score: ${gap.opportunityScore}/10] ${gap.gap}\n`;
    formatted += `   Reasoning: ${gap.reasoning}\n\n`;
  });

  return formatted;
}
