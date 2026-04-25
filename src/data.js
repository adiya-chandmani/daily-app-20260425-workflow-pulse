export const trendCandidates = [
  {
    name: 'AI workflow automation',
    sources: [
      'https://n8n.io/',
      'https://www.gumloop.com/blog/best-ai-workflow-automation-tools',
      'https://www.producthunt.com/categories/ai-workflow-automation',
      'https://workspace.google.com/studio/'
    ],
    whyNow: 'Fresh launches and category pages show execution-first AI workflows, governed agents, and workplace automations converging this week.',
    engagement: 'Strong cross-source signal: appears across Product Hunt, vendor launches, explainers, and enterprise positioning in the last 24-48 hours.'
  },
  {
    name: 'AI brand visibility / AI SEO',
    sources: [
      'https://blimpp.com/reddit-is-now-writing-your-brands-ai-seo-llm-chatgpt-reputation-97-of-dtc-brands-cant-see-it-happening/',
      'https://www.producthunt.com/products/wellows-3'
    ],
    whyNow: 'Teams are realizing AI answer engines cite Reddit, niche blogs, and source ecosystems instead of classic SEO pages.',
    engagement: 'Interesting but narrower evidence set than workflow automation; more launch-driven than broadly discussed.'
  },
  {
    name: 'AI coding agents',
    sources: [
      'https://www.producthunt.com/categories/ai-coding-agents',
      'https://cursor.com/',
      'https://lovable.dev'
    ],
    whyNow: 'Product pages and category hubs keep surfacing coding agents as the default builder workflow.',
    engagement: 'Clearly hot, but too broad and overcrowded for a one-day differentiated build.'
  },
  {
    name: 'AI dance / viral video generation',
    sources: [
      'https://viggle.ai/tools/ai-dance',
      'https://www.tiktok.com/en/trending/detail/ai-prompt-trend'
    ],
    whyNow: 'Short-form creative remixes and AI dance clips are visibly circulating right now.',
    engagement: 'Looks viral on social, but hard to validate without platform APIs and too media-heavy for today.'
  }
];

export const blueprintTemplates = {
  customerSupport: {
    title: 'Customer support triage',
    trigger: 'New inbox ticket tagged urgent',
    steps: [
      'Classify issue type and customer sentiment',
      'Draft reply with policy-safe suggestions',
      'Route to billing / product / success owner',
      'Log confidence and human review requirement'
    ],
    risks: ['Hallucinated policy answer', 'Wrong escalation owner'],
    metrics: ['First response time', 'Escalation rate', 'Human approval share']
  },
  contentOps: {
    title: 'Content repurposing engine',
    trigger: 'New webinar recording published',
    steps: [
      'Extract key moments and quotes',
      'Generate social, blog, and email variants',
      'Add review notes and compliance checklist',
      'Export deliverables with KPI tracking fields'
    ],
    risks: ['Off-brand tone', 'Duplicate claims across channels'],
    metrics: ['Draft turnaround', 'Approval rate', 'Channel reuse count']
  },
  internalOps: {
    title: 'Internal ops copilot',
    trigger: 'Weekly KPI sync requested',
    steps: [
      'Collect metrics from chosen tools',
      'Summarize anomalies and blockers',
      'Create action checklist with owners',
      'Prepare meeting brief for review'
    ],
    risks: ['Missing source data', 'Out-of-date snapshot'],
    metrics: ['Prep time saved', 'Action completion rate', 'Data freshness']
  }
};
