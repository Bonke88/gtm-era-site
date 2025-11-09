# Quick Start Guide - Test the Workflow

Follow these steps to run your first workflow test.

## Prerequisites

✅ You have:
- OpenAI API key
- Anthropic API key
- DataForSEO MCP access (via Claude Code)
- Firecrawl MCP access (via Claude Code)

## Step-by-Step Test

### 1. Configure API Keys

Edit `.env.local` in the project root and add your API keys:

```bash
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
```

### 2. Choose a Test Keyword

Pick a keyword from your content strategy. For example:
- "zapier data enrichment"
- "n8n workflow automation"
- "make.com api integration"

Let's use **"zapier data enrichment"** as an example.

### 3. Get SERP Data (via DataForSEO MCP)

**In Claude Code**, run this command:

```
Use DataForSEO MCP to get the top 10 organic Google search results for "zapier data enrichment"
```

Claude Code will return results. Save them to:
`content-workflow/.cache/zapier-data-enrichment-serp.json`

**Expected format**:

```json
{
  "keyword": "zapier data enrichment",
  "results": [
    {
      "position": 1,
      "url": "https://zapier.com/blog/data-enrichment",
      "title": "What is Data Enrichment? A Complete Guide",
      "description": "Learn how to enrich your data automatically...",
      "domain": "zapier.com"
    },
    {
      "position": 2,
      "url": "https://example.com/zapier-enrichment-guide",
      "title": "...",
      "description": "...",
      "domain": "example.com"
    }
    // ... 8 more results
  ]
}
```

**Tip**: If DataForSEO MCP returns different format, adapt it to match this structure.

### 4. Scrape Content (via Firecrawl MCP)

Extract the URLs from the SERP results and scrape them.

**In Claude Code**, run:

```
Use Firecrawl MCP to scrape these URLs and extract:
- Full article text content
- All headings (H1, H2, H3)
- Word count

URLs:
https://zapier.com/blog/data-enrichment
https://example.com/zapier-enrichment-guide
[... paste all 10 URLs]
```

Save the results to:
`content-workflow/.cache/zapier-data-enrichment-scraped.json`

**Expected format**:

```json
{
  "keyword": "zapier data enrichment",
  "scrapedAt": "2025-01-15T10:00:00Z",
  "articles": [
    {
      "url": "https://zapier.com/blog/data-enrichment",
      "title": "What is Data Enrichment? A Complete Guide",
      "content": "Data enrichment is the process of enhancing raw data... [full article text, several paragraphs]",
      "wordCount": 3200,
      "headings": [
        "H1: What is Data Enrichment?",
        "H2: Why Data Enrichment Matters",
        "H2: How to Enrich Data with Zapier",
        "H3: Connecting to Enrichment APIs",
        "H3: Setting Up Your Workflow"
      ],
      "error": null
    },
    {
      "url": "https://example.com/zapier-enrichment-guide",
      "title": "...",
      "content": "...",
      "wordCount": 2800,
      "headings": ["H1: ...", "H2: ..."],
      "error": null
    }
    // ... 8 more articles
  ]
}
```

**Tip**: Include as much content as possible (at least 3000-5000 words per article if available).

### 5. Run the Workflow

Now that you have the data files, run the orchestrator:

```bash
cd content-workflow
node orchestrator.js --keyword "zapier data enrichment" --type guide
```

### 6. Watch the Magic Happen

The workflow will:

1. ✅ Load SERP data
2. ✅ Load scraped content
3. 🤖 Analyze content gaps (Claude Sonnet ~30 seconds)
4. 🤖 Generate content brief (Claude Sonnet ~30 seconds)

**Total time**: ~1-2 minutes
**Total cost**: ~$0.21

### 7. Review the Output

The workflow will print:

**Gap Analysis Summary**:
```
🔍 CONTENT GAPS IDENTIFIED
════════════════════════════════════════════════════════════

1. [Score: 9/10]
   Gap: None explain error handling when API rate limits are hit
   Reasoning: Common pain point, filling this makes article most practical
   Evidence:
     - Article 1: Shows happy path only
     - Article 3: Mentions rate limits but no recovery code
```

**Content Brief**:
```
📝 CONTENT BRIEF
════════════════════════════════════════════════════════════

Title: Complete Guide to Zapier Data Enrichment with Error Handling
Meta: Learn how to build robust Zapier data enrichment workflows with API rate limit handling and fallback providers. (137 chars)

Unique Angle: Only guide covering production-grade error handling and multi-provider fallbacks

Outline:
  1. H2: What is Data Enrichment?
  2. H2: Setting Up Zapier Enrichment Workflows
  3. H2: Handling API Rate Limits [FILLS GAP #1]
     - H3: Detecting Rate Limit Errors
     - H3: Implementing Exponential Backoff
     - H3: Switching to Backup Providers
  ...
```

**Cost Summary**:
```
💰 COST SUMMARY
════════════════════════════════════════════════════════════
Total: $0.2100

By Provider:
  OpenAI:    $0.0000
  Anthropic: $0.2100

By Step:
  gap-identification: $0.1400
  brief-generation:   $0.0700
```

### 8. Review the Artifacts

All intermediate results are saved in `.cache/`:

```bash
ls -la content-workflow/.cache/

zapier-data-enrichment-serp.json      # Your input
zapier-data-enrichment-scraped.json   # Your input
zapier-data-enrichment-gaps.json      # Generated by workflow
zapier-data-enrichment-brief.json     # Generated by workflow
```

Open the brief JSON to see the full structured output.

### 9. (Optional) Edit the Brief

If you want to tweak the brief before continuing to writing:

```bash
# Edit the brief
code content-workflow/.cache/zapier-data-enrichment-brief.json

# When Steps 5-10 are built, they'll use your edited brief
```

## Next Steps

Once you've verified the MVP works:

1. **Review the brief quality**: Does it fill the gaps? Is the angle unique?
2. **Check the cost**: ~$0.21 is as expected?
3. **Build Steps 5-10**: Research, writing, evaluation, synthesis, publication

## Troubleshooting

### Error: "SERP results not found"

```bash
# Check the file exists
ls content-workflow/.cache/zapier-data-enrichment-serp.json

# If not, you need to create it using DataForSEO MCP
```

### Error: "Scraped content not found"

```bash
# Check the file exists
ls content-workflow/.cache/zapier-data-enrichment-scraped.json

# If not, use Firecrawl MCP to scrape the URLs
```

### Error: "Invalid gaps format from Claude"

This means Claude returned invalid JSON. Possible causes:
- API key issue (check `.env.local`)
- Model unavailable (check Anthropic status)
- Content too long (try fewer/shorter articles)

**Solution**: Re-run the workflow, it might work on retry.

### Error: "Meta description too long"

The workflow validates that meta descriptions are ≤160 chars.
If Claude generated too long, the workflow will abort.

**Solution**: This is a feature, not a bug! Re-run and Claude will generate a shorter version.

## Success Criteria

✅ The MVP is working if:
- Gap analysis identifies 5-10 specific, actionable gaps
- Gaps have evidence (quotes from articles)
- Brief has unique angle that fills gaps
- Brief outline has 4-7 H2 sections
- Meta description is <160 characters
- Total cost is ~$0.20-$0.30

## What's Next?

You're ready to build Steps 5-10! See `SEO-WORKFLOW-PLAN.md` for:
- Step 5: Deep research (O1-preview)
- Step 6: Dual writing (Claude + O1)
- Step 7: Evaluation (judge which article is better)
- Step 8: Synthesis (merge best elements)
- Step 9: Finalization (meta, schema, links)
- Step 10: Publication (write to content/, git push)
