export type CourseWhyItem = { title: string; text: string }

export type CourseTestimonial = {
  quote: string
  name: string
  role: string
  img: string
}

export type CourseMentor = {
  name: string
  title: string
  bio: string
  img: string
}

export type CourseFaqItem = { q: string; a: string }

export type CourseDetail = {
  slug: string
  title: string
  description: string
  rating: number
  ratingLabel: string
  duration: string
  mode: string
  heroFallback: string
  cardImg: string
  cardImgFallback: string
  introParagraphs: string[]
  whyChoose: CourseWhyItem[]
  whyImage: string
  curriculum: string[]
  curriculumImage: string
  certDescription: string
  testimonials: CourseTestimonial[]
  mentors: CourseMentor[]
  faq: CourseFaqItem[]
}

export const PLACEMENT_BRANDS = [
  'Capgemini',
  'HSBC',
  'Paytm',
  'Walmart',
  'MakeMyTrip',
  'Infosys',
]

const SHARED_FAQ: CourseFaqItem[] = [
  {
    q: 'Who is this course for?',
    a: 'Students, fresh graduates, and working professionals who want industry-ready skills with placement support.',
  },
  {
    q: 'Do I need prior experience?',
    a: 'No prior experience is required for most modules. We start from fundamentals and build up with live mentorship.',
  },
  {
    q: 'What is the class schedule?',
    a: 'Live sessions run on weekdays and weekends with recordings available for revision.',
  },
  {
    q: 'Is placement support included?',
    a: 'Yes — resume reviews, mock interviews, and referrals to our hiring partners are included.',
  },
  {
    q: 'Will I get a certificate?',
    a: 'You receive an industry-recognized Wipro-certified certificate after completing projects and assessments.',
  },
]

export const COURSES: CourseDetail[] = [
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    description:
      'Learn ethical hacking, network security, and incident response with hands-on labs, live classes, and placement support to launch your security career.',
    rating: 5,
    ratingLabel: '4.8 (1,900+ reviews)',
    duration: '6 Months',
    mode: 'Live Online',
    heroFallback:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=85',
    cardImg: '/images/programs/cyber.jpg',
    cardImgFallback:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=800&fit=crop&crop=faces&q=85',
    introParagraphs: [
      'Cybersecurity protects organizations from threats, breaches, and data loss — one of the most in-demand skills in tech today.',
      'This program covers networking basics, vulnerability assessment, SOC operations, and ethical hacking with real lab environments.',
      'Graduates pursue roles such as Security Analyst, SOC Engineer, and Penetration Tester at top companies.',
    ],
    whyChoose: [
      {
        title: 'Critical global demand',
        text: 'Every company needs security professionals as attacks and compliance requirements grow.',
      },
      {
        title: 'Hands-on security labs',
        text: 'Practice on simulated networks, malware analysis, and incident response scenarios.',
      },
      {
        title: 'Industry certifications path',
        text: 'Curriculum aligned with skills tested in Security+ and CEH-style assessments.',
      },
      {
        title: 'Expert security mentors',
        text: 'Learn from practitioners who manage real-world SOC and red-team engagements.',
      },
      {
        title: 'Placement assistance',
        text: 'Mock interviews, resume reviews, and referrals to security hiring partners.',
      },
    ],
    whyImage:
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=700&q=85',
    curriculum: [
      'Networking & OS Fundamentals',
      'Linux for Security Professionals',
      'Cryptography Basics',
      'Vulnerability Assessment',
      'Ethical Hacking & Penetration Testing',
      'SOC Operations & SIEM Tools',
      'Cloud Security Essentials',
      'Capstone Security Project',
    ],
    curriculumImage:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=700&q=85',
    certDescription:
      'Earn a certificate validating your skills in network security, ethical hacking, and incident response — recognized by hiring partners.',
    testimonials: [
      {
        quote: 'The labs made concepts click — I moved into a SOC analyst role within 6 months.',
        name: 'Vikram Singh',
        role: 'SOC Analyst',
        img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80',
      },
      {
        quote: 'Mentors explained real attack chains, not just theory slides.',
        name: 'Sneha Reddy',
        role: 'Security Engineer',
        img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80',
      },
      {
        quote: 'Placement prep and mock interviews were incredibly helpful.',
        name: 'Amit Joshi',
        role: 'Penetration Tester',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
      },
      {
        quote: 'Best structured cybersecurity program I have taken online.',
        name: 'Divya Nair',
        role: 'InfoSec Analyst',
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80',
      },
    ],
    mentors: [
      {
        name: 'Col. Rakesh Menon',
        title: 'Chief Security Advisor',
        bio: '20+ years in enterprise security architecture and incident response across banking and telecom sectors.',
        img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=85',
      },
      {
        name: 'Pooja Iyer',
        title: 'Lead Ethical Hacker',
        bio: 'Certified penetration tester who trains learners on OWASP, red teaming, and secure code reviews.',
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=85',
      },
    ],
    faq: SHARED_FAQ,
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    description:
      'Master SEO, social media, paid ads, and analytics with live projects — build campaigns that drive growth and land marketing roles.',
    rating: 5,
    ratingLabel: '4.9 (2,100+ reviews)',
    duration: '6 Months',
    mode: 'Live Online',
    heroFallback:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=85',
    cardImg: '/images/programs/marketing.jpg',
    cardImgFallback:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=800&fit=crop&crop=faces&q=85',
    introParagraphs: [
      'Digital Marketing connects brands with customers through search, social, email, and paid channels.',
      'You will learn strategy, content creation, campaign management, and analytics using industry tools.',
      'Build a portfolio of live campaigns to showcase to agencies, startups, and enterprise teams.',
    ],
    whyChoose: [
      {
        title: 'Every business needs marketers',
        text: 'From startups to MNCs, digital skills drive customer acquisition and revenue.',
      },
      {
        title: 'Live campaign projects',
        text: 'Run real SEO, Meta Ads, and Google Ads campaigns with mentor feedback.',
      },
      {
        title: 'Tool-based learning',
        text: 'Hands-on with Google Analytics, Search Console, Meta Business Suite, and more.',
      },
      {
        title: 'Freelance-ready skills',
        text: 'Learn to pitch clients, report ROI, and manage retainers confidently.',
      },
      {
        title: 'Career placement support',
        text: 'Portfolio reviews and interview prep for agency and in-house roles.',
      },
    ],
    whyImage:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=85',
    curriculum: [
      'Marketing Fundamentals & Funnels',
      'SEO & Content Marketing',
      'Social Media Strategy',
      'Meta & Google Ads',
      'Email Marketing Automation',
      'Analytics & Reporting',
      'Brand Building & Copywriting',
      'Capstone Marketing Campaign',
    ],
    curriculumImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=85',
    certDescription:
      'Validate your expertise in SEO, paid media, and analytics with a certificate trusted by agencies and brands.',
    testimonials: [
      {
        quote: 'I ran live ad campaigns for my portfolio and got hired at a D2C brand.',
        name: 'Meera Krishnan',
        role: 'Performance Marketer',
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80',
      },
      {
        quote: 'SEO module alone was worth it — our site traffic grew 3x after applying learnings.',
        name: 'Arjun Pillai',
        role: 'SEO Specialist',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
      },
      {
        quote: 'Clear, practical, and mentor support was always available.',
        name: 'Kavya Desai',
        role: 'Social Media Manager',
        img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80',
      },
      {
        quote: 'Helped me switch from sales to digital marketing in 5 months.',
        name: 'Rohan Gupta',
        role: 'Marketing Executive',
        img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80',
      },
    ],
    mentors: [
      {
        name: 'Sanjay Mehra',
        title: 'Head of Growth Marketing',
        bio: 'Scaled D2C brands to 8-figure revenue through performance marketing and retention loops.',
        img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=85',
      },
      {
        name: 'Anita Bose',
        title: 'Senior SEO Consultant',
        bio: '10+ years in technical SEO, content strategy, and analytics for global e-commerce brands.',
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=85',
      },
    ],
    faq: SHARED_FAQ,
  },
  {
    slug: 'graphic-designing',
    title: 'Graphic Designing',
    description:
      'From logos to UI mockups — learn Photoshop, Illustrator, Figma, and branding with mentor-led projects and a portfolio recruiters love.',
    rating: 5,
    ratingLabel: '4.8 (1,750+ reviews)',
    duration: '6 Months',
    mode: 'Live Online',
    heroFallback:
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1920&q=85',
    cardImg: '/images/programs/graphic.jpg',
    cardImgFallback:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=800&fit=crop&crop=faces&q=85',
    introParagraphs: [
      'Graphic Design blends creativity and communication — shaping how brands look and feel across print and digital.',
      'Learn typography, color theory, layout, and industry tools to deliver professional design work.',
      'Build a portfolio of brand identities, social creatives, and UI screens for your job applications.',
    ],
    whyChoose: [
      {
        title: 'Creative careers everywhere',
        text: 'Agencies, startups, and in-house teams constantly hire skilled designers.',
      },
      {
        title: 'Portfolio-first approach',
        text: 'Every module ends with portfolio pieces you can show recruiters.',
      },
      {
        title: 'Industry-standard tools',
        text: 'Master Figma, Photoshop, Illustrator, and export workflows.',
      },
      {
        title: 'Brand & UI skills',
        text: 'Go beyond posters — learn identity systems and mobile UI basics.',
      },
      {
        title: 'Freelance opportunities',
        text: 'Learn pricing, client briefs, and delivery timelines for freelance work.',
      },
    ],
    whyImage:
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=700&q=85',
    curriculum: [
      'Design Principles & Typography',
      'Color Theory & Composition',
      'Adobe Photoshop Essentials',
      'Adobe Illustrator & Vector Art',
      'Figma for UI & Prototyping',
      'Branding & Logo Design',
      'Social Media & Print Design',
      'Capstone Brand Identity Project',
    ],
    curriculumImage:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&q=85',
    certDescription:
      'Showcase certified skills in visual design, branding, and UI fundamentals to agencies and product teams.',
    testimonials: [
      {
        quote: 'My portfolio from this course got me freelance clients within weeks.',
        name: 'Isha Verma',
        role: 'Graphic Designer',
        img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80',
      },
      {
        quote: 'Figma and branding modules were especially strong.',
        name: 'Nikhil Rao',
        role: 'UI Designer',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
      },
      {
        quote: 'Mentors gave actionable critique on every assignment.',
        name: 'Pallavi Shah',
        role: 'Brand Designer',
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80',
      },
      {
        quote: 'Perfect for beginners — I had zero design background before joining.',
        name: 'Dev Malhotra',
        role: 'Visual Designer',
        img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80',
      },
    ],
    mentors: [
      {
        name: 'Riya Chatterjee',
        title: 'Creative Director',
        bio: 'Led brand systems for FMCG and tech clients; specializes in identity design and art direction.',
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=85',
      },
      {
        name: 'Kunal Deshmukh',
        title: 'Senior UI/UX Designer',
        bio: 'Product designer with 8+ years building mobile apps; teaches Figma workflows and design systems.',
        img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=85',
      },
    ],
    faq: SHARED_FAQ,
  },
  {
    slug: 'data-science',
    title: 'Data Science',
    description:
      'Master Python, machine learning, and analytics with live mentorship, hands-on projects, and placement support — built for beginners and career switchers alike.',
    rating: 5,
    ratingLabel: '4.9 (2,400+ reviews)',
    duration: '8 Months',
    mode: 'Live Online',
    heroFallback:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5560?w=1920&q=85',
    cardImg: '/images/programs/data.jpg',
    cardImgFallback:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&crop=faces&q=85',
    introParagraphs: [
      'Data Science combines programming, statistics, and domain knowledge to extract insights from data and drive better business decisions.',
      'In this program you will learn end-to-end workflows — from data collection and cleaning to modeling, visualization, and deployment.',
      'Whether you are a student, fresher, or working professional, our structured curriculum and mentor-led sessions help you build a portfolio that recruiters trust.',
    ],
    whyChoose: [
      {
        title: 'High industry demand',
        text: 'Data roles are among the fastest-growing careers across tech, finance, and healthcare.',
      },
      {
        title: 'Lucrative salary growth',
        text: 'Skilled analysts and ML engineers command competitive packages at top companies.',
      },
      {
        title: 'Real-world capstone projects',
        text: 'Work on industry datasets and present solutions recruiters can evaluate.',
      },
      {
        title: 'Expert mentor support',
        text: 'Live doubt-solving, code reviews, and career guidance from practitioners.',
      },
      {
        title: '100% placement assistance',
        text: 'Resume workshops, mock interviews, and referrals to hiring partners.',
      },
    ],
    whyImage:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=85',
    curriculum: [
      'Python Programming & Data Structures',
      'Statistics & Probability',
      'SQL & Data Wrangling',
      'Data Visualization (Matplotlib, Seaborn)',
      'Machine Learning Algorithms',
      'Deep Learning Fundamentals',
      'NLP & Generative AI Basics',
      'Capstone Project & Deployment',
    ],
    curriculumImage:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&q=85',
    certDescription:
      'Complete the program and earn a certificate that validates your skills in Python, ML, and analytics — trusted by hiring partners.',
    testimonials: [
      {
        quote:
          'The live classes and mentor support helped me switch from support to a data analyst role in 7 months.',
        name: 'Priya Sharma',
        role: 'Data Analyst',
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80',
      },
      {
        quote:
          'Capstone projects were the highlight — I used them in every interview and landed 3 offers.',
        name: 'Rahul Verma',
        role: 'ML Engineer',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
      },
      {
        quote:
          'Structured syllabus, weekly assignments, and placement prep made the learning journey smooth.',
        name: 'Ananya Patel',
        role: 'Business Analyst',
        img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80',
      },
      {
        quote:
          'Best investment for upskilling — practical focus, not just theory slides.',
        name: 'Karan Mehta',
        role: 'Data Scientist',
        img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80',
      },
    ],
    mentors: [
      {
        name: 'Dr. Arjun Malhotra',
        title: 'Senior Data Scientist',
        bio: '10+ years building ML systems at product companies. Specializes in predictive modeling, MLOps, and mentoring learners through capstone delivery.',
        img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=85',
      },
      {
        name: 'Neha Kapoor',
        title: 'Lead Analytics Consultant',
        bio: 'Former analytics lead at a global bank. Teaches statistics, visualization, and storytelling with data for business stakeholders.',
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=85',
      },
    ],
    faq: SHARED_FAQ,
  },
]

export const COURSES_BY_SLUG = Object.fromEntries(
  COURSES.map((c) => [c.slug, c]),
) as Record<string, CourseDetail>

export function getCourseBySlug(slug: string | undefined): CourseDetail | undefined {
  if (!slug) return undefined
  return COURSES_BY_SLUG[slug]
}

export const COURSE_SLUGS = COURSES.map((c) => c.slug)
