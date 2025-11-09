# SEO Content Workflow - MVP

10-step workflow for creating high-ranking SEO content that beats top 10 SERP results.

## Current Status: MVP (Steps 1-4)

✅ **Step 1**: SERP Analysis
✅ **Step 2**: Content Scraping
✅ **Step 3**: Gap Identification
✅ **Step 4**: Brief Generation
⏳ **Steps 5-10**: Coming next (research, writing, evaluation, synthesis, publication)

## Quick Start

### 1. Set up API keys

Edit `.env.local` in the project root:

```env
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
```

### 2. Prepare SERP data

Use Claude Code with DataForSEO MCP to get top 10 results:

```
Ask Claude Code: "Use DataForSEO MCP to get top 10 organic results for 'zapier data enrichment'"
```

Save the results as `content-workflow/.cache/zapier-data-enrichment-serp.json`:

```json
{
  "keyword": "zapier data enrichment",
  "results": [
    {
      "position": 1,
      "url": "https://example.com/article",
      "title": "Article Title",
      "description": "Meta description",
      "domain": "example.com"
    }
  ]
}
```

### 3. Scrape content

Use Claude Code with Firecrawl MCP to scrape the top 10 URLs:

```
Ask Claude Code: "Use Firecrawl MCP to scrape these URLs and extract title, full content, headings, and word count: [list URLs from SERP results]"
```

Save as `content-workflow/.cache/zapier-data-enrichment-scraped.json`:

```json
{
  "keyword": "zapier data enrichment",
  "scrapedAt": "2025-01-15T10:00:00Z",
  "articles": [
    {
      "url": "https://example.com/article",
      "title": "Article Title",
      "content": "Full article text...",
      "wordCount": 3200,
      "headings": ["H1", "H2 Section 1", "H2 Section 2"],
      "error": null
    }
  ]
}
```

### 4. Run the workflow

```bash
cd content-workflow
node orchestrator.js --keyword "zapier data enrichment" --type guide
```

## What It Does

### Step 1: SERP Analysis
- Loads top 10 organic results
- Analyzes ranking patterns
- Identifies competitive landscape

### Step 2: Content Scraping
- Scrapes full content from top 10 articles
- Extracts headings, word counts, structure
- Prepares content for analysis

### Step 3: Gap Identification (🤖 Claude Sonnet)
- Analyzes all 10 articles for content gaps
- Identifies unanswered questions
- Finds missing implementation details
- Scores opportunities (1-10)

**Output**: `gaps.json` with 5-10 specific, actionable content gaps

### Step 4: Brief Generation (🤖 Claude Sonnet)
- Creates comprehensive content brief
- Defines unique angle that fills gaps
- Generates detailed outline (H2/H3 structure)
- Specifies required examples and sections
- Suggests internal links

**Output**: `brief.json` ready for writing

## File Structure

```
content-workflow/
├── orchestrator.js          # Main workflow controller
├── config.js                # Configuration
├── lib/
│   ├── llm-client.js        # OpenAI + Anthropic wrappers
│   ├── cost-tracker.js      # Track API costs
│   └── workflow-engine.js   # State management
├── steps/
│   ├── 01-serp-analysis.js
│   ├── 02-content-scraping.js
│   ├── 03-gap-identification.js
│   └── 04-brief-generation.js
├── prompts/
│   ├── gap-analysis.md      # Prompt template for gap ID
│   └── brief-generation.md  # Prompt template for brief
├── .cache/                  # Intermediate results
└── .state/                  # Workflow state files
```

## Cost Tracking

The workflow automatically tracks API costs:

- **Step 3 (Gap ID)**: ~$0.14 per article (Claude Sonnet)
- **Step 4 (Brief)**: ~$0.07 per article (Claude Sonnet)
- **Total MVP**: ~$0.21 per article

Full workflow (Steps 1-10): ~$6/article

## Next Steps

After reviewing the generated brief, we'll build:

- **Step 5**: Deep research (O1-preview)
- **Step 6**: Dual article writing (Claude + O1)
- **Step 7**: Evaluation (Claude Opus judges which is better)
- **Step 8**: Synthesis (merge best of both)
- **Step 9**: Finalization (meta, schema, internal links)
- **Step 10**: Publication (write to content collection, git commit, push)

## Troubleshooting

### "SERP results not found"
- Make sure you've created the SERP JSON file in `.cache/`
- Filename must match slug: `{slug}-serp.json`
- Use DataForSEO MCP via Claude Code to fetch results

### "Scraped content not found"
- Make sure you've created the scraped content JSON in `.cache/`
- Filename must match slug: `{slug}-scraped.json`
- Use Firecrawl MCP via Claude Code to scrape URLs

### "Invalid gaps format"
- Claude returned invalid JSON
- Check Claude API key in `.env.local`
- Review error message for parsing issues

### "Meta description too long"
- Brief generation created description >160 chars
- Workflow will automatically reject this
- Claude will regenerate if you re-run

## FAQ

**Q: Why not call DataForSEO/Firecrawl APIs directly?**
A: Since you have MCP tools via Claude Code, it's faster to use those for the MVP. We can add direct API calls later if needed.

**Q: Can I edit the brief before continuing?**
A: Yes! The brief is saved as JSON in `.cache/{slug}-brief.json`. Edit it manually, and future steps will use your edits.

**Q: How do I resume a failed workflow?**
A: State is saved after each step in `.state/{slug}.json`. We'll add `--resume` support in the full implementation.

**Q: What if I want to skip the research step to save costs?**
A: Add `skipResearch: true` to `config.js` under `workflow`. This saves ~$1.88 per article.

## Support

See `SEO-WORKFLOW-PLAN.md` in the root directory for the complete implementation plan.
