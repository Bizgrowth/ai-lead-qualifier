/**
 * Calls the Anthropic Claude API via the Vite dev server proxy
 * to qualify a lead and return structured analysis.
 */
export async function qualifyLead(formData) {
  const prompt = buildPrompt(formData);

  const response = await fetch('/api/qualify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '');
    throw new Error(
      `API request failed (${response.status}): ${errorBody || response.statusText}`
    );
  }

  const data = await response.json();
  return data;
}

function buildPrompt(formData) {
  return `You are an expert AI sales qualification agent for AI Ops Expert (aiopsexpert.com), a consultancy that helps businesses automate operations using AI, Make.com, HubSpot, GoHighLevel, and other tools.

Analyze the following lead intake form submission and return a structured JSON response.

--- LEAD DATA ---
Full Name: ${formData.fullName}
Business Type: ${formData.businessType}
Primary Challenge: ${formData.primaryChallenge}
Budget Range: ${formData.budgetRange}
Timeline: ${formData.timeline}
--- END LEAD DATA ---

Return a JSON object with EXACTLY this structure (no markdown, no code fences, just raw JSON):

{
  "leadScore": {
    "rating": "Hot" | "Warm" | "Cold",
    "score": <number 1-10>,
    "reasoning": "<2-3 sentence explanation>"
  },
  "email": {
    "subject": "<compelling subject line>",
    "body": "<3-4 sentence personalized email addressed to the prospect by first name, referencing their specific challenge. Sign off as the AI Ops Expert team.>"
  },
  "crmAction": {
    "dealStage": "<recommended deal stage transition, e.g. 'New Lead → Discovery Call Scheduled'>",
    "pipeline": "<suggested pipeline, e.g. 'Inbound Leads — High Priority'>",
    "nextTask": "<specific next action with timeframe>",
    "crmRouting": "<routing recommendation based on their business type — use HubSpot for Real Estate, Legal, Marketing Agency; use GoHighLevel for E-commerce and Other>",
    "automationSuggestion": "<specific Make.com automation suggestion that would help this prospect>"
  }
}

Important rules:
- The email body should feel warm, professional, and specific to their challenge — NOT generic.
- The CRM routing should specifically mention HubSpot or GoHighLevel based on their business type.
- The automation suggestion should reference Make.com and be actionable.
- Return ONLY the JSON object, nothing else.`;
}
