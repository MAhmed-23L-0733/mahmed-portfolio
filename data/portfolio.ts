import type { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  identity: {
    name: "M Ahmed",
    firstName: "Muhammad",
    lastName: "Ahmed",
    fullName: "Muhammad Ahmed",
    monogram: "A",
    role: "full stack developer",
    location: "Lahore",
    timezone: "Asia/Karachi",
    email: "ahmed.irfan4572@gmail.com",
    phone: "+92 320 4829214",
    copyrightYear: "2026",
    portraitCutout: "/My Picture - No BG.png",
    portraitCutoutBw: "/My Picture - No BG - Black and White.png",
    portraitStudio: "/My Picture - No BG.png",
  },
  hero: {
    leftWords: ["code", "the", "of"],
    rightWords: ["is", "craft", "scale"],
    leadPrefix: "M Ahmed is a ",
    leadItalicRole: "full stack developer",
    leadSuffix:
      " engineering AI-powered web platforms and scalable software.",
    secondarySummary:
      "CS undergraduate (6th Semester) at FAST-NUCES & Full Stack Developer at Xavinex. Building production Next.js applications integrated with AI and omnichannel ad & social APIs.",
  },
  story: {
    eyebrow: "Engineering ethos",
    ethosLeadPrefix: "Ahmed bridges ",
    ethosItalicOne: "architecture and interface",
    ethosMiddle:
      ", turning complex AI pipelines and multi-platform APIs into ",
    ethosItalicTwo: "seamless web products.",
    manifestoLines: [
      "GREAT SOFTWARE",
      "FEELS LIKE A NATURAL",
      "EXTENSION OF THOUGHT —",
      "FAST, SCALABLE AND",
      "seamless.",
    ],
    experience: [
      {
        role: "Full Stack Developer",
        company: "Xavinex",
        period: "May 2026 – Present",
        location: "Lahore, Pakistan",
        summary:
          "Engineering production Next.js full-stack products in a collaborative software house environment, shipping AI marketing automation and multi-channel ad orchestration platforms.",
        highlights: [
          "Architected full-stack Next.js interfaces and API workflows for Hiyerr and XaviBoost.",
          "Integrated OpenAI APIs for automated ad copy, brand-consistent content, and visual generation.",
          "Connected Google Ads, Meta Ads, TikTok Ads, and social content APIs into unified dashboards.",
        ],
      },
    ],
    education: [
      {
        institution: "FAST – NUCES",
        shortName: "FAST-NUCES",
        degree: "Bachelor of Science in Computer Science (BSCS)",
        period: "2023 – 2027",
        status: "Currently in 6th Semester",
      },
      {
        institution: "Forman Christian College (FCCU)",
        shortName: "FCCU",
        degree: "Pre-Engineering",
        period: "2020 – 2023",
        status: "Completed",
      },
    ],
    skillCategories: [
      {
        title: "Frontend & Mobile",
        skills: [
          "Next.js",
          "React.js",
          "TypeScript",
          "Tailwind CSS",
          "Java (Android)",
        ],
      },
      {
        title: "Backend & Integrations",
        skills: [
          "Node.js",
          "Express.js",
          "OpenAI API",
          "Google / Meta / TikTok Ads APIs",
          "Social Content APIs",
        ],
      },
      {
        title: "Databases & BaaS",
        skills: ["Supabase", "PostgreSQL", "MongoDB", "Firebase"],
      },
      {
        title: "Cloud & Tooling",
        skills: ["AWS", "Vercel", "Git / GitHub"],
      },
    ],
    certification: {
      title: "AWS Academy Graduate – Cloud Foundations",
      issuer: "Amazon Web Services (Credly Verified)",
      credentialUrl:
        "https://www.credly.com/badges/8087c927-ba7c-401f-a108-e889706ba883/linked_in_profile",
    },
  },
  projects: [
    {
      slug: "hiyerr",
      name: "Hiyerr",
      tagline: "AI Marketing Workspace",
      summary:
        "An end-to-end AI marketing workspace that transforms a business profile and brand kit into structured campaign plans, OpenAI-assisted creative assets, and approval-gated organic & paid publishing workflows.",
      role: "Full Stack Developer (Next.js & AI)",
      year: "2026",
      liveUrl: "https://hiyerr.xaviatlas.com",
      repoStatus: "Private",
      logo: "/hiyerr/only_logo_1024_transparent.png",
      screenshots: [
        {
          src: "/hiyerr/homepage.png",
          alt: "Hiyerr AI Marketing Workspace landing page",
          label: "Overview",
        },
        {
          src: "/hiyerr/dashboard.png",
          alt: "Hiyerr campaign analytics and AI studio dashboard",
          label: "Dashboard",
        },
        {
          src: "/hiyerr/howt-it-works.png",
          alt: "Hiyerr guided brand kit and campaign workflow",
          label: "Workflow",
        },
      ],
      highlights: [
        "Built with Next.js App Router, TypeScript, and modular Tailwind UI architecture.",
        "Integrated OpenAI API keys powering brand-aware copy, image/video studio flows, and campaign planning.",
        "Engineered human-in-the-loop approval gates separating organic publishing from paid ad submissions.",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "OpenAI API",
        "Ad & Publishing APIs",
        "Tailwind CSS",
      ],
      accentGradient: {
        light: ["#6C7A9C", "#A9B4CC", "#4E5A78"],
        dark: ["#2A334A", "#485470", "#1B2130"],
      },
    },
    {
      slug: "xaviboost",
      name: "XaviBoost",
      tagline: "AI-Powered Marketing Platform for Founders",
      summary:
        "An omnichannel marketing and ads orchestration platform tailored for non-technical founders—unifying Google Ads, Meta Ads, TikTok Ads, social content publishing, and OpenAI-powered visual creation in one place.",
      role: "Full Stack Developer (Next.js & API Integrations)",
      year: "2026",
      liveUrl: "https://xaviboost.com",
      repoStatus: "Private",
      logo: "/xaviboost/xaviboost-1024.jpeg",
      screenshots: [
        {
          src: "/xaviboost/homepage.png",
          alt: "XaviBoost marketing platform homepage",
          label: "Homepage",
        },
        {
          src: "/xaviboost/dashboard.png",
          alt: "XaviBoost organic and paid performance dashboard",
          label: "Dashboard",
        },
        {
          src: "/xaviboost/ads-manager.png",
          alt: "XaviBoost omnichannel Ads Manager for Google, Meta, and TikTok",
          label: "Ads Manager",
        },
        {
          src: "/xaviboost/ai-content-creator.png",
          alt: "XaviBoost XaviBot Social Visual Studio powered by OpenAI",
          label: "AI Studio",
        },
        {
          src: "/xaviboost/about-us-page.png",
          alt: "XaviBoost company overview page",
          label: "About",
        },
      ],
      highlights: [
        "Built full-stack Next.js workspace with unified analytics across organic content and paid ad spend.",
        "Integrated Google Ads, Meta Ads, TikTok Ads, and social content APIs with multi-account switching and quota tracking.",
        "Connected OpenAI APIs for XaviBot Social Visual Studio with channel-adapted ratios and brand palette sync.",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Google / Meta / TikTok Ads APIs",
        "Social Content APIs",
        "OpenAI API",
        "MongoDB",
      ],
      accentGradient: {
        light: ["#8673A6", "#C1B4D8", "#5E4D7C"],
        dark: ["#362B4D", "#584878", "#211A30"],
      },
    },
  ],
  socials: [
    {
      label: "GitHub",
      shortLabel: "github",
      href: "https://github.com/MAhmed-23L-0733",
    },
    {
      label: "LinkedIn",
      shortLabel: "in",
      href: "https://www.linkedin.com/in/muhammad-ahmed-l230733",
    },
  ],
};
