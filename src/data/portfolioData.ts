import type { PortfolioData } from '../types/portfolio';

/**
 * PORTFOLIO DATA CONFIGURATION
 * ------------------------------------------------------------------
 * You can customize all your personal info, projects, experience,
 * skills, and articles directly in this single file.
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: 'Kazi MD Abul Hasib',
    initials: 'KH',
    role: 'React / Next.js Developer | MERN Stack',
    tagline:
      'Frontend Developer building scalable UI components and reusable design systems, with full-stack experience in Node.js, Express.js, and MongoDB.',
    editorialQuote:
      '“Clean, maintainable, and reusable code — translated from Figma into production-ready interfaces.”',
    bioParagraphs: [
      'Frontend Developer with hands-on experience in building scalable UI components and contributing to a reusable component library in a production environment. Strong expertise in React.js and modern UI practices, with a focus on clean, maintainable, and reusable code.',
      'Experienced in translating Figma designs into production-ready, responsive interfaces and collaborating closely with UI/UX teams.',
      'Possess working knowledge of backend development using Node.js, Express.js, and MongoDB, including REST API integration, JWT authentication, and database operations.'
    ],
    status: {
      available: true,
      text: 'Open to Full-Stack opportunities'
    },
    location: {
      city: 'Burdwan',
      country: 'West Bengal, India',
      timezone: 'Asia/Kolkata'
    },
    email: 'hasibkazi420@gmail.com',
    phone: '+91 7031694396',
    socials: [
      {
        name: 'GitHub',
        label: 'github.com/kaziabulhasib',
        url: 'https://github.com/kaziabulhasib',
        handle: '@kaziabulhasib'
      },
      {
        name: 'LinkedIn',
        label: 'linkedin.com/in/kazi-md-abul-hasib',
        url: 'https://www.linkedin.com/in/kazi-md-abul-hasib/',
        handle: 'in/kazi-md-abul-hasib'
      },
      {
        name: 'Portfolio',
        label: 'kaziabulhasib.vercel.app',
        url: 'https://kaziabulhasib.vercel.app/',
        handle: 'kaziabulhasib.vercel.app'
      },
      {
        name: 'Medium',
        label: 'medium.com/@hasibkazi',
        url: 'https://medium.com/@hasibkazi',
        handle: '@hasibkazi'
      }
    ]
  },

  projects: [
    {
      id: 'expressmart',
      title: 'ExpressMart',
      tagline: 'E-commerce website with product browsing, cart management, and secure checkout.',
      category: 'Full Stack',
      year: '2025',
      featured: true,
      role: 'Full-Stack Developer',
      description:
        'E-commerce website with product browsing, cart management, coupon and discount support, and secure checkout with real-time order confirmation.',
      longDescription:
        'ExpressMart is an e-commerce website built with React, Express, MongoDB, Mongoose, JWT, bcrypt, Redis, Zustand, and Stripe. It supports product browsing and cart management with coupon and discount handling, JWT-based authentication, Redis-backed state, and secure checkout with payment integration and real-time order confirmation.',
      technologies: ['React', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt', 'Redis', 'Zustand', 'Stripe'],
      liveUrl: 'https://expressmart-25kl.onrender.com/',
      githubUrl: 'https://github.com/kaziabulhasib/ExpressMart',
      highlights: [
        'Product browsing and cart management with coupon and discount',
        'Secure checkout and payment integration with real-time order confirmation'
      ]
    },
    {
      id: 'bistro-boss',
      title: 'Bistro Boss',
      tagline: 'Food ordering website with a user-friendly menu and dashboard.',
      category: 'Frontend / UI',
      year: '2024',
      featured: true,
      role: 'Frontend Developer',
      description:
        'Food ordering website with a user-friendly menu, user dashboard, and online payment system.',
      longDescription:
        'Bistro Boss is a food ordering website built with React, Tailwind, Firebase, and react-router-dom. It provides a user-friendly menu, a user dashboard for managing activity, and an online payment system for placing orders.',
      technologies: ['React', 'Tailwind', 'Firebase', 'react-router-dom'],
      liveUrl: 'https://bistro-boss-500ab.web.app/',
      githubUrl: 'https://github.com/kaziabulhasib/bistro-boss-client',
      highlights: ['User-friendly menu & user dashboard', 'Online payment system']
    },
    {
      id: 'talkroute',
      title: 'TalkRoute',
      tagline: 'Community forum for posting, discussing, and voting on topics.',
      category: 'Full Stack',
      year: '2024',
      featured: true,
      role: 'Full-Stack Developer',
      description:
        'Community forum where users can post on various topics, vote on content, and filter posts with search.',
      longDescription:
        'TalkRoute is a community forum built with React, Express, MongoDB, JWT, and Firebase. Users can post on various topics, upvote or downvote content, and filter posts with a search option. The backend uses Express and MongoDB with JWT authentication.',
      technologies: ['React', 'Express', 'MongoDB', 'JWT', 'Firebase'],
      liveUrl: 'https://talk-route.web.app/',
      githubUrl: 'https://github.com/kaziabulhasib/talkroute-client',
      highlights: [
        'Post on various topics',
        'Up/down vote system',
        'Filter posts with search option'
      ]
    }
  ],

  experience: [
    {
      id: 'exp-1',
      period: 'December 2025 — Present',
      role: 'Software Engineering Intern',
      company: 'Uzence Design Studio',
      location: 'West Bengal, India',
      type: 'Internship',
      description:
        'Contributing to a production design system and reusable component library.',
      achievements: [
        'Architected a reusable Design System using React/Tailwind',
        'Developed high-performance, accessible components'
      ],
      technologies: ['React', 'Tailwind CSS', 'Storybook', 'Git']
    }
  ],

  skills: [
    {
      title: 'Languages',
      description: 'Core languages used across frontend and backend development.',
      skills: [
        { name: 'JavaScript', highlight: true },
        { name: 'TypeScript', highlight: true },
        { name: 'HTML' },
        { name: 'CSS' }
      ]
    },
    {
      title: 'Frontend Engineering',
      description: 'Building scalable, responsive, and accessible interfaces with modern React tooling.',
      skills: [
        { name: 'React', highlight: true },
        { name: 'Next.js', highlight: true },
        { name: 'React Native' },
        { name: 'Tailwind', highlight: true },
        { name: 'Responsive Design' },
        { name: 'Accessibility' }
      ]
    },
    {
      title: 'Backend & Database',
      description: 'Building REST APIs, authentication flows, and database-backed applications.',
      skills: [
        { name: 'Node.js', highlight: true },
        { name: 'Express.js', highlight: true },
        { name: 'MongoDB', highlight: true },
        { name: 'PostgreSQL' },
        { name: 'REST APIs' },
        { name: 'JWT Authentication' }
      ]
    },
    {
      title: 'Tools & Workflow',
      description: 'Day-to-day tools for collaboration, debugging, and component documentation.',
      skills: [
        { name: 'Git', highlight: true },
        { name: 'GitHub', highlight: true },
        { name: 'Postman' },
        { name: 'Storybook' },
        { name: 'Figma' }
      ]
    }
  ],

  education: [
    {
      id: 'edu-1',
      degree: 'BSc Mathematics',
      institution: 'Netaji Subhas Open University',
      period: '2023 — Present'
    }
  ],

  articles: [
    {
      id: 'medium-profile',
      title: 'Writing on Medium',
      publication: 'Medium',
      date: 'Ongoing',
      readTime: 'Read on Medium',
      summary:
        'Notes on frontend development, React, Next.js, and building reusable design systems.',
      link: 'https://medium.com/@hasibkazi'
    }
  ]
};
