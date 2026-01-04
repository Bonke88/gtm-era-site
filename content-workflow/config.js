/**
 * Configuration for 10-Step SEO Content Workflow
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '..', '.env.local') });

// Dynamic current year for content recency (ensures articles reference correct year)
const currentYear = new Date().getFullYear();

export default {
  // Current year for content (e.g., 2026 for headlines)
  currentYear,

  // API Keys
  apis: {
    openai: process.env.OPENAI_API_KEY,
    anthropic: process.env.ANTHROPIC_API_KEY,
  },

  // Model Selection
  models: {
    gapAnalysis: 'claude-sonnet-4-20250514',      // Claude Sonnet 4.5
    briefGeneration: 'claude-sonnet-4-20250514',   // Claude Sonnet 4.5
    research: 'o1',                                // OpenAI O1 for deep research
    writerA: 'claude-sonnet-4-20250514',           // Claude Sonnet 4.5
    writerB: 'gpt-5',                              // OpenAI GPT-5
    evaluation: 'claude-opus-4-20250514',          // Claude Opus 4
    synthesis: 'claude-sonnet-4-20250514',         // Claude Sonnet 4.5
  },

  // Workflow Options
  workflow: {
    autoPublish: false,           // Require approval before git push
    skipResearch: false,          // Skip O1 research step (saves $1.88)
    useDualWriting: true,         // Use both Claude + O1 for writing
    saveIntermediateSteps: true,  // Cache results for debugging/recovery
  },

  // Cost Controls
  budgets: {
    maxCostPerArticle: 10.00,     // Abort if exceeded
    monthlyBudget: 300.00,        // Track total spend
    alertThreshold: 250.00,       // Warn when approaching limit
  },

  // Content Settings
  content: {
    minWordCount: 2000,
    maxWordCount: 6000,
    targetWordCount: 3500,
    requiredSections: ['intro', 'faq', 'conclusion'],
  },

  // File Paths
  paths: {
    cache: join(__dirname, '.cache'),
    state: join(__dirname, '.state'),
    prompts: join(__dirname, 'prompts'),
    content: join(__dirname, '..', 'src', 'content'),
  },

  // SERP Settings (for DataForSEO MCP)
  serp: {
    location: 'United States',
    language: 'en',
    depth: 10, // Top 10 results
  },

  // Cost Tracking (per 1M tokens)
  costs: {
    openai: {
      'o1': { input: 15, output: 60 },                // O1 reasoning model
      'o1-preview': { input: 15, output: 60 },
      'gpt-5': { input: 5, output: 15 },              // TODO: Verify actual GPT-5 pricing
      'gpt-4o': { input: 2.5, output: 10 },
    },
    anthropic: {
      'claude-sonnet-4-20250514': { input: 3, output: 15 },
      'claude-opus-4-20250514': { input: 15, output: 75 },
    },
  },
};
