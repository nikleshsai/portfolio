import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import * as THREE from 'three';
import { Canvas as ThreeCanvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles as ThreeSparkles } from '@react-three/drei';
import {
  Play,
  Info,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  BadgeCheck,
  Pause,
  Mail,
  Phone,
  Linkedin,
  Instagram,
  Check,
  Copy,
  Sparkles,
  Code2,
  Cpu,
  Award,
  Terminal,
  Menu,
  Users,
  Briefcase,
  UserCheck,
  RotateCcw,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

// ============================================================================
// CUSTOMIZATION CONSTANTS — REPLACE WITH YOUR OWN ASSETS & DETAILS
// ============================================================================

// Path to your actual uploaded portrait placed in /public/portrait.jpg
// REPLACE: Keep your portrait in `public/portrait.jpg` or update this path.
const BASE_URL =
  (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL ??
  './';
const PORTRAIT_IMAGE_URL = `${BASE_URL}portrait.jpg`;

// Personal & Social Details
const PROFILE_INFO = {
  brandLogo: 'SAI NIKLESH',
  fullName: 'SAI NIKLESH VD',
  profession: 'SOFTWARE & AI ENGINEERING',
  tagline: 'Student Joint Secretary – Indian Data Club (IDC), AMCET',
  email: 'nikleshsai83@gmail.com',
  phone: '8870413413',
  linkedin:
    'https://www.linkedin.com/in/sai-niklesh-430599319?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagram:
    'https://www.instagram.com/sai__niklesh__23?jplx=MW9lbmx3YmVpZWI3OQ==',
  // REPLACE: Swap with a looping MP4 URL or high-res hero backdrop image if desired
  heroBackdrop:
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80',
};

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

type VisitorRole = 'Recruiter' | 'Client' | 'Collaborator';

interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  match: number;
  durationOrStage: string;
  progress?: number; // 0-100 for "Continue Watching"
  rank?: number; // 1-10 for "Top 10 Skills"
  thumbnail: string;
  screenshots: { url: string; alt: string }[];
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  tools: string[];
  results: string[];
  liveUrl: string;
  accentColor?: string;
  imageContain?: boolean;
}

// ============================================================================
// VISITOR PERSONA COPY (CHANGES HERO CONTENT BASED ON WHO'S WATCHING)
// ============================================================================

const VISITOR_PROFILES: Record<
  VisitorRole,
  {
    label: VisitorRole;
    badge: string;
    avatarBg: string;
    subtitle: string;
    heroEyebrow: string;
    heroPitch: string;
    ctaNote: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  Recruiter: {
    label: 'Recruiter',
    badge: 'OPEN TO SWE & AI ROLES',
    avatarBg: 'from-sky-500 to-blue-700',
    subtitle: 'Hiring & Engineering Impact',
    heroEyebrow: 'N ORIGINAL • TOP CANDIDATE PICK',
    heroPitch:
      'Architecting production-grade AI pipelines, scalable full-stack platforms, and low-latency web systems. Leading technical initiatives as Student Joint Secretary – Indian Data Club (IDC), AMCET.',
    ctaNote: 'Explore production case studies, system architecture & benchmarks.',
    icon: UserCheck,
  },
  Client: {
    label: 'Client',
    badge: 'AVAILABLE FOR SELECT PROJECTS',
    avatarBg: 'from-[#E50914] to-rose-800',
    subtitle: 'Custom Software & AI Delivery',
    heroEyebrow: 'N SERIES • HIGH-ROI DIGITAL PRODUCTS',
    heroPitch:
      'Turning ambitious product ideas into fast, conversion-focused web apps and intelligent automation workflows. Built with clean engineering, measurable ROI, and cinematic user experiences.',
    ctaNote: 'Review verified client wins, turnaround metrics & live demos.',
    icon: Briefcase,
  },
  Collaborator: {
    label: 'Collaborator',
    badge: 'IDC AMCET • OPEN SOURCE',
    avatarBg: 'from-emerald-500 to-teal-700',
    subtitle: 'Research, Hackathons & Community',
    heroEyebrow: 'N DOCUMENTARY • BUILD TOGETHER',
    heroPitch:
      'Exploring applied LLMs, computer vision, and developer tooling alongside fellow builders at Indian Data Club (IDC), AMCET. Always excited to co-build impactful open-source experiments.',
    ctaNote: 'Check out ongoing builds, tooling stack & behind-the-scenes notes.',
    icon: Users,
  },
};

// ============================================================================
// PLACEHOLDER PORTFOLIO DATA — CLEARLY MARKED FOR CUSTOMIZATION
// ============================================================================

// REPLACE: Update these 6 featured projects with your real flagship builds.

const PROJECTS_DONE: PortfolioItem[] = [
  {
    id: 'project-1',
    title: 'FounderHub',
    subtitle: 'Student–Startup Founder Ecosystem',
    category: 'Full-Stack Development',
    year: '2026',
    match: 99,
    durationOrStage: 'Completed Project',
    thumbnail:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
        alt: 'FounderHub collaboration platform preview',
      },
    ],
    shortDescription:
      'A platform connecting student innovators, startup founders, and Entrepreneurship Development Cells to build meaningful startup collaborations.',
    fullDescription:
      'FounderHub is a full-stack web application designed to bridge the gap between students and startup founders. Founders can publish opportunities and find student talent, while students can explore opportunities and connect with startups. EDC administrators can verify founder requirements and manage the ecosystem.',
    tags: ['Startup Ecosystem', 'Full Stack', 'Collaboration'],
    tools: [
      'Next.js 15',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Express.js',
      'Supabase',
      'PostgreSQL',
    ],
    results: [
      'Built a unified platform for students, founders, and EDCs',
      'Implemented role-based workflows and founder verification',
      'Completed and handed over the application',
    ],
    liveUrl: 'https://founder-web-six.vercel.app/',
  },

  {
    id: 'project-2',
    title: 'Bus Tracking System',
    subtitle: 'Real-Time College Bus Tracking',
    category: 'Full-Stack Development',
    year: '2026',
    match: 98,
    durationOrStage: 'Development',
    thumbnail:
      'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80',
        alt: 'Bus transportation project preview',
      },
    ],
    shortDescription:
      'A real-time bus tracking platform designed to help students monitor bus locations and improve campus transportation management.',
    fullDescription:
      'A web-based bus tracking and management solution focused on real-time location updates, interactive maps, and efficient transportation monitoring. The system uses real-time communication to keep tracking information updated and improve the commuting experience.',
    tags: ['Real-Time Tracking', 'Maps', 'Transportation'],
    tools: [
      'Node.js',
      'Express.js',
      'Socket.IO',
      'Upstash Redis',
      'Google Maps API',
    ],
    results: [
      'Developed a real-time transportation tracking solution',
      'Integrated live communication for location updates',
      'Designed the system with scalability in mind',
    ],
    liveUrl: 'https://github.com/APK2608/bus-tracking',
  },

  {
    id: 'project-3',
    title: 'Neha Crockery',
    subtitle: 'Business Website & Digital Catalogue',
    category: 'Web Development',
    year: '2026',
    match: 97,
    durationOrStage: 'Live Website',
    thumbnail:
      'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1200&q=80',
        alt: 'Crockery and homeware website preview',
      },
    ],
    shortDescription:
      'A business website for Neha Crockery, bringing its product catalogue and online brand presence to the web.',
    fullDescription:
      'Neha Crockery is a business-oriented web project built to establish a digital presence for a crockery business. The website provides customers with an online destination to explore the business and its products.',
    tags: ['Business Website', 'E-Commerce', 'Web Design'],
    tools: [],
    results: [
      'Created an online presence for a real-world business',
      'Provided a digital platform for product discovery',
      'Deployed a live business website',
    ],
    liveUrl: 'https://nehacrockeryhouse.in/',
  },

  {
    id: 'project-4',
    title: 'Little Pirate',
    subtitle: 'Creative Web Experience',
    category: 'Frontend Development',
    year: '2026',
    match: 95,
    durationOrStage: 'Completed Project',
    thumbnail:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
        alt: 'Little Pirate project preview',
      },
    ],
    shortDescription:
      'A creative web development project focused on building an engaging digital experience.',
    fullDescription:
      'Little Pirate is a web project developed as part of my practical development experience. It demonstrates my approach to creating user-focused interfaces and translating design ideas into functional web experiences.',
    tags: ['Frontend', 'UI Development', 'Web Experience'],
    tools: [],
    results: [
      'Developed a dedicated web project',
      'Practiced interface development and implementation',
      'Explored modern web design approaches',
    ],
    liveUrl: 'https://github.com/nikleshsai/little-pirate',
  },

  {
    id: 'project-5',
    title: 'Trollex',
    subtitle: 'Digital Product Experience',
    category: 'Web Development',
    year: '2026',
    match: 96,
    durationOrStage: 'Completed Project',
    thumbnail:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
        alt: 'Trollex project preview',
      },
    ],
    shortDescription:
      'A digital product development project showcasing practical web application development.',
    fullDescription:
      'Trollex is a web development project built to explore the design and implementation of a digital product. It represents practical experience in developing and structuring a user-facing web application.',
    tags: ['Web Application', 'Development', 'UI'],
    tools: [],
    results: [
      'Developed a dedicated digital product',
      'Applied practical web development concepts',
      'Built a project-focused user experience',
    ],
    liveUrl: 'https://github.com/nikleshsai/trollex',
  },

  {
    id: 'project-6',
    title: 'WebCraft',
    subtitle: 'Startup Team Recruitment Platform',
    category: 'Web Development',
    year: '2026',
    match: 97,
    durationOrStage: 'Development',
    thumbnail:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
        alt: 'WebCraft team collaboration project preview',
      },
    ],
    shortDescription:
      'A platform designed to connect startup founders with talented students looking for opportunities to join innovative teams.',
    fullDescription:
      'WebCraft focuses on simplifying startup team formation. Founders can publish open positions and define the skills they need, while students can discover opportunities and apply to join startup teams. The platform aims to make collaboration and team recruitment more accessible.',
    tags: ['Startup Platform', 'Recruitment', 'Collaboration'],
    tools: [],
    results: [
      'Designed a startup-focused recruitment platform',
      'Created workflows for founders to publish opportunities',
      'Focused on connecting students with startup teams',
    ],
    liveUrl: 'https://github.com/nikleshsai/webcraft-1',
  },
];

// REPLACE: Update with your active work-in-progress projects & completion percentages.
const PROFESSIONAL_EXPERIENCE: PortfolioItem[] = [
  {
    id: 'exp-1',
    title: 'Software Developer at ADIC',
    subtitle: 'College-Initiated Startup • Software Development',
    category: 'Professional Experience',
    year: '2026',
    match: 100,
    durationOrStage: 'Ongoing',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop',
    screenshots: [],
    shortDescription:
      'Working as a Software Developer at ADIC, a startup initiated by our college.',
    fullDescription:
      'Contributing to software development initiatives at ADIC, collaborating with the team to build and improve digital solutions.',
    tags: ['Software Development', 'Full Stack Development'],
    tools: ['React', 'Next.js', 'TypeScript', 'Supabase'],
    results: [
      'Contributing to startup software development.',
      'Collaborating with a development team.',
    ],
    liveUrl: '',
  },
  {
    id: 'exp-2',
    title: 'Python & Java Trainer | Data Analyst',
    subtitle: 'CSC Computer Software College • Rangapuram',
    category: 'Professional Experience',
    year: '2025',
    match: 100,
    durationOrStage: 'Completed',
    thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&auto=format&fit=crop',
    screenshots: [],
    shortDescription:
      'Worked as a Python and Java Trainer and Data Analyst at CSC Computer Software College, Rangapuram.',
    fullDescription:
      'Trained students in Python and Java programming while also working on data analysis activities and related tasks.',
    tags: ['Teaching', 'Python', 'Java', 'Data Analysis'],
    tools: ['Python', 'Java', 'Google Sheets'],
    results: [
      'Delivered programming training to students.',
      'Supported students in learning programming fundamentals.',
      'Worked on data analysis activities.',
    ],
    liveUrl: '',
  },
  {
    id: 'exp-3',
    title: 'IDC – Indian Data Club',
    subtitle: 'AMCET • Leadership & Event Coordination',
    category: 'Professional Experience',
    year: '2026',
    match: 100,
    durationOrStage: 'Ongoing',
    thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop',
    screenshots: [],
    shortDescription:
      'Contributing to the Indian Data Club at AMCET through leadership, student coordination and event organization.',
    fullDescription:
      'Involved in planning and coordinating technical and non-technical activities, managing student participation and supporting club initiatives.',
    tags: ['Leadership', 'Event Management', 'Team Coordination'],
    tools: ['Event Planning', 'Communication', 'Team Management'],
    results: [
      'Coordinated club activities.',
      'Supported the organization of student events.',
      'Contributed to student engagement initiatives.',
    ],
    liveUrl: '',
  },
];

// REPLACE: Reorder or update your Top 10 Core Skills.

const TECHNICAL_SKILLS: PortfolioItem[] = [
  // 1. Python
  {
    id: 'skill-1',
    rank: 1,
    title: 'Python',
    subtitle: 'Programming Language • CSC Computer Software College',
    category: 'Programming',
    year: '2025',
    match: 100,
    durationOrStage: 'Basic Knowledge',
    thumbnail:
      'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=700&q=80',
    screenshots: [],
    shortDescription:
      'Understanding of Python programming fundamentals, syntax, data structures and basic programming concepts.',
    fullDescription:
      'Learned Python programming at CSC Computer Software College, Rangapuram, developing a foundation in problem-solving and programming logic.',
    tags: ['Python', 'Programming', 'Problem Solving'],
    tools: ['Python'],
    results: [
      'Learned Python programming fundamentals.',
      'Developed basic programming and problem-solving skills.',
    ],
    liveUrl: '',
  },

  // 2. Java
  {
    id: 'skill-2',
    rank: 2,
    title: 'Java',
    subtitle: 'Object-Oriented Programming • CSC Computer Software College',
    category: 'Programming',
    year: '2023',
    match: 100,
    durationOrStage: 'Grade A • ADJP',
    thumbnail: `${BASE_URL}certificates/csc-adjp.jpg`,
    screenshots: [],
    shortDescription:
      'Knowledge of Java fundamentals and object-oriented programming concepts.',
    fullDescription:
      'Learned Java programming at CSC Computer Software College, Rangapuram, covering basic syntax and object-oriented programming.',
    tags: ['Java', 'OOP', 'Programming'],
    tools: ['Java'],
    results: [
      'Learned Java programming fundamentals.',
      'Understood basic object-oriented programming concepts.',
    ],
    liveUrl: '',
  },

  // 3. C++
  {
    id: 'skill-3',
    rank: 3,
    title: 'C++',
    subtitle: 'Programming Language • CSC Computer Software College',
    category: 'Programming',
    year: '2023',
    match: 100,
    durationOrStage: 'Grade A • ADJP',
    thumbnail: `${BASE_URL}certificates/csc-adjp.jpg`,
    screenshots: [],
    shortDescription:
      'Basic understanding of C++ syntax, programming logic and object-oriented concepts.',
    fullDescription:
      'Learned C++ programming fundamentals and developed an understanding of core programming concepts.',
    tags: ['C++', 'Programming Logic'],
    tools: ['C++'],
    results: [
      'Learned C++ programming basics.',
      'Practised fundamental programming concepts.',
    ],
    liveUrl: '',
  },

  // 4. C Programming
  {
    id: 'skill-4',
    rank: 4,
    title: 'C Programming',
    subtitle: 'Programming Fundamentals • CSC Computer Software College',
    category: 'Programming',
    year: '2023',
    match: 100,
    durationOrStage: 'Grade A • ADJP',
    thumbnail: `${BASE_URL}certificates/csc-adjp.jpg`,
    screenshots: [],
    shortDescription:
      'Understanding of C programming fundamentals, control statements and basic problem-solving.',
    fullDescription:
      'Learned the fundamentals of C programming and developed a foundation in structured programming.',
    tags: ['C', 'Structured Programming'],
    tools: ['C'],
    results: [
      'Learned basic C programming.',
      'Understood fundamental programming structures.',
    ],
    liveUrl: '',
  },

  // 5. JavaScript
  {
    id: 'skill-5',
    rank: 5,
    title: 'JavaScript',
    subtitle: 'Web Development',
    category: 'Web Development',
    year: 'Year to be updated',
    match: 100,
    durationOrStage: 'Basic Knowledge',
    thumbnail:
      'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=700&q=80',
    screenshots: [],
    shortDescription:
      'Knowledge of JavaScript for adding functionality and interactivity to web applications.',
    fullDescription:
      'Understanding of JavaScript fundamentals and its role in frontend web development.',
    tags: ['JavaScript', 'Web Development'],
    tools: ['JavaScript'],
    results: [
      'Learned JavaScript fundamentals.',
      'Understood basic web interactivity.',
    ],
    liveUrl: '',
  },

  // 6. Tally Prime
  {
    id: 'skill-6',
    rank: 6,
    title: 'Tally Prime',
    subtitle: 'Accounting & Business Management • CSC Computer Software College',
    category: 'Business Software',
    year: '2022',
    match: 100,
    durationOrStage: 'Grade A • DCA',
    thumbnail: `${BASE_URL}certificates/csc-dca.jpg`,
    screenshots: [],
    shortDescription:
      'Basic familiarity with Tally Prime and computerized accounting software.',
    fullDescription:
      'Learned the fundamentals of Tally Prime at CSC Computer Software College, Rangapuram.',
    tags: ['Tally Prime', 'Accounting'],
    tools: ['Tally Prime'],
    results: [
      'Learned basic Tally Prime operations.',
      'Developed familiarity with accounting software.',
    ],
    liveUrl: '',
  },

  // 7. React.js
  {
    id: 'skill-7',
    rank: 7,
    title: 'React.js',
    subtitle: 'Frontend Development',
    category: 'Web Development',
    year: '2026',
    match: 100,
    durationOrStage: 'Project Experience',
    thumbnail:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=700&q=80',
    screenshots: [],
    shortDescription:
      'Building interactive and reusable user interfaces using component-based frontend development.',
    fullDescription:
      'Applied React.js in web development projects to create responsive interfaces and reusable components.',
    tags: ['React', 'Components', 'Frontend'],
    tools: ['React.js'],
    results: [
      'Applied React.js in practical web projects.',
    ],
    liveUrl: '',
  },

  // 8. Next.js
  {
    id: 'skill-8',
    rank: 8,
    title: 'Next.js',
    subtitle: 'Full Stack Web Development',
    category: 'Web Development',
    year: '2026',
    match: 100,
    durationOrStage: 'Project Experience',
    thumbnail:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80',
    screenshots: [],
    shortDescription:
      'Developing modern web applications using Next.js and its application architecture.',
    fullDescription:
      'Used Next.js in full-stack development projects, including the FounderHub platform.',
    tags: ['Next.js', 'React', 'Web Development'],
    tools: ['Next.js'],
    results: [
      'Applied Next.js in practical development projects.',
    ],
    liveUrl: '',
  },

  // 9. TypeScript
  {
    id: 'skill-9',
    rank: 9,
    title: 'TypeScript',
    subtitle: 'Programming • Type Safety',
    category: 'Programming',
    year: '2026',
    match: 100,
    durationOrStage: 'Project Experience',
    thumbnail:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=700&q=80',
    screenshots: [],
    shortDescription:
      'Using TypeScript for structured, maintainable and type-safe application development.',
    fullDescription:
      'Applied TypeScript in frontend and backend development projects.',
    tags: ['TypeScript', 'JavaScript', 'Programming'],
    tools: ['TypeScript'],
    results: [
      'Used TypeScript in full-stack projects.',
    ],
    liveUrl: '',
  },

  // 10. Node.js & Express.js
  {
    id: 'skill-10',
    rank: 10,
    title: 'Node.js & Express.js',
    subtitle: 'Backend Development',
    category: 'Backend Development',
    year: '2026',
    match: 100,
    durationOrStage: 'Project Experience',
    thumbnail:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=80',
    screenshots: [],
    shortDescription:
      'Developing backend services and REST APIs using Node.js and Express.js.',
    fullDescription:
      'Applied Node.js and Express.js in backend development for web applications and project integrations.',
    tags: ['Node.js', 'Express.js', 'REST API'],
    tools: ['Node.js', 'Express.js'],
    results: [
      'Applied backend development concepts in projects.',
    ],
    liveUrl: '',
  },

  // 11. Supabase & PostgreSQL
  {
    id: 'skill-11',
    rank: 11,
    title: 'Supabase & PostgreSQL',
    subtitle: 'Database & Backend Services',
    category: 'Database',
    year: '2026',
    match: 100,
    durationOrStage: 'Project Experience',
    thumbnail:
      'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=700&q=80',
    screenshots: [],
    shortDescription:
      'Working with relational databases, authentication and backend services.',
    fullDescription:
      'Used Supabase and PostgreSQL in application development, including database and authentication integration.',
    tags: ['Supabase', 'PostgreSQL', 'Database'],
    tools: ['Supabase', 'PostgreSQL'],
    results: [
      'Applied database integration in web projects.',
    ],
    liveUrl: '',
  },
];



const CODING_JOURNEY: PortfolioItem[] = [
  {
    id: 'journey-1',
    title: 'Programming Foundations',
    subtitle: 'The foundation behind every solution',
    category: 'Programming',
    year: 'Ongoing',
    match: 100,
    durationOrStage: 'Foundation Building',
    thumbnail:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
        alt: 'Programming fundamentals code editor',
      },
    ],
    shortDescription:
      'Developing strong programming fundamentals through multiple languages, logical thinking, and hands-on coding practice.',
    fullDescription:
      'My development journey began with understanding the fundamentals of programming. I explored C, C++, Java, Python, and JavaScript, learning how to approach problems logically and convert ideas into working programs. Rather than focusing only on syntax, I aim to understand programming concepts, data structures, control flow, functions, and object-oriented programming.',
    tags: [
      'Programming Fundamentals',
      'Object-Oriented Programming',
      'Logical Thinking',
      'Problem Solving',
      'Algorithmic Thinking',
    ],
    tools: [
      'C',
      'C++',
      'Java',
      'Python',
      'JavaScript',
    ],
    results: [
      'Developed a foundation across multiple programming languages.',
      'Practiced writing and understanding program logic.',
      'Improved confidence in approaching programming problems.',
      'Built a foundation for learning advanced technologies.',
    ],
    liveUrl: '',
  },
  {
    id: 'journey-2',
    title: 'Frontend Development',
    subtitle: 'Turning ideas into interactive experiences',
    category: 'Web Development',
    year: 'Ongoing',
    match: 100,
    durationOrStage: 'Practical Development',
    thumbnail:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80',
        alt: 'Responsive frontend UI development',
      },
    ],
    shortDescription:
      'Creating responsive, interactive, and user-friendly web interfaces using modern frontend technologies.',
    fullDescription:
      'I explored frontend development to understand how websites are designed and built. I work with component-based development, reusable UI elements, responsive layouts, state management, and API integration. My focus is on creating interfaces that are visually appealing, accessible, and easy to use.',
    tags: [
      'Responsive Design',
      'Component-Based Development',
      'UI Development',
      'API Integration',
      'User Experience',
    ],
    tools: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
    ],
    results: [
      'Applied reusable component development.',
      'Worked on responsive web interfaces.',
      'Explored modern frontend frameworks.',
      'Improved understanding of UI implementation.',
    ],
    liveUrl: '',
  },
  {
    id: 'journey-3',
    title: 'Backend & Database Development',
    subtitle: 'Understanding what powers applications',
    category: 'Backend Development',
    year: 'Ongoing',
    match: 100,
    durationOrStage: 'Practical Development',
    thumbnail:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
        alt: 'Backend server and database architecture',
      },
    ],
    shortDescription:
      'Exploring server-side development, database integration, authentication, and application logic.',
    fullDescription:
      'As I expanded beyond frontend development, I started exploring backend systems and database technologies. I work with server-side application logic, REST API concepts, authentication, database operations, and communication between frontend and backend systems. This helps me understand how complete applications function behind the user interface.',
    tags: [
      'Backend Development',
      'REST APIs',
      'Authentication',
      'Database Management',
      'Server-Side Logic',
    ],
    tools: [
      'Node.js',
      'Express.js',
      'Supabase',
      'PostgreSQL',
    ],
    results: [
      'Explored frontend and backend integration.',
      'Practiced database connectivity and operations.',
      'Learned server-side application concepts.',
      'Developed an understanding of full-stack workflows.',
    ],
    liveUrl: '',
  },
  {
    id: 'journey-4',
    title: 'Real-World Project Development',
    subtitle: 'Learning by building actual applications',
    category: 'Project Development',
    year: 'Ongoing',
    match: 100,
    durationOrStage: 'Hands-on Experience',
    thumbnail:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
        alt: 'Full-stack application workflow development',
      },
    ],
    shortDescription:
      'Applying technical knowledge to practical projects and understanding the complete software development workflow.',
    fullDescription:
      'I believe practical implementation is one of the best ways to improve as a developer. I have explored projects involving student-founder connections, real-time bus tracking, and web applications. Through these projects, I gained exposure to planning features, structuring applications, integrating technologies, debugging, and deployment.',
    tags: [
      'Project Development',
      'Debugging',
      'Integration',
      'Deployment',
      'Practical Learning',
    ],
    tools: [
      'React',
      'Next.js',
      'Node.js',
      'Express.js',
      'Supabase',
      'Git',
      'GitHub',
      'Vercel',
      'Render',
    ],
    results: [
      'Applied technical concepts to practical applications.',
      'Explored end-to-end development workflows.',
      'Gained experience working with different technologies.',
      'Improved understanding of software development processes.',
    ],
    liveUrl: '',
  },
  {
    id: 'journey-5',
    title: 'Coding Challenges & Consistency',
    subtitle: 'Improving one problem at a time',
    category: 'Problem Solving',
    year: 'Ongoing',
    match: 100,
    durationOrStage: 'Continuous Practice',
    thumbnail:
      'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80',
        alt: 'Algorithmic problem solving and coding practice',
      },
    ],
    shortDescription:
      'Strengthening logical thinking and coding confidence through programming challenges and daily practice.',
    fullDescription:
      'I use coding challenges as an opportunity to improve my problem-solving approach. Practicing different types of problems helps me understand multiple approaches, analyze solutions, and improve the way I write code. I also take part in structured coding challenges to maintain consistency in learning.',
    tags: [
      'Coding Practice',
      'Problem Solving',
      'Logical Reasoning',
      'Algorithmic Thinking',
      'Consistency',
    ],
    tools: [
      'Python',
      'Java',
      'C++',
      'GeeksforGeeks',
    ],
    results: [
      'Practiced solving programming problems.',
      'Focused on improving logical thinking.',
      'Explored alternative approaches to coding problems.',
      'Developed a habit of continuous learning.',
    ],
    liveUrl: '',
  },
];


// REPLACE: Customize "Behind The Scenes" with your personal story, IDC leadership & process.

const BEYOND_THE_SCREEN: PortfolioItem[] = [
  {
    id: 'beyond-1',
    title: 'Student Community Leadership',
    subtitle: 'Indian Data Club – AMCET',
    category: 'Leadership',
    year: '2026',
    match: 100,
    durationOrStage: 'Club Involvement',
    thumbnail:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1100&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
        alt: 'Indian Data Club student tech community event',
      },
    ],
    shortDescription:
      'Contributing to a technology-focused student community through event coordination, collaboration, and student engagement.',
    fullDescription:
      'My involvement in the Indian Data Club has given me an opportunity to contribute to a student technology community. I have been involved in coordinating club activities, organizing student engagement initiatives, communicating with participants, and supporting events that encourage students to explore emerging technologies. This experience has helped me develop leadership, teamwork, and organizational skills.',
    tags: [
      'Leadership',
      'Event Coordination',
      'Student Engagement',
      'Team Management',
      'Communication',
    ],
    tools: [
      'Event Planning',
      'Team Coordination',
      'Community Building',
      'Communication',
    ],
    results: [
      'Contributed to student community activities.',
      'Developed event coordination experience.',
      'Collaborated with students and organizers.',
      'Encouraged participation in technical activities.',
    ],
    liveUrl: '',
  },
  {
    id: 'beyond-2',
    title: 'Hackathons & Innovation',
    subtitle: 'Turning ideas into practical solutions',
    category: 'Innovation',
    year: '2026',
    match: 100,
    durationOrStage: 'Collaborative Experience',
    thumbnail: `${BASE_URL}certificates/webcraft-hackathon.jpg`,
    screenshots: [
      {
        url: `${BASE_URL}certificates/webcraft-hackathon.jpg`,
        alt: 'Webcraft Hackathon 4.0 participation certificate',
      },
      {
        url: `${BASE_URL}certificates/yuva-environment-hackathon.jpg`,
        alt: 'IDS 2026 Environment Hackathon certificate',
      },
    ],
    shortDescription:
      'Exploring real-world challenges, brainstorming ideas, and collaborating with teams to develop practical prototypes.',
    fullDescription:
      'Hackathons have helped me understand the importance of creativity, teamwork, and time management. Working with teammates on problem statements allows me to explore different perspectives, divide responsibilities, develop solutions, and transform ideas into prototypes. These experiences encourage me to think beyond theoretical knowledge.',
    tags: [
      'Hackathons',
      'Innovation',
      'Teamwork',
      'Prototyping',
      'Critical Thinking',
      'Time Management',
    ],
    tools: [
      'Idea Generation',
      'Research',
      'Prototyping',
      'Team Collaboration',
    ],
    results: [
      'Practiced collaborative problem-solving.',
      'Explored real-world problem statements.',
      'Developed experience in idea-to-prototype workflows.',
      'Improved teamwork and time management.',
    ],
    liveUrl: '',
  },
  {
    id: 'beyond-3',
    title: 'Teaching & Knowledge Sharing',
    subtitle: 'Helping others learn and grow',
    category: 'Mentorship',
    year: 'Professional Experience',
    match: 100,
    durationOrStage: 'Teaching Experience',
    thumbnail:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
        alt: 'Programming classroom training and mentorship',
      },
    ],
    shortDescription:
      'Sharing programming knowledge and helping learners understand technical concepts through practical explanations.',
    fullDescription:
      'My experience as a Python and Java Trainer at CSC Computer Software College helped me understand the value of teaching and knowledge sharing. I worked on explaining programming concepts, guiding learners through practical exercises, and making technical topics easier to understand. Teaching also strengthened my own technical understanding and communication skills.',
    tags: [
      'Teaching',
      'Mentorship',
      'Knowledge Sharing',
      'Communication',
      'Technical Training',
    ],
    tools: [
      'Python',
      'Java',
      'Practical Exercises',
      'Student Guidance',
    ],
    results: [
      'Gained experience explaining technical concepts.',
      'Supported learners through practical guidance.',
      'Improved presentation and communication skills.',
      'Strengthened programming knowledge through teaching.',
    ],
    liveUrl: '',
  },
  {
    id: 'beyond-4',
    title: 'Team Collaboration',
    subtitle: 'Building better solutions together',
    category: 'Teamwork',
    year: 'Ongoing',
    match: 100,
    durationOrStage: 'Collaborative Development',
    thumbnail:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
        alt: 'Team collaboration and software planning',
      },
    ],
    shortDescription:
      'Working with different people, sharing ideas, and coordinating responsibilities to achieve common goals.',
    fullDescription:
      'I enjoy working in collaborative environments where people bring different skills and perspectives. Through team projects and club activities, I have learned the importance of clear communication, responsibility, feedback, and supporting one another. I believe successful development is not just about individual technical skills but also about how effectively a team works together.',
    tags: [
      'Teamwork',
      'Collaboration',
      'Communication',
      'Responsibility',
      'Adaptability',
    ],
    tools: [
      'Git',
      'GitHub',
      'Team Discussions',
      'Task Coordination',
    ],
    results: [
      'Practiced collaborative development.',
      'Learned to coordinate tasks with teammates.',
      'Improved communication and adaptability.',
      'Experienced shared responsibility in projects.',
    ],
    liveUrl: '',
  },
  {
    id: 'beyond-5',
    title: 'Learning Through Experience',
    subtitle: 'Every experience is an opportunity to grow',
    category: 'Personal Growth',
    year: 'Ongoing',
    match: 100,
    durationOrStage: 'Continuous Development',
    thumbnail: `${BASE_URL}certificates/amcet-academic-excellence.jpg`,
    screenshots: [
      {
        url: `${BASE_URL}certificates/amcet-academic-excellence.jpg`,
        alt: 'AMCET Certificate of Appreciation for Academic Excellence',
      },
    ],
    shortDescription:
      'Developing confidence, adaptability, and professional skills through academic, technical, and community experiences.',
    fullDescription:
      'Beyond technical knowledge, I value experiences that help me become a better communicator, collaborator, and problem solver. Participating in activities, taking responsibility, interacting with different people, and stepping into new challenges have helped me understand the importance of continuous personal and professional development.',
    tags: [
      'Personal Growth',
      'Adaptability',
      'Confidence',
      'Communication',
      'Professional Development',
    ],
    tools: [
      'Self-Learning',
      'Communication',
      'Collaboration',
      'Time Management',
    ],
    results: [
      'Focused on continuous personal development.',
      'Improved confidence in collaborative environments.',
      'Learned to adapt to new challenges.',
      'Developed a growth-oriented mindset.',
    ],
    liveUrl: '',
  },
];


const CURRENTLY_EXPLORING: PortfolioItem[] = [
  {
    id: 'explore-1',
    title: 'Advanced Full-Stack Development',
    subtitle: 'Going beyond basic web applications',
    category: 'Web Development',
    year: '2026',
    match: 100,
    durationOrStage: 'Currently Exploring',
    thumbnail:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    screenshots: [],
    shortDescription:
      'Exploring application architecture, scalable backend systems, advanced frontend development, and complete application workflows.',
    fullDescription:
      'I am interested in developing a deeper understanding of full-stack application development. My learning focuses on reusable architecture, efficient API design, authentication, database relationships, frontend-backend communication, and application performance. I want to understand not only how to build applications but also how to make them maintainable and scalable.',
    tags: [
      'Full-Stack Development',
      'Application Architecture',
      'API Design',
      'Authentication',
      'Scalability',
      'Performance',
    ],
    tools: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
    ],
    results: [
      'Exploring maintainable application architecture.',
      'Strengthening backend and frontend integration concepts.',
      'Learning better application development practices.',
    ],
    liveUrl: '',
  },
  {
    id: 'explore-2',
    title: 'Cloud Computing & DevOps',
    subtitle: 'Understanding the journey from code to production',
    category: 'Cloud Technology',
    year: '2026',
    match: 100,
    durationOrStage: 'Currently Exploring',
    thumbnail:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
    screenshots: [],
    shortDescription:
      'Learning about cloud platforms, deployment workflows, environment configuration, and application hosting.',
    fullDescription:
      'I am exploring how modern applications are deployed and maintained in production environments. My interests include cloud computing fundamentals, hosting platforms, environment variables, version control workflows, deployment pipelines, and monitoring. I want to understand the complete process of moving an application from development to production.',
    tags: [
      'Cloud Computing',
      'Deployment',
      'DevOps',
      'Hosting',
      'Version Control',
      'CI/CD Fundamentals',
    ],
    tools: [
      'Vercel',
      'Render',
      'Git',
      'GitHub',
    ],
    results: [
      'Exploring modern deployment workflows.',
      'Understanding development and production environments.',
      'Learning the fundamentals of application hosting.',
    ],
    liveUrl: '',
  },
  {
    id: 'explore-3',
    title: 'Data Engineering & Analytics',
    subtitle: 'Understanding data at scale',
    category: 'Data Technology',
    year: '2026',
    match: 100,
    durationOrStage: 'Currently Exploring',
    thumbnail:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    screenshots: [],
    shortDescription:
      'Exploring data processing, analytics workflows, distributed computing, and modern data platforms.',
    fullDescription:
      'I am interested in understanding how organizations collect, process, store, and analyze large datasets. I am exploring data engineering concepts, data pipelines, distributed processing, and analytics tools. My goal is to understand how raw data can be transformed into meaningful information for decision-making.',
    tags: [
      'Data Engineering',
      'Big Data',
      'Data Analytics',
      'Data Pipelines',
      'Distributed Computing',
    ],
    tools: [
      'Python',
      'SQL',
      'PySpark',
      'Databricks',
    ],
    results: [
      'Exploring data processing concepts.',
      'Developing familiarity with distributed data technologies.',
      'Understanding data analytics workflows.',
    ],
    liveUrl: '',
  },
  {
    id: 'explore-4',
    title: 'System Design & Architecture',
    subtitle: 'Thinking beyond individual features',
    category: 'Software Engineering',
    year: '2026',
    match: 100,
    durationOrStage: 'Currently Exploring',
    thumbnail:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    screenshots: [],
    shortDescription:
      'Understanding how software systems are structured to handle reliability, performance, and growing user demands.',
    fullDescription:
      'I want to improve my understanding of how real-world software systems are designed. My interests include client-server architecture, database design, caching, load balancing, real-time communication, scalability, and reliability. Exploring these topics helps me think about applications as complete systems rather than isolated features.',
    tags: [
      'System Design',
      'Software Architecture',
      'Scalability',
      'Caching',
      'Performance',
      'Reliability',
    ],
    tools: [
      'Node.js',
      'Redis',
      'PostgreSQL',
      'Socket.IO',
    ],
    results: [
      'Exploring scalable system architecture.',
      'Understanding performance and reliability concepts.',
      'Learning how application components work together.',
    ],
    liveUrl: '',
  },
  {
    id: 'explore-5',
    title: 'Artificial Intelligence & Data Technologies',
    subtitle: 'Exploring intelligent computing',
    category: 'Emerging Technologies',
    year: '2026',
    match: 100,
    durationOrStage: 'Area of Interest',
    thumbnail:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    screenshots: [],
    shortDescription:
      'Developing an understanding of artificial intelligence, machine learning fundamentals, and data-driven technologies.',
    fullDescription:
      'I am interested in understanding how artificial intelligence and machine learning technologies work. My exploration includes foundational machine learning concepts, data preparation, model training, neural networks, and practical applications of intelligent systems. I aim to build a strong understanding of the fundamentals before moving towards more advanced applications.',
    tags: [
      'Artificial Intelligence',
      'Machine Learning',
      'Neural Networks',
      'Data Science',
      'Emerging Technologies',
    ],
    tools: [
      'Python',
      'Machine Learning Fundamentals',
      'Data Analysis',
    ],
    results: [
      'Exploring foundational AI and ML concepts.',
      'Understanding data-driven problem-solving.',
      'Learning about practical applications of intelligent systems.',
    ],
    liveUrl: '',
  },
];

// ============================================================================
// CERTIFICATES GALLERY (CURVED 3D SCROLLING CAROUSEL)
// ============================================================================
// DROP YOUR CERTIFICATE IMAGES HERE:  public/certificates/
// Files expected: python.png, java.png, cpp.png, c.png, tally.png
interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  year: string;
  image: string;
  credentialUrl: string;
  description: string;
  skills: string[];
}

const CERTIFICATE_GALLERY: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Webcraft Hackathon 4.0',
    issuer: 'C. Abdul Hakeem College of Engineering & Technology',
    category: 'Hackathon',
    year: 'Aug 2026',
    image: `${BASE_URL}certificates/webcraft-hackathon.jpg`,
    credentialUrl: '',
    description:
      'Certificate of Participation awarded to Sai Niklesh V.D (AMCET) for outstanding participation in Webcraft Hackathon 4.0, organized by the Department of Computer Science and Engineering at CAHCET on August 25, 2026 (with CSI, IIC, IAENG & TÜV SÜD).',
    skills: ['Web Development', 'Hackathon', 'Rapid Prototyping'],
  },
  {
    id: 'cert-2',
    title: 'Environment Hackathon — IDS 2026',
    issuer: 'Young Indians (Yi) / CII & AMCET',
    category: 'Innovation Challenge',
    year: 'Apr 2026',
    image: `${BASE_URL}certificates/yuva-environment-hackathon.jpg`,
    credentialUrl: '',
    description:
      'Certificate of Participation in the Environment Hackathon under IDS 2026 – Yuva Innovation Challenge held on 6th April 2026 at Annai Mira College of Engineering & Technology, Ranipet, addressing the problem statement "What Happens to My Waste?".',
    skills: ['Sustainability Tech', 'Ideation', 'Problem Solving'],
  },
  {
    id: 'cert-3',
    title: "ICADT' 2025 Hackathon & Workshops",
    issuer: 'VIT Vellore (SCOPE & SCORE) • Springer',
    category: 'Conference & Hackathon',
    year: 'Oct 2025',
    image: `${BASE_URL}certificates/vit-icadt-2025.jpg`,
    credentialUrl: '',
    description:
      "Participated in the preconference National Level Hackathon and workshops (Data Visualization, AR & VR, HackLab, and AI Tools) during the International Conference on Advances in Digital Transformations (ICADT' 2025) on October 27–28, 2025 at VIT Vellore.",
    skills: ['AI Tools', 'Data Visualization', 'AR & VR', 'HackLab'],
  },
  {
    id: 'cert-4',
    title: 'Academic Excellence (90% • Rank II)',
    issuer: 'Annai Mira College of Engineering & Technology',
    category: 'Academic Merit',
    year: 'Sep 2025',
    image: `${BASE_URL}certificates/amcet-academic-excellence.jpg`,
    credentialUrl: '',
    description:
      'Certificate of Appreciation awarded to Sai Niklesh V.D (II Year B.Tech Artificial Intelligence & Data Science) for achieving 90% and Rank II in the III Semester Internal Assessment Test I held during September 2025.',
    skills: ['AI & Data Science', '90% Score', 'Rank II'],
  },
  {
    id: 'cert-5',
    title: 'Advanced Diploma in Java Programming (ADJP)',
    issuer: 'CSC Computer Software College',
    category: 'Grade A Diploma • Regd. 2587',
    year: 'Sep 2023',
    image: `${BASE_URL}certificates/csc-adjp.jpg`,
    credentialUrl: '',
    description:
      "Awarded Overall Grade A (Excellent) for completing the Advanced Diploma in Java Programming (20-Mar-2023 to 20-Jul-2023, Regd. No. 2587) at CSC Vellore–Sathuvachary, covering Logic Building with 'C', C++, HTML, Sun Java, RMI, and Servlets.",
    skills: ['Java', 'C', 'C++', 'HTML', 'RMI & Servlets'],
  },
  {
    id: 'cert-6',
    title: 'Diploma in Computer Application (DCA)',
    issuer: 'CSC Computer Software College',
    category: 'Grade A Diploma • Regd. 2474',
    year: 'Nov 2022',
    image: `${BASE_URL}certificates/csc-dca.jpg`,
    credentialUrl: '',
    description:
      'Awarded Overall Grade A (Excellent) for completing the Diploma in Computer Application (01-Apr-2022 to 01-Oct-2022, Regd. No. 2474) at CSC Vellore–Sathuvachary, covering MS-Windows, Word, Excel, Access, PowerPoint, Internet, and Tally.ERP 9 with GST.',
    skills: ['Tally.ERP 9 (GST)', 'MS Excel', 'MS Access', 'MS Office'],
  },
  {
    id: 'cert-7',
    title: 'JIT UTSAV 2020 — Project Expo',
    issuer: 'Jeppiaar Institute of Technology (IEEE & IIC)',
    category: 'Project Expo',
    year: 'Jan 2020',
    image: `${BASE_URL}certificates/jit-project-expo.jpg`,
    credentialUrl: '',
    description:
      "Certificate of Participation for showcasing a project at JIT UTSAV-2020 Project Expo held on 10.01.2020 at Jeppiaar Institute of Technology in association with IEEE and Institution's Innovation Council.",
    skills: ['Project Expo', 'IEEE', 'Innovation'],
  },
  {
    id: 'cert-8',
    title: 'Math Talent Test',
    issuer: 'Tamilnadu Science & Technology Centre',
    category: 'Aptitude & Math',
    year: 'Jan 2020',
    image: `${BASE_URL}certificates/tn-math-talent.jpg`,
    credentialUrl: '',
    description:
      'Certificate of Appreciation for active participation in the Math Talent Test organized by Tamilnadu Science and Technology Centre, Chennai at District Science Centre, Vellore on 05.01.2020 (Performance adjudged Good).',
    skills: ['Mathematics', 'Analytical Reasoning', 'Aptitude'],
  },
  {
    id: 'cert-9',
    title: 'Volleyball Junior Boys — Winner',
    issuer: 'Holy Cross Matriculation Hr. Sec. School',
    category: 'Certificate of Merit',
    year: 'Aug 2018',
    image: `${BASE_URL}certificates/holy-cross-volleyball.jpg`,
    credentialUrl: '',
    description:
      'Certificate of Merit awarded to Sai Niklesh V.D for being a Winner in Volleyball Junior Boys during the academic year 2018–2019 (Date: 24.08.2018).',
    skills: ['Teamwork', 'Sportsmanship', 'Leadership'],
  },
];


// ============================================================================
// SHARED PORTRAIT PARTICLE HELPERS (USED BY INTRO REVEAL & HERO PORTRAIT)
// ============================================================================

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  nx: number; // normalized target X [0..1] in portrait box for responsive resize
  ny: number; // normalized target Y [0..1] in portrait box for responsive resize
  r: number;
  g: number;
  b: number;
  color: string;
  size: number;
  alpha: number;
  delay: number;
  phase: number;
  driftAngle: number;
  driftRadius: number;
}

function computePortraitFit(
  containerW: number,
  containerH: number,
  portraitAspect: number,
  heightRatio: number,
  widthRatio: number
) {
  const maxH = containerH * heightRatio;
  const maxW = containerW * widthRatio;
  let drawW = maxH * portraitAspect;
  let drawH = maxH;
  if (drawW > maxW) {
    drawW = maxW;
    drawH = drawW / portraitAspect;
  }
  return {
    offsetX: (containerW - drawW) / 2,
    offsetY: (containerH - drawH) / 2,
    drawW,
    drawH,
  };
}

function extractPortraitParticles(
  img: HTMLImageElement,
  containerW: number,
  containerH: number,
  heightRatio: number,
  widthRatio: number,
  settledInitially = false
): { particles: Particle[]; portraitAspect: number; dotRadius: number } | null {
  // Ordered halftone dot-matrix resolution (zero random holes around eyes/features)
  const sampleW = containerW < 640 ? 185 : 235;
  const sampleH = Math.round((img.height / img.width) * sampleW);

  const offscreen = document.createElement('canvas');
  offscreen.width = sampleW;
  offscreen.height = sampleH;
  const oCtx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!oCtx) return null;

  oCtx.drawImage(img, 0, 0, sampleW, sampleH);
  const imgData = oCtx.getImageData(0, 0, sampleW, sampleH);
  const data = imgData.data;

  // 1. Border-seeded flood fill removes white studio background while keeping shirt collar
  const isBg = new Uint8Array(sampleW * sampleH);
  const visited = new Uint8Array(sampleW * sampleH);
  const queue = new Int32Array(sampleW * sampleH);
  let qHead = 0;
  let qTail = 0;

  const isNearWhite = (idx4: number) => {
    const r = data[idx4];
    const g = data[idx4 + 1];
    const b = data[idx4 + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return r > 224 && g > 224 && b > 224 && maxC - minC < 26;
  };

  const enqueueIfWhite = (x: number, y: number) => {
    const pIdx = y * sampleW + x;
    if (visited[pIdx]) return;
    visited[pIdx] = 1;
    if (isNearWhite(pIdx * 4)) {
      isBg[pIdx] = 1;
      queue[qTail++] = pIdx;
    }
  };

  for (let x = 0; x < sampleW; x++) {
    enqueueIfWhite(x, 0);
    enqueueIfWhite(x, sampleH - 1);
  }
  for (let y = 0; y < sampleH; y++) {
    enqueueIfWhite(0, y);
    enqueueIfWhite(sampleW - 1, y);
  }

  while (qHead < qTail) {
    const curr = queue[qHead++];
    const cx = curr % sampleW;
    const cy = (curr - cx) / sampleW;
    if (cx > 0) enqueueIfWhite(cx - 1, cy);
    if (cx < sampleW - 1) enqueueIfWhite(cx + 1, cy);
    if (cy > 0) enqueueIfWhite(cx, cy - 1);
    if (cy < sampleH - 1) enqueueIfWhite(cx, cy + 1);
  }

  // 2. Subject bounding box cropped to head & upper shoulders
  let minX = sampleW;
  let maxX = 0;
  let minY = sampleH;
  let maxY = 0;

  for (let y = 0; y < sampleH; y++) {
    for (let x = 0; x < sampleW; x++) {
      const pIdx = y * sampleW + x;
      if (!isBg[pIdx]) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) {
    minX = 0;
    maxX = sampleW - 1;
    minY = 0;
    maxY = sampleH - 1;
  }

  const subjectH = maxY - minY;
  const cropMinY = Math.max(0, minY - 1);
  const cropMaxY = Math.min(sampleH - 1, Math.round(minY + subjectH * 0.82));
  const cropMinX = Math.max(0, minX - 1);
  const cropMaxX = Math.min(sampleW - 1, maxX + 1);
  const cropW = Math.max(1, cropMaxX - cropMinX);
  const cropH = Math.max(1, cropMaxY - cropMinY);
  const portraitAspect = cropW / cropH;

  const { offsetX, offsetY, drawW, drawH } = computePortraitFit(
    containerW,
    containerH,
    portraitAspect,
    heightRatio,
    widthRatio
  );

  // 3. Ordered brick-grid sampling preserving true RGB colors & facial contrast
  const step = 2;
  const cols = Math.max(1, cropW / step);
  const baseDotRadius = Math.max(1.15, Math.min(2.35, (drawW / cols) * 0.44));
  const centerNormX = 0.5;
  const centerNormY = 0.41;
  const particles: Particle[] = [];

  for (let y = cropMinY, rowIdx = 0; y <= cropMaxY; y += step, rowIdx++) {
    // Subtle hexagonal stagger on alternate rows for smooth photographic dot-matrix look
    const rowShift = rowIdx % 2 === 1 ? 1 : 0;
    for (let x = cropMinX + rowShift; x <= cropMaxX; x += step) {
      const pIdx = y * sampleW + x;
      if (isBg[pIdx]) continue;

      const idx4 = pIdx * 4;
      let r = data[idx4];
      let g = data[idx4 + 1];
      let b = data[idx4 + 2];

      const nx = (x - cropMinX) / cropW;
      const ny = (y - cropMinY) / cropH;
      const distFromFaceCenter = Math.hypot(nx - centerNormX, ny - centerNormY);
      const isFaceCore = distFromFaceCenter < 0.34;
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      // Keep face core (eyes, brows, nose, lips) 100% natural contrast;
      // gently lift very dark hair/suit slightly so texture reads cleanly on dark bg.
      if (!isFaceCore && lum < 0.24) {
        r = Math.min(255, Math.round(r * 1.15 + 16));
        g = Math.min(255, Math.round(g * 1.15 + 18));
        b = Math.min(255, Math.round(b * 1.18 + 22));
      } else if (isFaceCore) {
        r = Math.min(255, Math.round(r * 1.04));
        g = Math.min(255, Math.round(g * 1.04));
        b = Math.min(255, Math.round(b * 1.04));
      }

      // Organic bottom fade along lower torso
      const bottomFade = ny > 0.85 ? Math.max(0.08, 1 - (ny - 0.85) / 0.15) : 1;
      const alpha = Math.min(0.98, 0.96 * bottomFade);

      const tx = offsetX + nx * drawW;
      const ty = offsetY + ny * drawH;
      const sx = settledInitially ? tx : Math.random() * containerW;
      const sy = settledInitially ? ty : Math.random() * containerH;
      const delay = Math.min(1.05, distFromFaceCenter * 0.95 + Math.random() * 0.35);

      particles.push({
        x: sx,
        y: sy,
        vx: 0,
        vy: 0,
        sx,
        sy,
        tx,
        ty,
        nx,
        ny,
        r,
        g,
        b,
        color: `rgb(${r},${g},${b})`,
        size: baseDotRadius,
        alpha,
        delay,
        phase: Math.random() * Math.PI * 2,
        driftAngle: Math.random() * Math.PI * 2,
        driftRadius: 10 + Math.random() * 22,
      });
    }
  }

  return { particles, portraitAspect, dotRadius: baseDotRadius };
}

// ============================================================================
// COMPONENT 1A: CINEMATIC HTML CANVAS FACE REVEAL INTRO
// ============================================================================

interface FaceRevealIntroProps {
  imageSrc: string;
  onComplete: () => void;
}

const FaceRevealIntro: React.FC<FaceRevealIntroProps> = ({
  imageSrc,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phaseOpacity, setPhaseOpacity] = useState(1);
  const completedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      onComplete();
      return;
    }

    let animationFrameId = 0;
    let isCancelled = false;
    let particles: Particle[] = [];
    let portraitAspect = 1;
    let dotRadius = 1.6;
    let startTime = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length > 0) {
        const { offsetX, offsetY, drawW, drawH } = computePortraitFit(
          vw,
          vh,
          portraitAspect,
          vw < 640 ? 0.66 : 0.78,
          vw < 640 ? 0.88 : 0.62
        );
        const approxCols = vw < 640 ? 115 : 145;
        dotRadius = Math.max(1.15, Math.min(2.35, (drawW / approxCols) * 0.44));
        for (const p of particles) {
          p.tx = offsetX + p.nx * drawW;
          p.ty = offsetY + p.ny * drawH;
          p.size = dotRadius;
        }
      }
    };

    const finishIntro = () => {
      if (completedRef.current || isCancelled) return;
      completedRef.current = true;
      setPhaseOpacity(0);
      window.setTimeout(() => {
        if (!isCancelled) onComplete();
      }, 850);
    };

    const SCATTER_DRIFT_END = 0.65;
    const ASSEMBLE_DURATION = 3.1;
    const HOLD_UNTIL = 6.4;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const renderFrame = (timestamp: number) => {
      if (isCancelled) return;
      if (!startTime) startTime = timestamp;

      const elapsed = (timestamp - startTime) / 1000;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, vw, vh);

      const repulsionRadius = vw < 640 ? 75 : 105;
      const repulsionRadiusSq = repulsionRadius * repulsionRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let colorMix = 0;

        if (elapsed < SCATTER_DRIFT_END + p.delay * 0.45) {
          const driftT = elapsed * 1.4 + p.phase;
          const targetDriftX = p.sx + Math.cos(p.driftAngle + driftT) * p.driftRadius;
          const targetDriftY = p.sy + Math.sin(p.driftAngle + driftT) * p.driftRadius;
          p.x += (targetDriftX - p.x) * 0.08;
          p.y += (targetDriftY - p.y) * 0.08;
        } else {
          const localElapsed = elapsed - (SCATTER_DRIFT_END + p.delay * 0.45);
          const progress = Math.min(1, localElapsed / ASSEMBLE_DURATION);
          const eased = easeOutCubic(progress);
          colorMix = Math.min(1, Math.max(0, (progress - 0.3) / 0.7));

          const desiredX = p.sx + (p.tx - p.sx) * eased;
          const desiredY = p.sy + (p.ty - p.sy) * eased;
          const springK = progress < 1 ? 0.16 : 0.13;

          p.vx = (p.vx + (desiredX - p.x) * springK) * 0.76;
          p.vy = (p.vy + (desiredY - p.y) * springK) * 0.76;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < repulsionRadiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = Math.pow(1 - dist / repulsionRadius, 1.6) * 14.5;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.x += p.vx;
          p.y += p.vy;
        }

        const fadeIn = Math.min(1, elapsed / 0.45);
        ctx.globalAlpha = Math.min(1, p.alpha * fadeIn);

        if (colorMix <= 0.02) {
          ctx.fillStyle = '#ffffff';
        } else if (colorMix >= 0.99) {
          ctx.fillStyle = p.color;
        } else {
          const cr = Math.round(255 + (p.r - 255) * colorMix);
          const cg = Math.round(255 + (p.g - 255) * colorMix);
          const cb = Math.round(255 + (p.b - 255) * colorMix);
          ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        }

        const radius = colorMix < 0.3 ? Math.max(1.1, p.size * 0.72) : p.size;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (elapsed >= HOLD_UNTIL) {
        finishIntro();
        return;
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    const img = new Image();
    if (imageSrc.startsWith('http')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      if (isCancelled) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const extracted = extractPortraitParticles(
        img,
        vw,
        vh,
        vw < 640 ? 0.66 : 0.78,
        vw < 640 ? 0.88 : 0.62,
        false
      );
      if (!extracted) {
        finishIntro();
        return;
      }
      particles = extracted.particles;
      portraitAspect = extracted.portraitAspect;
      dotRadius = extracted.dotRadius;
      animationFrameId = window.requestAnimationFrame(renderFrame);
    };
    img.onerror = () => {
      finishIntro();
    };
    img.src = imageSrc;

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [imageSrc, onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black transition-opacity duration-700 ease-out"
      style={{ opacity: phaseOpacity }}
      aria-label="Cinematic particle face reveal intro"
    >
      <canvas ref={canvasRef} className="block h-full w-full touch-none" />
    </div>
  );
};

// ============================================================================
// COMPONENT 1B: PERMANENT HERO BILLBOARD COLOR DOTS PORTRAIT
// ============================================================================
// Displays Sai Niklesh's portrait permanently on the right side of the Hero
// Billboard using real RGB color dots for realistic facial detail & eyes.

const HeroDotsPortrait: React.FC<{ imageSrc: string }> = ({ imageSrc }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let isCancelled = false;
    let particles: Particle[] = [];
    let portraitAspect = 1;
    let cw = container.clientWidth || 480;
    let ch = container.clientHeight || 520;
    let startTime = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const syncCanvasSize = () => {
      cw = Math.max(1, container.clientWidth);
      ch = Math.max(1, container.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      canvas.style.width = `${cw}px`;
      canvas.style.height = `${ch}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length > 0) {
        const { offsetX, offsetY, drawW, drawH } = computePortraitFit(
          cw,
          ch,
          portraitAspect,
          0.86,
          0.88
        );
        const approxCols = cw < 420 ? 105 : 140;
        const newRadius = Math.max(1.15, Math.min(2.25, (drawW / approxCols) * 0.44));
        for (const p of particles) {
          p.tx = offsetX + p.nx * drawW;
          p.ty = offsetY + p.ny * drawH;
          p.size = newRadius;
        }
      }
    };

    const renderFrame = (timestamp: number) => {
      if (isCancelled) return;
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;

      ctx.clearRect(0, 0, cw, ch);

      const repulsionRadius = cw < 420 ? 68 : 95;
      const repulsionRadiusSq = repulsionRadius * repulsionRadius;
      const fadeIn = Math.min(1, elapsed / 0.7);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const desiredX = p.tx;
        const desiredY = p.ty;

        p.vx = (p.vx + (desiredX - p.x) * 0.14) * 0.75;
        p.vy = (p.vy + (desiredY - p.y) * 0.14) * 0.75;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repulsionRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = Math.pow(1 - dist / repulsionRadius, 1.6) * 13;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        ctx.globalAlpha = Math.min(1, p.alpha * fadeIn);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    syncCanvasSize();
    const resizeObserver = new ResizeObserver(syncCanvasSize);
    resizeObserver.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const rx = e.clientX - rect.left;
      const ry = e.clientY - rect.top;
      if (rx >= -40 && rx <= rect.width + 40 && ry >= -40 && ry <= rect.height + 40) {
        pointer.x = rx;
        pointer.y = ry;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    const img = new Image();
    if (imageSrc.startsWith('http')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      if (isCancelled) return;
      syncCanvasSize();
      const extracted = extractPortraitParticles(
        img,
        cw,
        ch,
        0.86,
        0.88,
        true
      );
      if (!extracted) return;
      particles = extracted.particles;
      portraitAspect = extracted.portraitAspect;
      animationFrameId = window.requestAnimationFrame(renderFrame);
    };
    img.src = imageSrc;

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [imageSrc]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-14 right-0 z-[5] h-[40vh] w-full opacity-90 md:bottom-0 md:h-auto md:w-[54%] md:opacity-95 lg:w-[48%]"
    >
      {/* Dark radial backdrop behind dots so the color dot portrait stands out crisply */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(16,16,16,0.88) 0%, rgba(20,20,20,0.52) 48%, transparent 76%)',
        }}
      />
      <canvas
        ref={canvasRef}
        className="relative block h-full w-full"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 10%, black 80%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 10%, black 80%, transparent 100%)',
        }}
      />
    </div>
  );
};

// ============================================================================
// COMPONENT 2: PROFILE SCREEN ("Who's watching?")
// ============================================================================

interface ProfileScreenProps {
  onSelectProfile: (role: VisitorRole) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onSelectProfile }) => {
  const roles: VisitorRole[] = ['Recruiter', 'Client', 'Collaborator'];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="relative flex min-h-screen flex-col items-center justify-center bg-[#141414] px-6 py-12"
      aria-label="Visitor profile selection"
    >
      {/* Subtle Netflix red ambient top glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(229,9,20,0.45), transparent 70%)',
        }}
      />

      {/* Brand Wordmark */}
      <div className="absolute left-6 top-6 sm:left-12 sm:top-8">
        <span
          className="text-2xl font-black tracking-wider text-[#E50914] sm:text-3xl"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          {PROFILE_INFO.brandLogo}
        </span>
      </div>

      <motion.div
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="relative z-10 w-full max-w-4xl text-center"
      >
        <h1 className="mb-3 text-3xl font-medium tracking-tight text-white sm:text-5xl">
          Who&apos;s watching?
        </h1>
        <p className="mb-10 text-sm text-[#B3B3B3] sm:mb-14 sm:text-base">
          Choose your viewer profile to tailor {PROFILE_INFO.fullName}&apos;s portfolio
        </p>

        <div className="mx-auto grid max-w-2xl grid-cols-3 gap-2.5 sm:gap-5 md:gap-8">
          {roles.map((role, index) => {
            const profile = VISITOR_PROFILES[role];
            const Icon = profile.icon;
            return (
              <motion.button
                key={role}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.16 + index * 0.08 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectProfile(role)}
                className="group flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] focus-visible:ring-offset-4 focus-visible:ring-offset-[#141414]"
              >
                <div
                  className={`relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-md border-2 border-transparent bg-gradient-to-br ${profile.avatarBg} shadow-2xl transition-all duration-200 group-hover:border-white sm:h-28 sm:w-28 md:h-36 md:w-36`}
                >
                  {/* Classic Netflix smiling avatar eyes + icon accent */}
                  <div className="flex flex-col items-center gap-1.5 text-white md:gap-2">
                    <Icon className="h-8 w-8 drop-shadow-md transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10 md:h-12 md:w-12" />
                    <div className="flex items-center gap-2 opacity-80 md:gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>

                <span className="mt-2.5 text-xs font-medium text-[#B3B3B3] transition-colors group-hover:text-white sm:text-base md:mt-4 md:text-lg">
                  {profile.label}
                </span>
                <span className="mt-0.5 max-md:line-clamp-2 text-[10px] leading-tight text-[#737373] transition-colors group-hover:text-[#B3B3B3] sm:text-xs md:mt-1">
                  {profile.subtitle}
                </span>
              </motion.button>
            );
          })}
        </div>

        <p className="mt-12 text-xs tracking-widest text-[#666666] uppercase">
          {PROFILE_INFO.profession} • {PROFILE_INFO.tagline}
        </p>
      </motion.div>
    </motion.section>
  );
};

// ============================================================================
// COMPONENT 5: NETFLIX-STYLE PROJECT & CREDENTIAL DETAIL MODAL
// ============================================================================

interface DetailModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ item, onClose }) => {
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    setActiveScreenshot(0);
    setHeroImgFailed(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  const screenshots =
    item.screenshots.length > 0
      ? item.screenshots
      : [{ url: item.thumbnail, alt: item.title }];
  const currentShot = screenshots[activeScreenshot] ?? screenshots[0];
  const showBannerFallback = !currentShot.url || heroImgFailed;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      style={{ perspective: '1400px' }}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overscroll-contain bg-black/85 px-3 py-4 backdrop-blur-md sm:px-6 sm:py-10"
    >
      {/* Cinematic Red Warp Shockwave on Expansion */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0.35, opacity: 0.85 }}
        animate={{ scale: 2.3, opacity: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="pointer-events-none fixed top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#E50914]/60 shadow-[0_0_90px_rgba(229,9,20,0.65)]"
      />

      <motion.div
        initial={{ scale: 0.62, y: 55, rotateX: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, rotateX: 0, opacity: 1 }}
        exit={{ scale: 0.78, y: 30, rotateX: -10, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 210, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-[#181818] text-white shadow-[0_32px_100px_rgba(229,9,20,0.22)] ring-1 ring-white/15"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail modal"
          className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#141414]/90 text-white ring-1 ring-white/25 transition-colors hover:bg-[#E50914] hover:ring-[#E50914] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Hero Preview Banner */}
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          {!showBannerFallback ? (
            <img
              src={currentShot.url}
              alt={currentShot.alt}
              onError={() => setHeroImgFailed(true)}
              className={`h-full w-full ${item.imageContain ? 'object-contain p-2 sm:p-4' : 'object-cover'
                }`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#232323] via-[#161616] to-[#2c090d]">
              <BadgeCheck className="h-16 w-16 text-[#E50914]/35" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/45 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded bg-[#E50914] px-2 py-0.5 uppercase tracking-wider">
                {item.category}
              </span>
              <span className="text-[#46d369]">{item.match}% Match</span>
              <span className="text-[#B3B3B3]">{item.year}</span>
              <span className="rounded border border-white/30 px-1.5 py-0.5 text-[11px] text-[#E5E5E5]">
                {item.durationOrStage}
              </span>
            </div>
            <h2
              id="modal-project-title"
              className="text-2xl font-bold tracking-wide text-white sm:text-5xl"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {item.title}
            </h2>
            <p className="mt-1 text-sm text-[#D4D4D4]">{item.subtitle}</p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="grid gap-6 p-4 sm:grid-cols-3 sm:gap-8 sm:p-8">
          <div className="space-y-6 sm:col-span-2">
            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-[#808080]">
                Overview
              </h3>
              <p className="text-sm leading-relaxed text-[#E5E5E5] sm:text-base">
                {item.fullDescription}
              </p>
            </div>

            {/* Measurable Results */}
            <div>
              <h3 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#808080]">
                <Award className="h-4 w-4 text-[#E50914]" />
                Key Results & Impact
              </h3>
              <ul className="space-y-2">
                {item.results.map((res) => (
                  <li
                    key={res}
                    className="flex items-start gap-2.5 text-sm text-[#D4D4D4]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#46d369]" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Screenshot Switcher */}
            {screenshots.length > 1 && (
              <div>
                <h3 className="mb-2.5 text-xs font-bold uppercase tracking-widest text-[#808080]">
                  Screenshots
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {screenshots.map((shot, idx) => (
                    <button
                      key={shot.url}
                      type="button"
                      onClick={() => setActiveScreenshot(idx)}
                      className={`overflow-hidden rounded-md border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${idx === activeScreenshot
                        ? 'border-[#E50914] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                        }`}
                    >
                      <img
                        src={shot.url}
                        alt={shot.alt}
                        loading="lazy"
                        className="aspect-video w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Meta */}
          <div className="space-y-6">
            {item.tools.length > 0 && (
              <div>
                <h3 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#808080]">
                  <Layers className="h-4 w-4 text-[#E50914]" />
                  Tech & Tools Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-white/15 bg-[#262626] px-2.5 py-1 text-xs font-medium text-[#E5E5E5]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-[#808080]">
                Tags
              </h3>
              <p className="text-xs text-[#B3B3B3]">
                {item.tags.join(' • ')}
              </p>
            </div>

            {item.liveUrl && (
              <div className="pt-2">
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#E50914] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b80710] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Open Project Link</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ============================================================================
// COMPONENT 6: SHOWREEL / ABOUT MODAL (HERO "PLAY SHOWREEL" & "MORE INFO")
// ============================================================================

interface ShowreelModalProps {
  mode: 'showreel' | 'bio' | null;
  visitorRole: VisitorRole;
  onClose: () => void;
  onSelectProject: (item: PortfolioItem) => void;
}

const ShowreelModal: React.FC<ShowreelModalProps> = ({
  mode,
  visitorRole,
  onClose,
  onSelectProject,
}) => {
  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mode, onClose]);

  if (!mode) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'showreel' ? 'Engineering Showreel' : 'About Sai Niklesh VD'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/85 p-3 backdrop-blur-sm sm:p-4"
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-xl bg-[#181818] p-4 text-white shadow-2xl ring-1 ring-white/15 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white ring-1 ring-white/20 hover:bg-[#E50914]"
        >
          <X className="h-5 w-5" />
        </button>

        {mode === 'showreel' ? (
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded bg-[#E50914]/20 px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E50914]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Showreel • {visitorRole} Cut
            </div>
            <h2
              className="text-3xl tracking-wide sm:text-4xl"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              SAI NIKLESH VD — ENGINEERING HIGHLIGHTS
            </h2>
            <p className="mt-2 text-sm text-[#B3B3B3]">
              A quick 3-episode highlight reel of my flagship AI, computer vision, and full-stack engineering builds. Select any highlight to inspect full architecture & results.
            </p>

            {/* Animated Reel Cards */}
            <div className="mt-6 space-y-3">
              {PROJECTS_DONE.slice(0, 3).map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProject(proj);
                  }}
                  className="group flex w-full flex-col gap-4 rounded-lg bg-[#222222] p-3 text-left transition-colors hover:bg-[#2c2c2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] sm:flex-row sm:items-center"
                >
                  <span className="hidden w-6 text-center text-lg font-bold text-[#808080] sm:block">
                    0{idx + 1}
                  </span>
                  <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded sm:w-40">
                    <img
                      src={proj.thumbnail}
                      alt={proj.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                      <Play className="h-7 w-7 fill-white text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-white">{proj.title}</h3>
                      <span className="text-xs font-semibold text-[#46d369]">
                        {proj.match}% Match
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[#B3B3B3]">
                      {proj.shortDescription}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <img
                src={PORTRAIT_IMAGE_URL}
                alt="Portrait of Sai Niklesh VD"
                className="h-24 w-24 rounded-lg object-cover object-top ring-2 ring-[#E50914]"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                  {PROFILE_INFO.profession}
                </p>
                <h2
                  className="text-3xl tracking-wide sm:text-4xl"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {PROFILE_INFO.fullName}
                </h2>
                <p className="text-sm text-[#D4D4D4]">{PROFILE_INFO.tagline}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
              I design and engineer intelligent software systems—combining applied machine learning, retrieval-augmented generation, computer vision, and responsive React + TypeScript interfaces. As Student Joint Secretary of the Indian Data Club (IDC) at AMCET, I also mentor peers, organize technical workshops, and champion practical AI engineering.
            </p>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-[#232323] p-4">
                <Code2 className="mb-2 h-5 w-5 text-[#E50914]" />
                <p className="text-sm font-bold">Full-Stack Craft</p>
                <p className="mt-1 text-xs text-[#B3B3B3]">
                  React, TypeScript, Vite, Tailwind, FastAPI & PostgreSQL.
                </p>
              </div>
              <div className="rounded-lg bg-[#232323] p-4">
                <Cpu className="mb-2 h-5 w-5 text-[#E50914]" />
                <p className="text-sm font-bold">Applied AI Systems</p>
                <p className="mt-1 text-xs text-[#B3B3B3]">
                  LLMs, hybrid RAG, vector search & edge computer vision.
                </p>
              </div>
              <div className="rounded-lg bg-[#232323] p-4">
                <Terminal className="mb-2 h-5 w-5 text-[#E50914]" />
                <p className="text-sm font-bold">IDC AMCET Leader</p>
                <p className="mt-1 text-xs text-[#B3B3B3]">
                  Driving data science workshops, events & mentorship.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="inline-flex items-center gap-2 rounded bg-white px-4 py-2 text-xs font-bold text-black hover:bg-neutral-200"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>
              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#262626] px-4 py-2 text-xs font-bold text-white hover:bg-[#333333]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

// ============================================================================
// COMPONENT 6B: CURVED 3D SCROLLING CERTIFICATIONS CAROUSEL
// ============================================================================

interface CertificationsCurvedCarouselProps {
  items: CertificateItem[];
  onSelectCertificate: (item: PortfolioItem) => void;
}

const CertificationsCurvedCarousel: React.FC<
  CertificationsCurvedCarouselProps
> = ({ items, onSelectCertificate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollPosRef = useRef(0);
  const targetSnapRef = useRef<number | null>(null);
  const hoveredCardRef = useRef(false);
  const autoPlayRef = useRef(isAutoPlaying);
  const touchStartX = useRef<number | null>(null);

  const count = items.length;

  useEffect(() => {
    autoPlayRef.current = isAutoPlaying;
  }, [isAutoPlaying]);

  const stepIndex = useCallback(
    (delta: number) => {
      const base =
        targetSnapRef.current !== null
          ? targetSnapRef.current
          : Math.round(scrollPosRef.current);
      targetSnapRef.current = base + delta;
    },
    []
  );

  const jumpToIndex = useCallback(
    (targetIdx: number) => {
      const current = scrollPosRef.current;
      const wrappedCurrent = ((current % count) + count) % count;
      let diff = targetIdx - wrappedCurrent;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;
      targetSnapRef.current = Math.round(current + diff);
    },
    [count]
  );

  // Continuous 60fps curved 3D conveyor loop
  useEffect(() => {
    if (count === 0) return;
    let frameId = 0;
    let lastTime = 0;
    let lastReportedDot = 0;

    const tick = (timestamp: number) => {
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
      lastTime = timestamp;

      if (targetSnapRef.current !== null) {
        const diffToTarget = targetSnapRef.current - scrollPosRef.current;
        if (Math.abs(diffToTarget) < 0.005) {
          scrollPosRef.current = targetSnapRef.current;
          targetSnapRef.current = null;
        } else {
          scrollPosRef.current += diffToTarget * Math.min(1, dt * 8.5);
        }
      } else if (autoPlayRef.current && !hoveredCardRef.current) {
        // Smooth continuous curved motion (~0.32 cards/sec)
        scrollPosRef.current += dt * 0.32;
      }

      const stageW = stageRef.current?.clientWidth ?? window.innerWidth;
      const spacing = stageW < 640 ? Math.max(152, stageW * 0.46) : stageW < 1024 ? 275 : 340;
      const pos = scrollPosRef.current;

      const nearestDot = ((Math.round(pos) % count) + count) % count;
      if (nearestDot !== lastReportedDot) {
        lastReportedDot = nearestDot;
        setActiveIndex(nearestDot);
      }

      for (let idx = 0; idx < count; idx++) {
        const el = cardRefs.current[idx];
        if (!el) continue;

        let diff = (((idx - pos) % count) + count) % count;
        if (diff > count / 2) diff -= count;

        const absD = Math.abs(diff);
        if (absD > 2.75) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        const tx = diff * spacing;
        const ty = Math.pow(absD, 1.55) * 26;
        const tz = -absD * 135;
        const rotY = diff * -22;
        const scale = Math.max(0.72, 1.04 - absD * 0.14);
        const opacity = Math.max(0, 1 - Math.pow(absD / 2.75, 1.65));
        const zIndex = Math.round(50 - absD * 10);

        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [count]);

  const openCertInModal = (cert: CertificateItem) => {
    const displayYear =
      cert.year && cert.year !== 'YEAR_TO_UPDATE' ? cert.year : 'Verified';
    onSelectCertificate({
      id: cert.id,
      title: cert.title,
      subtitle: `${cert.issuer} • ${cert.category}`,
      category: 'Certification',
      year: displayYear,
      match: 100,
      durationOrStage: cert.category,
      thumbnail: cert.image,
      screenshots: [{ url: cert.image, alt: `${cert.title} certificate` }],
      shortDescription: cert.description,
      fullDescription: cert.description,
      tags: ['Certification', cert.issuer, cert.category],
      tools: cert.skills,
      results: [
        `Issued by ${cert.issuer}`,
        `Category: ${cert.category}`,
      ],
      liveUrl: cert.credentialUrl,
      imageContain: true,
    });
  };

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative scroll-mt-20 overflow-hidden py-8 sm:py-16"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (Math.abs(delta) > 40) {
          stepIndex(delta < 0 ? 1 : -1);
        }
        touchStartX.current = null;
      }}
    >
      {/* Ambient curved stage glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-80 -translate-y-1/2 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(229,9,20,0.28) 0%, transparent 70%)',
        }}
      />

      {/* Section Header */}
      <div className="mx-auto mb-5 flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 sm:mb-6 sm:px-12">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2
            id="certifications-heading"
            className="text-lg font-bold tracking-wide text-white sm:text-2xl"
          >
            Certifications
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={
              isAutoPlaying
                ? 'Pause curved certification scroll'
                : 'Play curved certification scroll'
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1c1c1c] px-3 py-1.5 text-xs font-medium text-[#D4D4D4] transition-colors hover:border-white/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            {isAutoPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#E50914]" />
                <span>Pause Curve</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-[#E50914] text-[#E50914]" />
                <span>Auto Scroll</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => stepIndex(-1)}
            aria-label="Previous certificate"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#1c1c1c] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => stepIndex(1)}
            aria-label="Next certificate"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#1c1c1c] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* 3D Curved Carousel Stage */}
      <div
        ref={stageRef}
        className="relative mx-auto flex h-[290px] w-full touch-pan-y items-center justify-center sm:h-[385px] md:h-[420px]"
        style={{ perspective: '1350px' }}
      >
        {items.map((cert, idx) => {
          const imgMissing = Boolean(failedImages[cert.id]);
          const displayYear =
            cert.year && cert.year !== 'YEAR_TO_UPDATE' ? cert.year : 'Certified';
          const isCenter = idx === activeIndex;

          return (
            <article
              key={cert.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                hoveredCardRef.current = true;
              }}
              onMouseLeave={() => {
                hoveredCardRef.current = false;
              }}
              onClick={() => openCertInModal(cert)}
              role="button"
              tabIndex={0}
              aria-label={`${cert.title} from ${cert.issuer}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openCertInModal(cert);
                }
              }}
              style={{
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
              }}
              className={`group absolute w-[225px] cursor-pointer overflow-hidden rounded-xl border bg-[#191919] shadow-2xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] sm:w-[340px] md:w-[400px] ${isCenter
                ? 'border-[#E50914]/70 shadow-[0_24px_60px_rgba(0,0,0,0.85)]'
                : 'border-white/10 hover:border-white/35'
                }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0c0c]">
                {!imgMissing ? (
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
                    }
                    className="h-full w-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1f1f1f] via-[#171717] to-[#260b0e] p-5 text-center">
                    <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-[#E50914]/50 bg-[#E50914]/15 text-[#E50914]">
                      <BadgeCheck className="h-6 w-6" />
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#E50914]">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 text-sm font-bold text-white sm:text-base">
                      {cert.title}
                    </p>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191919] via-transparent to-black/25" />

                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  <BadgeCheck className="h-3 w-3 text-[#E50914]" />
                  {displayYear}
                </span>
              </div>

              <div className="p-3.5 sm:p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-xs font-semibold uppercase tracking-wider text-[#E50914]">
                    {cert.issuer}
                  </p>
                  <span className="shrink-0 text-[10px] text-[#808080]">
                    {cert.category}
                  </span>
                </div>
                <h3 className="mt-1 truncate text-base font-bold text-white sm:text-lg">
                  {cert.title}
                </h3>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-wrap gap-1.5">
                    {cert.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-[#E5E5E5]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-xs font-semibold text-white group-hover:text-[#E50914]">
                    View →
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Curved Arc Pagination Dots */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 px-4">
        {items.map((cert, idx) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => jumpToIndex(idx)}
            aria-label={`Select certificate ${idx + 1}: ${cert.title}`}
            className={`h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${idx === activeIndex
              ? 'w-7 bg-[#E50914]'
              : 'w-2 bg-neutral-600 hover:bg-neutral-400'
              }`}
          />
        ))}
      </div>
    </section>
  );
};

// ============================================================================
// COMPONENT 6C: INTERACTIVE CODING JOURNEY CHAPTER TIMELINE
// ============================================================================

const CodingJourneyTimeline: React.FC<{
  items: PortfolioItem[];
  onSelect: (item: PortfolioItem) => void;
}> = ({ items, onSelect }) => {
  const [activeStep, setActiveStep] = useState(0);
  const activeItem = items[activeStep] ?? items[0];

  return (
    <motion.section
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      aria-labelledby="coding-journey-heading"
      className="mx-auto w-full px-4 py-8 sm:px-12 sm:py-12"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 sm:mb-6">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2
            id="coding-journey-heading"
            className="text-lg font-bold tracking-wide text-white sm:text-2xl"
          >
            Coding Journey
          </h2>
        </div>
        <span className="rounded-full border border-[#E50914]/40 bg-[#E50914]/15 px-3 py-1 text-xs font-bold text-[#E50914]">
          Chapter 0{activeStep + 1} / 0{items.length}
        </span>
      </div>

      {/* Interactive Chapter Stepper Rail with gliding layoutId pill */}
      <div className="relative mb-6 flex touch-pan-x gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item, idx) => {
          const isActive = idx === activeStep;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`relative flex flex-none items-center gap-2.5 overflow-hidden rounded-lg border px-4 py-2.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${isActive
                ? 'border-[#E50914] text-white'
                : 'border-white/10 bg-[#1a1a1a] text-[#B3B3B3] hover:border-white/30 hover:text-white'
                }`}
            >
              {isActive && (
                <motion.span
                  layoutId="active-journey-pill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 bg-[#E50914]/18"
                />
              )}
              <span
                className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${isActive
                  ? 'bg-[#E50914] text-white'
                  : 'bg-white/10 text-[#B3B3B3]'
                  }`}
              >
                {idx + 1}
              </span>
              <span className="relative z-10 whitespace-nowrap text-xs font-semibold sm:text-sm">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Featured Active Chapter Card with smooth cross-slide transition */}
      <AnimatePresence mode="wait">
        {activeItem && (
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="grid overflow-hidden rounded-xl border border-white/10 bg-[#181818] shadow-2xl lg:grid-cols-12"
          >
            <div className="relative aspect-video overflow-hidden bg-black lg:col-span-5 lg:aspect-auto lg:min-h-[290px]">
              <img
                src={activeItem.thumbnail}
                alt={activeItem.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-black/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/25 lg:to-[#181818]" />
              <span className="absolute left-4 top-4 rounded bg-[#E50914] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                Episode 0{activeStep + 1} • {activeItem.category}
              </span>
            </div>

            <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-7 lg:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                  {activeItem.subtitle}
                </p>
                <h3
                  className="mt-1 text-2xl font-bold tracking-wide text-white sm:text-4xl"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {activeItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
                  {activeItem.fullDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeItem.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-white/15 bg-[#242424] px-2.5 py-1 text-xs font-medium text-white"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-3 text-xs text-[#46d369]">
                  {activeItem.results.slice(0, 2).map((res) => (
                    <span key={res} className="inline-flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5" />
                      {res}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelect(activeItem)}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-bold text-black transition-transform hover:scale-105 hover:bg-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                >
                  <Play className="h-3.5 w-3.5 fill-black" />
                  Inspect Chapter
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

// ============================================================================
// COMPONENT 6D: DOCUMENTARY BENTO GRID ("BEYOND THE SCREEN")
// ============================================================================

const BeyondScreenBento: React.FC<{
  items: PortfolioItem[];
  onSelect: (item: PortfolioItem) => void;
}> = ({ items, onSelect }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55 }}
      aria-labelledby="beyond-screen-heading"
      className="mx-auto w-full px-4 py-8 sm:px-12 sm:py-12"
    >
      <div className="mb-5 flex flex-wrap items-baseline gap-3 sm:mb-6">
        <h2
          id="beyond-screen-heading"
          className="text-lg font-bold tracking-wide text-white sm:text-2xl"
        >
          Beyond The Screen
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        {items.map((item, idx) => {
          const isFeatured = idx === 0;
          const spanClass = isFeatured
            ? 'lg:col-span-3 lg:row-span-2 min-h-[250px] sm:min-h-[300px] lg:min-h-[380px]'
            : idx === 1
              ? 'lg:col-span-3 min-h-[190px] sm:min-h-[210px]'
              : 'lg:col-span-2 min-h-[190px] sm:min-h-[210px]';

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5, scale: 1.01 }}
              onClick={() => onSelect(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(item);
                }
              }}
              className={`group relative cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a] shadow-xl transition-colors hover:border-[#E50914]/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${spanClass}`}
            >
              <img
                src={item.thumbnail}
                alt={`${item.title} — ${item.subtitle}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-black/30" />

              {/* Animated shimmer line across top on hover */}
              <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#E50914] via-rose-400 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

              <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[#E50914] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {item.category}
                  </span>
                  <span className="rounded border border-white/20 bg-black/50 px-2 py-0.5 text-[10px] font-medium text-[#D4D4D4] backdrop-blur-sm">
                    {item.durationOrStage}
                  </span>
                </div>

                <div className="mt-8">
                  <p className="text-xs font-semibold text-[#B3B3B3]">
                    {item.subtitle}
                  </p>
                  <h3
                    className={`mt-1 font-bold text-white ${isFeatured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                      }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#D4D4D4] sm:text-sm">
                    {item.shortDescription}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.slice(0, isFeatured ? 4 : 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-[#E5E5E5] backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#E50914]">
                      Explore <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
};

// ============================================================================
// COMPONENT 6E: ANIMATED POND RIPPLE OVERLAY & WATER-SURFACE RADAR CARDS
// ============================================================================

interface WaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  alpha: number;
  accent: boolean;
}

const PondRippleOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let frameId = 0;
    let isCancelled = false;
    let lastTime = 0;
    let lastAmbientDrop = 0;
    let lastMovePos = { x: -9999, y: -9999 };
    const ripples: WaterRipple[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnRipple = (
      x: number,
      y: number,
      maxRadius: number,
      speed: number,
      alpha: number,
      accent: boolean
    ) => {
      if (ripples.length > 36) ripples.shift();
      ripples.push({ x, y, radius: 4, maxRadius, speed, alpha, accent });
    };

    const onPointerMove = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - lastMovePos.x, e.clientY - lastMovePos.y);
      if (dist > 34) {
        lastMovePos = { x: e.clientX, y: e.clientY };
        spawnRipple(e.clientX, e.clientY, 130, 125, 0.24, false);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnRipple(e.clientX, e.clientY, 235, 195, 0.48, true);
    };

    const render = (timestamp: number) => {
      if (isCancelled) return;
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
      lastTime = timestamp;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, vw, vh);

      // Gentle ambient pond drops every ~1.7s
      if (timestamp - lastAmbientDrop > 1700) {
        lastAmbientDrop = timestamp;
        spawnRipple(
          Math.random() * vw,
          Math.random() * vh,
          155,
          95,
          0.2,
          Math.random() > 0.65
        );
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += rp.speed * dt;
        const progress = rp.radius / rp.maxRadius;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        const fade = Math.pow(1 - progress, 1.7) * rp.alpha;
        const baseColor = rp.accent ? '229, 9, 20' : '186, 230, 253';

        // 3 concentric water wave harmonics per drop
        const harmonics = [
          { factor: 1, width: 1.8, opacity: fade },
          { factor: 0.72, width: 1.2, opacity: fade * 0.65 },
          { factor: 0.44, width: 0.9, opacity: fade * 0.35 },
        ];

        for (const h of harmonics) {
          const r = rp.radius * h.factor;
          if (r < 2) continue;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${baseColor}, ${h.opacity.toFixed(3)})`;
          ctx.lineWidth = h.width;
          ctx.stroke();
        }
      }

      frameId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    frameId = window.requestAnimationFrame(render);

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 block h-full w-full"
    />
  );
};

interface CardRipple {
  id: number;
  x: number;
  y: number;
}

const RadarExploringCard: React.FC<{
  item: PortfolioItem;
  idx: number;
  onSelect: (item: PortfolioItem) => void;
}> = ({ item, idx, onSelect }) => {
  const [spot, setSpot] = useState<{
    x: number;
    y: number;
    rx: number;
    ry: number;
    active: boolean;
  }>({
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
    active: false,
  });
  const [cardRipples, setCardRipples] = useState<CardRipple[]>([]);
  const lastRippleAt = useRef(0);

  const spawnCardRipple = (pxPercent: number, pyPercent: number) => {
    const id = Date.now() + Math.random();
    setCardRipples((prev) => [...prev.slice(-4), { id, x: pxPercent, y: pyPercent }]);
    window.setTimeout(() => {
      setCardRipples((prev) => prev.filter((r) => r.id !== id));
    }, 950);
  };

  const themes = [
    {
      gradient: 'from-rose-600/25 via-[#181818] to-[#141414]',
      glow: 'rgba(229, 9, 20, 0.34)',
      ring: 'border-rose-400/50',
      bar: 'from-[#E50914] to-rose-400',
      pct: '88%',
    },
    {
      gradient: 'from-sky-600/25 via-[#181818] to-[#141414]',
      glow: 'rgba(56, 189, 248, 0.32)',
      ring: 'border-sky-300/50',
      bar: 'from-sky-500 to-cyan-300',
      pct: '80%',
    },
    {
      gradient: 'from-emerald-600/25 via-[#181818] to-[#141414]',
      glow: 'rgba(52, 211, 153, 0.32)',
      ring: 'border-emerald-300/50',
      bar: 'from-emerald-500 to-teal-300',
      pct: '76%',
    },
    {
      gradient: 'from-amber-500/25 via-[#181818] to-[#141414]',
      glow: 'rgba(251, 191, 36, 0.3)',
      ring: 'border-amber-300/50',
      bar: 'from-amber-500 to-yellow-300',
      pct: '84%',
    },
    {
      gradient: 'from-purple-600/25 via-[#181818] to-[#141414]',
      glow: 'rgba(168, 85, 247, 0.32)',
      ring: 'border-purple-300/50',
      bar: 'from-purple-500 to-fuchsia-400',
      pct: '82%',
    },
  ];
  const theme = themes[idx % themes.length];

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      animate={{ y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.45, delay: idx * 0.08 },
        scale: { duration: 0.45, delay: idx * 0.08 },
        y: {
          repeat: Infinity,
          duration: 3.6 + idx * 0.35,
          ease: 'easeInOut',
          delay: idx * 0.3,
        },
      }}
      whileHover={{ y: -10, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(item)}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setSpot({
          x: px * 100,
          y: py * 100,
          rx: (0.5 - py) * 10,
          ry: (px - 0.5) * 10,
          active: true,
        });
        const now = performance.now();
        if (now - lastRippleAt.current > 240) {
          lastRippleAt.current = now;
          spawnCardRipple(px * 100, py * 100);
        }
      }}
      onMouseEnter={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        spawnCardRipple(
          ((e.clientX - rect.left) / rect.width) * 100,
          ((e.clientY - rect.top) / rect.height) * 100
        );
      }}
      onMouseLeave={() =>
        setSpot((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))
      }
      style={{
        transformStyle: 'preserve-3d',
        transform: spot.active
          ? `perspective(900px) rotateX(${spot.rx.toFixed(2)}deg) rotateY(${spot.ry.toFixed(2)}deg)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg)',
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${theme.gradient} p-5 text-left shadow-xl transition-colors duration-200 hover:border-white/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]`}
    >
      {/* Concentric pond ripples inside card on hover/move */}
      {cardRipples.map((r) => (
        <React.Fragment key={r.id}>
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0.75 }}
            animate={{ scale: 3.4, opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ left: `${r.x}%`, top: `${r.y}%` }}
            className={`pointer-events-none absolute -ml-10 -mt-10 h-20 w-20 rounded-full border-2 ${theme.ring}`}
          />
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0.55 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: 'easeOut' }}
            style={{ left: `${r.x}%`, top: `${r.y}%` }}
            className={`pointer-events-none absolute -ml-10 -mt-10 h-20 w-20 rounded-full border ${theme.ring}`}
          />
        </React.Fragment>
      ))}
      {/* Subtle background image texture */}
      {item.thumbnail && (
        <img
          src={item.thumbnail}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-12 transition-all duration-700 group-hover:scale-110 group-hover:opacity-25"
        />
      )}

      {/* Interactive mouse spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, ${theme.glow}, transparent 70%)`,
        }}
      />

      {/* Animated sweeping radar beam across card */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-120%', '220%'] }}
        transition={{
          repeat: Infinity,
          duration: 4.5,
          delay: idx * 0.65,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
      />

      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#46d369] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#46d369]" />
            </span>
            {item.category}
          </span>

          {/* Rotating orbital radar icon */}
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-white/25 text-white/70 group-hover:border-white/60 group-hover:text-white"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.span>
        </div>

        <h3 className="text-base font-bold leading-snug text-white transition-colors group-hover:text-white">
          {item.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#C4C4C4]">
          {item.shortDescription}
        </p>
      </div>

      <div className="relative z-10 mt-5 space-y-3 border-t border-white/10 pt-3">
        {/* Animated focus meter */}
        <div>
          <div className="mb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#999999]">
            <span>Active Track</span>
            <span className="text-white/80">In Progress</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: theme.pct }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15 + idx * 0.08, ease: 'easeOut' }}
              className={`h-full rounded-full bg-gradient-to-r ${theme.bar}`}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {item.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="rounded border border-white/10 bg-black/50 px-2 py-0.5 text-[10px] font-medium text-[#E5E5E5] transition-colors group-hover:border-white/25"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
};

const CurrentlyExploringRadar: React.FC<{
  items: PortfolioItem[];
  onSelect: (item: PortfolioItem) => void;
}> = ({ items, onSelect }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
      aria-labelledby="currently-exploring-heading"
      className="mx-auto w-full px-4 py-8 sm:px-12 sm:py-12"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2
            id="currently-exploring-heading"
            className="text-lg font-bold tracking-wide text-white sm:text-2xl"
          >
            Currently Exploring
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item, idx) => (
          <RadarExploringCard
            key={item.id}
            item={item}
            idx={idx}
            onSelect={onSelect}
          />
        ))}
      </div>
    </motion.section>
  );
};

// ============================================================================
// COMPONENT 6F: 3D CINEMATIC RED TUNNEL (THREE.JS + REACT THREE FIBER + DREI)
// ============================================================================

const TunnelRingsScene: React.FC<{ warpBoost: boolean }> = ({ warpBoost }) => {
  const { camera, pointer } = useThree();
  const ringsRef = useRef<(THREE.Mesh | null)[]>([]);
  const beamsRef = useRef<THREE.Group | null>(null);
  const ringCount = 28;
  const tunnelLength = 42;

  const ringIndices = useMemo(
    () => Array.from({ length: ringCount }, (_, i) => i),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = warpBoost ? 22 : 5.2;

    // Smooth cursor banking inside the 3D tunnel
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.9, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.55, 0.05);
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, -pointer.x * 0.08, 0.05);

    for (let i = 0; i < ringCount; i++) {
      const mesh = ringsRef.current[i];
      if (!mesh) continue;
      mesh.position.z += dt * speed;
      mesh.rotation.z += dt * (i % 2 === 0 ? 0.14 : -0.11);
      if (mesh.position.z > 7) {
        mesh.position.z -= tunnelLength;
      }
    }

    if (beamsRef.current) {
      beamsRef.current.rotation.z = state.clock.elapsedTime * 0.06;
    }
  });

  return (
    <>
      <fog attach="fog" args={['#141414', 6, 36]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 4]} color="#E50914" intensity={24} distance={30} />

      {/* Streaming concentric neon-red octagonal tunnel frames */}
      {ringIndices.map((i) => {
        const z = -((i / ringCount) * tunnelLength) + 6;
        const radius = 3.9 + (i % 3) * 0.25;
        return (
          <mesh
            key={i}
            ref={(el) => {
              ringsRef.current[i] = el;
            }}
            position={[0, 0, z]}
            rotation={[0, 0, (i * Math.PI) / 16]}
          >
            <torusGeometry args={[radius, 0.028, 8, 8]} />
            <meshBasicMaterial
              color={i % 4 === 0 ? '#ff2a36' : '#b80710'}
              transparent
              opacity={i % 2 === 0 ? 0.62 : 0.34}
            />
          </mesh>
        );
      })}

      {/* Longitudinal red light rails */}
      <group ref={beamsRef}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
          const angle = (idx / 8) * Math.PI * 2;
          const x = Math.cos(angle) * 4.3;
          const y = Math.sin(angle) * 4.3;
          return (
            <mesh key={idx} position={[x, y, -14]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.014, 0.014, tunnelLength, 6]} />
              <meshBasicMaterial color="#E50914" transparent opacity={0.22} />
            </mesh>
          );
        })}
      </group>

      {/* Drei drifting crimson embers inside tunnel */}
      <ThreeSparkles
        count={95}
        scale={[10, 8, 32]}
        size={2.2}
        speed={warpBoost ? 2.4 : 0.55}
        color="#ff2e3b"
        opacity={0.75}
      />
    </>
  );
};

const CinematicRedTunnelCanvas: React.FC<{ warpBoost: boolean }> = ({
  warpBoost,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] opacity-85"
    >
      <ThreeCanvas
        camera={{ position: [0, 0, 6], fov: 56 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <TunnelRingsScene warpBoost={warpBoost} />
      </ThreeCanvas>
    </div>
  );
};

// ============================================================================
// COMPONENT 6G: FULL-WIDTH 3D PROJECT CAROUSEL + 3D FLOATING CARDS
// ============================================================================

const ThreeDStageBackdrop: React.FC = () => {
  const ringRef = useRef<THREE.Mesh | null>(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += Math.min(delta, 0.05) * 0.16;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 3, 5]} color="#E50914" intensity={26} distance={24} />
      <ThreeSparkles
        count={85}
        scale={[16, 6, 12]}
        size={2.2}
        speed={0.45}
        color="#ff2e3b"
        opacity={0.75}
      />
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.05, 0]}>
        <ringGeometry args={[3.1, 6.1, 64]} />
        <meshBasicMaterial
          color="#E50914"
          transparent
          opacity={0.16}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
};

const ThreeDProjectShowcase: React.FC<{
  items: PortfolioItem[];
  onSelectProject: (item: PortfolioItem) => void;
}> = ({ items, onSelectProject }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoOrbit, setAutoOrbit] = useState(true);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const orbitPosRef = useRef(0);
  const snapTargetRef = useRef<number | null>(null);
  const cardHoveredRef = useRef(false);
  const autoOrbitRef = useRef(autoOrbit);
  const touchStartX = useRef<number | null>(null);

  const { scrollYProgress: sectionScrollProgress } = useScroll({
    target: sectionRef,
    offset: ['start 92%', 'start 38%'],
  });
  const stageDepthScale = useTransform(sectionScrollProgress, [0, 0.7, 1], [0.78, 0.96, 1]);
  const stageDepthRotateX = useTransform(sectionScrollProgress, [0, 0.75, 1], [16, 3, 0]);
  const stageDepthY = useTransform(sectionScrollProgress, [0, 1], [65, 0]);
  const stageDepthOpacity = useTransform(sectionScrollProgress, [0, 0.4, 1], [0.2, 0.9, 1]);

  const count = items.length;

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
  }, [autoOrbit]);

  const step = useCallback((delta: number) => {
    const base =
      snapTargetRef.current !== null
        ? snapTargetRef.current
        : Math.round(orbitPosRef.current);
    snapTargetRef.current = base + delta;
  }, []);

  const focusIndex = useCallback(
    (idx: number) => {
      const current = orbitPosRef.current;
      const wrapped = ((current % count) + count) % count;
      let diff = idx - wrapped;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;
      snapTargetRef.current = Math.round(current + diff);
    },
    [count]
  );

  useEffect(() => {
    if (count === 0) return;
    let frameId = 0;
    let lastTime = 0;
    let lastActive = 0;

    const tick = (timestamp: number) => {
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
      lastTime = timestamp;

      if (snapTargetRef.current !== null) {
        const diffToTarget = snapTargetRef.current - orbitPosRef.current;
        if (Math.abs(diffToTarget) < 0.004) {
          orbitPosRef.current = snapTargetRef.current;
          snapTargetRef.current = null;
        } else {
          orbitPosRef.current += diffToTarget * Math.min(1, dt * 8.0);
        }
      } else if (autoOrbitRef.current && !cardHoveredRef.current) {
        orbitPosRef.current += dt * 0.24;
      }

      const vw = stageRef.current?.clientWidth ?? window.innerWidth;
      const radiusX = vw < 640 ? vw * 0.34 : Math.min(vw * 0.34, 460);
      const pos = orbitPosRef.current;
      const t = timestamp / 1000;

      const nearest = ((Math.round(pos) % count) + count) % count;
      if (nearest !== lastActive) {
        lastActive = nearest;
        setActiveIdx(nearest);
      }

      for (let idx = 0; idx < count; idx++) {
        const el = cardRefs.current[idx];
        if (!el) continue;

        const angle = ((idx - pos) / count) * Math.PI * 2;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);

        // Clean 3D depth-sorted orbital positioning without ever flipping backwards
        const tx = sinA * radiusX;
        const floatY = Math.sin(t * 1.7 + idx * 1.15) * 9;
        const ty = (1 - cosA) * 18 + floatY;
        const tz = (cosA - 1) * 185;
        const rotY = -sinA * 24;
        const scale = 0.72 + ((cosA + 1) * 0.5) * 0.28; // 0.72 at back -> 1.00 at front
        const opacity = Math.max(0.18, 0.22 + ((cosA + 1) * 0.5) * 0.78);
        const blurPx = Math.max(0, (1 - (cosA + 1) * 0.5) * 3.2);
        const zIndex = Math.round(50 + cosA * 40);

        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = blurPx > 0.25 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = cosA > -0.35 ? 'auto' : 'none';
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [count]);

  return (
    <motion.section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-3d-heading"
      style={{
        perspective: '1600px',
        transformStyle: 'preserve-3d',
        scale: stageDepthScale,
        rotateX: stageDepthRotateX,
        y: stageDepthY,
        opacity: stageDepthOpacity,
      }}
      className="relative w-full scroll-mt-20 overflow-hidden py-8 sm:py-12"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (Math.abs(delta) > 40) {
          step(delta < 0 ? 1 : -1);
        }
        touchStartX.current = null;
      }}
    >
      {/* Full-Width Section Header */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3 px-4 sm:gap-4 sm:px-12">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2
            id="projects-3d-heading"
            className="text-lg font-bold tracking-wide text-white sm:text-2xl"
          >
            Trending Now • Projects Done
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoOrbit((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1b1b1b] px-3 py-1.5 text-xs font-medium text-[#E5E5E5] transition-colors hover:border-[#E50914] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            {autoOrbit ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#E50914]" />
                <span>Pause Orbit</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-[#E50914] text-[#E50914]" />
                <span>Auto Orbit</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous 3D project"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#1b1b1b] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next 3D project"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#1b1b1b] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Full-Width 3D WebGL Sparkles + Depth-Sorted Floating Cards Stage */}
      <div
        ref={stageRef}
        className="relative flex h-[325px] w-full touch-pan-y items-center justify-center overflow-hidden sm:h-[395px]"
        style={{ perspective: '1350px' }}
      >
        {/* Three.js WebGL Atmospheric Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <ThreeCanvas
            camera={{ position: [0, 0.3, 8.8], fov: 45 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
          >
            <ThreeDStageBackdrop />
          </ThreeCanvas>
        </div>

        {/* 6 Depth-Sorted 3D Floating Portfolio Cards */}
        {items.map((item, idx) => {
          const isCenter = idx === activeIdx;
          return (
            <article
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                cardHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                cardHoveredRef.current = false;
              }}
              onClick={() => {
                if (isCenter) {
                  onSelectProject(item);
                } else {
                  focusIndex(idx);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${item.title} — ${item.subtitle}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isCenter) {
                    onSelectProject(item);
                  } else {
                    focusIndex(idx);
                  }
                }
              }}
              style={{
                backfaceVisibility: 'hidden',
                willChange: 'transform, opacity',
              }}
              className={`group absolute w-[224px] cursor-pointer overflow-hidden rounded-xl border bg-[#181818] shadow-2xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] sm:w-[300px] md:w-[325px] ${isCenter
                ? 'border-[#E50914]/80 shadow-[0_24px_70px_rgba(229,9,20,0.28)]'
                : 'border-white/15 hover:border-white/45'
                }`}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <img
                  src={item.thumbnail}
                  alt={`${item.title} — ${item.subtitle}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181818] via-black/25 to-black/20" />
                <span className="absolute top-2.5 left-2.5 rounded bg-[#E50914] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {item.category}
                </span>
                <span className="absolute top-2.5 right-2.5 rounded bg-black/75 px-2 py-0.5 text-[10px] font-bold text-[#46d369] backdrop-blur-sm">
                  {item.match}% Match
                </span>
              </div>

              <div className="p-3.5 sm:p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-base font-bold text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <span className="shrink-0 text-[10px] font-semibold text-[#808080]">
                    {item.year}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#B3B3B3]">
                  {item.shortDescription}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-wrap gap-1">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#E5E5E5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded bg-white px-2.5 py-1 text-[11px] font-bold text-black transition-colors group-hover:bg-[#E50914] group-hover:text-white">
                    <Play className="h-3 w-3 fill-current" />
                    {isCenter ? 'View Project' : 'Focus'}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Quick Project Selector Pills */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 px-4 sm:gap-2">
        {items.map((item, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => focusIndex(idx)}
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] sm:px-3.5 sm:text-xs ${selected
                ? 'border-[#E50914] bg-[#E50914] text-white shadow-lg shadow-[#E50914]/35'
                : 'border-white/15 bg-[#1b1b1b] text-[#B3B3B3] hover:border-white/40 hover:text-white'
                }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>
    </motion.section>
  );
};

// ============================================================================
// COMPONENT 6H: CINEMATIC DEPTH REVEAL ("PROFESSIONAL EXPERIENCE")
// ============================================================================

const ExperienceDepthShowcase: React.FC<{
  items: PortfolioItem[];
  onSelect: (item: PortfolioItem) => void;
}> = ({ items, onSelect }) => {
  const count = items.length;
  const [activeIdx, setActiveIdx] = useState<number>(count > 1 ? 1 : 0);
  const [isDesktopDepth, setIsDesktopDepth] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [pointerTilt, setPointerTilt] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktopDepth(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 92%', 'start 38%'],
  });

  const stageScale = useTransform(scrollYProgress, [0, 0.72, 1], [0.84, 0.97, 1]);
  const stageRotateX = useTransform(scrollYProgress, [0, 0.78, 1], [16, 4, 0]);
  const stageY = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.2, 0.92, 1]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.55, 1.1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.05, 0.35, 0.55]);

  const step = useCallback(
    (delta: number) => {
      if (count === 0) return;
      setActiveIdx((prev) => ((prev + delta) % count + count) % count);
    },
    [count]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerTilt({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-depth-heading"
      style={{ perspective: '1600px' }}
      className="relative w-full scroll-mt-20 overflow-hidden px-4 py-8 sm:px-12 sm:py-10"
    >
      {/* Volumetric Cinematic Crimson Floor & Depth Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ scale: glowScale, opacity: glowOpacity }}
        className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-[340px] max-w-4xl -translate-y-1/2 rounded-full blur-3xl"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(229,9,20,0.42) 0%, rgba(229,9,20,0.1) 48%, transparent 75%)',
          }}
        />
      </motion.div>

      {/* Subtle Cinema Letterbox Framing Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-3 hidden h-px bg-gradient-to-r from-transparent via-[#E50914]/40 to-transparent lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 bottom-3 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block"
      />

      {/* Section Header + Depth Navigation Controls */}
      <div className="relative z-20 mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2
            id="experience-depth-heading"
            className="text-lg font-bold tracking-wide text-white sm:text-2xl"
          >
            Professional Experience
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-[#E50914]/40 bg-[#E50914]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#E50914]">
            LAYER {String(activeIdx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous experience layer"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#1b1b1b] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next experience layer"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#1b1b1b] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scroll-Driven 3D Z-Depth Stage */}
      <motion.div
        style={{
          scale: stageScale,
          rotateX: stageRotateX,
          y: stageY,
          opacity: stageOpacity,
          transformStyle: 'preserve-3d',
          perspective: '1500px',
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setPointerTilt({ x: 0, y: 0 })}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          if (Math.abs(delta) > 40) {
            step(delta < 0 ? 1 : -1);
          }
          touchStartX.current = null;
        }}
        className="relative z-10 flex min-h-[425px] w-full touch-pan-y items-center justify-center py-2 sm:min-h-[405px]"
      >
        {/* Subtle 3D Perspective Stage Floor Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 h-36 w-[90%] max-w-4xl -translate-x-1/2 opacity-25"
          style={{
            transform: 'perspective(700px) rotateX(68deg)',
            backgroundImage:
              'linear-gradient(to right, rgba(229,9,20,0.32) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '42px 32px',
            maskImage:
              'radial-gradient(ellipse at center, black 35%, transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          }}
        />

        {items.map((item, idx) => {
          // Circular relative slot: -1 (left recessed wing), 0 (foreground focal plane), +1 (right recessed wing)
          let offset = idx - activeIdx;
          if (count > 2) {
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;
          }
          const isFocused = offset === 0;
          const isLeftWing = offset < 0;

          // Distinct Z-depth coordinates sized cleanly for mobile stack, laptop & desktop
          const targetX = isFocused
            ? 0
            : isDesktopDepth
              ? isLeftWing
                ? -285
                : 285
              : isLeftWing
                ? -14
                : 14;
          const targetY = isFocused ? pointerTilt.y * -3 : isDesktopDepth ? 12 : 10;
          const targetZ = isFocused ? 55 : isDesktopDepth ? -130 : -90;
          const targetScale = isFocused ? 1 : isDesktopDepth ? 0.78 : 0.9;
          const targetRotateY = isFocused
            ? isDesktopDepth
              ? pointerTilt.x * 4.5
              : 0
            : isDesktopDepth
              ? isLeftWing
                ? 26
                : -26
              : isLeftWing
                ? 8
                : -8;
          const targetRotateX = isFocused
            ? isDesktopDepth
              ? pointerTilt.y * -3.5
              : 0
            : 2;
          const targetOpacity = isFocused ? 1 : isDesktopDepth ? 0.56 : 0.36;
          const targetBlur = isFocused ? 'blur(0px)' : 'blur(2px)';

          return (
            <motion.article
              key={item.id}
              initial={false}
              animate={{
                x: targetX,
                y: targetY,
                z: targetZ,
                scale: targetScale,
                rotateY: targetRotateY,
                rotateX: targetRotateX,
                opacity: targetOpacity,
                filter: targetBlur,
              }}
              transition={{
                type: 'spring',
                stiffness: 195,
                damping: 25,
                mass: 0.9,
              }}
              onClick={() => {
                if (isFocused) {
                  onSelect(item);
                } else {
                  setActiveIdx(idx);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${item.title} — ${item.subtitle}${
                isFocused ? ' (In foreground focus, press Enter to inspect)' : ' (Press Enter to bring forward)'
              }`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isFocused) {
                    onSelect(item);
                  } else {
                    setActiveIdx(idx);
                  }
                }
              }}
              style={{
                zIndex: isFocused ? 30 : 12,
                transformStyle: 'preserve-3d',
              }}
              className={`group absolute w-[calc(100%-24px)] max-w-[355px] cursor-pointer overflow-hidden rounded-2xl border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] sm:max-w-[395px] lg:max-w-[415px] ${
                isFocused
                  ? 'border-[#E50914]/80 bg-[#141418]/95 shadow-[0_24px_70px_rgba(229,9,20,0.3),0_14px_40px_rgba(0,0,0,0.88)]'
                  : 'border-white/15 bg-[#121215]/90 shadow-2xl hover:border-white/40'
              }`}
            >
              {/* Layer 1 (Deepest Z): Cinematic Backdrop Image */}
              <div
                className="relative h-32 w-full overflow-hidden bg-black sm:h-36"
                style={{ transform: 'translateZ(-10px)' }}
              >
                <img
                  src={item.thumbnail}
                  alt={`${item.title} — ${item.subtitle}`}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-700 ${
                    isFocused
                      ? 'scale-105 opacity-85 group-hover:scale-110'
                      : 'scale-100 opacity-60'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/45 to-black/35" />

                {/* Floating Foreground HUD Badges (Elevated Z-Plane) */}
                <div
                  className="absolute top-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2"
                  style={{ transform: 'translateZ(22px)' }}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full bg-[#E50914] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-[#E50914]/40">
                      {item.durationOrStage}
                    </span>
                    {isFocused && (
                      <span className="rounded-full border border-white/25 bg-black/75 px-2 py-0.5 font-mono text-[9px] font-semibold text-[#46d369] backdrop-blur-md">
                        IN FOCUS
                      </span>
                    )}
                  </div>
                  <span className="rounded-full border border-white/20 bg-black/75 px-2 py-0.5 text-[10px] font-bold text-[#E5E5E5] backdrop-blur-md">
                    {item.year}
                  </span>
                </div>
              </div>

              {/* Layer 2 (Midground Z): Role Narrative & Key Impact */}
              <div
                className="relative flex flex-col justify-between p-4"
                style={{ transform: 'translateZ(18px)' }}
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E50914]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#C8C8C8]">
                    {item.shortDescription}
                  </p>

                  <ul className="mt-2.5 space-y-1 border-t border-white/10 pt-2.5">
                    {item.results.slice(0, 2).map((res) => (
                      <li
                        key={res}
                        className="flex items-start gap-1.5 text-[11px] text-[#E0E0E0]"
                      >
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#46d369]" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Layer 3 (Foreground Z): Stack Pills & Action CTA */}
                <div
                  className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5"
                  style={{ transform: 'translateZ(26px)' }}
                >
                  <div className="flex min-w-0 flex-wrap gap-1">
                    {item.tools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-[#E5E5E5]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-bold transition-all ${
                      isFocused
                        ? 'bg-[#E50914] text-white shadow-lg shadow-[#E50914]/35 group-hover:bg-white group-hover:text-black'
                        : 'text-white'
                    }`}
                  >
                    {isFocused ? 'Inspect Role' : 'Focus'}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      {/* Role Depth Layer Switcher Bar */}
      <div className="relative z-20 mt-5 flex flex-wrap items-center justify-center gap-2">
        {items.map((item, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                selected
                  ? 'border-[#E50914] bg-[#E50914] text-white shadow-lg shadow-[#E50914]/35'
                  : 'border-white/15 bg-[#18181b] text-[#B3B3B3] hover:border-white/40 hover:text-white'
              }`}
            >
              <span className="font-mono text-[10px] opacity-80">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

// ============================================================================
// COMPONENT 6I: DEVELOPER COMMAND CENTER ("TECHNICAL SKILLS")
// ============================================================================

const DeveloperCommandCenter: React.FC<{
  items: PortfolioItem[];
  onSelect: (item: PortfolioItem) => void;
}> = ({ items, onSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [activeSkillId, setActiveSkillId] = useState<string>(items[0]?.id ?? '');

  const categories = useMemo(
    () => [
      'All',
      'Programming',
      'Web Development',
      'Backend Development',
      'Database',
      'Business Software',
    ],
    []
  );

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catOk =
        selectedCategory === 'All' || item.category === selectedCategory;
      const queryOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && queryOk;
    });
  }, [items, selectedCategory, query]);

  const activeSkill =
    filteredSkills.find((s) => s.id === activeSkillId) ??
    filteredSkills[0] ??
    items[0];

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55 }}
      aria-labelledby="dev-command-heading"
      className="w-full scroll-mt-20 px-4 py-8 sm:px-12 sm:py-14"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2
            id="dev-command-heading"
            className="text-lg font-bold tracking-wide text-white sm:text-2xl"
          >
            Technical Skills
          </h2>
        </div>
      </div>

      {/* Command Center Glass Terminal Window */}
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0e0f12]/90 shadow-[0_24px_80px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        {/* Terminal Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#16171c]/95 px-3.5 py-3 sm:gap-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
            </div>
            <span className="truncate font-mono text-[11px] text-[#A3A3A3] sm:text-xs">
              sai-niklesh@dev-cmd:~/skills
            </span>
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
            {/* Search / Command Filter */}
            <div className="relative flex min-w-0 flex-1 items-center sm:flex-initial">
              <Terminal className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#E50914]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="filter --skill (e.g. react, python)"
                aria-label="Filter technical skills"
                className="w-full rounded-lg border border-white/15 bg-black/60 py-1.5 pr-3 pl-8 font-mono text-xs text-white placeholder-[#6b7280] focus:border-[#E50914] focus:outline-none sm:w-64"
              />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-[#46d369]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#46d369]" />
              {filteredSkills.length}/{items.length} LOADED
            </span>
          </div>
        </div>

        {/* Category Filter Glass Tabs */}
        <div className="flex gap-2 overflow-x-auto border-b border-white/10 bg-[#121318] px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                  isSelected
                    ? 'text-white'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cmd-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[#E50914]/60 bg-[#E50914]/25"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Split Command Center Body */}
        <div className="grid lg:grid-cols-12">
          {/* Left Pane: Interactive Skill Modules List */}
          <div className="min-w-0 max-h-[230px] overflow-y-auto border-b border-white/10 p-3 sm:p-4 md:max-h-[430px] lg:col-span-5 lg:border-r lg:border-b-0">
            {filteredSkills.length === 0 ? (
              <div className="flex h-48 flex-col items-center justify-center text-center font-mono text-xs text-[#808080]">
                <p>No skill modules matching &quot;{query}&quot;</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-3 rounded border border-white/20 px-3 py-1 text-white hover:border-[#E50914]"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="space-y-1.5">
                {filteredSkills.map((skill) => {
                  const isActive = activeSkill?.id === skill.id;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => setActiveSkillId(skill.id)}
                      className={`group relative flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                        isActive
                          ? 'border-[#E50914]/70 bg-[#E50914]/15 text-white shadow-lg'
                          : 'border-transparent bg-white/[0.02] text-[#B3B3B3] hover:border-white/15 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded font-mono text-xs font-bold ${
                            isActive
                              ? 'bg-[#E50914] text-white'
                              : 'bg-white/10 text-[#9CA3AF]'
                          }`}
                        >
                          {String(skill.rank ?? 0).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold">
                            {skill.title}
                          </p>
                          <p className="truncate font-mono text-[10px] text-[#808080]">
                            {skill.category} • {skill.durationOrStage}
                          </p>
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isActive
                            ? 'translate-x-0.5 text-[#E50914]'
                            : 'text-[#666666] group-hover:translate-x-0.5'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Pane: Live Telemetry Inspector */}
          <div className="min-w-0 p-4 sm:p-7 lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeSkill && (
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between gap-6"
                >
                  <div>
                    {/* Simulated CLI Output Header */}
                    <div className="mb-4 break-words rounded-lg border border-white/10 bg-black/60 px-3.5 py-2.5 font-mono text-[11px] text-[#D4D4D4] sm:text-xs">
                      <span className="text-[#E50914]">$</span> inspect --module{' '}
                      <span className="text-[#46d369]">
                        &quot;{activeSkill.title}&quot;
                      </span>{' '}
                      --rank #{activeSkill.rank}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-12">
                      {/* Visual / Certificate Thumbnail */}
                      <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-black sm:col-span-5">
                        <img
                          src={activeSkill.thumbnail}
                          alt={activeSkill.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-2 rounded bg-[#E50914] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          RANK #{activeSkill.rank}
                        </span>
                      </div>

                      {/* Telemetry Details */}
                      <div className="sm:col-span-7">
                        <p className="font-mono text-xs uppercase tracking-wider text-[#E50914]">
                          {activeSkill.subtitle}
                        </p>
                        <h3 className="mt-1 text-2xl font-bold text-white">
                          {activeSkill.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#D4D4D4]">
                          {activeSkill.fullDescription}
                        </p>
                      </div>
                    </div>

                    {/* Key Outcomes & Tags */}
                    <div className="mt-5 grid gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
                      <div>
                        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#808080]">
                          Verified Highlights
                        </p>
                        <ul className="space-y-1.5">
                          {activeSkill.results.map((res) => (
                            <li
                              key={res}
                              className="flex items-start gap-2 text-xs text-[#D4D4D4]"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#46d369]" />
                              <span>{res}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#808080]">
                          Module Tags
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeSkill.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs text-white"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="font-mono text-xs text-[#808080]">
                      Stage: <strong className="text-white">{activeSkill.durationOrStage}</strong> •{' '}
                      Year: <strong className="text-white">{activeSkill.year}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelect(activeSkill)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#E50914] px-4 py-2 text-xs font-bold text-white shadow-lg transition-colors hover:bg-[#b80710] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
                    >
                      <Terminal className="h-3.5 w-3.5" />
                      Open Full Skill Modal
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

// ============================================================================
// MAIN SINGLE-FILE APPLICATION
// ============================================================================

export default function App() {
  // Phase 1: Pure Canvas Face Reveal Intro (no portfolio content rendered until complete)
  const [introComplete, setIntroComplete] = useState(false);

  // Phase 2: Netflix "Who's watching?" visitor selection
  const [visitorRole, setVisitorRole] = useState<VisitorRole | null>(null);

  // Main UI state
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [tunnelWarp, setTunnelWarp] = useState(false);

  const openProjectCinematic = useCallback((item: PortfolioItem) => {
    setTunnelWarp(true);
    setSelectedItem(item);
    window.setTimeout(() => setTunnelWarp(false), 750);
  }, []);
  const [heroModalMode, setHeroModalMode] = useState<'showreel' | 'bio' | null>(
    null
  );
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string>('Home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!introComplete || !visitorRole) return;
    const sectionMap: { id: string; label: string }[] = [
      { id: 'home', label: 'Home' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'skills', label: 'Skills' },
      { id: 'certifications', label: 'Certifications' },
      { id: 'contact', label: 'Contact' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sectionMap.find((s) => s.id === entry.target.id);
            if (match) setActiveNav(match.label);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    for (const s of sectionMap) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [introComplete, visitorRole]);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copyToClipboard = useCallback(
    (value: string, field: 'email' | 'phone') => {
      navigator.clipboard?.writeText(value).catch(() => { });
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    },
    []
  );

  const activePersona = useMemo(
    () => (visitorRole ? VISITOR_PROFILES[visitorRole] : VISITOR_PROFILES.Recruiter),
    [visitorRole]
  );

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  // STRICT REQUIREMENT: Do not render/display any portfolio content until the face reveal is complete.
  if (!introComplete) {
    return (
      <main className="min-h-screen bg-black">
        <FaceRevealIntro
          imageSrc={PORTRAIT_IMAGE_URL}
          onComplete={handleIntroComplete}
        />
      </main>
    );
  }

  // Profile Selection Screen ("Who's watching?")
  if (!visitorRole) {
    return (
      <main className="min-h-screen bg-[#141414]">
        <ProfileScreen onSelectProfile={(role) => setVisitorRole(role)} />
      </main>
    );
  }

  const ActiveAvatarIcon = activePersona.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen overflow-x-clip bg-[#141414] text-white"
    >
      {/* Global Interactive Pond Ripple Canvas */}
      <PondRippleOverlay />

      {/* Top Scroll Progress Neon Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#E50914] via-rose-500 to-[#E50914]"
      />
      {/* ====================================================================
          TOP NAVBAR (Transparent at top -> solid black on scroll)
         ==================================================================== */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${isScrolled
          ? 'bg-black/95 shadow-lg shadow-black/50 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/85 via-black/40 to-transparent'
          }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 w-full items-center justify-between gap-2 px-4 sm:h-18 sm:px-12"
        >
          <div className="flex min-w-0 items-center gap-6 lg:gap-10">
            <a
              href="#home"
              className="text-2xl font-black tracking-wider text-[#E50914] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] sm:text-3xl"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {PROFILE_INFO.brandLogo}
            </a>

            {/* Frosted Glass Tab Navigation with Gliding Pill */}
            <ul
              className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl md:flex"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {navLinks.map((link) => {
                const currentPill = hoveredNav ?? activeNav;
                const isHighlighted = currentPill === link.label;
                return (
                  <li key={link.label} className="relative">
                    <a
                      href={link.href}
                      onMouseEnter={() => setHoveredNav(link.label)}
                      onClick={() => setActiveNav(link.label)}
                      className={`relative z-10 block rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] lg:text-sm ${
                        isHighlighted
                          ? 'text-white'
                          : 'text-[#D4D4D4] hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                    {isHighlighted && (
                      <motion.span
                        layoutId="glass-nav-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full border border-white/25 bg-gradient-to-r from-[#E50914]/90 to-rose-600/80 shadow-[0_0_20px_rgba(229,9,20,0.45)] backdrop-blur-md"
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Switch Visitor Profile Button */}
            <button
              type="button"
              onClick={() => setVisitorRole(null)}
              title="Switch visitor profile"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-black/50 px-2.5 py-1.5 text-xs font-medium text-[#E5E5E5] transition-colors hover:border-white/40 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br ${activePersona.avatarBg}`}
              >
                <ActiveAvatarIcon className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="hidden sm:inline">{visitorRole}</span>
              <RotateCcw className="h-3 w-3 text-[#B3B3B3]" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10 bg-[#141414]/98 px-4 py-4 backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => {
                        setActiveNav(link.label);
                        setMobileMenuOpen(false);
                      }}
                      className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
                        activeNav === link.label
                          ? 'bg-[#E50914]/20 text-white'
                          : 'text-[#E5E5E5] hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ====================================================================
          HERO BILLBOARD
         ==================================================================== */}
      <main>
        <section
          id="home"
          className="relative flex min-h-[82vh] items-end pb-12 pt-[37vh] md:min-h-[88vh] md:items-center md:pb-20 md:pt-32"
        >
          {/* Background Visual + 3D Cinematic Red Tunnel + Interactive Dots Portrait */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.img
              src={PROFILE_INFO.heroBackdrop}
              alt="Software and AI Engineering abstract circuit backdrop"
              initial={{ scale: 1.05 }}
              animate={{ scale: [1.05, 1.11, 1.05] }}
              transition={{ repeat: Infinity, duration: 22, ease: 'easeInOut' }}
              className="h-full w-full object-cover opacity-20"
            />

            {/* Three.js 3D Cinematic Red Tunnel */}
            <CinematicRedTunnelCanvas warpBoost={tunnelWarp} />

            {/* Permanent Dots Portrait on Right Side */}
            <HeroDotsPortrait imageSrc={PORTRAIT_IMAGE_URL} />

            {/* Netflix Vignette Gradients */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/40 via-transparent to-[#141414] md:bg-gradient-to-r md:from-[#141414] md:via-[#141414]/82 md:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/70" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-12">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65 }}
              className="max-w-2xl"
            >
              {/* Netflix Original Badge tailored to Visitor Role */}
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.22em] text-[#E50914] uppercase">
                  <span className="inline-block h-4 w-1 bg-[#E50914]" />
                  {activePersona.heroEyebrow}
                </span>
              </div>

              {/* Name as Title */}
              <h1
                className="text-5xl leading-[0.95] font-black tracking-wide text-white drop-shadow-xl sm:text-7xl lg:text-8xl"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {PROFILE_INFO.fullName}
              </h1>

              {/* Profession & Tagline Metadata Bar */}
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold sm:text-sm">
                <span className="text-[#46d369]">99% Match</span>
                <span className="text-[#B3B3B3]">2026</span>
                <span className="rounded border border-white/30 px-1.5 py-0.5 text-[11px] tracking-wider text-white">
                  {PROFILE_INFO.profession}
                </span>
                <span className="text-[#D4D4D4]">{PROFILE_INFO.tagline}</span>
              </div>

              {/* 2-Line Tailored Pitch */}
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E5E5E5] drop-shadow sm:text-lg">
                {activePersona.heroPitch}
              </p>

              {/* Hero Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-7 md:gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setHeroModalMode('showreel')}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-black shadow-[0_0_24px_rgba(255,255,255,0.22)] transition-colors hover:bg-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] sm:px-7 sm:py-3 sm:text-base"
                >
                  <Play className="h-4 w-4 fill-black sm:h-5 sm:w-5" />
                  Play Showreel
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setHeroModalMode('bio')}
                  className="inline-flex items-center gap-2 rounded-md bg-neutral-500/45 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-neutral-500/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] sm:px-7 sm:py-3 sm:text-base"
                >
                  <Info className="h-4 w-4 sm:h-5 sm:w-5" />
                  More Info
                </motion.button>
              </div>

              <p className="mt-4 text-xs text-[#999999]">
                {activePersona.ctaNote}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ====================================================================
            SINGLE FULL-WIDTH 3D PROJECT CAROUSEL + FULL-WEBSITE CAROUSEL ROWS
           ==================================================================== */}
        <div className="relative z-20 -mt-4 w-full pb-8 sm:-mt-16">
          <ThreeDProjectShowcase
            items={PROJECTS_DONE}
            onSelectProject={openProjectCinematic}
          />

          <ExperienceDepthShowcase
            items={PROFESSIONAL_EXPERIENCE}
            onSelect={openProjectCinematic}
          />

          <DeveloperCommandCenter
            items={TECHNICAL_SKILLS}
            onSelect={openProjectCinematic}
          />
        </div>

        {/* Interactive Chapter Timeline for Coding Journey */}
        <CodingJourneyTimeline
          items={CODING_JOURNEY}
          onSelect={openProjectCinematic}
        />

        {/* Documentary Bento Grid for Beyond The Screen */}
        <BeyondScreenBento
          items={BEYOND_THE_SCREEN}
          onSelect={openProjectCinematic}
        />

        {/* Tech Radar Grid for Currently Exploring */}
        <CurrentlyExploringRadar
          items={CURRENTLY_EXPLORING}
          onSelect={openProjectCinematic}
        />

        {/* ====================================================================
            CERTIFICATIONS (3D CURVED SCROLLING CAROUSEL)
           ==================================================================== */}
        <CertificationsCurvedCarousel
          items={CERTIFICATE_GALLERY}
          onSelectCertificate={openProjectCinematic}
        />
      </main>

      {/* ====================================================================
          CONTACT FOOTER (Netflix Footer + "Ready to start a new season?")
         ==================================================================== */}
      <footer
        id="contact"
        className="mt-8 border-t border-white/10 bg-[#0d0d0d] px-4 py-10 text-[#808080] sm:px-12 sm:py-14"
      >
        <div className="mx-auto max-w-5xl">
          {/* Season CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="mb-10 flex flex-col items-start justify-between gap-5 rounded-xl border border-white/10 bg-gradient-to-r from-[#1c1c1c] via-[#191414] to-[#260b0e] p-5 shadow-2xl sm:mb-12 sm:flex-row sm:items-center sm:gap-6 sm:p-8"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                Next Episode • Collaboration &amp; Hiring
              </p>
              <h2
                className="mt-1 text-2xl font-bold text-white sm:text-4xl"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Ready to start a new season? Let&apos;s talk
              </h2>
              <p className="mt-1 text-sm text-[#B3B3B3]">
                Open to software engineering internships, AI builds, and technical collaborations.
              </p>
            </div>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href={`mailto:${PROFILE_INFO.email}?subject=Let's%20Start%20a%20New%20Season%20-%20Portfolio%20Inquiry`}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md bg-[#E50914] px-6 py-3 text-sm font-bold text-white shadow-[0_0_25px_rgba(229,9,20,0.45)] transition-colors hover:bg-[#b80710] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              Start Conversation
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </motion.div>

          {/* Social Links Row */}
          <div className="mb-8 flex flex-wrap items-center gap-5 text-white">
            <a
              href={PROFILE_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 text-sm text-[#B3B3B3] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <Linkedin className="h-5 w-5 text-white" />
              LinkedIn
            </a>
            <a
              href={PROFILE_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="inline-flex items-center gap-2 text-sm text-[#B3B3B3] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <Instagram className="h-5 w-5 text-white" />
              Instagram
            </a>
            <button
              type="button"
              onClick={() => copyToClipboard(PROFILE_INFO.email, 'email')}
              className="inline-flex items-center gap-2 text-sm text-[#B3B3B3] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <Mail className="h-5 w-5 text-white" />
              <span>{PROFILE_INFO.email}</span>
              {copiedField === 'email' ? (
                <Check className="h-4 w-4 text-[#46d369]" />
              ) : (
                <Copy className="h-3.5 w-3.5 opacity-60" />
              )}
            </button>
            <button
              type="button"
              onClick={() => copyToClipboard(PROFILE_INFO.phone, 'phone')}
              className="inline-flex items-center gap-2 text-sm text-[#B3B3B3] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <Phone className="h-5 w-5 text-white" />
              <span>{PROFILE_INFO.phone}</span>
              {copiedField === 'phone' ? (
                <Check className="h-4 w-4 text-[#46d369]" />
              ) : (
                <Copy className="h-3.5 w-3.5 opacity-60" />
              )}
            </button>
          </div>

          {/* Classic Netflix Multi-Column Footer Links */}
          <div className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
            <ul className="space-y-2.5">
              <li>
                <a href="#home" className="hover:underline">
                  Featured Showcase
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:underline">
                  Trending Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:underline">
                  Top 10 Skills
                </a>
              </li>
            </ul>
            <ul className="space-y-2.5">
              <li>
                <a href="#experience" className="hover:underline">
                  Professional Experience
                </a>
              </li>
              <li>
                <a href="#certifications" className="hover:underline">
                  Certifications
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setHeroModalMode('bio')}
                  className="hover:underline"
                >
                  IDC AMCET Leadership
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setVisitorRole(null)}
                  className="hover:underline"
                >
                  Switch Viewer Profile
                </button>
              </li>
            </ul>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={PROFILE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn Network
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram Updates
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE_INFO.email}`} className="hover:underline">
                  Direct Email
                </a>
              </li>
            </ul>
            <ul className="space-y-2.5">
              <li>
                <a href={`tel:${PROFILE_INFO.phone}`} className="hover:underline">
                  Call {PROFILE_INFO.phone}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIntroComplete(false)}
                  className="hover:underline"
                >
                  Replay Face Reveal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setHeroModalMode('showreel')}
                  className="hover:underline"
                >
                  Play Showreel
                </button>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs">
            <span className="border border-[#808080] px-2.5 py-1 text-[11px]">
              Service Code: IDC-AMCET-2026
            </span>
            <p>
              © {new Date().getFullYear()} {PROFILE_INFO.fullName} •{' '}
              {PROFILE_INFO.profession}
            </p>
          </div>
        </div>
      </footer>

      {/* Detail & Showreel Modals */}
      <AnimatePresence>
        {selectedItem && (
          <DetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {heroModalMode && (
          <ShowreelModal
            mode={heroModalMode}
            visitorRole={visitorRole}
            onClose={() => setHeroModalMode(null)}
            onSelectProject={setSelectedItem}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
