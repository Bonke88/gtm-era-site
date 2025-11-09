/**
 * LLM Client - Unified interface for OpenAI and Anthropic APIs
 * Handles cost tracking and structured outputs
 */

import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import config from '../config.js';
import { trackCost } from './cost-tracker.js';

// Initialize clients
const anthropic = new Anthropic({
  apiKey: config.apis.anthropic,
});

const openai = new OpenAI({
  apiKey: config.apis.openai,
});

/**
 * Call Claude models (Sonnet or Opus)
 */
export async function callClaude({ model, messages, system, temperature = 1, maxTokens = 4096 }) {
  const startTime = Date.now();

  try {
    const response = await anthropic.messages.create({
      model,
      max_tokens: maxTokens,
      temperature,
      system,
      messages,
    });

    const content = response.content[0].text;
    const usage = response.usage;

    // Track cost
    const cost = trackCost('anthropic', model, usage.input_tokens, usage.output_tokens);

    const duration = Date.now() - startTime;
    console.log(`✓ Claude ${model}: ${usage.input_tokens} in + ${usage.output_tokens} out = $${cost.toFixed(4)} (${duration}ms)`);

    return {
      content,
      usage,
      cost,
      duration,
    };
  } catch (error) {
    console.error(`✗ Claude API error:`, error.message);
    throw error;
  }
}

/**
 * Call OpenAI models (O1 or GPT-4o)
 */
export async function callOpenAI({ model, messages, temperature = 1, maxTokens = 4096 }) {
  const startTime = Date.now();

  try {
    const response = await openai.chat.completions.create({
      model,
      messages,
      temperature,
      max_completion_tokens: maxTokens,
    });

    const content = response.choices[0].message.content;
    const usage = response.usage;

    // Track cost
    const cost = trackCost('openai', model, usage.prompt_tokens, usage.completion_tokens);

    const duration = Date.now() - startTime;
    console.log(`✓ OpenAI ${model}: ${usage.prompt_tokens} in + ${usage.completion_tokens} out = $${cost.toFixed(4)} (${duration}ms)`);

    return {
      content,
      usage,
      cost,
      duration,
    };
  } catch (error) {
    console.error(`✗ OpenAI API error:`, error.message);
    throw error;
  }
}

/**
 * Parse JSON from LLM response (handles markdown code blocks)
 */
export function parseJSON(content) {
  try {
    // Try direct parse first
    return JSON.parse(content);
  } catch {
    // Extract from markdown code block
    const match = content.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
    if (match) {
      return JSON.parse(match[1]);
    }
    throw new Error('Could not parse JSON from LLM response');
  }
}

/**
 * Helper: Call Claude with JSON output
 */
export async function callClaudeJSON({ model, messages, system, temperature = 1, maxTokens = 4096 }) {
  const response = await callClaude({
    model,
    messages,
    system: (system || '') + '\n\nYou must respond with valid JSON only. Do not include any text outside the JSON structure.',
    temperature,
    maxTokens,
  });

  const parsed = parseJSON(response.content);

  return {
    ...response,
    data: parsed,
  };
}

/**
 * Helper: Call OpenAI with JSON output
 */
export async function callOpenAIJSON({ model, messages, temperature = 1, maxTokens = 4096 }) {
  const response = await callOpenAI({
    model,
    messages: [
      ...messages,
      { role: 'system', content: 'You must respond with valid JSON only.' }
    ],
    temperature,
    maxTokens,
  });

  const parsed = parseJSON(response.content);

  return {
    ...response,
    data: parsed,
  };
}
