/**
 * Step 1: SERP Analysis
 * Uses DataForSEO API to fetch top 10 organic results
 */

import fs from 'fs';
import path from 'path';
import config from '../config.js';
import { saveArtifact } from '../lib/workflow-engine.js';
import { getSerpResults, getKeywordData } from '../lib/dataforseo-client.js';

/**
 * Analyze SERP for the target keyword
 */
export async function analyzeSERP(state) {
  const { keyword, slug } = state;

  console.log(`\n📊 Step 1: SERP Analysis for "${keyword}"`);
  console.log('─'.repeat(60));

  // Check if SERP results already exist in cache
  const serpCacheFile = path.join(config.paths.cache, `${slug}-serp.json`);

  if (fs.existsSync(serpCacheFile)) {
    console.log(`✓ Loading existing SERP results from cache`);
    const serpData = JSON.parse(fs.readFileSync(serpCacheFile, 'utf-8'));
    return serpData;
  }

  // Fetch from DataForSEO API
  console.log(`🌐 Fetching fresh SERP data from DataForSEO...`);

  try {
    const serpData = await getSerpResults(
      keyword,
      config.serp.location,
      config.serp.language
    );

    // Optionally get keyword data (search volume, difficulty)
    const keywordData = await getKeywordData(keyword);
    if (keywordData) {
      serpData.searchVolume = keywordData.searchVolume;
      serpData.difficulty = keywordData.difficulty;
      serpData.competition = keywordData.competition;

      console.log(`📈 Keyword metrics:`);
      console.log(`   Search volume: ${keywordData.searchVolume || 'N/A'}`);
      console.log(`   Difficulty: ${keywordData.difficulty || 'N/A'}`);
    }

    // Save to cache
    fs.writeFileSync(serpCacheFile, JSON.stringify(serpData, null, 2));
    console.log(`💾 SERP data cached: ${serpCacheFile}`);

    console.log(`\n✓ Found ${serpData.results.length} organic results:`);
    serpData.results.slice(0, 5).forEach((result) => {
      console.log(`   ${result.position}. ${result.domain} - ${result.title.substring(0, 60)}...`);
    });
    if (serpData.results.length > 5) {
      console.log(`   ... and ${serpData.results.length - 5} more`);
    }

    return serpData;

  } catch (error) {
    console.error(`\n❌ Failed to fetch SERP data:`, error.message);
    throw new Error(`SERP analysis failed: ${error.message}`);
  }
}

/**
 * Format SERP results for LLM analysis
 */
export function formatSERPForAnalysis(serpData) {
  const { keyword, results } = serpData;

  let formatted = `# Top ${results.length} SERP Results for "${keyword}"\n\n`;

  if (serpData.searchVolume) {
    formatted += `**Search Volume**: ${serpData.searchVolume}/month\n`;
  }
  if (serpData.difficulty) {
    formatted += `**Keyword Difficulty**: ${serpData.difficulty}/100\n`;
  }
  formatted += `\n`;

  results.forEach((result) => {
    formatted += `## Result #${result.position} - ${result.domain}\n`;
    formatted += `**URL**: ${result.url}\n`;
    formatted += `**Title**: ${result.title}\n`;
    formatted += `**Description**: ${result.description}\n`;
    formatted += `\n`;
  });

  return formatted;
}

/**
 * Extract URLs for content scraping
 */
export function getSERPUrls(serpData) {
  return serpData.results.map(r => r.url);
}
