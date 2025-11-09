# Complete Workflow Prompts Reference

This document shows all LLM steps and their current prompts for easy review and improvement.

---

## Overview of All Steps

**File**: `orchestrator-full.js` (lines 74-195)

1. **SERP Analysis** - No LLM (DataForSEO API)
2. **Content Scraping** - No LLM (Firecrawl API)
3. **Gap Identification** - Claude Sonnet 4.5 (`prompts/gap-analysis.md`)
4. **Brief Generation** - Claude Sonnet 4.5 (`prompts/brief-generation.md`)
5. **Deep Research** - O3 Deep Research (`prompts/deep-research.md`)
6. **Dual Writing** - Claude Sonnet 4.5 + GPT-5 (`prompts/writing-guidelines.md`)
7. **Evaluation** - Claude Opus 4 (`prompts/evaluation-rubric.md`)
8. **Synthesis** - Claude Sonnet 4.5 (inline prompt in code)
9. **Finalization** - No LLM (local validation)
10. **Publication** - No LLM (file writing, git)

---

## STEP 3: Gap Identification

### Description
**Model**: Claude Sonnet 4.5
**Input**: Top 10 SERP results (titles, descriptions, scraped content)
**Output**: 5-10 specific content gaps with evidence
**File**: `steps/03-gap-identification.js`
**Prompt**: `prompts/gap-analysis.md`

### Current Prompt

```markdown
# Gap Analysis Prompt Template

You are an expert SEO content strategist analyzing SERP results for the keyword: **"{{KEYWORD}}"**

## Top 10 SERP Results

{{SERP_RESULTS}}

## Your Task

Identify 5-10 specific content gaps that ALL or MOST of these articles share. Focus on:

1. **Unanswered Questions**: What questions do readers still have after reading these articles?
2. **Missing Implementation Details**: What technical details or step-by-step guidance is lacking?
3. **Ignored Use Cases**: What scenarios, industries, or edge cases are not covered?
4. **Lack of Depth**: Where do articles stay surface-level when readers need deeper analysis?
5. **Missing Examples**: Where are concrete, real-world examples absent?
6. **Outdated Information**: What recent developments or tool updates are not mentioned?

## Output Format

Respond with a JSON array of gaps:

{
  "gaps": [
    {
      "gap": "Specific, actionable description of what's missing",
      "evidence": [
        "Quote or reference showing Article 1 falls short here",
        "Quote or reference showing Article 3 ignores this"
      ],
      "opportunityScore": 1-10,
      "reasoning": "Why filling this gap will help our article rank better"
    }
  ]
}

## Quality Standards

- **Be ruthlessly specific**: Vague gaps like "needs more examples" are useless
- **Provide evidence**: Quote actual text showing where articles fall short
- **Think strategically**: Prioritize gaps that will make our article uniquely valuable
- **Focus on search intent**: What do people REALLY want when they search this keyword?
```

### Improvement Areas Implemented ✅
- [x] Request quantitative analysis (how many articles miss X?)
- [x] Request competitor strength analysis
- [x] Add E-E-A-T thinking to reasoning

### Future Improvement Areas to Consider
- [ ] Add specific industry/vertical focus
- [ ] Add priority ranking beyond opportunity score

---

## STEP 4: Brief Generation

### Description
**Model**: Claude Sonnet 4.5
**Input**: Keyword, SERP summary, identified gaps
**Output**: Complete content brief (title, outline, angle, FAQ, etc.)
**File**: `steps/04-brief-generation.js`
**Prompt**: `prompts/brief-generation.md`

### Current Prompt

```markdown
# Content Brief Generation Prompt Template

You are creating a comprehensive content brief for an article targeting the keyword: **"{{KEYWORD}}"**

## Context

**Identified Content Gaps:**
{{GAPS}}

**Top 10 SERP Results Summary:**
{{SERP_SUMMARY}}

## Your Task

Create a detailed content brief that will guide writers to create an article that:
1. Ranks #1 for the target keyword
2. Fills all identified content gaps
3. Provides unique value beyond existing results
4. Matches search intent perfectly

## Output Format

{
  "title": "Compelling H1 title (50-60 characters, includes keyword)",
  "metaDescription": "SEO meta description (MAX 155 characters)",
  "targetKeyword": "{{KEYWORD}}",
  "secondaryKeywords": ["related keyword 1", "related keyword 2"],
  "uniqueAngle": "One sentence: What makes THIS article different?",
  "searchIntent": "informational|commercial|transactional|navigational",
  "outline": [
    {
      "level": "h2",
      "title": "Section title",
      "purpose": "Why this section exists",
      "wordCount": 300,
      "requiredElements": ["code example", "screenshot", "case study"]
    }
  ],
  "targetWordCount": 3500,
  "tone": "Conversational but authoritative",
  "requiredExamples": ["Specific example with actual tool names"],
  "faqQuestions": ["Question 1?", "Question 2?"],
  "internalLinks": [{"anchor": "text", "url": "/guides/related"}],
  "schemaType": "Article|HowTo|FAQPage"
}

## Quality Standards

### Outline
- **H2 sections**: 4-7 major sections
- **Gap-focused**: Every section should address at least one identified gap
- **Flow**: Logical progression from basics → advanced

### Required Examples
- Must be SPECIFIC: Include actual tool names, real numbers, real scenarios
- Must be PRACTICAL: Readers should be able to replicate
```

### Improvement Areas Implemented ✅
- [x] Add competitor content length analysis
- [x] Strengthen example requirements with specific formats
- [x] Add expertise demonstration requirements
- [x] Add title analysis (analyze top 3 patterns)

### Future Improvement Areas to Consider
- [ ] Request specific CTAs per section
- [ ] Add image/visual requirements
- [ ] Request internal linking strategy

---

## STEP 5: Deep Research

### Description
**Model**: O3 Deep Research
**Input**: Content brief, identified gaps
**Output**: Thorough research notes organized by topic
**File**: `steps/05-deep-research.js`
**Prompt**: `prompts/deep-research.md`

### Current Prompt

```markdown
# Deep Research Prompt Template

You are conducting deep research for an article on: **"{{KEYWORD}}"**

## Content Brief

{{BRIEF}}

## Identified Content Gaps

{{GAPS}}

## Your Task

Conduct thorough research on this topic. Think step-by-step and go deep. Don't skim the surface.

### Research Areas

1. **Technical Implementation Details**
   - How does this actually work under the hood?
   - What are the technical gotchas and edge cases?
   - What configuration options matter most?

2. **Best Practices with Reasoning**
   - What are the recommended approaches?
   - WHY are they recommended? (Not just "what", but "why")
   - What are the trade-offs of different approaches?

3. **Real-World Usage Patterns**
   - How do real teams use this in production?
   - What problems do they encounter?
   - What solutions have they found?

4. **Gap-Specific Research**
   For each identified gap:
   - Research the specific missing information
   - Find concrete examples, numbers, or case studies
   - Identify authoritative sources or expert opinions

5. **Common Questions and Edge Cases**
   - What questions will readers have?
   - What edge cases need addressing?
   - What misconceptions should we correct?

## Research Guidelines

- **Be specific**: Use real numbers, tool names, exact configurations
- **Be practical**: Focus on actionable information readers can use
- **Be thorough**: Anticipate follow-up questions
- **Be current**: Consider recent developments (2024-2025)
- **Think critically**: Analyze trade-offs, not just benefits

## Output Format

Provide your research as structured notes organized by topic:

1. **Key Findings**: What did you learn?
2. **Specific Examples**: Real tools, numbers, configurations
3. **Best Practices**: Recommendations with reasoning
4. **Sources/Evidence**: Where this information comes from
5. **Open Questions**: What needs further clarification?
```

### Improvement Areas to Consider
- [ ] Add specific data source requirements (studies, surveys, etc.)
- [ ] Request competitive analysis of implementation approaches
- [ ] Add pricing/cost research requirements
- [ ] Request expert quotes or community insights

---

## STEP 6: Dual Writing

### Description
**Models**: Claude Sonnet 4.5 (Version A) + GPT-5 (Version B)
**Input**: Content brief, research insights, writing guidelines
**Output**: Two complete 3000+ word articles with frontmatter
**File**: `steps/06-dual-writing.js`
**Prompt**: `prompts/writing-guidelines.md`

### Current Prompt (Used by Both Models)

```markdown
# Article Writing Guidelines

Write a comprehensive article on: **"{{KEYWORD}}"**

## Content Brief
{{BRIEF}}

## Research Insights
{{RESEARCH}}

## Writing Instructions

### Structure

1. **Frontmatter** (YAML format):
---
title: "{{TITLE}}"
description: "{{DESCRIPTION}}"
tool: {{TOOL}}
useCase: {{USE_CASE}}
difficulty: {{DIFFICULTY}}
timeToImplement: {{TIME_TO_IMPLEMENT}}
publishDate: {{PUBLISH_DATE}}
lastUpdated: {{LAST_UPDATED}}
---

2. **Article Body**: Follow the H2/H3 structure from the brief
3. **FAQ Section**: Answer all FAQ questions from the brief

### Writing Style

- **Tone**: Conversational but authoritative
- **POV**: Use "you" to address the reader
- **Voice**: Active voice, present tense where appropriate
- **Clarity**: Short sentences (15-20 words avg), simple language
- **Depth**: Go deep on technical details while remaining accessible

### Content Requirements

**For Every Section:**
- ✅ Start with why this section matters
- ✅ Include specific examples with real tool names/numbers
- ✅ Use code blocks for technical examples
- ✅ Add bullet points or numbered lists for scannability
- ✅ End with key takeaway or next step

**Examples Must Be:**
- **Specific**: "Zapier charges $29.99/month for 750 tasks" not "Zapier has paid plans"
- **Real**: Use actual tool names, actual configurations, actual numbers
- **Practical**: Readers should be able to replicate
- **Current**: Reference 2024-2025 information where relevant

### Quality Standards

**DO:**
- ✅ Use concrete examples with specific numbers and tools
- ✅ Explain WHY, not just WHAT
- ✅ Add personal insights or "pro tips"
- ✅ Use analogies for complex concepts
- ✅ Include warnings or "gotchas" where relevant

**DON'T:**
- ❌ Use generic phrases: "In today's fast-paced world..."
- ❌ Overhype: "Revolutionary!", "Game-changing!", "Amazing!"
- ❌ Filler content: "As we all know...", "It goes without saying..."
- ❌ Vague examples: "Some tools offer this feature..."
- ❌ Wall of text: Break up with subheadings, lists, code blocks

### Example of Good vs Bad Writing

**BAD:**
"Automation is important for businesses. There are many tools available. n8n is one of them. It's very powerful and flexible."

**GOOD:**
"Most marketing teams waste 15+ hours weekly on manual data entry. n8n eliminates this by connecting your CRM, email platform, and analytics tools into a single automated workflow. Here's how a typical setup works:"
```

### Improvement Areas Implemented ✅
- [x] Add comprehensive AI slop detection list
- [x] Add E-E-A-T signals to include
- [x] Expand quality standards with expertise signals
- [x] Add specific voice/brand guidelines for RevOps context

### Future Improvement Areas to Consider
- [ ] Request data visualization opportunities
- [ ] Add storytelling framework requirements
- [ ] Specify technical depth per audience level

---

## STEP 7: Evaluation

### Description
**Model**: Claude Opus 4
**Input**: Both articles (A & B), SERP summary
**Output**: Scores, winner, synthesis suggestions
**File**: `steps/07-evaluation.js`
**Prompt**: `prompts/evaluation-rubric.md`

### Current Prompt

```markdown
# Article Evaluation Rubric

You are evaluating two articles targeting the keyword: **"{{KEYWORD}}"**

## Article A ({{MODEL_A}})
{{ARTICLE_A}}

## Article B ({{MODEL_B}})
{{ARTICLE_B}}

## SERP Context
Top 10 articles currently ranking:
{{SERP_SUMMARY}}

## Evaluation Criteria

Rate each article on these criteria (0-10 scale):

### 1. Search Intent Match (40% weight)
- Does it answer what searchers actually want?
- Does it match the format/depth of top-ranking pages?
- Will it satisfy the search query completely?

**Scoring Guide:**
- 9-10: Perfect match, better than top 10
- 7-8: Good match, comparable to top 10
- 5-6: Partial match, misses some intent
- 3-4: Poor match, significant gaps
- 0-2: Wrong intent entirely

### 2. Content Depth & Uniqueness (30% weight)
- Does it go deeper than existing articles?
- Does it provide unique insights or examples?
- Does it fill the identified content gaps?

### 3. Readability & Structure (20% weight)
- Is it easy to scan and read?
- Are examples clear and practical?
- Is the flow logical?
- Does it avoid "AI slop" patterns?

### 4. Technical SEO (10% weight)
- Proper heading hierarchy (H1 > H2 > H3)?
- Meta description <160 chars?
- Internal links present?
- Appropriate word count?

## Your Task

For each criterion, provide:
1. **Score for Article A** (0-10)
2. **Score for Article B** (0-10)
3. **Detailed reasoning** (2-3 sentences explaining the scores)
4. **Specific examples** from the articles supporting your scores

Then:
- **Calculate weighted total scores**
- **Declare the winner**
- **Identify specific strengths of the losing article**
- **Provide synthesis suggestions**

## Quality Standards

Your evaluation must:
- ✅ Be objective and evidence-based
- ✅ Provide specific examples from the articles
- ✅ Consider the competitive landscape (top 10 SERP)
- ✅ Focus on ranking potential, not just quality
- ✅ Give actionable synthesis suggestions
```

### Improvement Areas Implemented ✅
- [x] Add E-E-A-T evaluation criteria (15% weight)
- [x] Add AI slop detection checklist
- [x] Rebalance weights (Intent 40%, Depth 30%, Readability 15%, E-E-A-T 15%, SEO 10%)
- [x] Update output format to include E-E-A-T scores

### Future Improvement Areas to Consider
- [ ] Request conversion potential scoring
- [ ] Add user engagement predictions
- [ ] Request specific competitor comparison

---

## STEP 8: Synthesis

### Description
**Model**: Claude Sonnet 4.5
**Input**: Winning article, losing article, evaluation results
**Output**: Final synthesized article combining best of both
**File**: `steps/08-synthesis.js`
**Prompt**: Inline in code (not separate file)

### Current Prompt (From Code)

```markdown
You are synthesizing two articles on "{{KEYWORD}}" into one superior article.

WINNING ARTICLE (use as base):
{{WINNER_CONTENT}}

LOSING ARTICLE (extract improvements from):
{{LOSER_CONTENT}}

EVALUATION INSIGHTS:
{{EVALUATION_JSON}}

SYNTHESIS INSTRUCTIONS:
{{SYNTHESIS_SUGGESTIONS}}

Your task:
1. Use the winning article's structure and flow as the foundation
2. Surgically incorporate the best elements from the losing article based on synthesis suggestions
3. Blend tones seamlessly - no jarring transitions
4. Eliminate redundancy between merged sections
5. Ensure the final article maintains consistency in voice and style
6. Keep all frontmatter, headings, and SEO elements intact

Guidelines:
- Preserve the winning article's strengths
- Only add from the losing article what genuinely improves the content
- Don't force-fit content that doesn't flow naturally
- Maintain the target word count (don't bloat unnecessarily)

Output the complete synthesized article with frontmatter.
```

### Improvement Areas to Consider
- [ ] Add specific merging strategy guidelines
- [ ] Request transition sentence improvements
- [ ] Add quality assurance checklist
- [ ] Specify tone consistency requirements

---

## Quick Editing Guide

### To Edit a Prompt:

1. **Find the file**: All prompts are in `prompts/` directory
2. **Edit the markdown**: Modify the template
3. **Test**: Run workflow with `--keyword "test keyword"`
4. **Review output**: Check `.cache/{slug}-*.json` files

### Placeholders Used:

- `{{KEYWORD}}` - Target keyword
- `{{SERP_RESULTS}}` - Top 10 SERP data
- `{{GAPS}}` - Identified content gaps
- `{{BRIEF}}` - Content brief JSON
- `{{RESEARCH}}` - Research notes
- `{{TITLE}}`, `{{DESCRIPTION}}` - From brief
- `{{TOOL}}`, `{{USE_CASE}}`, `{{DIFFICULTY}}` - Frontmatter values
- `{{TARGET_WORD_COUNT}}` - From brief

### Common Improvements:

**Make prompts more specific:**
- Add examples of desired outputs
- Specify exact formats/structures
- Include negative examples (what NOT to do)
- Add quality thresholds

**Add domain expertise:**
- Industry-specific requirements
- Technical depth guidelines
- Audience-specific language
- Use case examples

**Improve evaluation:**
- Add scoring calibration
- Include specific metrics
- Define edge cases
- Add tie-breaking criteria

---

## Testing Your Prompt Changes

After editing prompts, test with:

```bash
# Quick test (Steps 1-4 only)
node orchestrator.js --keyword "test keyword" --type guide

# Full test (all 10 steps)
node orchestrator-full.js --keyword "test keyword" --type guide
```

Review outputs in `.cache/` directory to see how prompts affected results.

---

**Last Updated**: 2025-01-08
**Models**: Claude Sonnet 4.5, O3 Deep Research, GPT-5, Claude Opus 4
