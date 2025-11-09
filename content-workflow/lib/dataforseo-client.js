/**
 * DataForSEO API Client
 * Direct API integration for SERP data
 */

import axios from 'axios';

const DATAFORSEO_USERNAME = 'jonathan@yess.ai';
const DATAFORSEO_PASSWORD = '85c4b6ecd021d0f9';
const BASE_URL = 'https://api.dataforseo.com/v3';

/**
 * Get top 10 organic SERP results for a keyword
 */
export async function getSerpResults(keyword, location = 'United States', language = 'en') {
  console.log(`📊 Fetching SERP data from DataForSEO for: "${keyword}"`);

  try {
    const response = await axios.post(
      `${BASE_URL}/serp/google/organic/live/advanced`,
      [
        {
          keyword: keyword,
          location_name: location,
          language_code: language,
          device: 'desktop',
          os: 'windows',
          depth: 100, // Get up to 100 results, we'll filter to top 10
        }
      ],
      {
        auth: {
          username: DATAFORSEO_USERNAME,
          password: DATAFORSEO_PASSWORD,
        },
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    // Check for API errors
    if (response.data.status_code !== 20000) {
      throw new Error(`DataForSEO API error: ${response.data.status_message}`);
    }

    const task = response.data.tasks[0];

    if (!task.result || task.result.length === 0) {
      throw new Error('No SERP results returned from DataForSEO');
    }

    const items = task.result[0].items || [];

    // Filter to organic results only and take top 10
    const organicResults = items
      .filter(item => item.type === 'organic')
      .slice(0, 10)
      .map((item, index) => ({
        position: index + 1,
        url: item.url,
        title: item.title,
        description: item.description || '',
        domain: item.domain || extractDomain(item.url),
      }));

    if (organicResults.length === 0) {
      throw new Error('No organic results found in SERP data');
    }

    console.log(`✓ Found ${organicResults.length} organic results`);

    return {
      keyword,
      location,
      language,
      fetchedAt: new Date().toISOString(),
      results: organicResults,
    };

  } catch (error) {
    if (error.response) {
      console.error(`❌ DataForSEO API error: ${error.response.status} ${error.response.statusText}`);
      console.error(`Response:`, error.response.data);
    } else {
      console.error(`❌ DataForSEO request failed:`, error.message);
    }
    throw error;
  }
}

/**
 * Extract domain from URL
 */
function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch {
    return 'unknown';
  }
}

/**
 * Get keyword search volume and difficulty (optional, for future use)
 */
export async function getKeywordData(keyword, location = 'United States', language = 'en') {
  console.log(`📊 Fetching keyword data from DataForSEO for: "${keyword}"`);

  try {
    const response = await axios.post(
      `${BASE_URL}/dataforseo_labs/google/search_intent/live`,
      [
        {
          keyword: keyword,
          location_name: location,
          language_code: language,
        }
      ],
      {
        auth: {
          username: DATAFORSEO_USERNAME,
          password: DATAFORSEO_PASSWORD,
        },
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data.status_code !== 20000) {
      throw new Error(`DataForSEO API error: ${response.data.status_message}`);
    }

    const task = response.data.tasks[0];
    const result = task.result?.[0];

    if (!result) {
      return null;
    }

    return {
      keyword: result.keyword,
      searchVolume: result.search_volume,
      competition: result.competition,
      difficulty: result.keyword_difficulty,
    };

  } catch (error) {
    console.warn(`⚠️  Could not fetch keyword data:`, error.message);
    return null;
  }
}
