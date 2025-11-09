/**
 * Step 9: Article Finalization
 * Polish the article: validate frontmatter, ensure SEO compliance, add schema
 */

import config from '../config.js';
import { saveArtifact } from '../lib/workflow-engine.js';

/**
 * Finalize the article for publication
 */
export async function finalizeArticle(state, synthesizedArticle) {
  const { keyword, slug } = state;

  console.log(`\n✨ Step 9: Article Finalization for "${keyword}"`);
  console.log('─'.repeat(60));

  const content = synthesizedArticle.content;

  // Extract frontmatter and body
  const { frontmatter, body } = parseFrontmatter(content);

  console.log(`📋 Validating article...`);

  // Validation checks
  const validations = [];

  // 1. Frontmatter validation
  try {
    validateFrontmatter(frontmatter);
    validations.push({ check: 'Frontmatter schema', status: 'pass' });
  } catch (error) {
    validations.push({ check: 'Frontmatter schema', status: 'fail', error: error.message });
  }

  // 2. Description length
  if (frontmatter.description && frontmatter.description.length <= 160) {
    validations.push({ check: 'Description ≤160 chars', status: 'pass' });
  } else {
    validations.push({
      check: 'Description ≤160 chars',
      status: 'fail',
      error: `${frontmatter.description?.length || 0} chars`,
    });
  }

  // 3. H1 exists
  const hasH1 = body.includes('# ') || body.startsWith('#');
  validations.push({ check: 'H1 exists', status: hasH1 ? 'pass' : 'fail' });

  // 4. Word count
  const wordCount = synthesizedArticle.wordCount;
  const inRange = wordCount >= config.content.minWordCount && wordCount <= config.content.maxWordCount;
  validations.push({
    check: `Word count ${config.content.minWordCount}-${config.content.maxWordCount}`,
    status: inRange ? 'pass' : 'warn',
    value: wordCount,
  });

  // 5. Heading hierarchy
  const headings = extractHeadings(body);
  const hierarchyValid = validateHeadingHierarchy(headings);
  validations.push({ check: 'Heading hierarchy', status: hierarchyValid ? 'pass' : 'warn' });

  // Print validation results
  console.log(`\n✓ Validation Results:`);
  validations.forEach((v) => {
    const icon = v.status === 'pass' ? '✓' : v.status === 'warn' ? '⚠' : '✗';
    const msg = v.error ? ` (${v.error})` : v.value ? ` (${v.value})` : '';
    console.log(`   ${icon} ${v.check}${msg}`);
  });

  // Check for critical failures
  const criticalFailures = validations.filter(v => v.status === 'fail');
  if (criticalFailures.length > 0) {
    console.error(`\n❌ Critical validation failures detected!`);
    console.error(`   Please review and fix the article before publication.`);
    throw new Error(`Validation failed: ${criticalFailures.map(f => f.check).join(', ')}`);
  }

  // Generate final article with any fixes
  const finalArticle = {
    content: content,
    frontmatter,
    body,
    wordCount: synthesizedArticle.wordCount,
    validations,
    finalizedAt: new Date().toISOString(),
  };

  // Save artifact
  const artifactPath = saveArtifact(slug, 'final', finalArticle);

  console.log(`\n✓ Article finalized and ready for publication`);

  return {
    finalArticle,
    artifactPath,
  };
}

/**
 * Parse frontmatter and body from markdown content
 */
function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);

  if (!match) {
    throw new Error('Invalid markdown format: missing frontmatter');
  }

  const frontmatterText = match[1];
  const body = match[2];

  // Parse YAML frontmatter (simple parsing)
  const frontmatter = {};
  frontmatterText.split('\n').forEach((line) => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();

      // Remove quotes
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1);
      }

      // Parse numbers
      if (/^\d+$/.test(value)) {
        value = parseInt(value, 10);
      }

      frontmatter[key] = value;
    }
  });

  return { frontmatter, body };
}

/**
 * Validate frontmatter against required schema
 */
function validateFrontmatter(frontmatter) {
  const required = ['title', 'description', 'tool', 'useCase', 'difficulty', 'timeToImplement', 'publishDate', 'lastUpdated'];

  for (const field of required) {
    if (!frontmatter[field]) {
      throw new Error(`Missing required field: ${field}`);
    }
  }

  // Validate enums
  const validTools = ['claude-code', 'n8n', 'clay', 'loveable', 'make', 'zapier'];
  if (!validTools.includes(frontmatter.tool)) {
    throw new Error(`Invalid tool: ${frontmatter.tool}. Must be one of: ${validTools.join(', ')}`);
  }

  const validUseCases = ['data-enrichment', 'workflow-automation', 'api-orchestration', 'lead-routing', 'ai-agents'];
  if (!validUseCases.includes(frontmatter.useCase)) {
    throw new Error(`Invalid useCase: ${frontmatter.useCase}. Must be one of: ${validUseCases.join(', ')}`);
  }

  const validDifficulties = ['beginner', 'intermediate', 'advanced'];
  if (!validDifficulties.includes(frontmatter.difficulty)) {
    throw new Error(`Invalid difficulty: ${frontmatter.difficulty}. Must be one of: ${validDifficulties.join(', ')}`);
  }

  return true;
}

/**
 * Extract headings from markdown
 */
function extractHeadings(markdown) {
  const headings = [];
  const lines = markdown.split('\n');

  for (const line of lines) {
    const match = line.match(/^(#{1,6})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      headings.push({ level, text });
    }
  }

  return headings;
}

/**
 * Validate heading hierarchy
 */
function validateHeadingHierarchy(headings) {
  if (headings.length === 0) return false;

  // Should start with H1
  if (headings[0].level !== 1) return false;

  // No skipping levels (e.g., H1 -> H3)
  for (let i = 1; i < headings.length; i++) {
    if (headings[i].level > headings[i - 1].level + 1) {
      return false; // Skipped a level
    }
  }

  return true;
}
