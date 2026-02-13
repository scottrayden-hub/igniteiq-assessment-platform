// ═══════════════════════════════════════════
// IgniteIQ AI Readiness Assessment Questions
// Organized by the three pillars
// ═══════════════════════════════════════════

export interface QuestionOption {
  label: string;
  value: number; // 1-5 score
}

export interface Question {
  id: string;
  text: string;
  options: QuestionOption[];
}

export interface Pillar {
  id: "people" | "data" | "ai";
  name: string;
  subtitle: string;
  icon: string;
  description: string;
  questions: Question[];
}

export const PILLARS: Pillar[] = [
  {
    id: "people",
    name: "People & Culture",
    subtitle: "The Human Foundation",
    icon: "👥",
    description:
      "Technology alone doesn't transform. People do. This section evaluates your team's readiness to adopt and thrive with AI.",
    questions: [
      {
        id: "p1",
        text: "How would you describe your leadership team's understanding of AI and its potential for your business?",
        options: [
          { label: "We haven't really explored AI yet", value: 1 },
          { label: "We've discussed it but haven't taken action", value: 2 },
          { label: "We've started experimenting with some AI tools", value: 3 },
          { label: "We have a clear understanding and have begun implementing", value: 4 },
          { label: "AI is a core part of our strategic vision", value: 5 },
        ],
      },
      {
        id: "p2",
        text: "Does your company have a dedicated person or team responsible for technology and data initiatives?",
        options: [
          { label: "No — the owner handles everything", value: 1 },
          { label: "We have someone part-time or it's an informal role", value: 2 },
          { label: "We have a dedicated operations or technology manager", value: 3 },
          { label: "We have a small team focused on technology and process improvement", value: 4 },
          { label: "We have a structured team with clear ownership of data and technology", value: 5 },
        ],
      },
      {
        id: "p3",
        text: "How does your team typically respond to new technology or process changes?",
        options: [
          { label: "Significant resistance — people prefer the old way", value: 1 },
          { label: "Some pushback but they eventually adapt", value: 2 },
          { label: "Generally open if they see the value", value: 3 },
          { label: "Our team actively embraces new tools and processes", value: 4 },
          { label: "We have a culture of continuous improvement and innovation", value: 5 },
        ],
      },
      {
        id: "p4",
        text: "How well does your organization communicate its technology vision to employees?",
        options: [
          { label: "We don't really communicate a technology vision", value: 1 },
          { label: "Occasionally mentioned but no formal communication", value: 2 },
          { label: "Leadership shares updates periodically", value: 3 },
          { label: "We have regular communication about technology direction", value: 4 },
          { label: "Technology vision is embedded in our company culture and meetings", value: 5 },
        ],
      },
      {
        id: "p5",
        text: "How much time does your team spend on manual, repetitive tasks each week (data entry, reporting, scheduling follow-ups)?",
        options: [
          { label: "20+ hours per week across the team", value: 1 },
          { label: "15–20 hours per week", value: 2 },
          { label: "10–15 hours per week", value: 3 },
          { label: "5–10 hours per week", value: 4 },
          { label: "Under 5 hours — most repetitive work is automated", value: 5 },
        ],
      },
    ],
  },
  {
    id: "data",
    name: "Data & Systems",
    subtitle: "The Infrastructure",
    icon: "🔧",
    description:
      "Your data and systems become the backbone of intelligence. This section evaluates the state of your data foundation.",
    questions: [
      {
        id: "d1",
        text: "How many software systems does your business rely on daily (CRM, accounting, marketing, scheduling, etc.)?",
        options: [
          { label: "1–3 systems", value: 3 },
          { label: "4–6 systems", value: 4 },
          { label: "7–10 systems", value: 3 },
          { label: "11–15 systems", value: 2 },
          { label: "15+ systems — we have tools everywhere", value: 1 },
        ],
      },
      {
        id: "d2",
        text: "How well do your current systems talk to each other?",
        options: [
          { label: "They don't — everything is siloed", value: 1 },
          { label: "A few are connected through basic integrations", value: 2 },
          { label: "Most key systems are integrated but gaps remain", value: 3 },
          { label: "Our systems are well-connected with automated data flows", value: 4 },
          { label: "Fully integrated — single source of truth across all systems", value: 5 },
        ],
      },
      {
        id: "d3",
        text: "How confident are you in the accuracy and completeness of your business data?",
        options: [
          { label: "Not confident — data is messy and unreliable", value: 1 },
          { label: "Some data is good, but there are significant gaps and duplicates", value: 2 },
          { label: "Reasonably confident in most data, but cleanup is needed", value: 3 },
          { label: "Our data is mostly clean and well-maintained", value: 4 },
          { label: "Highly confident — we have data governance processes in place", value: 5 },
        ],
      },
      {
        id: "d4",
        text: "Do you have a centralized data warehouse or reporting layer that pulls from all your systems?",
        options: [
          { label: "No — we pull reports from individual tools", value: 1 },
          { label: "We use spreadsheets to manually consolidate data", value: 2 },
          { label: "We have some centralized reporting but it's incomplete", value: 3 },
          { label: "We have a data warehouse or BI tool connected to most systems", value: 4 },
          { label: "Yes — fully centralized with real-time dashboards", value: 5 },
        ],
      },
      {
        id: "d5",
        text: "How do you currently handle reporting and business intelligence?",
        options: [
          { label: "Manual spreadsheets and gut feel", value: 1 },
          { label: "Basic reports from individual tools (ServiceTitan reports, QuickBooks reports)", value: 2 },
          { label: "Some custom dashboards but they require manual updating", value: 3 },
          { label: "Automated dashboards that update regularly", value: 4 },
          { label: "Real-time BI with predictive analytics and automated alerts", value: 5 },
        ],
      },
      {
        id: "d6",
        text: "What is the primary CRM or field service management platform you use?",
        options: [
          { label: "ServiceTitan", value: 4 },
          { label: "Housecall Pro", value: 3 },
          { label: "Jobber, FieldEdge, or similar", value: 3 },
          { label: "A custom or legacy system", value: 2 },
          { label: "We don't use a CRM / FSM platform", value: 1 },
        ],
      },
      {
        id: "d7",
        text: "How is your customer data managed across systems?",
        options: [
          { label: "Customer data is scattered with lots of duplicates", value: 1 },
          { label: "We have a primary customer list but it's not fully clean", value: 2 },
          { label: "Reasonably organized with some deduplication efforts", value: 3 },
          { label: "Well-managed with regular cleanup processes", value: 4 },
          { label: "Single customer view across all systems with governance", value: 5 },
        ],
      },
    ],
  },
  {
    id: "ai",
    name: "AI Intelligence",
    subtitle: "The Engine",
    icon: "⚡",
    description:
      "Deploy intelligence that anticipates, automates, and acts. This section evaluates your readiness for AI-powered operations.",
    questions: [
      {
        id: "a1",
        text: "Have you implemented any AI or machine learning tools in your business?",
        options: [
          { label: "No — we haven't explored AI tools yet", value: 1 },
          { label: "We've tried generic AI tools (ChatGPT, etc.) for basic tasks", value: 2 },
          { label: "We use some AI features built into our existing software", value: 3 },
          { label: "We've implemented dedicated AI tools for specific use cases", value: 4 },
          { label: "AI is integrated across multiple business functions", value: 5 },
        ],
      },
      {
        id: "a2",
        text: "Which of these AI use cases would have the biggest impact on your business right now?",
        options: [
          { label: "Demand forecasting and capacity planning", value: 3 },
          { label: "Automated customer follow-ups and communication", value: 3 },
          { label: "Intelligent scheduling and dispatch optimization", value: 3 },
          { label: "Financial reporting and P&L automation", value: 3 },
          { label: "All of the above — we need help across the board", value: 2 },
        ],
      },
      {
        id: "a3",
        text: "How do you currently make decisions about pricing, scheduling, and resource allocation?",
        options: [
          { label: "Mostly gut feel and experience", value: 1 },
          { label: "Basic data review combined with intuition", value: 2 },
          { label: "Regular data analysis informs our decisions", value: 3 },
          { label: "Data-driven with established KPIs and benchmarks", value: 4 },
          { label: "Automated recommendations with predictive modeling", value: 5 },
        ],
      },
      {
        id: "a4",
        text: "How would you rate your company's ability to act on data insights quickly?",
        options: [
          { label: "Very slow — insights are usually stale by the time we act", value: 1 },
          { label: "We act on some insights but there's significant delay", value: 2 },
          { label: "Moderate — we review data weekly and adjust accordingly", value: 3 },
          { label: "Fast — we have processes to act on insights within days", value: 4 },
          { label: "Real-time — automated actions triggered by data signals", value: 5 },
        ],
      },
      {
        id: "a5",
        text: "What is your annual revenue?",
        options: [
          { label: "Under $2M", value: 1 },
          { label: "$2M – $5M", value: 2 },
          { label: "$5M – $10M", value: 3 },
          { label: "$10M – $20M", value: 4 },
          { label: "$20M+", value: 5 },
        ],
      },
      {
        id: "a6",
        text: "What level of investment are you prepared to make in AI transformation over the next 12 months?",
        options: [
          { label: "We're just exploring — no budget allocated yet", value: 1 },
          { label: "Under $25,000", value: 2 },
          { label: "$25,000 – $75,000", value: 3 },
          { label: "$75,000 – $150,000", value: 4 },
          { label: "$150,000+ — we're committed to transforming our operations", value: 5 },
        ],
      },
    ],
  },
];

// Helper: get total question count
export const TOTAL_QUESTIONS = PILLARS.reduce(
  (sum, p) => sum + p.questions.length,
  0
);

// Helper: get question by ID
export function getQuestionById(id: string): Question | undefined {
  for (const pillar of PILLARS) {
    const q = pillar.questions.find((q) => q.id === id);
    if (q) return q;
  }
  return undefined;
}

// Helper: get pillar for a question ID
export function getPillarForQuestion(questionId: string): Pillar | undefined {
  return PILLARS.find((p) => p.questions.some((q) => q.id === questionId));
}
