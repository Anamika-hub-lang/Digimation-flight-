export type BlogPost = {
  id: string
  title: string
  excerpt: string
  date: string
  image: string
  slug: string
}

export const TRENDING_FEATURED: BlogPost = {
  id: 'ai-society',
  title: 'The Rise Of AI And Its Impact In Society',
  excerpt:
    'Artificial intelligence is reshaping how we work, learn, and connect. Explore the opportunities, ethical questions, and skills you need to thrive in an AI-driven world.',
  date: 'March 10, 2023',
  image:
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=85',
  slug: 'rise-of-ai',
}

export const TRENDING_SIDE: BlogPost[] = [
  {
    id: 'nextjs-13',
    title: 'How To Get Started With Next.js 13',
    excerpt: 'A practical guide to the App Router, layouts, and server components.',
    date: 'March 8, 2023',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=85',
    slug: 'nextjs-13',
  },
  {
    id: 'learn-react',
    title: 'Why You Should Learn React Today',
    excerpt: 'React powers modern UIs — here is why it belongs in your stack.',
    date: 'March 5, 2023',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=85',
    slug: 'learn-react',
  },
  {
    id: 'react-game-changer',
    title: 'Why React is a Game-Changer',
    excerpt: 'Component-driven design, ecosystem depth, and career demand explained.',
    date: 'March 2, 2023',
    image:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=85',
    slug: 'react-game-changer',
  },
]

export const WEEKLY_POSTS: BlogPost[] = [
  {
    id: 'viruses',
    title: 'What is Viruses? and how to protect against viruses',
    excerpt: 'Understand malware types and practical steps to secure your devices.',
    date: 'Feb 28, 2023',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=85',
    slug: 'viruses',
  },
  {
    id: 'worms',
    title: 'What is worms? and how to protect against worms',
    excerpt: 'How network worms spread and how to defend your organization.',
    date: 'Feb 26, 2023',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=85',
    slug: 'worms',
  },
  {
    id: 'ransomware',
    title: 'What is Ransomware? and how to protect against Ransomware',
    excerpt: 'Prevention, backups, and incident response for ransomware threats.',
    date: 'Feb 24, 2023',
    image:
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=85',
    slug: 'ransomware',
  },
  {
    id: 'ecmascript',
    title: 'Latest ECMAScript Features',
    excerpt: 'New syntax and APIs that make JavaScript more expressive in 2023.',
    date: 'Feb 22, 2023',
    image: '/images/blog/ecmascript.jpg',
    slug: 'ecmascript',
  },
  {
    id: 'frameworks',
    title: 'React, Vue & Angular Updates',
    excerpt: 'A quick roundup of major releases across the top front-end frameworks.',
    date: 'Feb 20, 2023',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=85',
    slug: 'framework-updates',
  },
  {
    id: 'js-future',
    title: 'Future of JavaScript',
    excerpt: 'Where the language is headed and what developers should learn next.',
    date: 'Feb 18, 2023',
    image:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&q=85',
    slug: 'js-future',
  },
  {
    id: 'js-performance',
    title: 'Javascript Performance boost',
    excerpt: 'Profiling, bundling, and runtime tricks for faster web apps.',
    date: 'Feb 16, 2023',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=85',
    slug: 'js-performance',
  },
  {
    id: 'chatbots',
    title: 'Chatbots & Virtual Assistants',
    excerpt: 'Build conversational UX with modern NLP and integration patterns.',
    date: 'Feb 14, 2023',
    image: '/images/blog/chatbots.jpg',
    slug: 'chatbots',
  },
  {
    id: 'sentiment',
    title: 'Sentiment Analysis',
    excerpt: 'Turn text into insights using ML models and practical pipelines.',
    date: 'Feb 12, 2023',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=85',
    slug: 'sentiment-analysis',
  },
]
