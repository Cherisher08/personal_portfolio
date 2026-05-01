export const projects = [
  {
    id: 'ebook-seller',
    name: 'Paediatric Ebook Platform',
    tagline: 'Automated digital product delivery system',
    status: 'Live',
    problem: 'Client was manually processing orders and delivering 50+ digital products, consuming 10–15 hours/week of operational effort.',
    architecture: 'React SPA frontend → Python (FastAPI) backend → MongoDB for state. Razorpay for payments, WhatsApp API for instant delivery.',
    challenges: [
      'Synchronizing payment webhooks with automated delivery to ensure <1 minute fulfillment',
      'Building a robust system for a non-technical end-user while minimizing ongoing maintenance',
    ],
    tradeoffs: [
      { choice: 'WhatsApp Delivery over standard Email', reason: 'Highest open rate and immediate access for the target demographic (parents), saving ~90% manual follow-up effort.' },
      { choice: 'Custom FastAPI backend over SaaS tools like Shopify', reason: 'Needed granular control over digital asset distribution logic without imposing high recurring platform fees on the client.' },
    ],
    decisions: 'Prioritized end-to-end automation. Every successful Razorpay transaction immediately triggers a webhook that dispatches the WhatsApp payload directly to the buyer.',
    impact: ['Enabled sale to 100+ monthly users', 'Saved 10–15 hours/week of manual effort', 'Achieved 95%+ payment success rate and 99%+ uptime'],
    stack: ['React', 'FastAPI', 'Python', 'MongoDB', 'Razorpay'],
    github: '#',
    demo: 'https://dentonutrition.fit/',
    color: '#34d399',
  },
  {
    id: 'equipment-rental',
    name: 'Equipment Rental IMS',
    tagline: 'End-to-end inventory and billing management system',
    status: 'Live',
    problem: 'The client relied on traditional paper billing. They needed a unified software platform to handle B2B/B2C orders, track inventory across branches, and view daily sales summaries.',
    architecture: 'React SPA frontend → Python backend → MongoDB. Multi-tenant data model to partition branches, with a WhatsApp API integration for automated invoice delivery.',
    challenges: [
      'Transitioning a business from paper to digital required extremely intuitive UX to avoid data-entry errors.',
      'Tracking equipment lifecycle states (available, rented, maintenance) across distinct physical branches.',
    ],
    tradeoffs: [
      { choice: 'WhatsApp for invoices over Email', reason: 'Matches how contractors and B2B clients communicate in the field — instant, reliable delivery with high visibility.' },
      { choice: 'NoSQL (MongoDB) over relational DB', reason: 'Flexible document schema allowed for mixed order types (rentals vs direct sales) and variable equipment metadata.' },
    ],
    decisions: 'Built dedicated operational dashboards summarizing daily sales and rentals separately, giving stakeholders a rapid top-down view without needing to generate manual reports.',
    impact: ['Eliminated paper billing entirely', 'Centralized data management for all branches', 'Automated end-customer invoice delivery'],
    stack: ['React', 'Python', 'MongoDB'],
    github: '#',
    demo: 'https://ims-ui-zeta.vercel.app/',
    color: '#22d3ee',
  },
];

