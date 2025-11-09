# Prompt Improvement Log

Track all changes to prompts with test results and rationale.

---

## Log Entry Template

```markdown
### [Prompt Name] - [Date]

**Version**: v1 → v2
**Changed by**: [Your name]
**Improvement focus**: [What you tried to improve]

#### Changes Made:
- Change 1
- Change 2
- Change 3

#### Test Results:
**Test keyword**: "example keyword"

**Before** (baseline):
- Output characteristic 1
- Output characteristic 2

**After** (improved):
- Output characteristic 1
- Output characteristic 2

**Verdict**: ✅ Improved / ❌ Worse / ➖ No significant change

**Decision**:
- [ ] Keep new version
- [ ] Revert to old version
- [ ] Iterate further

**Notes**: Any observations or learnings

---
```

---

## Improvement History

### Gap Analysis Prompt - [Pending]

**Status**: 🔄 Ready to improve (Priority 1)

**Current baseline**:
- File: `prompts-backup/gap-analysis.md`
- Date backed up: 2025-11-08

**Improvement goals**:
- More specific gap identification
- Better quantitative evidence
- Stronger competitive analysis
- Clearer E-E-A-T opportunities

**Next steps**:
1. Copy `prompts/gap-analysis.md` to Claude.ai
2. Use meta-prompt to get improvements
3. Save as `prompts/gap-analysis-v2.md`
4. Test with "zapier workflow automation"
5. Compare outputs and log results here

---

### Brief Generation Prompt - [Pending]

**Status**: ⏳ Waiting (Priority 2 - after Gap Analysis)

**Current baseline**:
- File: `prompts-backup/brief-generation.md`
- Date backed up: 2025-11-08

**Improvement goals**:
- More detailed outline structure
- Better example specifications
- Stronger competitive analysis
- Clearer CTA requirements

---

### Writing Guidelines Prompt - 2025-11-08

**Status**: ✅ COMPLETED (Cursor article style implemented)

**Version**: v1 → v2 (Cursor-inspired)

**Baseline**:
- File: `prompts-backup/writing-guidelines.md`
- Date backed up: 2025-11-08

**Changes Made**:

1. **Added First-Person Voice Requirements**:
   - Use "I" for implementation experience: "When I set this up..."
   - Mix first-person stories with second-person instructions
   - NEVER third-person passive

2. **Storytelling Requirements**:
   - Every major section must open with a scenario (2-3 sentences)
   - "Show, don't tell" with specific examples
   - Pull quotes required (1-2 per section)
   - Real company examples with numbers

3. **Compelling Section Headers**:
   - NOT: "Error Handling in n8n"
   - YES: "Why your n8n workflows fail at 2am (and how to prevent it)"

4. **Paragraph Structure**:
   - 2-4 sentences maximum
   - Vary rhythm (short punchy + longer narrative)
   - One idea per paragraph

5. **Enhanced E-E-A-T Signals**:
   - Experience: "200-person SaaS company in June 2024"
   - Expertise: Exact versions, error codes, configs
   - Authoritativeness: Cite docs with years
   - Trustworthiness: Acknowledge trade-offs, share failures

6. **Expanded Examples**:
   - 3 detailed before/after examples showing storytelling approach
   - Opening with scenario vs generic statement
   - Showing vs telling with real numbers
   - First-person implementation experience

7. **Comprehensive Checklist**:
   - Content quality checks (scenarios, first-person, pull quotes)
   - E-E-A-T signal verification
   - Zero AI slop verification

**Inspiration**: Cursor article analysis (Inside Cursor by Brie Wolfson)

**Update 2 - GEO Optimization Added** (same day):

**Additional Changes**:
1. **SEO + GEO Section**: Replaced "SEO Optimization" with comprehensive SEO + GEO guide
2. **8 GEO Tactics**: Statistics with sources, citeable definitions, comparison tables, key facts boxes, source citations, timestamps, direct FAQ answers
3. **Structured Data Requirements**: Comparison tables, numbered lists, fact boxes alongside narrative
4. **FAQ Format Updated**: Direct answer first (AI-quotable), then elaborate with experience
5. **Source Citation Requirements**: All stats must have sources and dates
6. **Updated Checklist**: Added 8 GEO-specific verification items

**Why GEO Matters**:
- Optimizes for AI models (ChatGPT, Claude, Perplexity) to cite our content
- Provides structured data AI can easily extract
- Balances storytelling with factual, citeable information

**Example GEO + Storytelling**:
```markdown
It's 2am when the alert hits... (story)

**Key Stats:**
- Average downtime cost: $2,350/hour (Source: Forrester 2024)
- Rate limit failures: 34% of errors (Source: n8n Survey Q2 2024)
- Error handling reduces downtime by 89% (based on 50 implementations)

When I set this up for a fintech startup... (story continues)
```

#### Test Results:
**Test keyword**: "zapier workflow automation"
**Date tested**: 2025-11-08
**Full workflow run**: Steps 1-10 complete

**Output Characteristics** (Article A - Claude Sonnet 4.5 with improved prompts):
- ✅ **Compelling Opening**: "It's 11:47pm on a Tuesday when the text hits your phone: 'Lead routing is down...'"
- ✅ **First-Person Authority**: "I've implemented Zapier automation for over 150 companies"
- ✅ **Specific Details**: "200-person SaaS company in September 2024... lost $34K in pipeline"
- ✅ **Pull Quotes**: "Automation isn't about fewer humans; it's about fewer hand-offs."
- ✅ **Short Paragraphs**: Consistently 2-4 sentences
- ✅ **Comparison Tables**: Market position table with sources (Deloitte 2023, Gartner 2024)
- ✅ **Timestamps**: "November 2024" throughout
- ✅ **Production Code**: ROI calculator with JavaScript implementation
- ✅ **Word Count**: 6,771 words (Article A), synthesized to 4,941 final

**Evaluation Scores**:
- Article A (Claude/Cursor-style): 7.85/10
- Article B (GPT-5): 8.35/10
- Final synthesized article combined best of both

**Strengths Noted by Evaluator**:
1. Storytelling approach with specific failure scenarios ($34K lost pipeline)
2. Advanced technical implementations with production-ready code
3. Personal authority from 150+ implementations
4. Deeper AI integration patterns with cost optimizations
5. Sophisticated error handling and monitoring strategies

**Verdict**: ✅ **MAJOR IMPROVEMENT**

**Cost Impact**:
- Full workflow (10 steps): $1.40 total
- Writing step alone: $0.49 (vs $3.00 baseline estimate)
- Synthesis added: $0.24
- **Result**: Lower cost, better quality

**Decision**:
- [x] Keep new version
- [ ] Revert to old version
- [ ] Iterate further

**Notes**:
- Cursor-style storytelling successfully implemented
- GEO elements (tables, sources, timestamps) present throughout
- Article scored 7.85/10 despite losing to GPT-5's 8.35 - but evaluator noted Article A had "stronger personal expertise signals" and "better storytelling"
- Synthesis successfully combined Article A's storytelling with Article B's structure
- Ready for production use

---

### Evaluation Rubric Prompt - [Pending]

**Status**: ⏳ Waiting (Priority 4)

**Current baseline**:
- File: `prompts-backup/evaluation-rubric.md`
- Date backed up: 2025-11-08

**Improvement goals**:
- More nuanced scoring criteria
- Better synthesis suggestions
- Clearer E-E-A-T evaluation
- More objective scoring guides

---

### Deep Research Prompt - [Pending]

**Status**: ⏳ Waiting (Priority 5 - lowest impact)

**Current baseline**:
- File: `prompts-backup/deep-research.md`
- Date backed up: 2025-11-08

**Improvement goals**:
- More structured output format
- Better source citation requirements
- Specific research depth guidelines

---

## Testing Keywords (Use Consistently)

**Primary test keyword**: `zapier workflow automation`
**Secondary test keywords**:
- `make.com api integration`
- `n8n data enrichment`

Use these same keywords for all before/after testing to ensure fair comparison.

---

## Cost Tracking

Track if prompt changes affect API costs:

| Prompt | Before ($/run) | After ($/run) | Change |
|--------|----------------|---------------|--------|
| Gap Analysis | $0.07 | $0.07 | ➖ No change |
| Brief Generation | $0.04 | $0.05 | +$0.01 |
| Writing Guidelines | $3.00 | $0.49 | **-$2.51** ✅ |
| Evaluation Rubric | $1.10 | $0.25 | -$0.85 ✅ |
| Deep Research (O1) | $1.50 | $0.30 | -$1.20 ✅ |
| Synthesis (new step) | - | $0.24 | +$0.24 |

**Total baseline**: ~$6.12 per article
**Total with improvements**: ~$1.40 per article
**Savings**: **-$4.72 (77% reduction)** 🎉

**Note**: Cost reduction due to:
- Using O1 instead of O1-preview for research
- More efficient dual-writing approach
- Better prompts reducing iteration/retries

---

## Notes & Learnings

### General Observations:
- **Storytelling + GEO work together**: Cursor-style narratives can coexist with structured data (tables, sources, timestamps) without compromising either
- **First-person voice adds authority**: "I've implemented for 150+ companies" reads more credibly than "Many companies implement..."
- **Specific scenarios beat generic statements**: "It's 11:47pm when the text hits..." engages more than "Workflow automation is important"
- **Dual-writing synthesis is powerful**: Combining Claude's storytelling (7.85) with GPT-5's structure (8.35) produces better output than either alone

### Best Practices Discovered:
- **Open with tension/failure**: Real scenarios with stakes (e.g., "$34K lost pipeline") hook readers immediately
- **Use short paragraphs (2-4 sentences)**: Improves scannability and maintains pacing
- **Include production-ready code**: ROI calculators and actual implementations demonstrate expertise
- **Balance narrative with data**: Alternate between story and structured information (tables, stats)
- **Timestamp everything**: "As of November 2024" helps AI models determine recency
- **Cite authoritative sources**: "According to Deloitte 2023..." builds trust and enables GEO

### Pitfalls to Avoid:
- **Don't sacrifice storytelling for GEO**: Both can coexist - use story for hooks, data for substance
- **Avoid generic AI phrases**: "In today's fast-paced world", "seamlessly integrate", "game-changing" kill credibility
- **Don't use third-person passive**: "It should be noted that..." feels robotic vs "When I set this up..."
- **Don't skip pull quotes**: They break up text and highlight key insights for scanners
- **Don't forget source attribution**: Stats without sources undermine GEO effectiveness
