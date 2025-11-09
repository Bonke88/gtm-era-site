# Article Writing Guidelines

Write a comprehensive article on: **"{{KEYWORD}}"**

## Content Brief

{{BRIEF}}

## Research Insights

{{RESEARCH}}

## Writing Instructions

### Structure

Follow the outline exactly from the brief. Your article must include:

1. **Frontmatter** (YAML format):
```yaml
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
```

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

**Code Blocks:**
```language
// Always include:
// 1. Language identifier (javascript, python, yaml, etc.)
// 2. Comments explaining what the code does
// 3. Working, tested examples (not pseudocode)
```

### Required Elements

1. **Introduction** (150-200 words)
   - Hook: Start with a relatable problem or question
   - Context: Why this topic matters
   - Preview: What the reader will learn
   - Unique value: What makes THIS article different

2. **Main Sections** (per outline)
   - Each H2 should be 400-600 words
   - Each H3 should be 200-300 words
   - Mix of explanation + examples + best practices

3. **FAQ Section** (5-10 questions)
   - Answer each question from the brief
   - Keep answers concise (50-100 words)
   - Link to relevant sections in the article

4. **Conclusion** (100-150 words)
   - Summarize key takeaways (3-5 bullet points)
   - Single call-to-action
   - Encourage next steps

### Internal Linking

Include these internal links naturally in the article:
{{INTERNAL_LINKS}}

### SEO Optimization

- **Keyword**: Use "{{KEYWORD}}" naturally 3-5 times
- **Secondary keywords**: Include related terms from brief
- **Headings**: H1 (title) includes keyword, H2s use semantic variations
- **First paragraph**: Include target keyword in first 100 words
- **Meta description**: Already defined in frontmatter (<160 chars)

### Quality Standards

**DO:**
- ✅ Use concrete examples with specific numbers and tools
- ✅ Explain WHY, not just WHAT (root causes, trade-offs, implications)
- ✅ Add personal insights or "pro tips" based on real implementation experience
- ✅ Use analogies for complex concepts
- ✅ Include warnings or "gotchas" where relevant
- ✅ Cite sources for statistics or claims (with years: "According to Gartner 2024...")
- ✅ Show expertise through specific details (exact error messages, configuration values, version numbers)
- ✅ Provide troubleshooting guidance for common issues
- ✅ Include real-world constraints (pricing, rate limits, setup time)

**DON'T - AI Slop Phrases to NEVER Use:**
- ❌ "In today's fast-paced world/digital landscape/modern era..."
- ❌ "In the ever-evolving world of..."
- ❌ "It's no secret that..." / "It goes without saying..."
- ❌ "As we all know..." / "As mentioned earlier..."
- ❌ "At the end of the day..."
- ❌ "Game-changing!", "Revolutionary!", "Cutting-edge!", "Groundbreaking!"
- ❌ "Unlock the power of..." / "Harness the potential of..."
- ❌ "Seamlessly integrate..." / "Effortlessly manage..."
- ❌ "Dive deep into..." / "Let's explore..."
- ❌ Vague examples: "Some tools offer this feature..."
- ❌ Generic statements without evidence: "Many companies struggle with..."
- ❌ Unnecessary transition phrases: "Now that we've covered X, let's move on to Y..."
- ❌ Redundant summaries: "In summary, we learned that..."
- ❌ Wall of text: Break up with subheadings, lists, code blocks

**E-E-A-T Signals to Include:**
- ✅ **Experience**: Reference specific implementation scenarios ("When setting up this for a SaaS client with 50K contacts...")
- ✅ **Expertise**: Show technical depth (API versions, exact webhook payloads, SQL queries)
- ✅ **Authoritativeness**: Cite official documentation, tool providers, industry standards
- ✅ **Trustworthiness**: Acknowledge limitations, provide alternatives, show trade-offs

### Example of Good vs Bad Writing

**BAD:**
> "Automation is important for businesses. There are many tools available. n8n is one of them. It's very powerful and flexible."

**GOOD:**
> "Most marketing teams waste 15+ hours weekly on manual data entry. n8n eliminates this by connecting your CRM, email platform, and analytics tools into a single automated workflow. Here's how a typical setup works:"

### Final Checklist

Before submitting, verify:
- [ ] Frontmatter is valid YAML with all required fields
- [ ] Title matches brief exactly
- [ ] Description is <160 characters
- [ ] All H2/H3 sections from outline are present
- [ ] Every section has specific examples (not generic)
- [ ] Code blocks have language identifiers
- [ ] FAQ section answers all questions from brief
- [ ] Internal links are included naturally
- [ ] No "AI slop" phrases or generic filler
- [ ] Word count is within 10% of target ({{TARGET_WORD_COUNT}})

Now write the article. Output the complete article with frontmatter.
