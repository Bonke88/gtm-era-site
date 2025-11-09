# Side-by-Side Testing Guide

Quick reference for testing improved prompts against baseline.

---

## Quick Start: Testing a New Prompt Version

### Step 1: Run Baseline (If You Haven't Already)

```bash
cd C:\Users\jonat\revops-partner\site\content-workflow

# Run with baseline prompts
node orchestrator-full.js --keyword "zapier workflow automation" --type guide

# Backup the results
mkdir -p .cache-baseline
cp .cache/* .cache-baseline/
```

### Step 2: Implement Your Improved Prompt

After improving a prompt in Claude.ai:

1. **Save improved version** as `prompts/{name}-v2.md`
2. **Update the step file** to use v2:

**Example for Gap Analysis:**

Edit `steps/03-gap-identification.js`:

```javascript
// Change this line:
const promptPath = path.join(config.paths.prompts, 'gap-analysis.md');

// To this:
const promptPath = path.join(config.paths.prompts, 'gap-analysis-v2.md');
```

### Step 3: Run Test with Improved Prompt

```bash
# Clear cache to ensure fresh run
rm -rf .cache/*

# Run with improved prompt
node orchestrator-full.js --keyword "zapier workflow automation" --type guide
```

### Step 4: Compare Outputs

Open both JSON files side by side:

**For Gap Analysis:**
- **Baseline**: `.cache-baseline/zapier-workflow-automation-gaps.json`
- **Improved**: `.cache/zapier-workflow-automation-gaps.json`

**What to look for:**
- Are gaps more specific?
- Better evidence citations?
- Quantitative analysis included?
- Stronger competitive assessment?

**For Brief Generation:**
- **Baseline**: `.cache-baseline/zapier-workflow-automation-brief.json`
- **Improved**: `.cache/zapier-workflow-automation-brief.json`

**What to look for:**
- More detailed outline?
- Better example specifications?
- Clearer unique angle?
- Stronger gap coverage?

**For Writing (Articles):**
- **Baseline**: `.cache-baseline/zapier-workflow-automation-article-a.json`
- **Improved**: `.cache/zapier-workflow-automation-article-a.json`

**What to look for:**
- Less AI slop phrases?
- More E-E-A-T signals?
- Better examples with specifics?
- Stronger expertise demonstration?

**For Evaluation:**
- **Baseline**: `.cache-baseline/zapier-workflow-automation-evaluation.json`
- **Improved**: `.cache/zapier-workflow-automation-evaluation.json`

**What to look for:**
- More nuanced scoring?
- Better synthesis suggestions?
- E-E-A-T properly evaluated?
- More actionable feedback?

### Step 5: Log Results

Update `PROMPT-IMPROVEMENT-LOG.md` with your findings:

```markdown
### Gap Analysis Prompt - 2025-11-08

**Version**: v1 → v2

#### Changes Made:
- Added chain-of-thought reasoning
- Strengthened example format
- Added explicit quantitative requirements

#### Test Results:
**Test keyword**: "zapier workflow automation"

**Before**:
- 8 gaps identified
- Some vague evidence
- Generic reasoning

**After**:
- 8 gaps identified
- Specific quotes for all evidence
- Quantitative gaps: "7/10 articles miss X"
- Competitive strength assessed for each gap

**Verdict**: ✅ Improved

**Decision**: Keep new version

**Notes**: Much more actionable gaps. Evidence is now specific and verifiable.
```

### Step 6: Decide

- ✅ **If better**: Rename `{name}-v2.md` to `{name}.md` (replace original)
- ❌ **If worse**: Delete v2, revert step file to use original
- ➖ **If unclear**: Test with another keyword or iterate further

### Step 7: Clean Up

```bash
# If keeping new version, update step file back to original name
# Then delete v2 file

# If reverting, just delete v2 and revert step file
```

---

## Comparison Checklist

Use this checklist when comparing outputs:

### Gap Analysis
- [ ] More specific gap descriptions?
- [ ] Better evidence with actual quotes?
- [ ] Quantitative analysis included (X/10 articles)?
- [ ] Competitive strength assessed?
- [ ] E-E-A-T opportunities identified?
- [ ] Higher opportunity scores justified?

### Brief Generation
- [ ] More detailed outline sections?
- [ ] Specific example requirements?
- [ ] Better unique angle?
- [ ] FAQ questions address gaps?
- [ ] Clearer competitive differentiators?
- [ ] Appropriate word count target?

### Writing Guidelines
- [ ] Less AI slop in output?
- [ ] More E-E-A-T signals?
- [ ] Specific examples with numbers?
- [ ] Real constraints mentioned?
- [ ] Troubleshooting tips included?
- [ ] Authoritative citations present?

### Evaluation Rubric
- [ ] More nuanced scoring?
- [ ] Better reasoning for scores?
- [ ] E-E-A-T properly evaluated?
- [ ] AI slop detected?
- [ ] Actionable synthesis suggestions?
- [ ] Clear winner justification?

### Deep Research
- [ ] More structured output?
- [ ] Better source citations?
- [ ] Deeper technical details?
- [ ] Practical examples included?
- [ ] Current information (2024-2025)?

---

## Cost Comparison

Check if improved prompt affects cost:

```bash
# Cost data is in:
.cache-baseline/../.state/costs-zapier-workflow-automation.json
.state/costs-zapier-workflow-automation.json

# Compare the step costs
```

If cost increases >20%, consider:
- Is quality improvement worth the cost?
- Can you optimize prompt to reduce tokens?
- Should you adjust max_tokens setting?

---

## Quick Tips

1. **Test with same keyword** for fair comparison
2. **Clear cache between runs** to ensure fresh execution
3. **Document everything** in PROMPT-IMPROVEMENT-LOG.md
4. **One prompt at a time** - don't change multiple prompts simultaneously
5. **Save baseline forever** - you might want to reference it later

---

## Troubleshooting

**Problem**: Can't see the difference in JSON files

**Solution**: Use a JSON diff tool:
- https://www.jsondiff.com/ (paste both JSONs)
- Or use VS Code with "Compare Selected" feature

**Problem**: Workflow failed with new prompt

**Solution**: Check error message - likely:
- Invalid JSON format in prompt
- Missing required field in output
- Syntax error in prompt markdown

**Problem**: Output seems worse

**Solution**:
- Don't force it - revert and try different approach
- Ask Claude.ai to iterate: "The output was less specific, can you improve that?"
- Test with different keyword to confirm

---

## Meta-Prompt for Claude.ai

Copy-paste this into Claude.ai when improving prompts:

```
I have this LLM prompt for [STEP NAME - e.g., "gap analysis"] in my SEO content workflow.

Current prompt:
[PASTE PROMPT HERE]

Context:
- This prompt is used in a 10-step SEO content generation workflow
- Input: [describe what the prompt receives]
- Output: [describe expected output format]
- Goal: [what this step accomplishes]

Please improve this prompt using Claude's prompt engineering best practices:

Improvement priorities:
1. Better output quality (more specific, actionable, detailed)
2. Clearer instructions and structure
3. Better examples (good vs bad)
4. Reduce ambiguity
5. Add chain-of-thought if helpful

Analyze the current prompt and provide an improved version with:
- Clear task description upfront
- Well-structured context
- Specific output format
- Concrete examples
- Quality standards and constraints

Explain what you changed and why.
```

---

## Files Reference

**Prompt files**:
- Current: `prompts/{name}.md`
- Improved: `prompts/{name}-v2.md`
- Backup: `prompts-backup/{name}.md`

**Step files** (where prompts are loaded):
- `steps/03-gap-identification.js`
- `steps/04-brief-generation.js`
- `steps/05-deep-research.js`
- `steps/06-dual-writing.js`
- `steps/07-evaluation.js`

**Cache files** (outputs):
- `.cache/{slug}-{step}.json`
- `.cache-baseline/{slug}-{step}.json`

**Logs**:
- `PROMPT-IMPROVEMENT-LOG.md` (your notes)
- `.state/costs-{slug}.json` (cost tracking)
