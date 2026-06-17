export type JobListing = {
  id: string
  title: string
  department: string
  location: string
  type: string
  image: string
  description: string
}

const IMG_FALLBACK =
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=85'

export const JOB_LISTINGS: JobListing[] = [
  {
    id: 'mentor-data-science',
    title: 'Data Science Mentor',
    department: 'Academics',
    location: 'Remote / Hybrid',
    type: 'Full Time',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=85',
    description:
      'Guide learners through hands-on data science projects, review assignments, and conduct live mentoring sessions.',
  },
  {
    id: 'career-counsellor',
    title: 'Career Counsellor',
    department: 'Placement',
    location: 'Bangalore',
    type: 'Full Time',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=85',
    description:
      'Support students with resume building, interview preparation, and connecting them with hiring partners.',
  },
  {
    id: 'content-writer',
    title: 'Technical Content Writer',
    department: 'Marketing',
    location: 'Remote',
    type: 'Part Time',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28b66639?w=600&q=85',
    description:
      'Create engaging blog posts, course materials, and social content that helps learners grow their tech careers.',
  },
  {
    id: 'campus-coordinator',
    title: 'Campus Coordinator',
    department: 'Operations',
    location: 'Pan India',
    type: 'Contract',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=85',
    description:
      'Organize campus events, manage student ambassador programs, and build partnerships with colleges.',
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    department: 'Product',
    location: 'Remote',
    type: 'Full Time',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=85',
    description:
      'Build beautiful, responsive learning platforms and dashboards using React and modern web technologies.',
  },
  {
    id: 'hr-associate',
    title: 'HR Associate',
    department: 'People',
    location: 'Hyderabad',
    type: 'Full Time',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=85',
    description:
      'Drive recruitment, onboarding, and employee engagement initiatives across our growing team.',
  },
]

export const JOB_IMG_FALLBACK = IMG_FALLBACK

export const JOB_PERKS = [
  {
    title: 'Flexible Work',
    text: 'Remote-friendly roles with flexible hours that fit your lifestyle.',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=85',
  },
  {
    title: 'Learning Budget',
    text: 'Annual allowance for courses, conferences, and skill upgrades.',
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0e?w=700&q=85',
  },
  {
    title: 'Health & Wellness',
    text: 'Medical insurance and wellness programs for you and your family.',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&q=85',
  },
  {
    title: 'Growth Path',
    text: 'Clear career progression with mentorship from industry leaders.',
    img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=700&q=85',
  },
]

export const JOB_FAQ = [
  {
    q: 'What types of roles are available?',
    a: 'We hire across academics, placement, marketing, product, operations, and people teams. Roles range from full-time and part-time to contract and internship positions.',
  },
  {
    q: 'Can I apply for multiple positions?',
    a: 'Yes. You may apply for more than one role if your skills match. Our team will review each application and reach out for the best-fit opportunity.',
  },
  {
    q: 'What is the interview process?',
    a: 'Typically: application review → phone screening → skills assessment or assignment → final interview with the hiring manager. The full process takes 1–2 weeks.',
  },
  {
    q: 'Do you offer remote positions?',
    a: 'Many roles are remote or hybrid. Each listing shows the work location. We believe great talent can work from anywhere.',
  },
  {
    q: 'What benefits do employees receive?',
    a: 'Benefits include competitive pay, flexible work, learning budgets, health coverage, paid time off, and access to all Digimation Flight programs.',
  },
]
