# 🚀 Start Here: Prompt Improvement Workflow

**Goal**: Improve all 5 prompts to generate better quality content
**Approach**: Iterative improvement with side-by-side testing
**Status**: ✅ Infrastructure ready, ready to start!

---

## ✅ What's Been Set Up

1. **✅ Baseline backup created**: `prompts-backup/` contains your original prompts
2. **✅ Improvement log ready**: `PROMPT-IMPROVEMENT-LOG.md` to track all changes
3. **✅ Testing guide created**: `TESTING-GUIDE.md` for side-by-side comparisons

---

## 🎯 Your Next Steps

### Step 1: Run Baseline Test (5 minutes)

**Purpose**: Capture "before" outputs to compare against

```bash
cd C:\Users\jonat\revops-partner\site\content-workflow

# Run workflow with baseline prompts
node orchestrator-full.js --keyword "zapier workflow automation" --type guide

# This will create outputs in .cache/ folder
# Save them as baseline:
mkdir .cache-baseline
copy .cache\* .cache-baseline\
```

**Output**: You'll have baseline results in `.cache-baseline/` to compare improvements against

---

### Step 2: Improve Gap Analysis Prompt (30-45 minutes)

**This is your Priority 1** - Gap analysis affects all downstream steps!

#### 2a. Open Claude.ai

Go to: https://claude.ai

Start a new conversation

#### 2b. Use This Meta-Prompt

Copy-paste this into Claude.ai:

```
I have this LLM prompt for gap analysis in my SEO content workflow. It analyzes the top 10 SERP results and identifies content gaps our article should fill.

Current prompt:
[OPEN prompts/gap-analysis.md AND COPY THE ENTIRE CONTENTS HERE]

Context:
- Input: Top 10 SERP results with titles, descriptions, and full scraped content
- Output: JSON array of 5-10 specific content gaps with evidence
- Goal: Identify what ALL top articles are missing so we can rank #1

Please improve this prompt using Claude's prompt engineering best practices:

Improvement priorities:
1. More specific gap descriptions (not vague)
2. Better quantitative evidence ("7 out of 10 articles miss X")
3. Stronger competitive analysis
4. Clear E-E-A-T opportunity identification
5. Better examples of good vs bad gaps

Analyze the current prompt and provide an improved version with:
- Clear task description upfront
- Well-structured sections
- Specific output format with all required fields
- Concrete examples
- Quality standards and constraints

Explain what you changed and why.
```

#### 2c. Review Claude's Suggestions

- Read the improved prompt
- Ask follow-up questions if needed:
  - "Can you make the examples more specific?"
  - "Can you add more guidance on evidence quality?"
  - "Can you strengthen the competitive analysis section?"

#### 2d. Save Improved Version

- Copy the improved prompt from Claude.ai
- Save it as: `C:\Users\jonat\revops-partner\site\content-workflow\prompts\gap-analysis-v2.md`

---

### Step 3: Test Improved Prompt (15 minutes)

#### 3a. Update Step File

Edit `steps/03-gap-identification.js`:

Find this line (around line 20):
```javascript
const promptPath = path.join(config.paths.prompts, 'gap-analysis.md');
```

Change to:
```javascript
const promptPath = path.join(config.paths.prompts, 'gap-analysis-v2.md');
```

#### 3b. Run Test

```bash
# Clear cache
del .cache\*

# Run with improved prompt
node orchestrator-full.js --keyword "zapier workflow automation" --type guide
```

#### 3c. Compare Outputs

Open both files side by side:
- **Before**: `.cache-baseline/zapier-workflow-automation-gaps.json`
- **After**: `.cache/zapier-workflow-automation-gaps.json`

**Use this checklist**:
- [ ] Are gaps more specific?
- [ ] Better evidence with actual quotes?
- [ ] Quantitative analysis? ("X/10 articles miss...")
- [ ] Competitive strength assessed?
- [ ] Higher quality reasoning?

---

### Step 4: Log Results (5 minutes)

Open `PROMPT-IMPROVEMENT-LOG.md` and fill in the Gap Analysis section:

```markdown
### Gap Analysis Prompt - 2025-11-08

**Version**: v1 → v2

#### Changes Made:
- [List what Claude.ai changed]

#### Test Results:
**Before**: [Key observations from baseline]
**After**: [Key observations from improved version]

**Verdict**: ✅ Improved / ❌ Worse / ➖ Same

**Decision**:
- [x] Keep new version
- [ ] Revert
- [ ] Iterate further
```

---

### Step 5: Finalize or Iterate

**If improved**:
```bash
# Rename v2 to replace original
move prompts\gap-analysis-v2.md prompts\gap-analysis.md

# Update step file back to original name
# (Edit steps/03-gap-identification.js to use 'gap-analysis.md' again)
```

**If not better**:
```bash
# Delete v2
del prompts\gap-analysis-v2.md

# Revert step file to original
# Try improving again with different approach in Claude.ai
```

---

### Step 6: Repeat for Other Prompts

Once Gap Analysis is done, move to:

1. **✅ Gap Analysis** ← START HERE
2. ⏳ **Brief Generation** ← Next
3. ⏳ **Writing Guidelines**
4. ⏳ **Evaluation Rubric**
5. ⏳ **Deep Research**

Use same process for each!

---

## 📚 Reference Docs

- **`TESTING-GUIDE.md`** - Detailed testing instructions
- **`PROMPT-IMPROVEMENT-LOG.md`** - Track all changes
- **`PROMPTS-REFERENCE.md`** - Current prompt documentation
- **`FULL-WORKFLOW-README.md`** - Complete workflow guide

---

## 🎯 Success Criteria

You'll know the prompts are improved when:

- [ ] Gaps are quantitatively specific ("8/10 articles miss X")
- [ ] Briefs have detailed, actionable outlines
- [ ] Articles have zero AI slop phrases
- [ ] Articles demonstrate real expertise (E-E-A-T)
- [ ] Evaluation scores are more nuanced
- [ ] Final articles rank better than baseline

---

## ⏱️ Time Estimate

- **Gap Analysis**: 45 minutes (first one takes longer)
- **Each subsequent prompt**: 30 minutes (you'll get faster)
- **Total**: 3-4 hours spread across 2-3 weeks

**Recommended pace**: 1 prompt per session, test thoroughly before moving on

---

## 💡 Pro Tips

1. **Don't rush** - Testing thoroughly saves time later
2. **Use same test keywords** - Ensures fair comparison
3. **Document everything** - You'll forget why you made changes
4. **Ask Claude for iterations** - Don't settle for first improvement
5. **Compare costs** - Make sure improvements don't balloon API costs

---

## 🆘 Need Help?

**See TESTING-GUIDE.md** for:
- Detailed side-by-side testing instructions
- Comparison checklists
- Troubleshooting tips
- Meta-prompt examples

**Questions to ask Claude.ai during improvement**:
- "Can you make the examples more concrete?"
- "Can you add better quality standards?"
- "Can you improve the output format clarity?"
- "Can you add chain-of-thought reasoning?"

---

## ✅ You're Ready!

Everything is set up. Start with:

1. ✅ Run baseline test
2. ✅ Improve Gap Analysis prompt in Claude.ai
3. ✅ Test and compare
4. ✅ Log results
5. ✅ Move to next prompt

**Good luck! 🚀**
