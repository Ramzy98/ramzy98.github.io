import { FaGithub, FaLinkedin, FaMedium, FaXTwitter, FaEnvelope } from 'react-icons/fa6';
import {
  SiCypress,
  SiDocker,
  SiFastify,
  SiGit,
  SiGithubactions,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiRedux,
  SiRuby,
  SiRubyonrails,
  SiStorybook,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiVitest,
} from 'react-icons/si';
import type { PortfolioData } from '@/types/portfolio';

/**
 * Single source of truth for everything the site says about me — the page
 * sections, the command palette and the SEO metadata all read from here.
 */
export const PORTFOLIO_DATA: PortfolioData = {
  name: 'Ahmad Ramzy',
  role: 'Full Stack Engineer',
  location: 'Alexandria, Egypt',
  offTheClock:
    "Outside work I'm at the gym, watching Formula 1 (Max Verstappen fan) or following FC Barcelona, and I'm working towards a diving licence.",
  email: 'ahmadramzy988@gmail.com',
  siteUrl: 'https://ramzy98.github.io',
  careerStart: '2021-09-01',
  headline:
    'I build products end to end with TypeScript, React and Node.js — from payment integrations to real-time apps people use every day.',
  summary:
    "Full Stack Engineer who owns features from the UI to on-call. At a fintech CRM I integrated its payment providers and built its admin modules and client portal; before that I moved a large HR product's frontend to React, and on the side I run my own real-time multiplayer game.",
  socialLinks: [
    { Icon: FaGithub, link: 'https://github.com/Ramzy98', platform: 'GitHub' },
    { Icon: FaLinkedin, link: 'https://www.linkedin.com/in/ahmadramzyag/', platform: 'LinkedIn' },
    { Icon: FaMedium, link: 'https://medium.com/@ahmadramzy', platform: 'Medium' },
    { Icon: FaXTwitter, link: 'https://x.com/amazingramzy', platform: 'X' },
    { Icon: FaEnvelope, link: 'mailto:ahmadramzy988@gmail.com', platform: 'Email' },
  ],
  skillGroups: [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
        { name: 'Redux', icon: SiRedux, color: '#764ABC' },
        { name: 'Zustand' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
        { name: 'Storybook', icon: SiStorybook, color: '#FF4785' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
        { name: 'Fastify', icon: SiFastify, color: '#FFFFFF' },
        { name: 'Prisma', icon: SiPrisma, color: '#5A67D8' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
        { name: 'Redis', icon: SiRedis, color: '#FF4438' },
        { name: 'BullMQ' },
        { name: 'Ruby on Rails', icon: SiRubyonrails, color: '#D30001' },
        { name: 'Ruby', icon: SiRuby, color: '#CC342D' },
        { name: 'REST & OpenAPI', icon: SiSwagger, color: '#85EA2D' },
      ],
    },
    {
      title: 'Testing & Tooling',
      skills: [
        { name: 'Cypress', icon: SiCypress, color: '#69D3A7' },
        { name: 'Vitest', icon: SiVitest, color: '#6E9F18' },
        { name: 'Supertest' },
        { name: 'OpenTelemetry' },
        { name: 'Vite', icon: SiVite, color: '#9135FF' },
        { name: 'Docker', icon: SiDocker, color: '#2496ED' },
        { name: 'Git', icon: SiGit, color: '#F05032' },
        { name: 'CI/CD', icon: SiGithubactions, color: '#2088FF' },
      ],
    },
  ],
  experiences: [
    {
      title: 'Full Stack Engineer',
      company: 'Centroid Solutions',
      date: 'Mar 2024 – Present',
      location: 'Remote · Dubai, UAE',
      highlights: [
        'Joined a **fintech CRM** for brokers and trading firms before release, as one of its first engineers',
        'Integrated **9 payment providers** (cards, open banking, crypto, local methods); building on a shared provider abstraction cut each integration from **4 weeks to 4 days**',
        'Built provider webhook handlers in **Node.js**, **Fastify** and **Prisma** with signature verification and contract and integration tests (**Vitest**, **Supertest**)',
        'Built core admin modules in **React** and **TypeScript** (KYC, transactions, withdrawal approvals, payment gateway setup) and the **Next.js** client portal, owning their UI/UX',
        'Shared on-call, debugging failed payments and broken flows with **OpenTelemetry**, and mentored and onboarded 2 engineers',
      ],
      skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Fastify', 'Prisma', 'PostgreSQL', 'BullMQ'],
    },
    {
      title: 'Web Development Session Lead',
      company: 'Udacity',
      date: 'Dec 2023 – Present',
      location: 'Part-time · Remote',
      highlights: ['Mentor students aged 12–17 through their first projects in **HTML**, **CSS** and **JavaScript**'],
      skills: [],
    },
    {
      title: 'Frontend Engineer',
      company: 'Bayzat',
      date: 'Oct 2022 – Jan 2024',
      location: 'Remote · Dubai, UAE',
      highlights: [
        'Migrated **3 core HR and payroll features** from **Ember.js** to **React** and **TypeScript**, adding new functionality during the rewrite',
        'Co-developed a shift scheduler rendering **4,000+ cells** in one view, using lazy loading, memoisation and caching',
        'Worked with the frontend core team on **design system** components used across product teams',
        'Wrote automated tests with **Cypress** and developed components in **Storybook**',
      ],
      skills: ['React', 'TypeScript', 'Material UI', 'Cypress', 'Storybook'],
    },
    {
      title: 'Full Stack Engineer',
      company: 'Knowledge Officer',
      date: 'Sep 2021 – Aug 2022',
      location: 'Remote · London, UK',
      highlights: [
        "As the only frontend engineer, rebuilt the learning platform's frontend in **React** and **TypeScript**, with **Cypress** integration and component tests",
        'Built the frontend of a mentorship booking system and timed online exams',
        'Shipped backend features in **Ruby on Rails** and **PostgreSQL** on **AWS**',
      ],
      skills: ['React', 'Redux', 'TypeScript', 'Ruby on Rails', 'PostgreSQL', 'AWS'],
    },
  ],
  projects: [
    {
      title: 'Payments & CRM Platform',
      kicker: 'Case study · Centroid Solutions',
      description:
        'The money side of a production fintech CRM. I integrated its payment providers (cards, open banking, crypto and local methods) on a shared provider abstraction, and built the webhook handlers that verify every event before it reaches the deposit flow. Fastify, Prisma and PostgreSQL underneath, React and Next.js on top.',
      technologies: ['Node.js', 'Fastify', 'Prisma', 'PostgreSQL', 'BullMQ', 'React', 'Next.js', 'TypeScript'],
      metrics: [
        { value: '9', label: 'Payment providers integrated' },
        { value: '4 wk → 4 d', label: 'Time to add a new provider' },
        { value: '0', label: 'Duplicate credits' },
        { value: '2', label: 'Engineers mentored and onboarded' },
      ],
      internalLink: { href: '#lab', label: 'Break it yourself in the Lab' },
    },
    {
      title: 'Globe Party',
      kicker: 'Product · Two Grains · Live',
      description:
        'My friends and I play daily puzzles like Wordle every day, so a friend and I built one for geography, except here you can watch each other get it wrong in real time. Three rounds a day, the same countries for everyone, playable right inside Discord or in the browser, and about 150 people play it every day. Under the hood, one Cloudflare Worker runs it all: a Durable Object per room keeps everyone in sync over WebSockets, and a cron posts each new day to Discord.',
      image: '/projects/globe-party.webp',
      technologies: ['React 19', 'TypeScript', 'three.js', 'Cloudflare Workers', 'Durable Objects', 'WebSockets', 'Discord SDK'],
      liveLink: 'https://globeparty.twograins.app/',
    },
    {
      title: 'Frame Forge',
      kicker: 'Side project · 2026',
      description:
        'I was working with iframes a lot at work and kept wishing I could see every screen size at once, so I built the tool. Frame Forge shows a page in several viewports side by side, lets you inject CSS and JS into it live, and logs the postMessage traffic going both ways.',
      image: '/projects/frame-forge.webp',
      technologies: ['React 19', 'TypeScript', 'Zustand', 'Vite', 'Tailwind CSS'],
      githubLink: 'https://github.com/Ramzy98/frame-forge',
      liveLink: 'https://frame-forge-rho.vercel.app/',
    },
    {
      title: 'Adhan Desk',
      kicker: 'Side project · Microsoft Store',
      description:
        'I kept googling prayer times just to see how long was left until the next one, so I built a small Windows widget that shows it with a live countdown. It works offline with no account, ads or tracking, supports Arabic and English, and hides itself during full-screen games and videos.',
      image: '/projects/adhan-desk.png',
      technologies: ['C#', '.NET', 'WPF', 'Windows'],
      liveLink: 'https://apps.microsoft.com/detail/9N59PS19T196',
    },
  ],
  education: {
    school: 'Alexandria University',
    degree: 'B.Sc. Computer and Communications Engineering',
    date: 'Sep 2016 – Aug 2021',
    location: 'Alexandria, Egypt',
  },
};

/** Whole years since `careerStart`, e.g. 5 → rendered as "5+ years". */
export function yearsOfExperience(now: Date = new Date()): number {
  const start = new Date(PORTFOLIO_DATA.careerStart);
  const years = (now.getTime() - start.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
  return Math.floor(years);
}
