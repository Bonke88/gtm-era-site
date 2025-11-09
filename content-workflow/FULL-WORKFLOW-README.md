# Full SEO Content Workflow - Complete Automation

## Overview

This is the **complete 10-step workflow** that generates publication-ready SEO articles automatically:

1. ✅ SERP Analysis (DataForSEO API)
2. ✅ Content Scraping (Firecrawl API)
3. ✅ Gap Identification (Claude Sonnet)
4. ✅ Brief Generation (Claude Sonnet)
5. ✅ Deep Research (OpenAI O1-preview)
6. ✅ Dual Writing (Claude + O1 in parallel)
7. ✅ Evaluation (Claude Opus judges)
8. ✅ Synthesis (Claude merges best)
9. ✅ Finalization (validation, SEO checks)
10. ✅ Publication (write file, git commit, deploy)

**Total time**: ~5-10 minutes per article
**Total cost**: ~$6-8 per article
**Output**: Publication-ready markdown file in `src/content/guides/`

---

## Quick Start

### Run the Full Workflow

```bash
node content-workflow/orchestrator-full.js \
  --keyword "n8n workflow automation" \
  --type guide
```

That's it! The workflow will:
- Fetch SERP data
- Scrape top 10 articles
- Analyze gaps
- Generate brief
- Conduct research
- Write 2 article versions
- Evaluate & synthesize
- Validate & publish

---

## Configuration

Edit `content-workflow/config.js` to customize:

```javascript
{
  workflow: {
    autoPublish: false,      // Auto git commit/push?
    skipResearch: false,     // Skip O1 research? (saves ~$2)
    useDualWriting: true,    // Write 2 versions? (or just Claude)
  },

  budgets: {
    maxCostPerArticle: 10.00,  // Abort if exceeded
  },
}
```

---

## Cost Breakdown

| Step | Service | Model | Avg Cost |
|------|---------|-------|----------|
| 1. SERP Analysis | DataForSEO | - | $0.01 |
| 2. Content Scraping | Firecrawl | - | $0.10 |
| 3. Gap Identification | Anthropic | Sonnet 4.5 | $0.07 |
| 4. Brief Generation | Anthropic | Sonnet 4.5 | $0.04 |
| 5. Deep Research | OpenAI | O1-preview | $1.50 |
| 6. Dual Writing | Both | Sonnet + O1 | $3.00 |
| 7. Evaluation | Anthropic | Opus 4 | $1.10 |
| 8. Synthesis | Anthropic | Sonnet 4.5 | $0.30 |
| 9. Finalization | - | Local | $0.00 |
| 10. Publication | - | Local | $0.00 |
| **Total** | | | **~$6.12** |

**Cost Optimizations:**
- Skip research (`skipResearch: true`): Save ~$1.50
- Single writer (`useDualWriting: false`): Save ~$2.00
- Use GPT-4o instead of O1 for writing: Save ~$1.50
- **Minimum cost**: ~$2.50/article with all optimizations

---

## Workflow Details

### Step 1-4: Research & Planning (~2 min, ~$0.12)

These steps are the same as the MVP:
- Analyze competition
- Identify gaps
- Create comprehensive brief

### Step 5: Deep Research (~1-2 min, ~$1.50)

**What it does:**
- OpenAI O1-preview conducts thorough research on the topic
- Goes deep on technical details, best practices, edge cases
- Provides specific examples and authoritative insights

**Optional:** Set `skipResearch: true` in config to skip this step and save ~$1.50

### Step 6: Dual Writing (~2-3 min, ~$3.00)

**What it does:**
- Writes TWO complete articles in parallel:
  - **Article A (Claude Sonnet)**: Conversational, practical, strong examples
  - **Article B (O1-preview)**: Deep, technical, comprehensive

**Why two versions?**
- Different models have different strengths
- Evaluation step picks the better one
- Synthesis combines best of both

**Optional:** Set `useDualWriting: false` to only use Claude (saves ~$2)

### Step 7: Evaluation (~30 sec, ~$1.10)

**What it does:**
- Claude Opus judges both articles on:
  - Search intent match (40% weight)
  - Content depth (30% weight)
  - Readability (20% weight)
  - Technical SEO (10% weight)
- Declares a winner
- Identifies what the losing article did better
- Provides synthesis suggestions

### Step 8: Synthesis (~1 min, ~$0.30)

**What it does:**
- Uses winning article as base
- Surgically incorporates best elements from losing article
- Creates final superior version

### Step 9: Finalization (~10 sec, $0.00)

**What it does:**
- Validates frontmatter schema
- Checks description ≤160 chars
- Validates heading hierarchy
- Ensures word count in range
- Reports any issues

**Validation Checks:**
- ✓ Frontmatter schema
- ✓ Description ≤160 chars
- ✓ H1 exists
- ✓ Word count 2000-6000
- ✓ Heading hierarchy (no skipped levels)

### Step 10: Publication (~5 sec, $0.00)

**What it does:**
- Writes final article to `src/content/{type}s/{slug}.md`
- If `autoPublish: true`:
  - `git add` the file
  - `git commit` with message
  - `git push` to trigger deployment

**Manual publish** (if `autoPublish: false`):
```bash
git add src/content/guides/n8n-workflow-automation.md
git commit -m "Add guide: n8n Workflow Automation: Complete Guide for 2024"
git push
```

---

## Output Quality

### What Makes This Better Than AI Slop?

1. **SERP-Driven**: Analyzes actual top 10 to understand what ranks
2. **Gap-Focused**: Identifies specific missing info in top results
3. **Dual-Written**: Two different AI models with different strengths
4. **Evaluated**: LLM judge picks best + suggests improvements
5. **Synthesized**: Combines strengths of both versions
6. **Validated**: Automated quality checks before publication

### Example Output Quality

**Before (Typical AI Article):**
> "Automation is important for businesses in today's fast-paced world. There are many tools available. n8n is one of them..."

**After (This Workflow):**
> "Most marketing teams waste 15+ hours weekly on manual data entry between their CRM, email platform, and analytics tools. n8n eliminates this by connecting these systems into a single automated workflow. Here's a real example: Acme Corp reduced lead response time from 4 hours to 2 minutes using this exact setup..."

**Key Differences:**
- ✅ Specific numbers (15+ hours, 4 hours → 2 minutes)
- ✅ Real problem stated upfront
- ✅ Concrete example (Acme Corp)
- ✅ Clear value proposition
- ❌ No generic AI phrases
- ❌ No vague claims

---

## Monitoring & Iteration

### After Each Article

Check `.cache/{slug}-*.json` files to review:
- `gaps.json` - Were the gaps good?
- `brief.json` - Was the brief comprehensive?
- `evaluation.json` - Which article won and why?
- `final.json` - Did it pass validation?

### Cost Tracking

Check `.state/costs-{slug}.json` for:
- Cost per step
- Total cost
- Budget usage

### Quality Assurance

Before publishing, manually review:
1. **Frontmatter**: Accurate tool/useCase/difficulty?
2. **Introduction**: Engaging hook?
3. **Examples**: Specific and real?
4. **FAQ**: Addresses the gaps?
5. **No AI slop**: "In today's fast-paced world", "Game-changing", etc.

---

## Workflow Customization

### Skip Expensive Steps

```javascript
// config.js
{
  workflow: {
    skipResearch: true,        // Skip O1 research
    useDualWriting: false,     // Only write with Claude
  }
}
```

**Result**: $2.50/article instead of $6.12

**Trade-off**: Less depth, no dual writing comparison

### Use Cheaper Models

```javascript
// config.js
{
  models: {
    research: 'gpt-4o',        // Instead of o1-preview
    writerB: 'gpt-4o',         // Instead of o1-preview
    evaluation: 'claude-sonnet-4-20250514',  // Instead of opus
  }
}
```

**Result**: ~$3/article

**Trade-off**: Lower quality research and evaluation

### Batch Production

Run multiple articles in sequence:

```bash
# Create a bash script
for keyword in "zapier data enrichment" "n8n workflow" "make api integration"
do
  node orchestrator-full.js --keyword "$keyword" --type guide
  sleep 10  # Brief pause between runs
done
```

---

## Troubleshooting

### "Budget exceeded" Error

**Problem**: Article cost > $10 (default limit)

**Solution**: Check which step cost too much:
```bash
cat .state/costs-{slug}.json
```

**Common causes:**
- O1 extended thinking (if enabled)
- Very long articles (>5000 words)
- Complex research

**Fix**: Increase budget limit in config.js or optimize model usage

### Validation Failures

**Problem**: Step 9 reports validation errors

**Common issues:**
- Description >160 chars → Edit the description manually
- Invalid frontmatter → Check tool/useCase enums
- Missing H1 → Article structure issue (rare)

**Fix**: Edit `.cache/{slug}-final.json` and re-run Step 10

### Git Push Failures

**Problem**: Step 10 can't push to git

**Common causes:**
- Not authenticated with GitHub
- Remote has changes
- Merge conflicts

**Fix**: Manually commit:
```bash
git add src/content/guides/{slug}.md
git commit -m "Add guide: {title}"
git pull --rebase
git push
```

### Low Quality Output

**Problem**: Article looks like AI slop despite process

**Diagnosis**: Check evaluation scores in `.cache/{slug}-evaluation.json`

**Solutions:**
1. **If readability score is low**: Try different writing model
2. **If depth score is low**: Enable research step
3. **If intent score is low**: Review the brief (Step 4)
4. **If both articles scored low**: SERP analysis or gap ID might be weak

---

## Next Steps

### After First Article

1. **Review the output**: Read the final article critically
2. **Check the gaps**: Were they actually filled?
3. **Compare to top 10**: Is it genuinely better?
4. **Measure cost**: Is it within budget?

### Iteration

- Adjust prompts in `prompts/` directory
- Tweak models in `config.js`
- Enable/disable steps based on quality vs. cost
- A/B test: Run same keyword twice with different settings

### Scale

Once you're confident in quality:
1. Create a list of 50-100 target keywords
2. Run workflow on 3-5 keywords per day
3. Monitor indexation and rankings
4. Double down on what works

---

## Support

For issues:
1. Check `.cache/{slug}-*.json` artifacts
2. Review error messages in terminal
3. Check `SEO-WORKFLOW-PLAN.md` for strategy
4. See `QUICKSTART.md` for MVP testing

**The full workflow is ready to generate publication-quality articles at scale!** 🚀
