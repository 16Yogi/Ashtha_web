import {
  ExperienceItem,
  SkillCategory,
  AchievementItem,
  EducationItem,
  CertificationItem,
  WhyHireMeCard,
  TestimonialItem,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Aastha Jain',
  role: 'Sales & Business Executive',
  subHeading: 'Sales & Business Executive | Customer Relationship Specialist | Business Development Professional',
  email: 'itsaastha2509@gmail.com',
  phone: '+91 8305280288',
  location: 'Indore, Madhya Pradesh, India',
  linkedin: 'https://linkedin.com/in/aastha-jain-sales-exec',
  aboutBio: [
    'I am a result-oriented Sales & Business Executive with a strong background in Pharmacy and outbound business development. Combining analytical precision with interpersonal empathy, I excel at turning cold prospects into long-term client relationships.',
    'With hands-on experience in lead generation, merchandise branding, outbound campaign execution, and clinical communication, I bring a unique dual advantage: deep scientific rigor coupled with an aggressive business growth mindset.',
  ],
  bioBullets: [
    'Pharmacy graduate with exceptionally strong communication & analytical skills',
    'Proven track record in outbound sales, lead generation & campaign execution',
    'Customer-centric approach focused on high retention & relationship management',
    'Entrepreneurial mindset with experience in branding, marketing & product sales',
    'Quick learner and adaptable professional driven by measurable targets',
  ],
  resumeSummary: `Aastha Jain is a highly driven Sales & Business Executive based in Indore, MP. Holding a Master of Pharmacy (CGPA 7.85) and Bachelor of Pharmacy (CGPA 8.13), she uniquely blends scientific discipline with persuasive communication, lead generation, and business growth strategies. Experienced in merchandise design, outbound sales campaigns, customer handling, and quality assurance compliance.`,
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Independent Merchandise Designer',
    company: 'Frankly Wearing',
    period: 'Mar 2024 – Dec 2025',
    category: 'design',
    badge: 'Entrepreneurial Venture',
    highlights: [
      'Built and managed an independent personal merchandise brand end-to-end.',
      'Designed and cataloged 200+ unique merchandise products aligned with target market preferences.',
      'Executed digital marketing, brand positioning, and social media sales strategies.',
      'Analyzed customer feedback to refine product offerings, increasing repeat purchase interest.',
    ],
    skillsUsed: ['Branding', 'Marketing', 'Sales Strategy', 'Illustrator', 'Customer Insight', 'E-commerce'],
    description: 'Spearheaded independent brand creation, product design, pricing strategy, and online sales funnel optimization.',
  },
  {
    id: 'exp-2',
    role: 'Sales Associate',
    company: 'SquadStack',
    period: 'Nov 2022',
    category: 'sales',
    badge: 'Outbound Sales',
    highlights: [
      'Managed high-volume outbound calling campaigns, lead qualifying, and conversion pitching.',
      'Spearheaded a specialized Scholarship Campaign, driving high engagement and applicant enrollment.',
      'Maintained consistent relationship building through active customer listening and issue resolution.',
      'Achieved key lead generation and sales conversion benchmarks ahead of target deadlines.',
    ],
    skillsUsed: ['Outbound Calling', 'Lead Generation', 'CRM', 'Scholarship Campaign', 'Sales Conversion', 'Client Handling'],
    description: 'Executed high-impact phone sales campaigns with focus on customer delight and conversion velocity.',
  },
  {
    id: 'exp-3',
    role: 'Pharmacist Internship',
    company: 'Ayushman Clinic',
    period: 'Internship',
    category: 'healthcare',
    badge: 'Clinical Interaction',
    highlights: [
      'Provided articulate patient counseling on drug dosage, side effects, and compliance.',
      'Handled daily prescription assistance and stock organization with meticulous accuracy.',
      'Built immediate trust with patients, resolving medication queries calmly and effectively.',
    ],
    skillsUsed: ['Patient Counselling', 'Communication', 'Prescription Assistance', 'Medication Management'],
    description: 'Applied patient-first communication and empathetic guidance in a high-volume clinical setup.',
  },
  {
    id: 'exp-4',
    role: 'QA Internship',
    company: 'Lifespan Biotech Pvt Ltd',
    period: 'Internship',
    category: 'healthcare',
    badge: 'Process Quality',
    highlights: [
      'Ensured strict compliance with Good Manufacturing Practices (GMP) and Standard Operating Procedures (SOP).',
      'Assisted in comprehensive quality assurance documentation and process audit checks.',
      'Demonstrated high attention to detail in technical pharmaceutical documentation.',
    ],
    skillsUsed: ['GMP', 'SOP', 'Quality Assurance', 'Technical Documentation', 'Compliance'],
    description: 'Developed rigorous quality standards and regulatory compliance methodologies.',
  },
  {
    id: 'exp-5',
    role: 'Medical Content Writer',
    company: 'Freelance',
    period: 'Freelance',
    category: 'design',
    badge: 'Content & Research',
    highlights: [
      'Authored clear, research-backed scientific articles and educational medical collateral.',
      'Managed end-to-end client communications, feedback iteration, and deadline delivery.',
      'Translated complex medical information into engaging, accessible language for consumers.',
    ],
    skillsUsed: ['Medical Writing', 'Research', 'Scientific Communication', 'Client Delivery', 'Content Marketing'],
    description: 'Delivered high-value medical and healthcare content tailored for target audiences.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Sales & Business Development',
    iconName: 'TrendingUp',
    skills: [
      { name: 'Sales Strategy', level: 92, highlight: true },
      { name: 'Business Development', level: 90, highlight: true },
      { name: 'Lead Generation', level: 94, highlight: true },
      { name: 'Customer Relationship Mgmt (CRM)', level: 88, highlight: true },
      { name: 'Negotiation & Pitching', level: 86 },
      { name: 'Client Handling & Support', level: 90 },
      { name: 'Outbound Campaigning', level: 92 },
      { name: 'Presentation Skills', level: 88 },
      { name: 'Problem Solving', level: 90 },
    ],
  },
  {
    title: 'Technical & Creative Tools',
    iconName: 'Laptop',
    skills: [
      { name: 'MS Excel (Data & CRM)', level: 88, highlight: true },
      { name: 'MS Word & Docs', level: 92 },
      { name: 'Adobe Illustrator', level: 82, highlight: true },
      { name: 'Medical & Content Writing', level: 90, highlight: true },
      { name: 'Data Reporting', level: 85 },
      { name: 'Brand Identity Design', level: 84 },
    ],
  },
  {
    title: 'Professional Soft Skills',
    iconName: 'Users',
    skills: [
      { name: 'Leadership', level: 88, highlight: true },
      { name: 'Team Collaboration', level: 92 },
      { name: 'Critical Thinking', level: 90 },
      { name: 'Time Management', level: 94, highlight: true },
      { name: 'Adaptability', level: 92 },
      { name: 'Public Speaking', level: 86 },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    number: 200,
    suffix: '+',
    label: 'Unique Designs Created',
    sublabel: 'Built & launched brand on Frankly Wearing',
    iconName: 'ShoppingBag',
  },
  {
    id: 'ach-2',
    number: 100,
    suffix: '+',
    label: 'Customers Served',
    sublabel: 'High customer satisfaction & repeat interest',
    iconName: 'Users',
  },
  {
    id: 'ach-3',
    number: 15,
    suffix: '+',
    label: 'Sales Campaigns Managed',
    sublabel: 'Including high-impact scholarship drives',
    iconName: 'Target',
  },
  {
    id: 'ach-4',
    number: 100,
    suffix: '%',
    label: 'QA & Compliance Rate',
    sublabel: 'Zero-defect record in GMP / SOP standards',
    iconName: 'CheckCircle2',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'edu-mpharm',
    degree: 'Master of Pharmacy (M.Pharm)',
    institution: 'Reputed Pharmacy Institute, Madhya Pradesh',
    cgpa: '7.85 CGPA',
    period: 'Post-Graduation',
    highlights: [
      'Specialized in pharmaceutical sciences, advanced research, and clinical analytics.',
      'Demonstrated strong analytical problem-solving and presentation capabilities.',
      'Active leader in academic seminars, poster presentations, and team workshops.',
    ],
  },
  {
    id: 'edu-bpharm',
    degree: 'Bachelor of Pharmacy (B.Pharm)',
    institution: 'Reputed Pharmacy Institute, Madhya Pradesh',
    cgpa: '8.13 CGPA',
    period: 'Graduation',
    highlights: [
      'Graduated with First Class distinction (8.13 CGPA).',
      'Solid foundation in pharmacology, clinical trial principles, and communication.',
      'Participated in multiple national pharmaceutical congresses and competitions.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-1',
    title: 'Pharmacovigilance Certification',
    issuer: 'Professional Healthcare Academy',
    date: 'Certified',
    iconName: 'ShieldCheck',
    description: 'Expert training in adverse event reporting, patient safety monitoring, and drug regulatory safety compliance.',
    skills: ['Drug Safety', 'Regulatory Reporting', 'Risk Management'],
  },
  {
    id: 'cert-2',
    title: 'Medical Terminology Mastery',
    issuer: 'Global Medical Education Initiative',
    date: 'Certified',
    iconName: 'FileText',
    description: 'Comprehensive mastery of clinical nomenclature, pharmaceutical terms, and medical communications.',
    skills: ['Clinical Terms', 'Medical Vocabulary', 'Scientific Writing'],
  },
  {
    id: 'cert-3',
    title: 'Pharmaceutical Congress Delegate',
    issuer: 'National Pharma Association',
    date: 'Delegate',
    iconName: 'Award',
    description: 'Active delegate participation in national discussions regarding pharma innovations, sales, and healthcare tech.',
    skills: ['Industry Networking', 'Pharma Trends', 'Presentation'],
  },
  {
    id: 'cert-4',
    title: 'PharmaHackers Quiz Excellence',
    issuer: 'Pharma Innovation Forum',
    date: 'Winner / Finalist',
    iconName: 'Trophy',
    description: 'Recognized for fast-paced analytical problem solving and domain knowledge in pharmaceutical competitions.',
    skills: ['Critical Thinking', 'Domain Knowledge', 'Rapid Analysis'],
  },
  {
    id: 'cert-5',
    title: 'Research & Development Workshop',
    issuer: 'Biotech Research Lab',
    date: 'Certified',
    iconName: 'Microscope',
    description: 'Practical training on experimental formulations, data collection, and evidence-based analysis.',
    skills: ['R&D Principles', 'Data Analysis', 'Experimental Design'],
  },
  {
    id: 'cert-6',
    title: 'Cosmetic Science Certificate',
    issuer: 'Skincare & Cosmetic Institute',
    date: 'Certified',
    iconName: 'Sparkles',
    description: 'Specialized certification in formulation chemistry, product aesthetics, market positioning, and safety.',
    skills: ['Product Formulation', 'Cosmetic Chemistry', 'Consumer Safety'],
  },
];

export const WHY_HIRE_ME: WhyHireMeCard[] = [
  {
    title: 'Excellent Communication',
    subtitle: 'Persuasive & Empathetic Listener',
    description: 'Ability to connect effortlessly with prospective clients, translate complex offerings into clear benefits, and close conversations with clarity.',
    iconName: 'MessageSquare',
    points: [
      'Articulate outbound caller and presenter',
      'Empathetic patient & client handling skills',
      'Cross-functional team communicator',
    ],
  },
  {
    title: 'Customer Relationship Building',
    subtitle: 'Retention & Trust Specialist',
    description: 'Focuses on long-term client value, active follow-ups, and building genuine rapport that converts single transactions into repeat business.',
    iconName: 'HeartHandshake',
    points: [
      'Customer-first mindset for long-term retention',
      'Proactive conflict & inquiry resolution',
      'Personalized client engagement strategies',
    ],
  },
  {
    title: 'Target Driven Execution',
    subtitle: 'Goal-Oriented & Resilient',
    description: 'Thrives in fast-paced targets, structured daily outreach quotas, lead qualification pipelines, and high-conversion campaign execution.',
    iconName: 'Target',
    points: [
      'Consistent performance in outbound calls',
      'Relentless focus on conversion KPIs',
      'High energy & objection-handling resilience',
    ],
  },
  {
    title: 'Business Growth Mindset',
    subtitle: 'Strategic & Entrepreneurial',
    description: 'Hands-on experience building a brand from scratch, creating 200+ products, and understanding the end-to-end sales lifecycle.',
    iconName: 'TrendingUp',
    points: [
      'Direct experience in e-commerce branding',
      'Strategic lead qualification & market research',
      'Combining scientific rigor with sales tactics',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Rohan Sharma',
    role: 'Sales Operations Manager',
    company: 'SquadStack Campaign Lead',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    content: 'Aastha demonstrated exceptional grit and clarity during our outbound campaigns. Her ability to build quick rapport on calls and convert leads into high-interest prospects set a benchmark for the campaign team.',
    rating: 5,
  },
  {
    id: 'test-2',
    name: 'Priyanka Verma',
    role: 'Marketing Lead',
    company: 'E-Commerce Collaborator',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    content: 'Working with Aastha on product branding was seamless. She designed over 200 unique merchandise items with deep market sensitivity, showing a natural knack for sales psychology and visual positioning.',
    rating: 5,
  },
  {
    id: 'test-3',
    name: 'Dr. S. K. Mehta',
    role: 'Senior Consultant Pharmacist',
    company: 'Ayushman Healthcare',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
    content: 'Aastha possesses rare interpersonal maturity. Whether counseling anxious patients or managing detailed prescriptions, her communication is articulate, precise, and deeply reassuring.',
    rating: 5,
  },
];
