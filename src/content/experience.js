export const experience = [
  {
    id: 1,
    role: 'Senior Project Engineer',
    company: 'Soliton Technologies',
    period: 'Apr 2026 – Present',
    duration: 'Current',
    problem: 'Bootstrapping new configurations took far too long, and core application performance was suffering under the weight of increased data volume.',
    constraints: ['Work within existing microservices architecture', 'Agile team of ~14 developers', 'Client collaboration needed for feature definitions'],
    decisions: [
      { decision: 'Architectural revamp of core application logic', why: 'Performance issues were compounding; addressing the core logic directly provided the most leverage.' },
      { decision: 'Automated application bootstrapping with intelligent data migration scripts', why: 'Manual setup was a bottleneck for onboarding and deployments. Automation eliminated human error and drastically cut configuration time.' },
    ],
    impact: ['Improved overall system performance by 30–40%', 'Reduced startup time by ~80%', 'Enabled platform scaling from 50 to 200+ active researchers'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'MongoDB', 'Docker'],
  },
  {
    id: 2,
    role: 'Project Engineer',
    company: 'Soliton Technologies',
    period: 'Aug 2023 – Apr 2026',
    duration: '2.5 yrs',
    problem: 'Full-stack feature delivery required coordination across multiple domains to build the R&D dashboard for a Fortune 500 client.',
    constraints: ['High reliability standards for enterprise usage', 'Strict data security requirements'],
    decisions: [
      { decision: 'Adopt full-stack ownership of end-to-end features', why: 'Specializing strictly in frontend or backend created handoff delays. Owning the feature vertically accelerated delivery.' },
      { decision: 'Prioritize scalable API design with FastAPI', why: 'Anticipated massive growth in active researchers required a backend that could handle high concurrency effortlessly.' },
    ],
    impact: ['Successfully delivered and maintained end-to-end features across frontend and backend', 'Developed and scaled the initial iteration of the dashboard web app', 'Promoted to Senior Project Engineer'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'MongoDB', 'Docker'],
  },
];
