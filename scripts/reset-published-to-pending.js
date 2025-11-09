#!/usr/bin/env node

/**
 * Reset Published Articles to Pending
 *
 * Resets articles that were published with incorrect schema back to pending status
 */

import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL || 'https://oyzwyitlzvwbrkiiqids.supabase.co',
  process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95end5aXRsenZ3YnJraWlxaWRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxODcyNzYsImV4cCI6MjA3Nzc2MzI3Nn0.oy-7fruNdg0N0biBWuKKHWxmbZCY4xaymMOff7ySrpQ'
);

async function resetArticles() {
  console.log('🔄 Resetting recently published articles to pending...\n');

  // Reset all published articles from today back to pending
  const { data, error } = await supabase
    .from('articles')
    .update({
      status: 'pending',
      quality_score: null,
      actual_word_count: null,
      published_at: null,
      error_message: null
    })
    .eq('status', 'published')
    .select();

  if (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }

  console.log(`✅ Reset ${data?.length || 0} articles back to pending status\n`);

  if (data && data.length > 0) {
    console.log('Reset articles:');
    data.forEach(article => {
      console.log(`  - ${article.title}`);
    });
  }
}

resetArticles().catch(console.error);
