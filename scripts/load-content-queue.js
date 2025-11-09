#!/usr/bin/env node

/**
 * Load Content Queue Script
 * 
 * Loads Phase 1 (40 articles) into Supabase articles table
 * Run this once to populate the queue before starting automated generation
 */

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL || 'https://oyzwyitlzvwbrkiiqids.supabase.co',
  process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95end5aXRsenZ3YnJraWlxaWRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxODcyNzYsImV4cCI6MjA3Nzc2MzI3Nn0.oy-7fruNdg0N0biBWuKKHWxmbZCY4xaymMOff7ySrpQ'
);

// Phase 1: Tactical Implementation Guides (40 articles)
const PHASE_1_ARTICLES = [
  // Week 1-2: Popular Tool Integrations (10 articles)
  { title: "Complete Guide to Clay HubSpot Integration", keyword: "clay hubspot integration", week: 1 },
  { title: "n8n Webhook Processing for Slack Notifications", keyword: "n8n webhook slack", week: 1 },
  { title: "Claude Code API Workflow Automation Guide", keyword: "claude code api", week: 1 },
  { title: "Zapier Multi-Step Zap Performance Optimization", keyword: "zapier multi step zap", week: 1 },
  { title: "Make.com HTTP Module Advanced Configuration", keyword: "make http module", week: 1 },
  { title: "Airtable Formula Automation with Zapier", keyword: "airtable formula zapier", week: 2 },
  { title: "HubSpot Custom Property Sync with Make.com", keyword: "hubspot custom property make", week: 2 },
  { title: "Apollo.io Lead Enrichment Automation Setup", keyword: "apollo lead enrichment automation", week: 2 },
  { title: "Notion Database Webhooks with n8n", keyword: "notion database webhooks n8n", week: 2 },
  { title: "Google Sheets Real-Time Data Sync Guide", keyword: "google sheets real time sync", week: 2 },

  // Week 3-4: AI Tool Workflows (10 articles)
  { title: "Claude API Rate Limiting Best Practices", keyword: "claude api rate limiting", week: 3 },
  { title: "OpenAI GPT-4 Prompt Engineering for Sales", keyword: "gpt4 prompt engineering sales", week: 3 },
  { title: "Anthropic Claude Function Calling Tutorial", keyword: "claude function calling", week: 3 },
  { title: "AI-Powered Email Personalization Workflow", keyword: "ai email personalization workflow", week: 3 },
  { title: "Automated Meeting Summary Generation Setup", keyword: "automated meeting summary", week: 3 },
  { title: "ChatGPT Plugin Development for CRM", keyword: "chatgpt plugin crm", week: 4 },
  { title: "Vector Database Setup for Sales Intelligence", keyword: "vector database sales", week: 4 },
  { title: "AI Content Moderation for Outbound Campaigns", keyword: "ai content moderation outbound", week: 4 },
  { title: "LangChain Sales Agent Implementation Guide", keyword: "langchain sales agent", week: 4 },
  { title: "RAG System for Product Documentation Search", keyword: "rag product documentation", week: 4 },

  // Week 5-6: Data Processing & Enrichment (10 articles)
  { title: "Web Scraping for Lead Generation Compliance", keyword: "web scraping lead generation", week: 5 },
  { title: "Clearbit API Alternative Enrichment Stack", keyword: "clearbit alternative enrichment", week: 5 },
  { title: "LinkedIn Profile Data Extraction Automation", keyword: "linkedin data extraction automation", week: 5 },
  { title: "Company Technographic Data Enrichment Guide", keyword: "technographic data enrichment", week: 5 },
  { title: "Email Verification Workflow Optimization", keyword: "email verification workflow", week: 5 },
  { title: "Phone Number Validation and Formatting Automation", keyword: "phone validation automation", week: 6 },
  { title: "Address Standardization for CRM Data Quality", keyword: "address standardization crm", week: 6 },
  { title: "Duplicate Detection Algorithm Implementation", keyword: "duplicate detection algorithm", week: 6 },
  { title: "Data Normalization Pipeline for Multi-Source Leads", keyword: "data normalization pipeline", week: 6 },
  { title: "Custom Field Mapping Strategy for CRM Migration", keyword: "custom field mapping crm", week: 6 },

  // Week 7-8: Workflow Optimization (10 articles)
  { title: "Async Function Performance in Node.js Automation", keyword: "async function nodejs automation", week: 7 },
  { title: "Error Handling Patterns for Webhook Workflows", keyword: "error handling webhook workflows", week: 7 },
  { title: "Queue Management for High-Volume Lead Processing", keyword: "queue management lead processing", week: 7 },
  { title: "Rate Limit Backoff Strategy Implementation", keyword: "rate limit backoff strategy", week: 7 },
  { title: "Caching Strategy for API-Heavy Workflows", keyword: "caching strategy api workflows", week: 7 },
  { title: "Batch Processing Optimization for Bulk Operations", keyword: "batch processing optimization", week: 8 },
  { title: "Monitoring and Alerting Setup for Zaps", keyword: "monitoring alerting zaps", week: 8 },
  { title: "Workflow Version Control with Git", keyword: "workflow version control git", week: 8 },
  { title: "Testing Framework for Automation Workflows", keyword: "testing automation workflows", week: 8 },
  { title: "Documentation Best Practices for Complex Zaps", keyword: "documentation zaps best practices", week: 8 }
];

async function loadContentQueue() {
  console.log('🚀 Loading content queue into Supabase...\n');
  
  let successful = 0;
  let errors = 0;

  for (const article of PHASE_1_ARTICLES) {
    try {
      const { data, error } = await supabase
        .from('articles')
        .insert({
          title: article.title,
          primary_keyword: article.keyword,
          phase: 1,
          week: article.week,
          status: 'pending',
          target_word_count: 2500
        })
        .select();

      if (error) {
        console.error(`❌ ${article.title}`);
        console.error(`   Error: ${error.message}`);
        errors++;
      } else {
        console.log(`✅ ${article.title}`);
        successful++;
      }
    } catch (err) {
      console.error(`❌ ${article.title}`);
      console.error(`   Error: ${err.message}`);
      errors++;
    }
  }

  console.log(`\n📊 Summary:`);
  console.log(`   Successful: ${successful}`);
  console.log(`   Errors: ${errors}`);
  console.log(`   Total: ${PHASE_1_ARTICLES.length}`);
  console.log(`\n✅ Content queue loaded! Ready for production.`);
}

// Run the script
loadContentQueue().catch(console.error);