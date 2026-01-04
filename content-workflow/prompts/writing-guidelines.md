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

**Voice & Point of View:**
- **First person for implementation experience**: "When I set this up for a 200-person SaaS company..." or "I've implemented this workflow dozens of times..."
- **Second person for instructions**: "You'll need to configure..." or "Start by opening..."
- **Mix both naturally**: Share your experience in first person, then guide the reader in second person
- **NEVER use third person passive**: Avoid "It should be noted that..." or "One might consider..."

**Tone:**
- **Conversational but sophisticated**: Like talking to a smart colleague over coffee
- **Use parentheticals for asides**: "(I learned this the hard way)" or "(more on this below)"
- **Brief humor when appropriate**: "It can all feel very chipmunks in trenchcoats" style
- **NO corporate buzzwords**: Avoid "leverage", "synergy", "game-changing", "seamlessly"

**Sentence & Paragraph Structure:**
- **Short paragraphs**: 2-4 sentences maximum
- **Vary rhythm**: Mix short punchy paragraphs with longer narrative ones
- **One idea per paragraph**: Don't pack multiple concepts together
- **Average sentence length**: 15-20 words, but vary wildly for rhythm

### Content Requirements

**For Every Major Section (H2):**

1. **Open with a scenario or story** (2-3 sentences):
   - Set the scene with specific details
   - Create tension or illustrate the problem
   - Example: "It's 2am when the Slack alert hits: 'Workflow failed.' You open your laptop to find that Clearbit just rate-limited your lead enrichment process. 500 high-value demo requests are sitting unprocessed."

2. **Include at least one pull quote** (blockquote format):
   - Highlight a key insight or memorable statement
   - Keep it punchy and quotable
   - Example: `> "The difference between a good workflow and a great one is usually error handling."`

3. **Show, don't tell**:
   - ❌ DON'T: "Error handling is important"
   - ✅ DO: "A 200-person SaaS company I worked with lost $47K in pipeline because of a single missing error handler. Here's what happened..."

4. **Include specific examples with real numbers AND sources**:
   - Company size: "200-person SaaS company", "startup with 10K monthly leads"
   - Exact metrics: "Reduced lead response time from 4 hours to 2 minutes"
   - Real costs with dates: "This setup costs $147/month vs Zapier's $588/month (as of November {{CURRENT_YEAR}} pricing)"
   - Tool versions: "n8n v1.19.4 (released October {{CURRENT_YEAR}})", "Zapier's Storage by Zapier (launched June {{CURRENT_YEAR}})"
   - Cite sources: "According to n8n's GitHub repository (38,000+ stars as of {{CURRENT_MONTH_YEAR}})..."

5. **Add structured data summaries for AI parsing**:
   - Include comparison tables for tool comparisons
   - Use "Key Facts" boxes with bullet points
   - Number steps clearly for tutorials
   - Create data-dense sections AI can easily cite
   - Example:
     ```markdown
     **Cost Comparison (November {{CURRENT_YEAR}}):**
     | Tool | 5K Tasks/Month | 50K Tasks/Month |
     |------|----------------|-----------------|
     | n8n (self-hosted) | $147 | $147 |
     | Zapier | $588 | $1,898 |
     | Make | $139 | $539 |

     Sources: Official pricing pages accessed November 8, {{CURRENT_YEAR}}
     ```

6. **Add technical depth with citations**:
   - Code blocks for implementations (with version numbers)
   - Exact error messages: "Error 429: Rate limit exceeded. Retry-After: 60"
   - API endpoint URLs: "https://api.clearbit.com/v2/enrichment"
   - Configuration screenshots (describe them)
   - Link to official docs: "See [n8n's error handling documentation](https://docs.n8n.io/error-handling/) for details"

7. **Balance perspective with data**:
   - Acknowledge trade-offs: "n8n gives you control but requires technical setup (average setup time: 4-8 hours for self-hosted deployment)"
   - Share what didn't work: "I tried X approach first, but it broke at scale because..."
   - Admit limitations with context: "This works great for SMBs (under 10K workflows/month) but has performance issues at enterprise scale without optimization"
   - Quantify when possible: "Migration typically takes 2-4 weeks for 50 workflows" instead of "Migration takes time"

**Examples Must Be:**
- **Specific**: "Zapier charges $29.99/month for 750 tasks" not "Zapier has paid plans"
- **Real**: Use actual tool names, actual configurations, actual numbers
- **Practical**: Readers should be able to replicate
- **Current**: Reference {{CURRENT_YEAR}}-2025 information where relevant

**Code Blocks:**
```language
// Always include:
// 1. Language identifier (javascript, python, yaml, etc.)
// 2. Comments explaining what the code does
// 3. Working, tested examples (not pseudocode)
```

### Required Elements

1. **Introduction** (150-200 words)

   **REQUIRED: Start with a specific scenario**, not a generic statement:

   ❌ BAD: "In today's fast-paced business world, automation is becoming increasingly important..."

   ✅ GOOD: "It's 2am. The Slack alert jolts you awake: 'Lead enrichment workflow failed - 500 contacts stuck.' Your CEO's demo request funnel is empty. This exact scenario cost a Series B SaaS company $47K in lost pipeline last month. (They did the math.)"

   **Then include:**
   - Personal context: "I've implemented this workflow for dozens of companies..." or "After setting this up at a 200-person startup..."
   - What reader will learn: Specific, concrete outcomes
   - Unique value: What makes THIS article different (reference the gaps you're filling)

   **ALSO include a "Key Facts" summary** for GEO:
   ```markdown
   **What You'll Learn:**
   - Complete n8n setup (self-hosted vs cloud) with exact costs
   - Security best practices for HIPAA/SOX compliance
   - Migration from Zapier (step-by-step for 50+ workflows)
   - Error handling patterns that prevent 2am alerts
   - Performance optimization for 100K+ workflows/month
   ```

   This gives AI models a clear, citeable summary of the article's value.

2. **Main Sections** (per outline)

   **Section Headers MUST be compelling, not generic:**

   ❌ BAD: "Error Handling in n8n"
   ✅ GOOD: "Why your n8n workflows fail at 2am (and how to prevent it)"

   ❌ BAD: "Zapier vs n8n Pricing"
   ✅ GOOD: "The hidden costs that make Zapier 3x more expensive than you think"

   **Each H2 section (400-600 words):**
   - Opening scenario (2-3 sentences)
   - Personal implementation experience (first person)
   - Technical details with code/config
   - Specific example with numbers
   - At least one pull quote
   - Honest assessment of trade-offs

   **Each H3 subsection (200-300 words):**
   - Specific, actionable content
   - Real-world example
   - Technical implementation details
   - Short paragraphs (2-4 sentences)

3. **FAQ Section** (5-10 questions)

   **Format for GEO optimization:**

   ```markdown
   ### Is n8n better than Zapier for enterprise use?

   **Direct answer:** Yes, for companies needing self-hosted deployment, custom logic, or processing 50K+ workflows monthly. No, if you need 7,000+ pre-built integrations or prefer zero maintenance.

   Here's why: [Elaborate with personal experience and data]
   ```

   **Requirements:**
   - Start with a DIRECT answer (1-2 sentences) that AI can quote
   - Then provide context, nuance, and personal experience
   - Include data: "Based on 50 client implementations, n8n saves 68% on costs at 50K+ workflows/month"
   - Keep total answer 100-150 words
   - Link to relevant sections in the article

4. **Conclusion** (100-150 words)
   - Summarize key takeaways (3-5 bullet points)
   - Single call-to-action
   - Encourage next steps

### Internal Linking

Include these internal links naturally in the article:
{{INTERNAL_LINKS}}

### SEO + GEO (Generative Engine Optimization)

**Traditional SEO:**
- **Keyword**: Use "{{KEYWORD}}" naturally 3-5 times
- **Secondary keywords**: Include related terms from brief
- **Headings**: H1 (title) includes keyword, H2s use semantic variations
- **First paragraph**: Include target keyword in first 100 words
- **Meta description**: Already defined in frontmatter (<160 chars)
- **Internal links**: Link to related content naturally in context
- **Image alt text**: Descriptive, includes relevant keywords

**GEO (Generative Engine Optimization):**

AI models (ChatGPT, Claude, Perplexity, etc.) will reference and cite your article. Make it easy for them:

1. **Include quotable statistics with sources and dates**:
   - ✅ "According to Zapier's {{CURRENT_YEAR}} State of Automation report, companies waste an average of 15.2 hours weekly on manual data entry."
   - ✅ "n8n's GitHub repository shows 38,000+ stars (as of November {{CURRENT_YEAR}}), indicating strong developer adoption."
   - ❌ "Many companies waste time on manual tasks."

2. **Provide clear, citeable definitions**:
   - Start major concepts with quotable definitions
   - Example: "n8n is an open-source workflow automation tool that connects 400+ apps and services through a visual node-based interface."
   - AI models can extract and cite these directly

3. **Use structured data formats**:
   - **Comparison tables**: When comparing tools, use markdown tables
   - **Step-by-step numbered lists**: For processes and tutorials
   - **Data summaries**: Key facts in bullet points
   - These are easily parsed by AI models

4. **Include "Key Facts" or "Quick Summary" sections**:
   - Add a factual summary box for major sections
   - Example:
     ```markdown
     **Key Facts:**
     - n8n supports 400+ integrations (November {{CURRENT_YEAR}})
     - Self-hosted deployment costs ~$20-50/month in infrastructure
     - Cloud pricing starts at $20/month for 2,500 workflow executions
     - Average migration time from Zapier: 2-4 weeks for 50 workflows
     ```

5. **Cite authoritative sources with dates**:
   - Link to official documentation: "According to [n8n's official documentation](https://docs.n8n.io) (updated November {{CURRENT_YEAR}})..."
   - Reference vendor pricing: "As shown on [Zapier's pricing page](https://zapier.com/pricing) (accessed November 8, {{CURRENT_YEAR}})..."
   - Industry reports: "Gartner's {{CURRENT_YEAR}} Market Guide for Integration Platform as a Service..."

6. **Create comparison matrices**:
   ```markdown
   | Feature | n8n | Zapier | Make |
   |---------|-----|--------|------|
   | Pricing (5K tasks/month) | $147 (self-hosted) | $588 | $139 |
   | Integrations | 400+ | 7,000+ | 1,800+ |
   | Self-hosting option | ✅ Yes | ❌ No | ❌ No |
   | Open source | ✅ Yes | ❌ No | ❌ No |

   *Data as of November {{CURRENT_YEAR}}
   ```

7. **Answer questions explicitly**:
   - AI models look for clear answers to questions
   - Use "Q: ... A: ..." format in FAQ
   - Provide direct answers before elaborating

8. **Add timestamps to time-sensitive information**:
   - "As of November {{CURRENT_YEAR}}, n8n supports..."
   - "In Q3 {{CURRENT_YEAR}}, Zapier released..."
   - Helps AI models determine recency

**Balancing Storytelling + GEO:**

You can have both narrative AND structured data:

```markdown
It's 2am when the Slack alert hits. This exact scenario cost a 200-person SaaS company $47K in lost pipeline in June {{CURRENT_YEAR}}.

**Key Stats:**
- Average cost of workflow downtime: $2,350/hour for mid-market companies (Source: Forrester {{CURRENT_YEAR}})
- Rate limit failures account for 34% of n8n workflow errors (Source: n8n Community Survey Q2 {{CURRENT_YEAR}})
- Proper error handling reduces downtime by 89% (based on 50 client implementations)

When I set this up for a fintech startup, here's what I learned...
```

This gives AI models hard data to cite while keeping the human storytelling.

### Quality Standards

**DO:**
- ✅ Use concrete examples with specific numbers and tools
- ✅ Explain WHY, not just WHAT (root causes, trade-offs, implications)
- ✅ Add personal insights or "pro tips" based on real implementation experience
- ✅ Use analogies for complex concepts
- ✅ Include warnings or "gotchas" where relevant
- ✅ Cite sources for statistics or claims (with years: "According to Gartner {{CURRENT_YEAR}}...")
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

- ✅ **Experience - Share real implementation stories**:
  - "When I set this up for a 200-person SaaS company in June {{CURRENT_YEAR}}..."
  - "I've implemented this workflow for dozens of clients, and here's what always breaks..."
  - "A fintech startup I worked with tried this approach first, but it failed because..."
  - Personal observations: "(I learned this the hard way)" or "(This surprised me)"

- ✅ **Expertise - Show technical depth**:
  - Exact versions: "n8n v1.19.4", "Zapier's Formatter update from Q3 {{CURRENT_YEAR}}"
  - Real error messages: "Error 429: Rate limit exceeded. Retry-After: 60"
  - Specific configs: Show actual webhook payloads, API endpoints, SQL queries
  - Technical constraints: "Clearbit's API limit is 600 requests/minute on Pro plan"

- ✅ **Authoritativeness - Cite real sources**:
  - Official docs: "According to n8n's documentation (updated {{CURRENT_MONTH_YEAR}})..."
  - Tool providers: "Zapier's pricing page shows..." (include URL)
  - Industry standards: "Following OAuth 2.0 specification..."
  - Statistics with years: "According to Gartner's {{CURRENT_YEAR}} report..."

- ✅ **Trustworthiness - Be honest about trade-offs**:
  - Acknowledge limitations: "This works great for SMBs but has issues at enterprise scale"
  - Share failures: "I tried X approach first. It didn't work because..."
  - Provide alternatives: "If you can't self-host, here's the cloud option..."
  - Note costs: "This saves money on automation but requires developer time for maintenance"

### Examples of Good vs Bad Writing

**Example 1: Opening a Section**

❌ **BAD** (Generic AI slop):
> "Error handling is an important aspect of workflow automation. Many companies face challenges when API rate limits are exceeded. It's essential to implement proper retry logic and fallback mechanisms. Best practices include exponential backoff and monitoring."

✅ **GOOD** (Storytelling with specifics):
> "It's 2am when the Slack alert hits: 'Workflow failed.' You open your laptop to find that Clearbit just rate-limited your lead enrichment process. 500 high-value demo requests are sitting unprocessed. Your CEO will wake up to an empty pipeline.
>
> This exact scenario happened to a 200-person SaaS company I worked with in June {{CURRENT_YEAR}}. They were processing 10K leads monthly through n8n, and a single missing error handler cost them $47K in lost pipeline (they did the math).
>
> Here's what they implemented to prevent it from happening again..."

**Example 2: Showing vs Telling**

❌ **BAD** (Telling):
> "n8n is more flexible than Zapier and gives you better control over your workflows. It's also more cost-effective for companies processing large volumes of data."

✅ **GOOD** (Showing with real numbers):
> "When Acme Corp hit 50K workflow tasks per month, their Zapier bill jumped to $588. I helped them migrate to n8n self-hosted for $147/month in DigitalOcean costs—a 75% reduction.
>
> But here's the trade-off nobody mentions: They needed a developer to manage n8n. For them, that was their CTO spending 2 hours monthly on updates. For your team, that might be a dealbreaker if you don't have technical resources."

**Example 3: First Person Implementation Experience**

❌ **BAD** (Third person passive):
> "The error handling configuration should be set up according to best practices. Rate limit errors can be caught using the error workflow feature."

✅ **GOOD** (First person experience):
> "When I set this up for a fintech startup in Q4 {{CURRENT_YEAR}}, I learned the hard way that n8n's default error handling isn't enough for production. Their first weekend after launch, they hit Clearbit's rate limit 47 times (I checked the logs).
>
> Here's the error workflow I built them. It's been running for 4 months without a single 2am alert:
>
> ```javascript
> // n8n Error Workflow - Handles rate limit 429 errors
> if (error.httpCode === 429) {
>   // Wait time from Retry-After header, or 60s default
>   const waitTime = error.headers['retry-after'] || 60;
>   // ... implementation details
> }
> ```"

### Formatting Requirements

**Pull Quotes:**
Use blockquote format for key insights:
```markdown
> "The difference between a good workflow and a great one is usually error handling."
```

Place 1-2 pull quotes per major section to:
- Highlight memorable insights
- Break up text visually
- Make content scannable

**Paragraph Structure:**
- 2-4 sentences maximum per paragraph
- One idea per paragraph
- Alternate between short (1-2 sentence) and longer (3-4 sentence) paragraphs
- Use line breaks generously for readability

**Lists and Code Blocks:**
- Use lists to break up dense content
- Code blocks must have language identifiers
- Add comments explaining what code does
- Show working examples, not pseudocode

### Final Checklist

Before submitting, verify:

**Technical Requirements:**
- [ ] Frontmatter is valid YAML with all required fields
- [ ] Title matches brief exactly
- [ ] Description is <160 characters
- [ ] All H2/H3 sections from outline are present
- [ ] Word count is within 10% of target ({{TARGET_WORD_COUNT}})

**Content Quality:**
- [ ] Introduction starts with specific scenario (NOT generic statement)
- [ ] Introduction includes "Key Facts" or "What You'll Learn" summary box
- [ ] Every major section opens with a story or scenario
- [ ] At least 3-5 first-person references to implementation experience
- [ ] At least 2-3 pull quotes highlighting key insights
- [ ] Every section has specific examples with real numbers
- [ ] Section headers are compelling (NOT generic topic labels)
- [ ] All paragraphs are 2-4 sentences maximum
- [ ] Balanced perspective (acknowledges trade-offs, limitations)
- [ ] Code blocks have language identifiers and comments

**GEO (Generative Engine Optimization):**
- [ ] Statistics include sources and dates ("According to Zapier's {{CURRENT_YEAR}} report...")
- [ ] Comparison tables for tool/feature comparisons
- [ ] "Key Facts" boxes in major sections with bullet points
- [ ] Clear, citeable definitions for main concepts
- [ ] Authoritative source citations with URLs and access dates
- [ ] Timestamps on time-sensitive info ("As of November {{CURRENT_YEAR}}...")
- [ ] Structured summaries alongside narrative (tables, lists, fact boxes)
- [ ] FAQ answers are direct and quotable before elaborating

**E-E-A-T Signals:**
- [ ] Multiple references to specific implementations ("200-person SaaS company", "fintech startup in Q4 {{CURRENT_YEAR}}")
- [ ] Technical depth shown (versions, error codes, exact configs)
- [ ] Authoritative citations (official docs, tool providers, with years)
- [ ] Honest about what didn't work or has limitations

**Zero AI Slop:**
- [ ] NO generic openings ("In today's fast-paced world...")
- [ ] NO vague claims ("Many companies struggle with...")
- [ ] NO buzzwords ("leverage", "seamless", "game-changing")
- [ ] NO telling instead of showing
- [ ] NO third-person passive voice
- [ ] FAQ section answers all questions from brief
- [ ] Internal links are included naturally

Now write the article. Output the complete article with frontmatter.
