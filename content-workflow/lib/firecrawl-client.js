/**
 * Firecrawl API Client
 * Direct API integration for web scraping
 */

import axios from 'axios';

const FIRECRAWL_API_KEY = 'fc-78a11b8f07cc4b4bb402cdceced1713e';
const BASE_URL = 'https://api.firecrawl.dev/v0';

/**
 * Scrape a single URL and extract content
 */
export async function scrapeUrl(url) {
  console.log(`🔍 Scraping: ${url}`);

  try {
    const response = await axios.post(
      `${BASE_URL}/scrape`,
      {
        url: url,
        formats: ['markdown', 'html'],
        onlyMainContent: true,
      },
      {
        headers: {
          'Authorization': `Bearer ${FIRECRAWL_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.data.success) {
      throw new Error(`Firecrawl error: ${response.data.error || 'Unknown error'}`);
    }

    const data = response.data.data;
    const content = data.markdown || data.content || '';

    // Extract headings from markdown
    const headings = extractHeadings(content);

    // Count words
    const wordCount = content.split(/\s+/).filter(w => w.length > 0).length;

    console.log(`  ✓ Scraped ${wordCount} words`);

    return {
      url: url,
      title: data.title || extractTitleFromUrl(url),
      content: content,
      wordCount: wordCount,
      headings: headings,
      error: null,
    };

  } catch (error) {
    console.error(`  ✗ Failed to scrape ${url}: ${error.message}`);

    return {
      url: url,
      title: extractTitleFromUrl(url),
      content: '',
      wordCount: 0,
      headings: [],
      error: error.message,
    };
  }
}

/**
 * Scrape multiple URLs in sequence (with delay to avoid rate limits)
 */
export async function scrapeUrls(urls, delayMs = 2000) {
  console.log(`🔍 Scraping ${urls.length} URLs...`);

  const results = [];

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    console.log(`\n[${i + 1}/${urls.length}] ${url}`);

    const result = await scrapeUrl(url);
    results.push(result);

    // Delay between requests to avoid rate limiting
    if (i < urls.length - 1) {
      console.log(`  ⏳ Waiting ${delayMs}ms before next request...`);
      await sleep(delayMs);
    }
  }

  const successful = results.filter(r => !r.error).length;
  console.log(`\n✓ Scraped ${successful}/${urls.length} URLs successfully`);

  return results;
}

/**
 * Extract headings from markdown content
 */
function extractHeadings(markdown) {
  const headings = [];
  const lines = markdown.split('\n');

  for (const line of lines) {
    const match = line.match(/^(#{1,6})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      headings.push(`H${level}: ${text}`);
    }
  }

  return headings;
}

/**
 * Extract a basic title from URL
 */
function extractTitleFromUrl(url) {
  try {
    const urlObj = new URL(url);
    const path = urlObj.pathname;
    const slug = path.split('/').filter(Boolean).pop() || 'page';
    return slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  } catch {
    return 'Unknown Page';
  }
}

/**
 * Sleep utility
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
