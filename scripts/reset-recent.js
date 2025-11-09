#!/usr/bin/env node
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://oyzwyitlzvwbrkiiqids.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95end5aXRsenZ3YnJraWlxaWRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxODcyNzYsImV4cCI6MjA3Nzc2MzI3Nn0.oy-7fruNdg0N0biBWuKKHWxmbZCY4xaymMOff7ySrpQ'
);

const titles = [
  'Vector Database Setup for Sales Intelligence',
  'Address Standardization for CRM Data Quality',
  'Phone Number Validation and Formatting Automation',
  'AI Content Moderation for Outbound Campaigns'
];

async function resetArticles() {
  for (const title of titles) {
    const { error } = await supabase
      .from('articles')
      .update({ status: 'pending' })
      .eq('title', title);
    
    if (error) {
      console.error(`❌ ${title}`);
    } else {
      console.log(`✅ ${title}`);
    }
  }
}

resetArticles().then(() => console.log('\n✅ All reset'));
