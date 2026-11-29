/**
 * All portfolio content lives here.
 * Bios, roles, metrics and links are derived from Nagendra's LinkedIn profile
 * (exported Nov 2026). Edit this file to update the site — no component
 * changes required.
 */

export type Social = {
  label: string;
  href: string;
  icon: "linkedin" | "cosign" | "x" | "github" | "instagram";
};

export const profile = {
  name: "Nagendra Posani",
  monogram: "NP",
  role: "AI Evaluations Engineer",
  current: "Apple",
  location: "Redmond, Washington",
  email: "nposani3@gmail.com",
  resume: "/Nagendra-Posani-Resume.pdf",
  headline: {
    lead: "Built for people.",
    accent: "Proven at scale.",
  },
  intro:
    "I build systems that people depend on without noticing. At Apple I work on AI evaluations. Before that I spent almost nine years at Microsoft across Security and Core AI — most recently building the Evaluations and AI Red Teaming platform for models and agents in Microsoft Foundry, and earlier rebuilding Azure's Multi-Factor Authentication service, which now carries more than 100 million authentications a day.",
  facts: [
    "M.S. Cybersecurity, Georgia Tech",
    "Patent filed for agentic red teaming",
  ],
};

export const socials: Social[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/posaninagendra",
    icon: "linkedin",
  },
  {
    label: "Cosign",
    href: "https://cosign.co/posaninagendra",
    icon: "cosign",
  },
  { label: "X", href: "https://x.com/nagendraposani", icon: "x" },
  { label: "GitHub", href: "https://github.com/posaninagendra", icon: "github" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/posaninagendra",
    icon: "instagram",
  },
];

/**
 * Years of professional experience, computed from the start of the first
 * paid engineering chapter (graduate TA/RA at Georgia Tech, September 2016,
 * following the Kuliza chapter). Increments automatically each September —
 * update the anchor here if the starting point ever changes.
 */
export function yearsOfExperience(now: Date = new Date()): number {
  const startYear = 2016;
  const startMonth = 8; // September (0-indexed)
  const startDay = 1;

  let years = now.getFullYear() - startYear;
  if (
    now.getMonth() < startMonth ||
    (now.getMonth() === startMonth && now.getDate() < startDay)
  ) {
    years -= 1;
  }
  return Math.max(1, years);
}

export type Stat = { value: string; label: string; dynamic?: boolean };

/** Places Nagendra has built things — scrolls under the stats strip. */
export const orgMarquee: { label: string; logo: { src: string; className: string; href: string; darkSrc?: string } }[] = [
  { label: "Microsoft Security", logo: { src: "/images/logos/microsoft.svg", className: "h-4 w-4", href: "https://www.microsoft.com/security" } },
  { label: "Microsoft Foundry", logo: { src: "/images/logos/microsoft.svg", className: "h-4 w-4", href: "https://azure.microsoft.com/en-us/products/ai-foundry" } },
  { label: "Apple", logo: { src: "/images/logos/apple.svg", darkSrc: "/images/logos/apple-dark.svg", className: "h-4 w-4", href: "https://www.apple.com" } },
  { label: "Georgia Tech", logo: { src: "/images/logos/gatech-seal.svg", className: "h-5 w-5", href: "https://www.gatech.edu" } },
  { label: "DA-IICT", logo: { src: "/images/logos/daiict.jpg", className: "h-3.5 w-5.5", href: "https://www.daiict.ac.in" } },
  { label: "VMware", logo: { src: "/images/logos/vmware.svg", className: "h-4 w-4", href: "https://www.vmware.com" } },
  { label: "Kuliza", logo: { src: "/images/logos/kuliza.jpg", className: "h-4 w-4", href: "https://www.kuliza.com" } },
];

export const stats: Stat[] = [
  { value: "100M+", label: "authentications a day" },
  { value: "5 nines", label: "SLA on identity services" },
  { value: "95%", label: "latency cut on eval jobs" },
  // `dynamic: true` → rendered as `${yearsOfExperience()} yrs` at runtime.
  { value: "yrs", label: "building production software", dynamic: true },
];

export type EngineeringValue = {
  id: string;
  label: string;
  title: string;
  body: string;
  note: string;
};

export const values: EngineeringValue[] = [
  {
    id: "empathy",
    label: "Empathy",
    title: "Start with the person on the other side",
    body: "Every service I have shipped is somebody's ordinary Tuesday — a sign-in that has to work, an evaluation that has to tell the truth. I write requirements in terms of the person waiting, not the system diagram.",
    note: "Security is not a wall; it is a promise that the experience stays trustworthy.",
  },
  {
    id: "simplicity",
    label: "Simplicity",
    title: "The best system is the one you can reason about",
    body: "Complexity is a loan you repay at 3 a.m. during an incident. I push for the smallest architecture that meets the reliability bar, and I treat every new moving part as a cost to justify.",
    note: "Simplicity is a senior engineering skill, not a shortcut.",
  },
  {
    id: "craft",
    label: "Craft & quality",
    title: "Five nines is a practice, not a badge",
    body: "Reliability is earned in retries, circuit breakers, failover paths and the unglamorous reviews. I care about the details that never show up in a demo but decide whether an outage happens.",
    note: "Threat modelling, SDL and privacy review belong in the design, not the cleanup.",
  },
  {
    id: "ownership",
    label: "Ownership",
    title: "Own the whole slope, not just your rock",
    body: "From the design doc to the live-site investigation, I stay with a problem until it is understood. When something breaks, the most useful instinct is curiosity before blame.",
    note: "Blast radius is a design decision — you can choose to make it smaller.",
  },
  {
    id: "evidence",
    label: "Measure, don't assert",
    title: "Belief is cheap; evaluation is the work",
    body: "I have spent my recent years building evaluation and red-teaming platforms — infrastructure whose job is to tell you the uncomfortable truth about a model or an agent. The same discipline applies to services: measure latency, measure cost, measure safety.",
    note: "If it cannot be measured, it cannot be improved responsibly.",
  },
  {
    id: "learning",
    label: "Continuous learning",
    title: "Stay a student, and make the next engineer better",
    body: "I moved from iOS security, to identity, to AI evaluation by learning in public and asking better questions. Mentoring engineers is part of the job I enjoy most — knowledge that stays in one head is a single point of failure.",
    note: "Teaching is the fastest way to find out what you do not understand.",
  },
];

export type Role = {
  title: string;
  period: string;
  duration: string;
  summary: string;
  current?: boolean;
};

export type TimelineEntry = {
  logo: { src: string; className: string; href: string; darkSrc?: string };
  id: string;
  company: string;
  badge: string;
  accent: "sky" | "peach" | "sage" | "lilac";
  kind: "work" | "education";
  location?: string;
  span: string;
  roles: Role[];
};

export const timeline: TimelineEntry[] = [
  {
    id: "apple",
    logo: { src: "/images/logos/apple.svg", darkSrc: "/images/logos/apple-dark.svg", className: "h-6 w-6", href: "https://www.apple.com" },
    company: "Apple",
    badge: "A",
    accent: "sky",
    kind: "work",
    location: "United States",
    span: "2026 – Present",
    roles: [
      {
        title: "MLE — AI Evaluations",
        period: "Oct 2026 – Present",
        duration: "2 mos",
        current: true,
        summary:
          "Principal IC working on AI evaluations — measuring how models and agents behave before they reach people.",
      },
    ],
  },
  {
    id: "microsoft",
    logo: { src: "/images/logos/microsoft.svg", className: "h-6 w-6", href: "https://www.microsoft.com" },
    company: "Microsoft",
    badge: "M",
    accent: "peach",
    kind: "work",
    location: "Redmond, Washington",
    span: "2018 – 2026",
    roles: [
      {
        title: "Principal Software Engineer",
        period: "Sep 2025 – Sep 2026",
        duration: "1 yr 1 mo",
        summary:
          "Building the Evaluations platform for Microsoft Foundry so developers can evaluate agents, models and GenAI applications at scale. Previously enabled AI Red Teaming to help organizations find safety risks during design and development.",
      },
      {
        title: "Senior Software Engineer — Core AI",
        period: "Apr 2024 – Aug 2025",
        duration: "1 yr 5 mos",
        summary:
          "Designed the Azure AI Evaluation service — safety, risk and performance evaluators plus a red-team platform. Migrated async job execution to Azure Container Apps for a 95% latency improvement, and researched hybrid SLM/LLM inference with Azure OpenAI and Microsoft Phi.",
      },
      {
        title: "Senior Software Engineer",
        period: "Sep 2022 – Apr 2024",
        duration: "1 yr 8 mos",
        summary:
          "Rewrote a legacy monolithic identity service as low-latency gRPC microservices handling 100M+ authentications daily, raised availability to a 5-nines SLA with failover and circuit breakers, and shipped number matching and rich context to Microsoft Authenticator.",
      },
      {
        title: "Software Engineer 2",
        period: "Mar 2020 – Sep 2022",
        duration: "2 yrs 7 mos",
        summary:
          "Built Azure Multi-Factor Authentication and a zero-trust secure-devices service for industrial sites — REST APIs end to end, with Key Vault, Cosmos DB, Event Queues and IAM integrations.",
      },
      {
        title: "Software Engineer",
        period: "Feb 2018 – Feb 2020",
        duration: "2 yrs 1 mo",
        summary:
          "Improved the SLA and resiliency of Azure MFA authentication methods, tightened endpoint security posture with secrets and certificate management, and investigated live-site incidents.",
      },
    ],
  },
  {
    id: "gatech",
    logo: { src: "/images/logos/gatech-seal.svg", className: 'h-8 w-8', href: "https://www.gatech.edu" },
    company: "Georgia Tech",
    badge: "GT",
    accent: "sage",
    kind: "education",
    location: "Atlanta, Georgia",
    span: "Aug 2016 – Dec 2017",
    roles: [
      {
        title: "M.S. Cybersecurity",
        period: "Aug 2016 – Dec 2017",
        duration: "1 yr",
        summary:
          "Graduate degree in Computer and Information Systems Security, with research on malware analysis and attribution using machine learning.",
      },
      {
        title: "Graduate Research & Teaching Assistant",
        period: "Sep 2016 – Dec 2017",
        duration: "1 yr 4 mos",
        summary:
          "Researched causal communication in distributed systems for malware attribution; taught Introduction to Information Security (CS6035) and Databases & Systems (CS4400).",
      },
    ],
  },
  {
    id: "vmware",
    logo: { src: "/images/logos/vmware.svg", className: "h-6 w-6", href: "https://www.vmware.com" },
    company: "VMware",
    badge: "V",
    accent: "lilac",
    kind: "work",
    location: "Atlanta, Georgia",
    span: "2017",
    roles: [
      {
        title: "iOS SDK Security Intern",
        period: "May 2017 – Aug 2017",
        duration: "4 mos",
        summary:
          "Built iOS security frameworks: mobile single sign-on with OAuth 2.0 replacing SAML, and an encrypted Core Data layer protecting app-level data at rest.",
      },
    ],
  },
  {
    id: "kuliza",
    logo: { src: "/images/logos/kuliza.jpg", className: "h-6 w-6", href: "https://www.kuliza.com" },
    company: "Kuliza",
    badge: "K",
    accent: "peach",
    kind: "work",
    location: "Bengaluru, India",
    span: "2015 – 2016",
    roles: [
      {
        title: "Software Developer — iOS",
        period: "Jan 2015 – Jul 2016",
        duration: "1 yr 7 mos",
        summary:
          "Shipped iOS apps for e-commerce and logistics clients — Urban Ladder, Cafe Coffee Day, Turvo, BlackBuck and others — while defining API contracts with backend teams.",
      },
    ],
  },
  {
    id: "daiict",
    logo: { src: "/images/logos/daiict.jpg", className: 'h-5 w-8', href: "https://www.daiict.ac.in" },
    company: "DA-IICT",
    badge: "DA",
    accent: "sky",
    kind: "education",
    location: "Gandhinagar, India",
    span: "Aug 2011 – May 2015",
    roles: [
      {
        title: "B.Tech — ICT",
        period: "Aug 2011 – May 2015",
        duration: "4 yrs",
        summary:
          "Information and Communication Technology. Teaching assistant for Data Structures & Algorithms, president of the academic committee, and a summer intern in information security at IISc Bangalore.",
      },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  hook: string;
  metric: string;
  metricLabel: string;
  accent: "sky" | "peach" | "sage" | "lilac";
  description: string;
  contributions: string[];
  stack: string[];
  links?: { label: string; href: string }[];
  linksNote?: string;
};

export const projects: Project[] = [
  {
    id: "foundry",
    title: "Foundry Evaluations & AI Red Teaming",
    hook: "The evaluation layer for models and agents built on Microsoft Foundry.",
    metric: "Patent filed",
    metricLabel: "for agentic safety red teaming",
    accent: "sky",
    description:
      "Developers need a way to know whether a model, agent or GenAI application is safe and good enough before it ships. I helped build the Foundry Evaluations platform that answers that question at scale, and the AI Red Teaming platform that helps organizations surface safety risks during design and development rather than after launch.",
    contributions: [
      "Designed the evaluation service surface for agents, models and generative applications.",
      "Enabled AI red teaming workflows that proactively find safety risks in generative AI systems.",
      "Work on automated, adaptive red-team evaluations for agentic systems led to a Microsoft patent filing.",
    ],
    stack: ["Azure", "Microsoft Foundry", "Azure OpenAI", "Microsoft Phi", "gRPC"],
    links: [
      {
        label: "Evaluations overview",
        href: "https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview",
      },
      {
        label: "AI red teaming agent",
        href: "https://learn.microsoft.com/en-us/azure/foundry/concepts/ai-red-teaming-agent",
      },
    ],
    linksNote: "Product docs on Microsoft Learn.",
  },
  {
    id: "evals",
    title: "Azure AI Evaluation Service",
    hook: "Safety, risk and performance evaluators behind one low-latency service.",
    metric: "95%",
    metricLabel: "faster async job execution",
    accent: "sage",
    description:
      "A scalable, high-performance evaluation service covering safety, risk and performance evaluators, with a red-team evaluation platform alongside it. I led the migration of the async job architecture off the legacy job execution framework onto Azure Container Apps, and researched hybrid inference across large and small models to make evaluation affordable.",
    contributions: [
      "Migrated async evaluation jobs to Azure Container Apps, cutting end-to-end latency by 95%.",
      "Built hybrid SLM/LLM inference using Azure OpenAI GPT models and Microsoft Phi, improving GPU utilization and cost-effectiveness.",
      "Mentored engineers on cloud AI architecture, model deployment and evaluation best practices.",
      "Partnered with product, data science and DevOps to evolve the platform.",
    ],
    stack: ["Azure Container Apps", "Azure OpenAI", "Phi", "C#", "Python"],
    links: [
      {
        label: "Risk & safety evaluators",
        href: "https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/risk-safety-evaluators",
      },
      {
        label: "Evaluation overview",
        href: "https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview",
      },
    ],
    linksNote: "Product docs on Microsoft Learn.",
  },
  {
    id: "mfa",
    title: "Azure MFA — a monolith, rebuilt",
    hook: "Legacy identity rewritten as low-latency gRPC microservices for every Microsoft product.",
    metric: "100M+",
    metricLabel: "authentications every day",
    accent: "peach",
    description:
      "Azure Multi-Factor Authentication is the second factor behind Microsoft 365, Azure and the wider IAM portfolio. I worked on the rewrite from a legacy monolith into a modern, highly scalable gRPC microservice architecture — then on the reliability and security features that keep it trustworthy at scale.",
    contributions: [
      "Designed resiliency — auto failover, retry policies, circuit breakers and error handling — to reach a 5-nines SLA.",
      "Led a fine-grained, fault-domain-isolated microservice architecture that shrinks the blast radius of data-layer outages.",
      "Shipped number matching and rich context for Microsoft Authenticator, integrated with authentication methods and Conditional Access.",
      "Built Event Hub pub/sub processors for on-prem customers migrating to Azure while honouring data-residency rules.",
      "Threat modelling, SDL and privacy reviews; optimized API latency by 30%.",
    ],
    stack: ["gRPC", "Azure", "Event Hubs", "Synapse", "Cosmos DB", "Key Vault"],
    links: [
      {
        label: "How MFA works",
        href: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks",
      },
      {
        label: "Number matching",
        href: "https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-number-match",
      },
    ],
    linksNote: "Product docs on Microsoft Learn.",
  },
  {
    id: "vmware",
    title: "iOS Security Frameworks at VMware",
    hook: "Replacing SAML sign-in with OAuth 2.0 and encrypting data at rest on device.",
    metric: "SAML → OAuth 2.0",
    metricLabel: "mobile single sign-on, rebuilt",
    accent: "lilac",
    description:
      "During an internship on the iOS SDK security team I developed frameworks aimed at reducing app vulnerabilities and information loss — a mobile SSO implementation on OAuth 2.0 to replace the console's existing SAML flow, and an encrypted Core Data layer for app-level data on iOS devices.",
    contributions: [
      "Implemented mobile single sign-on using OAuth 2.0.",
      "Built an Encrypted Core Data framework for secure persistent storage.",
      "Worked test-first with end-to-end integration and continuous delivery.",
    ],
    stack: ["iOS", "Swift", "Objective-C", "OAuth 2.0", "Core Data"],
  },
  {
    id: "open-source",
    title: "Crawlers, compilers & security tooling",
    hook: "Older experiments in search-scale crawling, static analysis and password security.",
    metric: "1M pages",
    metricLabel: "crawled for data discovery",
    accent: "sage",
    description:
      "Long before evaluation platforms, I was fascinated by systems that inspect other systems: a 1M-page web crawler built on Apache Spark, a GCC plugin that finds uninitialized variables, a keystroke-aware password strength checker, and published research on alphanumeric shellcode generation.",
    contributions: [
      "Alexa 1M web and search-engine crawler for data discovery, built on a modified Spark-Crawler.",
      "initmem — a GCC plugin that finds and initializes uninitialized variables across C, C++, ObjC and Go programs.",
      "hardened-password — a password checker that models keystroke dynamics alongside the password itself.",
      "Published work on compact alphanumeric shellcode generation for x86 and ARM.",
    ],
    stack: ["Go", "C++", "Python", "Apache Spark", "LLVM/GCC"],
    links: [
      {
        label: "alexa-detector",
        href: "https://github.com/posaninagendra/alexa-detector",
      },
      {
        label: "initmem",
        href: "https://github.com/posaninagendra/initmem",
      },
      {
        label: "hardened-password",
        href: "https://github.com/posaninagendra/hardened-password",
      },
    ],
    linksNote: "Repositories open on GitHub.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Values", href: "#values" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];
