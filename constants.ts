import { DomainSampleData } from './types';

export const GEMINI_MODEL = 'gemini-3-pro-preview';
export const API_KEY_BILLING_DOCS_URL = 'ai.google.dev/gemini-api/docs/billing';

export const DOMAIN_SAMPLES: Record<string, DomainSampleData> = {
  "Default Empty": {
    competitorData: '',
    userFeedback: '',
    analyticsData: '',
    pastPrds: '',
    customPrompt: `Using the following competitor feature data, user feedback transcripts, and analytics dashboards, generate a prioritized PRD with business impact scores, user stories, acceptance criteria, and potential KPIs for each feature. Highlight risks and dependencies automatically.`,
  },
  "E-commerce - Personalized Recommendations": {
    competitorData: `
Competitor A: Uses collaborative filtering for "Customers also bought" leading to 10% uplift in conversions for relevant products.
Competitor B: Employs AI for real-time browsing history analysis, showing "Trending for you" sections in 20 product categories, driving impulse buys.
Competitor C: Offers personalized email recommendations based on wishlists and abandoned carts, recovering 5% of potential lost sales.
    `,
    userFeedback: `
User 1 (Survey): "I often see irrelevant products on the homepage. Wish it knew what I actually liked." (High sentiment for personalized discovery)
User 2 (App Review): "It's hard to discover new products that fit my style. Just shows me what I already saw or very generic bestsellers." (Frustration with lack of tailored options)
User 3 (Interview): "Would be great if the site felt more tailored to my tastes, like Netflix does for movies. I trust tailored suggestions." (Desire for personalized experience)
User 4 (Support Ticket): "I added items to my cart, but didn't buy. Got no reminder later." (Opportunity for cart recovery)
    `,
    analyticsData: `
- Average conversion rate: 2.5% (below industry average of 3.5%).
- Bounce rate on product pages without any recommendations: 40%.
- Average order value (AOV): $75.
- Users actively click on 'related items' section: 8% of sessions.
- Cart abandonment rate: 70%.
    `,
    pastPrds: `
Previous PRD - Basic Search Functionality:
- Goal: Enable users to find products via keywords.
- KPIs: Search query success rate, product views from search.
- Outcome: Achieved goal, but discoverability issues persist for new/unpopular items and users needing inspiration.

Previous PRD - Category Browsing Improvement:
- Goal: Enhance navigation through product categories.
- KPIs: Category page views, filter usage.
- Outcome: Improved structured browsing, but doesn't address individual user preferences.
    `,
    customPrompt: `Generate a PRD for a new "Personalized Recommendation Engine" for an e-commerce platform. Include features like real-time product suggestions, 'For You' sections on the homepage, and personalized email retargeting for abandoned carts/wishlists. Prioritize features based on business impact, considering user desire for relevance and competitor success.`,
  },
  "SaaS - Project Management AI Assistant": {
    competitorData: `
Competitor X: Recently launched "Smart Scheduling" to auto-assign tasks based on team availability, skill sets, and project deadlines, reducing scheduling conflicts by 60%.
Competitor Y: Offers "AI-powered risk detection" for project milestones, with 70% accuracy in predicting delays one week in advance.
Competitor Z: Has an "Automated Progress Reporting" feature that compiles daily summaries for managers, showing tasks completed, remaining, and potential bottlenecks, saving 1 hour per manager per day.
    `,
    userFeedback: `
User 1 (Interview - Project Manager): "I spend too much time manually updating project statuses and trying to figure out who's free for what task. It's tedious and error-prone." (High frustration with manual coordination)
User 2 (Survey - Team Lead): "It's hard to foresee blockers before they become critical. Wish the tool could warn me about potential delays before they impact the whole project." (Strong desire for proactive problem-solving)
User 3 (Support Ticket - Manager): "Generating weekly reports for stakeholders is a huge time sink. I need something quicker and more automated that shows key highlights." (Need for efficient reporting)
User 4 (Focus Group - Developer): "Sometimes I get assigned tasks I'm not the best fit for, or when I'm already swamped." (Inefficient task allocation)
    `,
    analyticsData: `
- Average time spent on manual status updates: 2 hours/week per PM.
- Percentage of projects experiencing delays due to unforeseen issues: 15%.
- User engagement with existing reporting features: Low (30% weekly active users).
- Feature adoption for manual task assignment: 90%.
- Time spent on conflict resolution due to scheduling: ~10% of PM's time.
    `,
    pastPrds: `
Previous PRD - Task Management Core:
- Goal: Allow users to create, assign, and track individual tasks.
- KPIs: Task completion rate, task creation rate.
- Outcome: Improved individual task tracking, but team coordination and project-level insights remain manual and time-consuming.

Previous PRD - Basic Reporting Module:
- Goal: Provide basic visualization of task statuses (e.g., pie charts of 'To Do', 'In Progress', 'Done').
- KPIs: Report generation frequency.
- Outcome: Useful for basic oversight, but lacks deeper analysis or predictive capabilities needed by managers.
    `,
    customPrompt: `Generate a PRD for an "AI Project Management Assistant" for a SaaS platform. Focus on automating scheduling, proactive risk identification, and smart reporting. Prioritize features by potential time savings for project managers, impact on project success rates, and overall team efficiency.`,
  },
  "Healthcare App - Telemedicine Integration": {
    competitorData: `
Competitor M: Offers secure video consultations with primary care and specialists, leading to 85% patient satisfaction and 20% reduction in in-person visits for routine check-ups.
Competitor N: Has an integrated secure messaging platform for patient-doctor follow-ups, reducing call center volumes by 30% and improving response times.
Competitor O: Provides an AI-driven symptom checker and pre-consultation questionnaire before booking, streamlining triage and ensuring patients are directed to the right care provider, reducing misdirected appointments by 15%.
    `,
    userFeedback: `
Patient A (Survey): "It's a hassle to book appointments, especially for specialists. Long wait times and administrative burden." (High frustration with access to care)
Patient B (App Review): "Would love to talk to my doctor without going to the clinic for every small thing. A quick video call would save so much time." (Desire for convenience and remote access)
Doctor C (Interview): "Too many administrative tasks, especially follow-up calls and answering simple patient questions. Secure messaging would be a game-changer for efficiency." (Need for reduced administrative load)
Patient D (Focus Group): "Sometimes I'm not sure if my symptoms warrant an in-person visit or if I can just talk to someone quickly." (Need for guidance/triage)
    `,
    analyticsData: `
- Average appointment booking time (manual): 15 minutes.
- No-show rate for physical appointments: 10%.
- Call center volume for patient inquiries and follow-ups: High (500 calls/day).
- Percentage of ER visits for non-emergencies (treatable by virtual care): 20%.
- Average time doctors spend on patient calls/messages daily: 1.5 hours.
    `,
    pastPrds: `
Previous PRD - Patient Portal:
- Goal: Allow patients to view medical records, lab results, and basic appointment management.
- KPIs: Portal login frequency, record access rate.
- Outcome: Increased patient access to information, but direct communication and care delivery models remain traditional.

Previous PRD - Online Appointment Request:
- Goal: Enable patients to request appointments online.
- KPIs: Online request submissions.
- Outcome: Improved initial booking process, but still requires manual confirmation and doesn't offer real-time consultation.
    `,
    customPrompt: `Generate a PRD for "Telemedicine Integration" within a healthcare app. Focus on features like secure video consultations, secure messaging for follow-ups, and an AI symptom checker/pre-triage system. Prioritize based on patient convenience, doctor efficiency, reduction of non-essential physical visits, and improved access to care.`,
  },
};
