import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { Octokit } from '@octokit/rest';

// Opt out of prerendering to make this a server endpoint
export const prerender = false;

// Initialize clients
const anthropic = new Anthropic({
  apiKey: import.meta.env.ANTHROPIC_API_KEY!,
});

const supabase = createClient(
  import.meta.env.SUPABASE_URL!,
  import.meta.env.SUPABASE_ANON_KEY!
);

const octokit = new Octokit({
  auth: import.meta.env.GITHUB_TOKEN,
});

const REPO_OWNER = 'Bonke88';
const REPO_NAME = 'revops-partner-site';
const CONTENT_BASE_PATH = 'src/content/guides';
const BRANCH = 'main';

interface Article {
  id: string;
  title: string;
  primary_keyword: string;
  phase: number;
  week: number;
  target_word_count: number;
}

interface GeneratedContent {
  content: string;
  word_count: number;
  quality_score: number;
}

// Authentication middleware
function authenticateRequest(request: Request): boolean {
  const authHeader = request.headers.get('authorization');
  const expectedToken = `Bearer ${import.meta.env.CRON_SECRET}`;
  return authHeader === expectedToken;
}

// Fetch pending articles from Supabase
async function fetchPendingArticles(limit: number = 5): Promise<Article[]> {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('status', 'pending')
    .order('week', { ascending: true })
    .limit(limit);

  if (error) throw new Error(`Failed to fetch articles: ${error.message}`);
  return data || [];
}

// Infer metadata from article title/keyword
function inferMetadata(title: string, keyword: string) {
  const lowerTitle = title.toLowerCase();
  const lowerKeyword = keyword.toLowerCase();

  // Infer tool
  let tool = 'zapier';
  if (lowerTitle.includes('clay') || lowerKeyword.includes('clay')) tool = 'clay';
  else if (lowerTitle.includes('n8n') || lowerKeyword.includes('n8n')) tool = 'n8n';
  else if (lowerTitle.includes('claude') || lowerKeyword.includes('claude')) tool = 'claude-code';
  else if (lowerTitle.includes('loveable') || lowerKeyword.includes('loveable')) tool = 'loveable';
  else if (lowerTitle.includes('make') || lowerKeyword.includes('make')) tool = 'make';

  // Infer use case
  let useCase = 'workflow-automation';
  if (lowerTitle.includes('enrichment') || lowerKeyword.includes('enrichment')) useCase = 'data-enrichment';
  else if (lowerTitle.includes('api') || lowerKeyword.includes('api')) useCase = 'api-orchestration';
  else if (lowerTitle.includes('routing') || lowerKeyword.includes('routing')) useCase = 'lead-routing';
  else if (lowerTitle.includes('ai') || lowerKeyword.includes('ai') || lowerKeyword.includes('gpt') || lowerKeyword.includes('claude')) useCase = 'ai-agents';

  // Infer difficulty
  let difficulty = 'intermediate';
  if (lowerTitle.includes('advanced') || lowerTitle.includes('expert')) difficulty = 'advanced';
  else if (lowerTitle.includes('beginner') || lowerTitle.includes('getting started') || lowerTitle.includes('intro')) difficulty = 'beginner';

  return { tool, useCase, difficulty };
}

// Generate article content using Claude
async function generateArticleContent(article: Article): Promise<GeneratedContent> {
  const metadata = inferMetadata(article.title, article.primary_keyword);
  const today = new Date().toISOString().split('T')[0];

  const prompt = `You are an expert technical writer specializing in sales automation and RevOps tooling.

Write a comprehensive, SEO-optimized guide titled: "${article.title}"

Primary Keyword: "${article.primary_keyword}"
Target Word Count: ${article.target_word_count} words

Requirements:
1. Use the keyword naturally in the first 100 words
2. Include practical, tactical examples
3. Add code snippets where relevant
4. Include a FAQ section at the end
5. Write in a conversational, authoritative tone
6. Include real-world use cases and "war stories"
7. Avoid AI-sounding phrases like "delve", "in today's landscape", "realm"

Format as Markdown with frontmatter:
---
title: "${article.title}"
description: "[compelling description - MAXIMUM 160 characters - be concise!]"
tool: "${metadata.tool}"
useCase: "${metadata.useCase}"
difficulty: "${metadata.difficulty}"
timeToImplement: 45
publishDate: ${today}
lastUpdated: ${today}
---

Write the complete article now.`;

  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 8000,
    messages: [{ role: 'user', content: prompt }],
  });

  const content = message.content[0].type === 'text' ? message.content[0].text : '';
  const word_count = content.split(/\s+/).length;
  const quality_score = calculateQualityScore(content, article.primary_keyword);

  return { content, word_count, quality_score };
}

// Calculate quality score
function calculateQualityScore(content: string, keyword: string): number {
  let score = 100;

  // Check keyword in first 100 words
  const first100 = content.split(/\s+/).slice(0, 100).join(' ').toLowerCase();
  if (!first100.includes(keyword.toLowerCase())) score -= 10;

  // Check for FAQ section
  if (!content.toLowerCase().includes('faq') && !content.toLowerCase().includes('frequently asked')) {
    score -= 10;
  }

  // Check for code examples
  if (!content.includes('```')) score -= 10;

  // Check for banned AI phrases
  const bannedPhrases = ['delve', 'in today\'s landscape', 'realm', 'it\'s important to note'];
  bannedPhrases.forEach(phrase => {
    if (content.toLowerCase().includes(phrase)) score -= 5;
  });

  // Check word count
  const wordCount = content.split(/\s+/).length;
  if (wordCount < 2000) score -= 15;

  return Math.max(score, 0);
}

// Commit article to GitHub
async function commitToGitHub(article: Article, content: string): Promise<void> {
  const fileName = article.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const filePath = `${CONTENT_BASE_PATH}/${fileName}.md`;

  try {
    // Try to get existing file (in case of update)
    const { data: existingFile } = await octokit.repos.getContent({
      owner: REPO_OWNER,
      repo: REPO_NAME,
      path: filePath,
      ref: BRANCH,
    }).catch(() => ({ data: null }));

    await octokit.repos.createOrUpdateFileContents({
      owner: REPO_OWNER,
      repo: REPO_NAME,
      path: filePath,
      message: `Add article: ${article.title}`,
      content: Buffer.from(content).toString('base64'),
      branch: BRANCH,
      sha: existingFile && 'sha' in existingFile ? existingFile.sha : undefined,
    });
  } catch (error) {
    throw new Error(`GitHub commit failed: ${error}`);
  }
}

// Update article status in Supabase
async function updateArticleStatus(
  articleId: string,
  status: 'published' | 'failed',
  data: Partial<{
    quality_score: number;
    actual_word_count: number;
    error_message: string;
    published_at: string;
  }>
): Promise<void> {
  const { error } = await supabase
    .from('articles')
    .update({ status, ...data })
    .eq('id', articleId);

  if (error) throw new Error(`Failed to update article: ${error.message}`);
}

// Main POST handler
export const POST: APIRoute = async ({ request }) => {
  const startTime = Date.now();

  // Authentication
  if (!authenticateRequest(request)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const articlesPerRun = parseInt(import.meta.env.ARTICLES_PER_RUN || '5');
    const articles = await fetchPendingArticles(articlesPerRun);

    if (articles.length === 0) {
      return new Response(JSON.stringify({
        success: true,
        message: 'No pending articles to process',
        processed: 0,
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const results = [];
    let successful = 0;
    let failed = 0;

    for (const article of articles) {
      try {
        console.log(`Processing: ${article.title}`);

        // Generate content
        const generated = await generateArticleContent(article);

        // Quality check
        if (generated.quality_score < 70) {
          await updateArticleStatus(article.id, 'failed', {
            quality_score: generated.quality_score,
            actual_word_count: generated.word_count,
            error_message: 'Quality score below threshold',
          });
          failed++;
          results.push({
            title: article.title,
            status: 'failed',
            reason: 'Low quality score',
            quality_score: generated.quality_score,
          });
          continue;
        }

        // Commit to GitHub
        await commitToGitHub(article, generated.content);

        // Update Supabase
        await updateArticleStatus(article.id, 'published', {
          quality_score: generated.quality_score,
          actual_word_count: generated.word_count,
          published_at: new Date().toISOString(),
        });

        successful++;
        results.push({
          title: article.title,
          status: 'published',
          quality_score: generated.quality_score,
          word_count: generated.word_count,
        });

        console.log(`✅ Published: ${article.title}`);
      } catch (error) {
        failed++;
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';

        await updateArticleStatus(article.id, 'failed', {
          error_message: errorMessage,
        });

        results.push({
          title: article.title,
          status: 'failed',
          error: errorMessage,
        });

        console.error(`❌ Failed: ${article.title}`, error);
      }
    }

    const duration = Math.round((Date.now() - startTime) / 1000);

    return new Response(JSON.stringify({
      success: true,
      processed: articles.length,
      successful,
      failed,
      duration_seconds: duration,
      details: results,
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Handler error:', error);
    return new Response(JSON.stringify({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error',
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
