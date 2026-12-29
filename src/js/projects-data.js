const platform = 'https://profitlens-valuetrack.vercel.app/';
const stack = ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel'];
const slides = (rows) =>
  rows.map(([id, caption]) => ({
    src: typeof id === 'number' ? './projects/app' + id + '.webp' : './projects/' + id,
    alt: caption,
    caption,
  }));
const tech = (names) => names.map((name, i) => ({ name, primary: i < 2 }));
const scenario = [
  14,
  'Scenario Planning � compare hypothetical fees, delivery costs and customer benefits',
];
export const PROJECTS = [
  {
    id: 'categorylens',
    title: 'CategoryLens',
    category: 'Food Category Commercial Intelligence',
    liveUrl: 'https://categorylens-standalone.vercel.app/#categorylens/business-case',
    githubUrl:
      'https://github.com/shlokmaheshwari01-sketch/categorylens-standalone/tree/design/categorylens-dimensional-dashboard',
    oneLiner: 'See which food categories make money and where profit may be slipping.',
    narrative:
      'CategoryLens is a practice dashboard for a made-up food delivery business. It shows how sales, discounts and costs affect profit across food categories and products.',
    techStack: tech(['HTML', 'CSS', 'JavaScript', 'Vercel']),
    screenshots: slides([
      ['categorylens-overview.jpg', 'CategoryLens � simulated commercial overview and category imagery'],
      ['categorylens-business-case.jpg', 'CategoryLens � three-minute case diagnosing growth and margin'],
      ['categorylens-pricing.jpg', 'CategoryLens � product pricing sensitivity workspace'],
    ]),
    innovations: [
      {
        metric: 'WHAT',
        title: 'See how the business is doing',
        desc: 'Check sales and profit together. The sample case shows sales rising while profit margin falls.',
      },
      {
        metric: 'HOW',
        title: 'Follow the case in three steps',
        desc: 'Open the Business Case, review the numbers, compare products, then adjust the sliders to try a price or discount change. You can download the report.',
      },
      {
        metric: 'WHY',
        title: 'Make the next decision clearer',
        desc: 'It helps a category manager see where to investigate instead of looking at sales alone. The figures are made up, so results are examples, not forecasts.',
      },
    ],
    approach:
      'The case walks through three steps: check the overall numbers, compare categories and products, then test a decision. Its downloadable report uses the same figures and assumptions.',
    limit:
      'All company data is fictional. The app cannot tell whether a real promotion caused a change, and it does not predict future demand. You enter the volume assumption yourself.',
    future: 'Connect verified transaction, inventory and campaign data, then test promotion and assortment decisions against controlled outcomes.',
  },
  {
    id: 'profitlens',
    title: 'ProfitLens',
    category: 'Client Profitability Intelligence',
    liveUrl: platform + '#profitlens',
    oneLiner: 'Which accounts cover the cost of delivery?',
    narrative:
      'A large invoice can hide a thin margin. ProfitLens helps account managers check which clients cover delivery costs and which ones need a pricing or scope review.',
    techStack: tech(stack),
    screenshots: slides([
      [10, 'ProfitLens � contribution margins across fictional accounts'],
      [11, 'Client portfolio � compare revenue, margin and customer condition'],
      scenario,
    ]),
    innovations: [
      {
        metric: 'Margins',
        title: 'Account review',
        desc: 'Filter the simulated portfolio by contribution margin. Compare each account's revenue range with the share left after delivery costs.',
      },
      {
        metric: 'Scenarios',
        title: 'Fee and cost changes',
        desc: 'In Scenario Planning, change a fee or a delivery cost to see how it affects the contribution profit and margin.',
      },
      {
        metric: 'Decisions',
        title: 'Scope and pricing',
        desc: 'Pair the margin with ValueTrack's customer condition to decide whether to revisit scope, investigate costs or protect a relationship.',
      },
    ],
    approach:
      'ProfitLens and ValueTrack share one platform. I used AI-assisted development to connect an account list, margin filters and a scenario calculator.',
    limit:
      'The demo shows a monthly snapshot of fictional accounts. Margin bands cannot establish an exact portfolio margin.',
    future: 'Compare monthly trends and flag accounts whose delivery costs are rising faster than fees.',
  },
  {
    id: 'valuetrack',
    title: 'ValueTrack',
    category: 'Client ROI & Growth Intelligence',
    liveUrl: platform + '#valuetrack',
    oneLiner: 'What does the client get back for what they spend?',
    narrative:
      'A profitable contract can still disappoint the customer. ValueTrack gives customer success teams a way to review outcomes and evidence before discussing renewal or expansion.',
    techStack: tech(stack),
    screenshots: slides([
      [12, 'ValueTrack � customer health and evidence for simulated accounts'],
      [13, 'Growth Intelligence � review growth and recovery opportunities'],
      scenario,
    ]),
    innovations: [
      {
        metric: 'Health',
        title: 'Customer outcomes',
        desc: 'Review customer condition alongside ROI indicators. Missing evidence stays visible, so teams know which results to verify.',
      },
      {
        metric: 'Growth',
        title: 'Account priorities',
        desc: 'Compare customer outcomes with profitability in Growth Intelligence. Decide which accounts warrant a growth conversation and which need service recovery.',
      },
      {
        metric: 'ROI',
        title: 'Scenario planning',
        desc: 'Change expected benefits, fees or costs. Compare the return to the client with the effect on delivery margins.',
      },
    ],
    approach:
      'I used AI-assisted development to build this view on the same platform as ProfitLens. Both views follow the same sample accounts through a review.',
    limit:
      'The accounts are fictional. The rules suggest questions for review and cannot predict churn or establish realized ROI.',
    future: 'Add a history of customer goals, supporting evidence and renewal decisions.',
  },
  {
    id: 'leadloop',
    title: 'LeadLoop',
    category: 'Lead & Client Pipeline Management',
    liveUrl: 'https://leadloop-tracker-samm-d968.vercel.app/',
    oneLiner: 'Which conversation needs a follow-up today?',
    narrative:
      'When contact details and reminders live in different sheets, a reply can slip through. LeadLoop gives founders and small teams one place to check the next action for each conversation.',
    techStack: tech(['JavaScript', 'Browser storage', 'CSV', 'Vercel']),
    screenshots: slides([
      [21, 'Lead Pipeline � fictional contacts, stages and due dates'],
      [20, 'Dashboard � next action and sample campaigns'],
      [22, 'Follow-ups � reminders for sample leads'],
      [23, 'Setup and import � spreadsheet and CSV options'],
      [24, 'Message templates � preview personalized outreach'],
    ]),
    innovations: [
      {
        metric: 'Pipeline',
        title: 'Contact tracking',
        desc: 'Filter by campaign, stage or priority to see contact details, engagement and next steps together.',
      },
      {
        metric: 'Reminders',
        title: 'Follow-up queue',
        desc: 'Review upcoming and overdue reminders. Preview a message and update the conversation stage after a reply.',
      },
      {
        metric: 'CSV',
        title: 'Spreadsheet import',
        desc: 'Paste spreadsheet rows or upload CSV. Export a copy to move the pipeline between devices.',
      },
    ],
    approach:
      'I used AI-assisted development to connect the pipeline, reminder queue and message templates. Visitor entries stay in the current browser.',
    limit:
      'The public examples are fictional. Clearing site storage can erase local entries. The tracker does not synchronize a team inbox.',
    future: 'Add shared assignments and a change history for teams that need to coordinate handoffs.',
  },
];

