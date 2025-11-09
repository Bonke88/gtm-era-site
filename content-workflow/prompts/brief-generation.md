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

Respond with a JSON object containing:

```json
{
  "title": "Compelling H1 title (50-60 characters, includes keyword)",
  "metaDescription": "SEO meta description (MAX 155 characters, compelling click-through)",
  "targetKeyword": "{{KEYWORD}}",
  "secondaryKeywords": ["related keyword 1", "related keyword 2", "related keyword 3"],
  "uniqueAngle": "One sentence: What makes THIS article different from all top 10 results?",
  "searchIntent": "informational|commercial|transactional|navigational",
  "targetAudience": "Who is this for? Their skill level?",
  "outline": [
    {
      "level": "h2",
      "title": "Section title",
      "purpose": "Why this section exists, what it covers",
      "wordCount": 300,
      "requiredElements": ["code example", "screenshot", "real case study"]
    }
  ],
  "targetWordCount": 3500,
  "tone": "Conversational but authoritative. Assume intermediate user.",
  "requiredExamples": [
    "Specific example 1 with actual tool names and numbers",
    "Specific example 2 with real-world scenario"
  ],
  "faqQuestions": [
    "Question 1 addressing a gap?",
    "Question 2 addressing a gap?"
  ],
  "internalLinks": [
    {
      "anchor": "link text",
      "url": "/guides/related-article",
      "context": "Where in article to place this link"
    }
  ],
  "schemaType": "Article|HowTo|FAQPage",
  "competitiveDifferentiators": [
    "What does our article have that #1 result doesn't?",
    "What depth do we provide that others skip?"
  ]
}
```

## Quality Standards for the Brief

### Title
- Must include target keyword naturally
- Must be compelling (not just keyword stuffing)
- Should hint at the unique value
- 50-60 characters optimal
- Analyze top 3 titles: What pattern works? What's missing?

### Unique Angle
- Must be defensible (we actually deliver on this promise)
- Must fill the biggest gaps identified
- Must be specific, not generic ("most comprehensive guide" is too vague)

### Outline
- **H2 sections**: 4-7 major sections
- **H3 subsections**: Break down complex H2s
- **Balance**: Mix of conceptual explanation + practical examples
- **Gap-focused**: Every section should address at least one identified gap
- **Flow**: Logical progression from basics → advanced
- **Competitive analysis**: Compare to avg word count of top 10 (should be 10-20% longer for depth)

### Required Examples
- Must be SPECIFIC: Include actual tool names, real numbers, real scenarios
  - Example format: "Acme Corp (200 employees) reduced lead response time from 4 hours to 2 minutes using [exact workflow setup]"
  - NOT acceptable: "Many companies have seen improvements"
- Must be PRACTICAL: Readers should be able to replicate
  - Include exact configurations, API endpoints, or code snippets
- Must be RELEVANT: Directly related to target keyword
- Must demonstrate EXPERTISE: Show implementation experience, not just theory
  - Reference real constraints (pricing, rate limits, setup time)
  - Include troubleshooting tips or common gotchas

### FAQ Section
- 5-10 questions minimum
- Must address gaps identified in analysis
- Should target question-based keywords (PAA boxes)

### Internal Links
- Suggest 3-5 related articles from our site
- Context: Where in the article to naturally place each link
- Anchor text: Use descriptive, keyword-relevant text

## Example Outline Structure

```json
{
  "level": "h2",
  "title": "Handling API Rate Limits in Zapier Data Enrichment",
  "purpose": "Fill the gap: No existing articles explain error handling for rate limits",
  "wordCount": 500,
  "requiredElements": [
    "Code snippet: Detecting rate limit error in Zapier",
    "Code snippet: Implementing exponential backoff",
    "Real example: What happens when Clearbit hits limit mid-workflow",
    "Screenshot: Zapier error handling configuration"
  ],
  "subsections": [
    {
      "level": "h3",
      "title": "Detecting Rate Limit Errors",
      "wordCount": 150
    },
    {
      "level": "h3",
      "title": "Implementing Retry Logic with Exponential Backoff",
      "wordCount": 200
    },
    {
      "level": "h3",
      "title": "Switching to Backup Enrichment Providers",
      "wordCount": 150
    }
  ]
}
```

Now create the content brief for "{{KEYWORD}}" that will beat the top 10 results.
