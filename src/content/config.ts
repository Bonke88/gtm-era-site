import { defineCollection, z } from 'astro:content';

const guidesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(160), // IMPORTANT: Description must be 160 characters or less for SEO and schema validation
    tool: z.enum(['salesforce', 'hubspot', 'marketo', 'pardot', 'outreach', 'salesloft', 'gong', 'apollo', 'clay', 'clearbit', 'zoominfo', 'zapier', 'make']),
    useCase: z.enum(['lead-generation', 'sales-enablement', 'account-based-marketing', 'sales-automation', 'pipeline-management', 'revenue-intelligence', 'data-enrichment', 'lead-routing']),
    platform: z.string().optional(),
    industry: z.string().optional(),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    timeToImplement: z.number(),
    publishDate: z.date(),
    lastUpdated: z.date(),
    featured: z.boolean().default(false),
    codeExample: z.boolean().default(false)
  })
});

const comparisonsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(160), // IMPORTANT: Description must be 160 characters or less for SEO and schema validation
    tool1: z.string(),
    tool2: z.string(),
    category: z.string(),
    publishDate: z.date(),
    lastUpdated: z.date()
  })
});

const playbooksCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(160), // IMPORTANT: Description must be 160 characters or less for SEO and schema validation
    industry: z.enum(['saas', 'fintech', 'ecommerce', 'consulting', 'agency']),
    automationType: z.string(),
    tools: z.array(z.string()),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    timeToImplement: z.number(),
    publishDate: z.date()
  })
});

export const collections = {
  guides: guidesCollection,
  comparisons: comparisonsCollection,
  playbooks: playbooksCollection
};
