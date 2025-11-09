---
title: "SaaS Inbound Lead Routing & Enrichment Playbook"
description: "Complete RevOps playbook for SaaS companies to automate lead capture, enrichment, scoring, routing, and sales handoff with 24/7 uptime."
industry: "saas"
automationType: "Lead Management"
tools: ["Zapier", "Clay", "HubSpot", "Slack"]
difficulty: "intermediate"
timeToImplement: 120
publishDate: 2025-11-04
---

# SaaS Inbound Lead Routing & Enrichment Playbook

## Overview

This playbook provides a complete blueprint for automating inbound lead management for B2B SaaS companies. By the end of implementation, you'll have:

- Automated lead capture from all sources (website, webinars, content downloads)
- Real-time enrichment with company and contact data
- Intelligent lead scoring based on firmographics and intent
- Smart routing to the right sales rep based on territory, capacity, and specialization
- Automated notifications and task creation
- Complete tracking and reporting

**Time to Implement:** 15-20 hours over 2 weeks
**Technical Skill Required:** Intermediate (comfortable with APIs and webhooks)
**Monthly Cost:** $200-400 (tools + enrichment)

## Problem Statement

Most SaaS companies struggle with:
- Leads sitting unassigned for hours or days
- Round-robin routing that ignores rep capacity and specialization
- Incomplete lead data forcing reps to research before calling
- Lack of visibility into lead flow and conversion
- Inconsistent follow-up timing
- High-value leads treated the same as low-value

This playbook solves all of these.

## Architecture Overview

```
Lead Sources (Forms, Events, APIs)
  ↓
Webhook Aggregator (Zapier)
  ↓
Data Validation & Deduplication
  ↓
Lead Enrichment (Clay - Waterfall)
  ├─ Free: Website scraping
  ├─ Budget: Hunter.io
  └─ Premium: Clearbit (high-value only)
  ↓
Lead Scoring Engine
  ↓
Territory Assignment Logic
  ↓
Rep Selection (Capacity + Availability + Match)
  ↓
CRM Update (HubSpot)
  ↓
Notifications (Slack + Email)
  ↓
Follow-up Task Creation
```

## Components

### 1. Lead Capture Consolidation

**Objective:** Funnel all lead sources into a single webhook endpoint for processing.

**Lead Sources to Connect:**
- Website demo request form
- Pricing page form
- Contact sales form
- Webinar registrations (Zoom, ON24, etc.)
- Content downloads (ebooks, whitepapers)
- Free trial signups
- G2/Capterra inquiries
- Event leads (trade shows, conferences)

**Implementation:**

**Option A: Native Form Webhooks**
Most form builders support webhooks:
- Typeform: Add webhook in form settings
- Webflow: Form submission webhook
- Unbounce: Webhook integration
- WordPress: Contact Form 7 webhook plugin

**Option B: Zapier Webhook Aggregator**

Create a Zapier webhook that all sources send to:

```
1. Create Zapier Webhook
   URL: https://hooks.zapier.com/hooks/catch/XXXXX/YYYYY/

2. For Each Lead Source:
   Configure to POST to webhook with standardized format:
   {
     "email": "{{email}}",
     "first_name": "{{first_name}}",
     "last_name": "{{last_name}}",
     "company": "{{company}}",
     "job_title": "{{job_title}}",
     "phone": "{{phone}}",
     "source": "demo_request", // or webinar, content, trial, etc.
     "source_detail": "Pricing page form",
     "utm_source": "{{utm_source}}",
     "utm_campaign": "{{utm_campaign}}",
     "page_visited": "{{referrer_url}}",
     "message": "{{custom_message}}"
   }
```

### 2. Data Validation & Deduplication

**Zapier Filter - Email Validation:**

```
Conditions:
- Email contains "@"
- Email contains "."
- Email does NOT contain "@gmail.com" OR "@yahoo.com" (unless score > 50)
- Email does NOT contain "test" OR "fake" OR "example"
- First Name is NOT empty
- Last Name is NOT empty

If Failed: Send to "Invalid Leads" Slack channel for review
```

**Zapier Step - Check for Duplicates:**

```
Action: HubSpot - Search for Contact
Query: email={{trigger.email}}

If Contact Found:
  Path A: Update existing contact
    - Append new source to "Lead Sources" property
    - Update "Last Form Submission" date
    - Increment "Form Submissions Count"
    - Add note with new submission details

If Contact Not Found:
  Path B: Continue to enrichment (new lead)
```

### 3. Lead Enrichment (Clay Table)

**Setup Clay Table:**

| Column | Type | Purpose |
|--------|------|---------|
| A | Input | Email (from webhook) |
| B | Input | Company (from form) |
| C | Formula | Extract domain from email |
| D | Enrichment | Website scrape (free) |
| E | Enrichment | Hunter.io domain search ($0.04) |
| F | Enrichment | Clearbit company ($1.50 - conditional) |
| G | Formula | Aggregate & merge data |
| H | Output | Final enriched data |

**Column D - Website Scraping (Free):**
```javascript
// Clay HTTP Request
const domain = {{Column C}};

fetch(`https://${domain}`)
  .then(html => {
    const companyName = extractMetaTag(html, 'og:site_name');
    const description = extractMetaTag(html, 'description');
    const employeeHint = html.match(/(\d+)\+?\s*employees/i)?.[1];

    return {
      company_name: companyName,
      description: description,
      employee_hint: employeeHint ? parseInt(employeeHint) : null,
      cost: 0
    };
  });
```

**Column E - Hunter.io (Budget API):**
```javascript
// Clay Hunter.io Integration
// Only run if website scrape didn't provide employee count

if (!{{Column D.employee_hint}}) {
  return HUNTER_DOMAIN_SEARCH({
    domain: {{Column C}},
    fields: ['organization', 'pattern', 'country']
  });
} else {
  return {skipped: true};
}
```

**Column F - Clearbit (Premium - Conditional):**
```javascript
// Only enrich with Clearbit if:
// 1. Lead source is high-intent (demo, pricing)
// 2. Previous sources incomplete

const highIntentSources = ['demo_request', 'pricing_inquiry', 'contact_sales'];
const isHighIntent = highIntentSources.includes({{source}});

const dataComplete = {{Column D.company_name}} &&
                    {{Column D.employee_hint}} &&
                    {{Column E.organization}};

if (isHighIntent && !dataComplete) {
  return CLEARBIT_COMPANY({domain: {{Column C}}});
} else {
  return {skipped: true, reason: dataComplete ? 'sufficient_data' : 'low_value_lead'};
}
```

**Column G - Data Aggregation:**
```javascript
// Merge all sources intelligently
const companyName =
  {{Column F.name}} ||          // Clearbit (most reliable)
  {{Column E.organization}} ||   // Hunter.io
  {{Column D.company_name}} ||   // Website scrape
  {{Column B}} ||                // Form input
  {{Column C}};                  // Domain as fallback

const employeeCount =
  {{Column F.metrics.employees}} ||
  {{Column D.employee_hint}} ||
  null;

const industry =
  {{Column F.category.industry}} ||
  null;

const technologies = [
  ...({{Column F.tech}} || []),
  ...({{Column D.technologies}} || [])
].filter((v, i, a) => a.indexOf(v) === i); // dedupe

return {
  company_name: companyName,
  employee_count: employeeCount,
  industry: industry,
  technologies: technologies.join(', '),
  enrichment_cost: ({{Column D.cost}} || 0) +
                  ({{Column E.cost}} || 0) +
                  ({{Column F.cost}} || 0)
};
```

### 4. Lead Scoring

**Zapier Code Step - Calculate Lead Score:**

```javascript
// Input data from Clay enrichment
const lead = inputData;

let score = 0;

// 1. Company Size (0-30 points)
const employees = lead.employee_count || 0;
if (employees > 1000) score += 30;
else if (employees > 500) score += 25;
else if (employees > 100) score += 20;
else if (employees > 50) score += 15;
else if (employees > 10) score += 10;

// 2. Source Quality (0-30 points)
const sourceScores = {
  'demo_request': 30,
  'contact_sales': 30,
  'pricing_inquiry': 25,
  'free_trial': 20,
  'webinar': 15,
  'content_download': 10,
  'newsletter': 5
};
score += sourceScores[lead.source] || 0;

// 3. Industry Fit (0-20 points)
const targetIndustries = [
  'Software', 'Technology', 'Computer Software',
  'SaaS', 'Internet', 'E-commerce'
];
if (targetIndustries.some(ind => lead.industry?.includes(ind))) {
  score += 20;
}

// 4. Job Title (0-20 points)
const title = (lead.job_title || '').toLowerCase();
const seniorityKeywords = ['vp', 'director', 'head of', 'chief', 'ceo', 'cto', 'cmo'];
const roleKeywords = ['revenue', 'sales', 'marketing', 'operations', 'revops'];

if (seniorityKeywords.some(kw => title.includes(kw))) score += 15;
if (roleKeywords.some(kw => title.includes(kw))) score += 5;

// 5. Technologies Used (0-10 points)
const techs = (lead.technologies || '').toLowerCase();
if (techs.includes('salesforce') || techs.includes('hubspot')) score += 10;

// Classification
let tier = 'D';
if (score >= 80) tier = 'A'; // Hot lead
else if (score >= 60) tier = 'B'; // Warm lead
else if (score >= 40) tier = 'C'; // Cold lead
else tier = 'D'; // Disqualified

return {
  lead_score: score,
  lead_tier: tier,
  priority: score >= 80 ? 'high' : score >= 60 ? 'medium' : 'low'
};
```

### 5. Territory Assignment

**Zapier Code Step - Determine Territory:**

```javascript
const lead = inputData;

let territory = null;

// 1. Check for existing account ownership
if (lead.is_existing_customer) {
  // Lookup account owner in HubSpot/Salesforce
  territory = lead.account_owner_territory;
}

// 2. Enterprise override (>500 employees = enterprise team)
if (!territory && lead.employee_count > 500) {
  territory = 'enterprise';
}

// 3. Geographic territory
if (!territory) {
  const country = lead.country || extractCountryFromDomain(lead.domain);

  if (country === 'US') {
    const state = lead.state;
    const westStates = ['CA', 'OR', 'WA', 'NV', 'AZ', 'UT', 'CO'];
    const eastStates = ['NY', 'NJ', 'MA', 'PA', 'CT', 'MD', 'VA', 'FL'];

    if (westStates.includes(state)) territory = 'west_coast';
    else if (eastStates.includes(state)) territory = 'east_coast';
    else territory = 'central';
  } else if (['GB', 'DE', 'FR', 'NL', 'ES'].includes(country)) {
    territory = 'emea';
  } else if (['AU', 'NZ', 'SG', 'JP', 'IN'].includes(country)) {
    territory = 'apac';
  } else {
    territory = 'international';
  }
}

return {territory};
```

### 6. Rep Selection

**Zapier Multi-Step - Find Best Rep:**

**Step 1: Get Available Reps (Google Sheets lookup)**

```
Google Sheets: Lookup Rows
Spreadsheet: "Sales Team Capacity Tracker"
Worksheet: "Active Reps"
Search Column: Territory
Search Value: {{territory}}
Filter: Availability Status = "Available" OR "Online"
Filter: Current Leads < Max Capacity
```

**Step 2: Score Reps for Match**

```javascript
// Code by Zapier
const reps = inputData.reps; // Array from Sheets
const lead = inputData.lead;

const scoredReps = reps.map(rep => {
  let matchScore = 0;

  // Industry expertise
  if (rep.specializations_industries?.includes(lead.industry)) {
    matchScore += 20;
  }

  // Deal size experience
  const dealSize = lead.employee_count > 500 ? 'enterprise' :
                  lead.employee_count > 100 ? 'midmarket' : 'smb';
  if (rep.specializations_dealsize?.includes(dealSize)) {
    matchScore += 15;
  }

  // Capacity score (prefer less loaded reps)
  const capacityUtilization = rep.current_leads / rep.max_capacity;
  matchScore += (1 - capacityUtilization) * 20; // Up to 20 points for available capacity

  // Performance bonus
  if (rep.conversion_rate > 0.20) matchScore += 10;

  return {
    ...rep,
    match_score: matchScore
  };
});

// Sort by match score and return top rep
scoredReps.sort((a, b) => b.match_score - a.match_score);

return scoredReps[0];
```

### 7. CRM Update (HubSpot)

**Zapier Step - Create/Update Contact:**

```
Action: HubSpot - Create or Update Contact

Properties:
  Email: {{lead.email}}
  First Name: {{lead.first_name}}
  Last Name: {{lead.last_name}}
  Company: {{enriched.company_name}}
  Job Title: {{lead.job_title}}
  Phone: {{lead.phone}}
  Industry: {{enriched.industry}}
  Number of Employees: {{enriched.employee_count}}
  Technologies: {{enriched.technologies}}
  Lead Source: {{lead.source}}
  Lead Source Detail: {{lead.source_detail}}
  UTM Source: {{lead.utm_source}}
  UTM Campaign: {{lead.utm_campaign}}
  Lead Score: {{scoring.lead_score}}
  Lead Tier: {{scoring.lead_tier}}
  Priority: {{scoring.priority}}
  Territory: {{territory}}
  Owner: {{selected_rep.hubspot_owner_id}}
  Lead Status: "Assigned"
  Assignment Date: {{now}}
  Routing Reason: "Territory: {{territory}}, Match Score: {{selected_rep.match_score}}"
  Enrichment Cost: {{enriched.enrichment_cost}}
```

**Zapier Step - Create Follow-up Task:**

```
Action: HubSpot - Create Task

Properties:
  Title: "Follow up: {{lead.company}} - {{scoring.priority}} priority"
  Contact: {{hubspot_contact_id}}
  Owner: {{selected_rep.hubspot_owner_id}}
  Due Date: {{scoring.priority == 'high' ? '+4 hours' : '+24 hours'}}
  Priority: {{scoring.priority}}
  Task Type: "Call"
  Notes: |
    Lead Score: {{scoring.lead_score}}/100 (Tier {{scoring.lead_tier}})
    Company: {{enriched.company_name}} ({{enriched.employee_count}} employees)
    Industry: {{enriched.industry}}
    Source: {{lead.source}}
    Message: {{lead.message}}

    Why assigned to you: Match score {{selected_rep.match_score}}/100
    - Territory match
    - {{selected_rep.match_reasoning}}

    Action: Call within {{scoring.priority == 'high' ? '4 hours' : '24 hours'}}
```

### 8. Notifications

**Slack Notification - High-Value Leads:**

```
Path Filter: Lead Score >= 80

Action: Slack - Send Channel Message
Channel: #high-value-leads

Message:
🔥 **Hot Lead Alert** 🔥

*{{enriched.company_name}}* just requested a demo!

**Contact:** {{lead.first_name}} {{lead.last_name}}
**Title:** {{lead.job_title}}
**Company Size:** {{enriched.employee_count}} employees
**Industry:** {{enriched.industry}}
**Lead Score:** {{scoring.lead_score}}/100 (Tier {{scoring.lead_tier}})
**Source:** {{lead.source}}

**Assigned to:** @{{selected_rep.slack_handle}}

<{{hubspot_contact_url}}|View in HubSpot>
```

**Slack DM to Assigned Rep:**

```
Action: Slack - Send Direct Message
User: {{selected_rep.slack_id}}

Message:
👋 New lead assigned to you!

**{{enriched.company_name}}** - {{scoring.priority}} priority

**Contact:** {{lead.first_name}} {{lead.last_name}} ({{lead.job_title}})
**Score:** {{scoring.lead_score}}/100
**Source:** {{lead.source}}

**Why you?**
{{selected_rep.match_reasoning}}

**Next Step:** {{scoring.priority == 'high' ? 'Call within 4 hours' : 'Call within 24 hours'}}

[View in HubSpot]({{hubspot_contact_url}}) | [View Task]({{task_url}})
```

### 9. Capacity Tracking Update

**Zapier Step - Update Rep Capacity:**

```
Action: Google Sheets - Update Row
Spreadsheet: "Sales Team Capacity Tracker"
Worksheet: "Active Reps"
Search Column: Rep ID
Search Value: {{selected_rep.rep_id}}

Update:
  Current Leads: =Current_Leads + 1
  Last Assignment: {{now}}
  Total Assignments (Month): =Total_Assignments + 1
```

### 10. Fallback & Error Handling

**Zapier Path - No Available Reps:**

```
If selected_rep is empty:

  Action 1: Send to Queue
    Google Sheets - Add Row
    Spreadsheet: "Unassigned Leads Queue"
    Row Data:
      - Lead Email
      - Company Name
      - Score
      - Territory
      - Timestamp
      - Reason: "No available reps"

  Action 2: Alert Sales Management
    Slack - Send Message
    Channel: #sales-management
    Message: ⚠️ Lead routing overflow for {{territory}} territory. {{lead.company}} queued for manual assignment.

  Action 3: Assign to Team Lead (Override)
    [Find team lead for territory]
    [Assign despite capacity]
    [Flag as "Override Assignment"]
```

## Monitoring Dashboard

### Key Metrics to Track

**Daily Metrics (Google Sheets or Data Studio):**
- Total leads captured
- Leads by source
- Average lead score
- Leads by tier (A/B/C/D)
- Average enrichment cost
- Assignment time (capture → assignment)
- Enrichment success rate

**Weekly Metrics:**
- Leads per rep (distribution)
- Capacity utilization by rep
- Conversion rate by source
- ROI by source (revenue / cost)

**Monthly Metrics:**
- Lead quality trends (score over time)
- Enrichment cost optimization
- Territory performance
- Rep performance (conversion by rep)

### Create Automated Report

**Zapier Scheduled Workflow (Daily at 9 AM):**

```
Trigger: Schedule - Every Day at 9:00 AM

Actions:
1. Query Google Sheets for yesterday's metrics
2. Calculate KPIs
3. Generate summary
4. Post to Slack #revops-metrics

Message Template:
📊 **Daily Lead Routing Report** - {{yesterday's date}}

**Volume:**
- Total Leads: {{total_leads}}
- High Priority (A): {{tier_a_count}}
- Medium Priority (B): {{tier_b_count}}
- Low Priority (C/D): {{tier_cd_count}}

**Sources:**
- Demo Requests: {{demo_count}}
- Pricing Inquiries: {{pricing_count}}
- Free Trials: {{trial_count}}
- Other: {{other_count}}

**Efficiency:**
- Avg Assignment Time: {{avg_assignment_time}} minutes
- Enrichment Success Rate: {{enrichment_success}}%
- Avg Enrichment Cost: ${{avg_cost}}

**Capacity:**
- Most Loaded Rep: {{max_loaded_rep}} ({{max_capacity_util}}% utilized)
- Least Loaded Rep: {{min_loaded_rep}} ({{min_capacity_util}}% utilized)
- Queue Backlog: {{queue_count}} leads

[View Full Dashboard]({{dashboard_url}})
```

## Testing Checklist

Before going live, test:

- [ ] All lead sources POST to webhook correctly
- [ ] Email validation catches invalid emails
- [ ] Duplicate detection works (existing contact updated, not duplicated)
- [ ] Enrichment waterfall logic works (tries free → budget → premium)
- [ ] Lead scoring produces expected scores for test cases
- [ ] Territory assignment logic handles all regions
- [ ] Rep selection chooses best match (not just first available)
- [ ] CRM update populates all fields correctly
- [ ] Tasks created with correct due dates
- [ ] Slack notifications sent to right channels/people
- [ ] Capacity tracker updates correctly
- [ ] Fallback logic triggers when no reps available
- [ ] Error handling catches and logs failures

**Test Lead Data:**
```json
{
  "email": "test.lead@acmecorp.com",
  "first_name": "Test",
  "last_name": "Lead",
  "company": "Acme Corp",
  "job_title": "VP of Sales",
  "source": "demo_request",
  "message": "Want to see how this works for 500-person sales team"
}
```

## Optimization Opportunities

**After 30 days of operation:**

1. **Review Enrichment Costs:**
   - Which sources provide best data coverage?
   - Can you reduce Clearbit usage without sacrificing quality?
   - Are there data points you're paying for but not using?

2. **Analyze Lead Scoring Accuracy:**
   - Compare lead scores to actual conversion rates
   - Adjust scoring weights based on what predicts deals
   - Add new signals (technologies, intent data)

3. **Balance Rep Capacity:**
   - Are some reps consistently overloaded while others underutilized?
   - Adjust max capacity limits based on conversion performance
   - Consider specialization vs. capacity trade-offs

4. **Source Quality Analysis:**
   - Which lead sources convert best?
   - Should some sources get higher priority routing?
   - Are there sources generating junk leads to exclude?

## Common Issues & Solutions

**Issue:** Leads not routing during off-hours
**Solution:** Add time-of-day logic to queue leads outside business hours, assign at 9 AM next day

**Issue:** Enrichment costs too high
**Solution:** Increase use of free website scraping, only use Clearbit for high-score leads

**Issue:** Reps complaining about lead quality
**Solution:** Review scoring model, add feedback loop where reps rate lead quality

**Issue:** Some territories get way more leads than others
**Solution:** Consider overflow routing (if West Coast at capacity, route to Central)

**Issue:** Duplicate leads from multiple sources
**Solution:** Enhance deduplication logic to check multiple fields (email, company + name)

## ROI Calculation

**Time Savings:**
- Before: 15 min research per lead × 100 leads/month = 25 hours
- After: Automated enrichment = 0 hours
- **Saved: 25 hours/month × $50/hour = $1,250/month**

**Response Time Improvement:**
- Before: Average 4-hour response time
- After: Average 5-minute response time
- **Estimated conversion lift: 15-20%**

**Cost Efficiency:**
- Enrichment: $300/month
- Tools (Zapier + Clay): $100/month
- **Total Cost: $400/month**

**Net ROI:** $1,250 time savings - $400 cost = **$850/month** = **$10,200/year**

Plus: Faster response = more deals closed (hard to quantify but often the biggest win)

## Conclusion

This playbook provides a production-ready lead routing system for SaaS companies. Start with the basic flow (capture → enrich → score → route → notify), then layer in sophistication (capacity balancing, match scoring, fallback logic) as you iterate.

The key is shipping v1 quickly (week 1), then improving based on real data (weeks 2-4). Don't over-optimize before you have usage data—let actual lead flow inform your refinements.
