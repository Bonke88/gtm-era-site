/**
 * Step 8: Article Synthesis
 * Combines the best elements of both articles based on evaluation
 */

import config from '../config.js';
import { callClaude } from '../lib/llm-client.js';
import { trackStepCost } from '../lib/cost-tracker.js';
import { saveArtifact } from '../lib/workflow-engine.js';

/**
 * Synthesize the best elements of both articles
 */
export async function synthesizeArticle(state, articleA, articleB, evaluation) {
  const { keyword, slug } = state;

  console.log(`\n🔀 Step 8: Article Synthesis for "${keyword}"`);
  console.log('─'.repeat(60));

  // If only one article, return it as-is
  if (!articleB || evaluation.skipped) {
    console.log(`⏭️  Only one article, using it as final version`);
    return {
      synthesizedArticle: {
        content: articleA.content,
        wordCount: articleA.wordCount,
        model: 'single-article',
        cost: 0,
      },
      artifactPath: saveArtifact(slug, 'synthesized', { content: articleA.content }),
      cost: 0,
    };
  }

  // Determine winner and loser
  const winner = evaluation.winner === 'A' ? articleA : articleB;
  const loser = evaluation.winner === 'A' ? articleB : articleA;

  // Create synthesis prompt
  const prompt = `You are synthesizing two articles on "${keyword}" into one superior article.

WINNING ARTICLE (use as base):
${winner.content}

LOSING ARTICLE (extract improvements from):
${loser.content}

EVALUATION INSIGHTS:
${JSON.stringify(evaluation, null, 2)}

SYNTHESIS INSTRUCTIONS:
${evaluation.synthesisSuggestions.map((s, i) => `${i + 1}. ${s}`).join('\n')}

Your task:
1. Use the winning article's structure and flow as the foundation
2. Surgically incorporate the best elements from the losing article based on synthesis suggestions
3. Blend tones seamlessly - no jarring transitions
4. Eliminate redundancy between merged sections
5. Ensure the final article maintains consistency in voice and style
6. Keep all frontmatter, headings, and SEO elements intact

Guidelines:
- Preserve the winning article's strengths
- Only add from the losing article what genuinely improves the content
- Don't force-fit content that doesn't flow naturally
- Maintain the target word count (don't bloat unnecessarily)

Output the complete synthesized article with frontmatter.`;

  console.log(`🤖 Synthesizing best of both articles with Claude Sonnet...`);

  const response = await callClaude({
    model: config.models.synthesis,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    system: 'You are an expert content editor synthesizing multiple article versions into one superior piece.',
    maxTokens: 16000,
  });

  const synthesizedArticle = {
    content: response.content,
    wordCount: response.content.split(/\s+/).filter(w => w.length > 0).length,
    model: config.models.synthesis,
    cost: response.cost,
    synthesizedAt: new Date().toISOString(),
  };

  // Track cost
  trackStepCost('synthesis', response.cost);

  console.log(`✓ Synthesis complete`);
  console.log(`   Final word count: ${synthesizedArticle.wordCount}`);
  console.log(`   Cost: $${response.cost.toFixed(4)}`);

  // Save artifact
  const artifactPath = saveArtifact(slug, 'synthesized', synthesizedArticle);

  return {
    synthesizedArticle,
    artifactPath,
    cost: response.cost,
  };
}
