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
7. **Quantitative Analysis**: How many of the top 10 articles are missing each element?
8. **Enterprise/Technical Gaps**: What advanced topics do technical or enterprise users need?

## Analysis Requirements

For each gap you identify:
- **Count how many articles miss this**: "7 out of 10 articles provide no..."
- **Assess competitive strength**: Are top 3 results stronger or weaker on this topic?
- **Consider user intent**: What is the searcher trying to accomplish?
- **Think about expertise signals**: What E-E-A-T signals could we add here?

## Output Format

Respond with a JSON array of gaps. Each gap must include:

```json
{
  "gaps": [
    {
      "gap": "Specific, actionable description of what's missing",
      "evidence": [
        "Quote or reference showing Article 1 falls short here",
        "Quote or reference showing Article 3 ignores this",
        "etc."
      ],
      "quantitativeGap": "8 out of 10 articles provide no information on X",
      "competitiveStrength": "Top 3 results are weak on this topic - opportunity to differentiate",
      "opportunityScore": 1-10,
      "reasoning": "Why filling this gap will help our article rank better and satisfy user intent"
    }
  ]
}
```

## Quality Standards

- **Be ruthlessly specific**: Vague gaps like "needs more examples" are useless
- **Provide evidence**: Quote actual text showing where articles fall short
- **Think strategically**: Prioritize gaps that will make our article uniquely valuable
- **Focus on search intent**: What do people REALLY want when they search this keyword?

## Example of a GOOD Gap

```json
{
  "gap": "None explain error handling when API rate limits are hit during enrichment",
  "evidence": [
    "Article 1 (zapier.com): Shows happy path only, no error handling code",
    "Article 3 (make.com): Mentions rate limits but provides no recovery strategy",
    "Article 5 (integromat.com): No discussion of fallback providers"
  ],
  "quantitativeGap": "10 out of 10 articles skip error handling entirely - not a single article shows rate limit recovery code",
  "competitiveStrength": "Even the #1 result (zapier.com) only shows happy path - major opportunity to add unique value",
  "opportunityScore": 9,
  "reasoning": "Rate limiting is a common pain point users encounter in production. Providing actual error handling code and fallback strategies will make this the most practical guide, adding E-E-A-T signals through demonstrated real-world implementation experience."
}
```

## Example of a BAD Gap

```json
{
  "gap": "Articles could use more examples",
  "evidence": ["Not specific enough"],
  "opportunityScore": 5,
  "reasoning": "Too vague"
}
```

Now analyze the top 10 results and identify the most valuable content gaps.
