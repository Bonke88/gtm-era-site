/**
 * Step 6: Dual Article Writing
 * Uses both Claude Sonnet and O1-preview to write articles in parallel
 */

import fs from 'fs';
import path from 'path';
import config from '../config.js';
import { callClaude, callOpenAI } from '../lib/llm-client.js';
import { trackStepCost } from '../lib/cost-tracker.js';
import { saveArtifact } from '../lib/workflow-engine.js';

/**
 * Write two versions of the article (Claude + O1)
 */
export async function writeArticles(state, brief, research) {
  const { keyword, slug, type } = state;

  console.log(`\n✍️  Step 6: Dual Article Writing for "${keyword}"`);
  console.log('─'.repeat(60));

  // Check if we should skip dual writing (cost-saving option)
  if (!config.workflow.useDualWriting) {
    console.log(`⏭️  Dual writing disabled, using Claude only...`);
    const articleA = await writeSingleArticle('claude', state, brief, research);
    return {
      articleA,
      articleB: null,
      artifactPaths: {
        articleA: saveArtifact(slug, 'article-claude', articleA),
        articleB: null,
      },
      costs: {
        articleA: articleA.cost,
        articleB: 0,
        total: articleA.cost,
      },
    };
  }

  console.log(`🤖 Writing two versions in parallel...`);
  console.log(`   Version A: Claude Sonnet (conversational, practical)`);
  console.log(`   Version B: O1-preview (deep, technical)\n`);

  // Write both articles in parallel
  const [articleA, articleB] = await Promise.all([
    writeSingleArticle('claude', state, brief, research),
    writeSingleArticle('o1', state, brief, research),
  ]);

  console.log(`\n✓ Both articles complete`);
  console.log(`   Article A (Claude): ${articleA.wordCount} words, $${articleA.cost.toFixed(4)}`);
  console.log(`   Article B (O1): ${articleB.wordCount} words, $${articleB.cost.toFixed(4)}`);

  // Save artifacts
  const artifactPaths = {
    articleA: saveArtifact(slug, 'article-claude', articleA),
    articleB: saveArtifact(slug, 'article-o1', articleB),
  };

  const totalCost = articleA.cost + articleB.cost;
  trackStepCost('dual-writing', totalCost);

  return {
    articleA,
    articleB,
    artifactPaths,
    costs: {
      articleA: articleA.cost,
      articleB: articleB.cost,
      total: totalCost,
    },
  };
}

/**
 * Write a single article with specified model
 */
async function writeSingleArticle(model, state, brief, research) {
  const { keyword, type } = state;

  // Load writing guidelines template
  const guidelinesTemplate = fs.readFileSync(
    path.join(config.paths.prompts, 'writing-guidelines.md'),
    'utf-8'
  );

  // Prepare frontmatter values
  const frontmatterValues = prepareFrontmatter(brief, type);

  // Format research
  const researchFormatted = research.skipped
    ? '(Research step was skipped)'
    : research.content;

  // Format internal links
  const internalLinksFormatted = brief.internalLinks
    ? brief.internalLinks.map(link => `- [${link.anchor}](${link.url})`).join('\n')
    : 'No internal links specified';

  // Replace placeholders in guidelines
  const prompt = guidelinesTemplate
    .replace(/{{KEYWORD}}/g, keyword)
    .replace('{{TITLE}}', brief.title)
    .replace('{{DESCRIPTION}}', brief.metaDescription)
    .replace('{{TOOL}}', frontmatterValues.tool)
    .replace('{{USE_CASE}}', frontmatterValues.useCase)
    .replace('{{DIFFICULTY}}', frontmatterValues.difficulty)
    .replace('{{TIME_TO_IMPLEMENT}}', frontmatterValues.timeToImplement)
    .replace('{{PUBLISH_DATE}}', frontmatterValues.publishDate)
    .replace('{{LAST_UPDATED}}', frontmatterValues.lastUpdated)
    .replace('{{BRIEF}}', JSON.stringify(brief, null, 2))
    .replace('{{RESEARCH}}', researchFormatted)
    .replace('{{INTERNAL_LINKS}}', internalLinksFormatted)
    .replace('{{TARGET_WORD_COUNT}}', brief.targetWordCount);

  console.log(`   Writing with ${model}...`);

  let response;

  if (model === 'claude') {
    response = await callClaude({
      model: config.models.writerA,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      system: 'You are an expert technical writer creating SEO-optimized articles. Write comprehensive, practical content with specific examples.',
      maxTokens: 16000,
    });
  } else {
    response = await callOpenAI({
      model: config.models.writerB,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      maxTokens: 16000,
    });
  }

  // Parse and validate article
  const article = {
    model: model === 'claude' ? config.models.writerA : config.models.writerB,
    content: response.content,
    wordCount: countWords(response.content),
    cost: response.cost,
    tokenUsage: response.usage,
    createdAt: new Date().toISOString(),
  };

  console.log(`      ✓ ${article.wordCount} words generated`);

  return article;
}

/**
 * Prepare frontmatter values based on content type
 */
function prepareFrontmatter(brief, type) {
  // Determine tool and useCase from keywords and brief
  const keywords = (brief.targetKeyword + ' ' + (brief.secondaryKeywords || []).join(' ')).toLowerCase();

  // Extract tool
  let tool = 'zapier'; // default
  if (keywords.includes('n8n')) tool = 'n8n';
  else if (keywords.includes('make.com') || keywords.includes('make ')) tool = 'make';
  else if (keywords.includes('clay')) tool = 'clay';
  else if (keywords.includes('claude')) tool = 'claude-code';
  else if (keywords.includes('loveable')) tool = 'loveable';

  // Extract use case
  let useCase = 'workflow-automation'; // default
  if (keywords.includes('data enrichment') || keywords.includes('enrichment')) useCase = 'data-enrichment';
  else if (keywords.includes('api') || keywords.includes('integration')) useCase = 'api-orchestration';
  else if (keywords.includes('lead routing') || keywords.includes('routing')) useCase = 'lead-routing';
  else if (keywords.includes('ai') || keywords.includes('agent')) useCase = 'ai-agents';

  // Difficulty
  const difficulty = brief.tone?.includes('beginner') ? 'beginner' :
    brief.tone?.includes('advanced') || brief.targetWordCount > 4000 ? 'advanced' :
      'intermediate';

  // Time to implement (estimate based on complexity)
  const timeToImplement = difficulty === 'beginner' ? 30 :
    difficulty === 'intermediate' ? 60 : 120;

  const today = new Date().toISOString().split('T')[0];

  return {
    tool,
    useCase,
    difficulty,
    timeToImplement,
    publishDate: today,
    lastUpdated: today,
  };
}

/**
 * Count words in text
 */
function countWords(text) {
  return text.split(/\s+/).filter(w => w.length > 0).length;
}
