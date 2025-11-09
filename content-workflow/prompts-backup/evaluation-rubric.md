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

**Scoring Guide:**
- 9-10: Significantly deeper, unique value clear
- 7-8: Moderately deeper, some unique elements
- 5-6: Same depth as existing articles
- 3-4: Shallower than top results
- 0-2: Surface-level only

### 3. Readability & Structure (15% weight)
- Is it easy to scan and read?
- Are examples clear and practical?
- Is the flow logical?
- Does it avoid "AI slop" patterns?

**Scoring Guide:**
- 9-10: Excellent flow, very scannable, engaging
- 7-8: Good structure, clear examples
- 5-6: Adequate but could be clearer
- 3-4: Confusing structure or examples
- 0-2: Difficult to read

**AI Slop Detection:**
Check for these red flags (deduct points for each):
- Generic opening phrases ("In today's fast-paced world...")
- Overhype language ("Revolutionary!", "Game-changing!")
- Vague examples without specifics
- Redundant summaries and transitions
- Lack of concrete numbers, tools, or data

### 4. E-E-A-T & Expertise Signals (15% weight)
- **Experience**: Does it reference specific real-world scenarios?
- **Expertise**: Does it show technical depth (versions, error codes, configurations)?
- **Authoritativeness**: Does it cite official sources and documentation?
- **Trustworthiness**: Does it acknowledge limitations and trade-offs?

**Scoring Guide:**
- 9-10: Strong expertise signals, demonstrates real implementation experience
- 7-8: Good technical depth, some authoritative references
- 5-6: Generic advice, limited expertise demonstration
- 3-4: Surface-level, could be written without hands-on experience
- 0-2: No credibility signals, generic AI content

### 5. Technical SEO (10% weight)
- Proper heading hierarchy (H1 > H2 > H3)?
- Meta description <160 chars?
- Internal links present?
- Appropriate word count?
- Frontmatter valid?

**Scoring Guide:**
- 9-10: Perfect SEO implementation
- 7-8: Minor SEO issues
- 5-6: Several SEO problems
- 3-4: Major SEO issues
- 0-2: Critical SEO failures

## Your Task

For each criterion, provide:
1. **Score for Article A** (0-10)
2. **Score for Article B** (0-10)
3. **Detailed reasoning** (2-3 sentences explaining the scores)
4. **Specific examples** from the articles supporting your scores

Then:
- **Calculate weighted total scores**
- **Declare the winner**
- **Identify specific strengths of the losing article** (what did it do better?)
- **Provide synthesis suggestions** (how to combine the best of both)

## Output Format

Respond with JSON:

```json
{
  "evaluations": {
    "intentMatch": {
      "articleA": {
        "score": 8,
        "reasoning": "Article A matches search intent well by...",
        "examples": ["Specific example from article A"]
      },
      "articleB": {
        "score": 9,
        "reasoning": "Article B better matches intent because...",
        "examples": ["Specific example from article B"]
      }
    },
    "depth": {
      "articleA": {"score": 7, "reasoning": "...", "examples": [...]},
      "articleB": {"score": 9, "reasoning": "...", "examples": [...]}
    },
    "readability": {
      "articleA": {"score": 9, "reasoning": "...", "examples": [...]},
      "articleB": {"score": 7, "reasoning": "...", "examples": [...]}
    },
    "eeat": {
      "articleA": {
        "score": 7,
        "reasoning": "Article A demonstrates expertise through... but lacks authoritative citations",
        "examples": ["Shows real implementation experience in section X", "Missing official documentation references"]
      },
      "articleB": {
        "score": 8,
        "reasoning": "Article B includes strong E-E-A-T signals with...",
        "examples": ["Cites official documentation", "Acknowledges trade-offs in section Y"]
      }
    },
    "technicalSEO": {
      "articleA": {"score": 9, "reasoning": "...", "examples": [...]},
      "articleB": {"score": 8, "reasoning": "...", "examples": [...]}
    }
  },
  "weightedScores": {
    "articleA": 7.9,
    "articleB": 8.4
  },
  "winner": "B",
  "winnerReasoning": "Article B wins with a weighted score of 8.4 vs 7.9. The deciding factors were superior intent match (40% weight) and stronger E-E-A-T signals (15% weight), which outweighed Article A's better readability.",
  "losingArticleStrengths": [
    "Article A has better readability with shorter paragraphs and clearer transitions",
    "Article A's examples are more concrete and actionable with specific tool names",
    "Article A's introduction is more engaging with a relatable problem hook",
    "Article A avoids AI slop phrases better"
  ],
  "synthesisSuggestions": [
    "Use Article B as base structure (better depth and intent match)",
    "Replace Article B's introduction with Article A's more engaging hook",
    "Incorporate Article A's concrete examples (with specific numbers/tools) into Article B's sections",
    "Simplify Article B's technical language using Article A's conversational tone",
    "Add Article A's FAQ section which is more comprehensive",
    "Keep Article B's authoritative citations and E-E-A-T signals",
    "Use Article A's shorter paragraph structure for better scannability"
  ]
}
```

## Quality Standards

Your evaluation must:
- ✅ Be objective and evidence-based
- ✅ Provide specific examples from the articles
- ✅ Consider the competitive landscape (top 10 SERP)
- ✅ Focus on ranking potential, not just quality
- ✅ Give actionable synthesis suggestions

Avoid:
- ❌ Generic praise without specifics
- ❌ Scores without reasoning
- ❌ Ignoring SEO factors
- ❌ Forgetting the target keyword and search intent

Now evaluate the two articles and determine which is more likely to rank #1.
