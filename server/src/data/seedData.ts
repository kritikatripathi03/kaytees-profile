/*
 * Seed source data matching client/src/data/*.json.
 * Keeping an explicit `order` field ensures MongoDB queries always return deterministic order.
 */

export const seedProjects = [
  {
    id: 'fabery-collections',
    order: 1,
    title: 'FABERY Collections',
    screenLabel: 'fabery_collections.app',
    description:
      'Full-stack e-commerce app with product catalog, cart, wishlist and order management. RESTful API in Node.js and Express with JWT auth and five Mongoose models; orders snapshot the price at purchase time. React and Tailwind frontend. Dockerized, CI with GitHub Actions, deployed on Vercel and Render.',
    tags: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Tailwind CSS',
      'Docker',
      'GitHub Actions',
    ],
    liveUrl: 'https://faeberycollections.vercel.app/',
    repoUrl: 'https://github.com/kritikatripathi03/faebery-collections',
  },
  {
    id: 'hindi-1bit-llm',
    order: 2,
    title: '1-bit LLM for Hindi',
    screenLabel: 'hindi_1bit_llm.py',
    description:
      'A Hindi-language LLM with 1-bit weight quantization, cutting memory use by 2.5x so it can run on low-resource hardware. Perplexity of 12 (100M model) and 42 (1B model).',
    tags: ['Python', 'PyTorch', 'Hugging Face Transformers [confirm]'],
  },
  {
    id: 'planee',
    order: 3,
    title: 'Planee',
    screenLabel: 'planee.app',
    description:
      'Botanical minimal daily planner with Board (Kanban), List, and Timeline views, interactive monthly calendar, notebooks, subtasks, keyboard shortcuts, and Light/Dark/Black themes. Uses Google Sign-In and Firebase Firestore cloud sync with automatic localStorage Guest Mode fallback. CI via GitHub Actions, deployed on AWS Amplify.',
    tags: [
      'HTML/CSS',
      'JavaScript',
      'Firebase Firestore',
      'Google Auth',
      'AWS Amplify',
      'GitHub Actions',
    ],
    liveUrl: 'https://main.d3ju1mpjuhkqin.amplifyapp.com/',
    repoUrl: 'https://github.com/kritikatripathi03/planee',
  },
];

// Strictly newest-first order: Sopra Steria -> Bosch -> Amazon.
export const seedExperience = [
  {
    id: 'sopra-steria',
    order: 1,
    role: 'Software Engineer',
    company: 'Sopra Steria',
    period: 'Aug 2025 - Present',
    isCurrent: true,
    highlights: [
      'Modernizing a legacy enterprise application: migrating screens end to end into a React + TypeScript frontend with a .NET Core 10 backend, covering UI, APIs, unit tests and automation tests, validated against the legacy behavior before release.',
      'Uses AI coding agents with hands-on code analysis to speed up delivery; refined prompting to cut turnaround time and token usage and coached teammates on it.',
      "Built shared reusable components used across the team, introduced stacked PRs, and reviews new members' code.",
      'Fixed 31 defects across two releases and strengthened test coverage with new test cases and feature files.',
      'Gave a knowledge-transfer session to new joiners and a session for senior testers and the QA team on how the automated tests run.',
      'Earlier: SQL stored procedures, feature enhancements and defect fixes in a legacy airline system, presented in client demos.',
    ],
  },
  {
    id: 'bosch-gst',
    order: 2,
    role: 'Software Engineer Intern',
    company: 'Bosch Global Software Technologies',
    period: 'Jan 2025 - Apr 2025',
    location: 'Bengaluru',
    highlights: [
      'Designed and ran simulation scenarios to validate Homezone Park Assist models for automotive parking, supporting reliability of safety-critical software.',
      'Fixed multiple bugs in the Python codebase found during testing and validation.',
    ],
  },
  {
    id: 'amazon',
    order: 3,
    role: 'SDE Intern',
    company: 'Amazon',
    period: 'May 2024 - Jul 2024',
    location: 'Bengaluru',
    highlights: [
      'Onboarded a new marketplace into internal competitor-pricing systems, configuring and deploying changes on AWS (S3, DynamoDB, ECS), and extended the workflow to two more marketplaces.',
      'Diagnosed a data-pipeline bug that silently excluded a product category from price monitoring; traced it across multiple pipelines and shipped a fix that restored coverage.',
    ],
  },
];

export const seedEducation = {
  key: 'primary',
  education: [
    {
      degree: 'B.Tech, Computer Science and Engineering (AI & ML)',
      institution: 'Sharda University',
      period: 'Oct 2021 - Jun 2025',
      score: 'CGPA 9.26',
      highlight: 'Batch topper with a 100% tuition fee waiver for all four years.',
    },
    {
      degree: 'Class 12th',
      institution: 'Delhi Public School, Maruti Kunj',
      location: 'Haryana, India',
      period: 'Mar 2018 - Mar 2021',
      score: '92.2%',
      highlight: 'Class 10th: 95.8%',
    },
  ],
  publications: [
    {
      id: 'springer-1bit-llm-2025',
      title: 'A Survey on 1-bit Quantized Large Language Models',
      authors: 'K. Tripathi, D. Malik, A. Akshat, K. Lata',
      venue: 'Neural Computing and Applications (Springer)',
      venueBadge: 'Springer',
      details: 'vol. 37, issue 25, pp. 20823-20878, Sep 2025',
      role: 'First author',
      linkPlaceholder: '[PLACEHOLDER: DOI link]',
    },
    {
      id: 'ieee-voting-biometrics-2023',
      title: 'Enhancing the Security of Online Voting System Using Defined Biometrics',
      venue: 'IEEE TESMET 2023, IEEE Xplore',
      venueBadge: 'IEEE Xplore',
      details: '2023',
      linkPlaceholder: '[PLACEHOLDER: link]',
    },
  ],
  awards: [
    {
      id: 'pinnacle-sopra',
      badge: 'AWARD',
      title: 'Pinnacle Award',
      organization: 'Sopra Steria',
    },
    {
      id: 'spot-sopra',
      badge: 'AWARD',
      title: 'SPOT Award',
      organization: 'Sopra Steria',
    },
    {
      id: 'spot-team-sopra',
      badge: 'TEAM',
      title: 'SPOT Team Award',
      organization: 'Sopra Steria',
    },
    {
      id: 'team-excellence-sopra',
      badge: 'TEAM',
      title: "Team Excellence Award, Customer's Delight",
      organization: 'Sopra Steria',
    },
    {
      id: 'bosch-autovisionx-2024',
      badge: '1ST PRIZE',
      title: 'Bosch AutoVisionX Hackathon 2024',
      organization: 'Bosch',
      date: '2024',
    },
    {
      id: 'google-we-scholar',
      badge: 'SCHOLAR',
      title: 'Google Women Engineers Program Scholar',
      organization: 'TalentSprint and Google',
      note: 'Top 250 of 30,000+',
    },
  ],
};

export const seedSkills = [
  {
    id: 'languages',
    order: 1,
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'C++', 'Python', 'SQL', 'Java', 'C#'],
  },
  {
    id: 'frontend',
    order: 2,
    category: 'Frontend',
    items: ['React.js', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    id: 'backend',
    order: 3,
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', '.NET Core'],
  },
  {
    id: 'databases',
    order: 4,
    category: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'SQL Server'],
  },
  {
    id: 'cloud-devops',
    order: 5,
    category: 'Cloud and DevOps',
    items: ['AWS (S3, DynamoDB, ECS)', 'Docker', 'GitHub Actions (CI/CD)', 'Git'],
  },
  {
    id: 'ai-ml',
    order: 6,
    category: 'AI/ML',
    items: ['PyTorch', 'Hugging Face Transformers', 'NLP', 'LLMs', 'Quantization'],
  },
  {
    id: 'fundamentals',
    order: 7,
    category: 'Fundamentals',
    items: [
      'Data Structures and Algorithms',
      'OOP',
      'Low-Level Design',
      'Unit and Automation Testing',
    ],
  },
];
