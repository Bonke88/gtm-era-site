/**
 * Step 2: Content Scraping
 * Uses Firecrawl API to scrape full content from top 10 SERP results
 */

import fs from 'fs';
import path from 'path';
import config from '../config.js';
import { scrapeUrls } from '../lib/firecrawl-client.js';

/**
 * Scrape content from SERP URLs
 */
export async function scrapeContent(state, serpUrls) {
  const { keyword, slug } = state;

  console.log(`\n🔍 Step 2: Content Scraping for "${keyword}"`);
  console.log('─'.repeat(60));

  // Check if scraped content already exists in cache
  const scrapeCacheFile = path.join(config.paths.cache, `${slug}-scraped.json`);

  if (fs.existsSync(scrapeCacheFile)) {
    console.log(`✓ Loading existing scraped content from cache`);
    const scrapedData = JSON.parse(fs.readFileSync(scrapeCacheFile, 'utf-8'));
    return scrapedData;
  }

  // Scrape from Firecrawl API
  console.log(`🌐 Scraping ${serpUrls.length} URLs with Firecrawl...`);
  console.log(`⏳ This will take ~${Math.round(serpUrls.length * 2 / 60)} minutes (2 sec delay per URL)\n`);

  try {
    const articles = await scrapeUrls(serpUrls, 2000); // 2 second delay between requests

    const scrapedData = {
      keyword,
      scrapedAt: new Date().toISOString(),
      articles,
    };

    // Save to cache
    fs.writeFileSync(scrapeCacheFile, JSON.stringify(scrapedData, null, 2));
    console.log(`\n💾 Scraped content cached: ${scrapeCacheFile}`);

    // Print summary
    const successful = articles.filter(a => !a.error);
    const failed = articles.filter(a => a.error);

    console.log(`\n✓ Scraping complete:`);
    console.log(`   Success: ${successful.length}/${articles.length}`);
    if (failed.length > 0) {
      console.log(`   Failed:`);
      failed.forEach((article) => {
        console.log(`     - ${article.url}: ${article.error}`);
      });
    }

    const avgWordCount = Math.round(
      successful.reduce((sum, a) => sum + a.wordCount, 0) / successful.length
    );
    console.log(`   Avg word count: ${avgWordCount}`);

    return scrapedData;

  } catch (error) {
    console.error(`\n❌ Failed to scrape content:`, error.message);
    throw new Error(`Content scraping failed: ${error.message}`);
  }
}

/**
 * Format scraped articles for LLM analysis
 */
export function formatArticlesForAnalysis(scrapedData) {
  const { articles } = scrapedData;

  let formatted = '';

  articles.forEach((article, i) => {
    if (article.error) {
      formatted += `## Article ${i + 1}: ${article.url}\n`;
      formatted += `**Error**: ${article.error}\n\n`;
      return;
    }

    formatted += `## Article ${i + 1}: ${article.title}\n`;
    formatted += `**URL**: ${article.url}\n`;
    formatted += `**Word Count**: ${article.wordCount}\n`;
    formatted += `**Headings**: ${article.headings.slice(0, 10).join(' → ')}${article.headings.length > 10 ? '...' : ''}\n\n`;

    // Include content excerpt (first 5000 chars to save tokens)
    const contentExcerpt = article.content.substring(0, 5000);
    formatted += `**Content Excerpt**:\n${contentExcerpt}${article.content.length > 5000 ? '...' : ''}\n`;
    formatted += `\n${'─'.repeat(60)}\n\n`;
  });

  return formatted;
}

/**
 * Get summary statistics from scraped content
 */
export function getContentStats(scrapedData) {
  const { articles } = scrapedData;

  const successful = articles.filter(a => !a.error);
  const avgWordCount = successful.length > 0
    ? Math.round(successful.reduce((sum, a) => sum + a.wordCount, 0) / successful.length)
    : 0;

  const allHeadings = successful.flatMap(a => a.headings);
  const h2Count = allHeadings.filter(h => h.startsWith('H2')).length;
  const avgH2Count = successful.length > 0 ? Math.round(h2Count / successful.length) : 0;

  return {
    totalArticles: articles.length,
    successful: successful.length,
    failed: articles.length - successful.length,
    avgWordCount,
    avgH2Count,
  };
}
