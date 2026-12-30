import { imageAssets, type ImageAsset } from './imageAssets';

/**
 * SINGLE EDITABLE DATA FILE for G Pullaiah University website.
 * Update text, links, stats, programs, social URLs, or news right here.
 */

export const siteInfo = {
  brandName: 'G Pullaiah University',
  officialLegalName: 'G. Pullaiah College of Engineering & Technology (Autonomous)',
  motto: 'Pioneering Innovative Education',
  established: 2007,
  autonomousSince: 2018,
  address: 'Nandikotkur Road, Venkayapalli (V), Kurnool - 518 452, Andhra Pradesh, India',
  phones: ['08518-285011', '08518-285088'],
  mobile: '+91 9246922869',
  email: 'info@gpcet.ac.in',
  principalEmail: 'principal@gpcet.ac.in',
  officialWebsite: 'https://www.gpcet.ac.in/',
  mapQuery:
    'G. Pullaiah College of Engineering and Technology, Nandikotkur Road, Venkayapalli, Kurnool, Andhra Pradesh 518452',
  disclosure:
    'Website branding requested as G Pullaiah University. Officially accredited institution: G. Pullaiah College of Engineering & Technology (Autonomous), approved by AICTE, permanently affiliated to JNTUA, UGC 2(f) & 12(B) recognized, NAAC "A" Grade (CGPA 3.03).',
  vision:
    'To prepare professionally superior and ethically strong global manpower in technology and management to serve the nation and the world in the 21st Century.',
  mission:
    'To strive hard in training the students with the current technology and motivate them to take up research problems and innovations associated with professional, personality development programs to meet the challenges in this competitive world in an efficient manner.',
  aboutText:
    'Established in 2007 by the Sri Sai Krishna Educational Society (founded February 15, 2006), G. Pullaiah College of Engineering & Technology (Autonomous) is a premier engineering and management campus on Kurnool–Nandikotkur Road.',
};

/**
 * Official social links — shown ONLY as floating side-bottom buttons and footer links.
 * Leave whatsappNumber blank until verified (no invented phone number).
 */
export const socialLinks = {
  linkedin: 'https://www.linkedin.com/company/g-pullaiah-college-of-engineering-technology/posts/',
  youtube: 'https://www.youtube.com/@gpcetyoutube',
  instagram: 'https://www.instagram.com/gpcetofficial/',
  facebook: 'https://www.facebook.com/gpcetofficial',
  x: 'https://x.com/gpcetofficial',
  linktree: 'https://linktr.ee/GPCET',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '',
};

export const navLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Programs', href: '/programs' },
  { label: 'Research', href: '/research' },
  { label: 'Placements', href: '/placements' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
];

export const statsAndBadges = [
  { value: '2007', label: 'Established', sub: 'Autonomous since 2018' },
  { value: '10.17', label: 'Acres Campus', sub: 'Kurnool, Andhra Pradesh' },
  { value: 'NAAC A', label: 'Accredited', sub: 'CGPA 3.03 / 4.00' },
  { value: '650+', label: 'Publications', sub: 'Journals & Conferences' },
  { value: '15', label: 'Patents', sub: 'Filed & Published' },
  { value: '1300+', label: 'Citations', sub: 'Research Impact' },
];

export const accreditations = [
  { id: 'naac', title: 'NAAC "A" Grade', sub: 'CGPA 3.03 / 4.00', image: imageAssets.branding.accreditation.naac },
  { id: 'nba', title: 'NBA Accredited', sub: 'Eligible UG Programs', image: imageAssets.branding.accreditation.nba },
  { id: 'aicte', title: 'AICTE Approved', sub: 'New Delhi', image: imageAssets.branding.accreditation.aicte },
  { id: 'ugc', title: 'UGC 2(f) & 12(B)', sub: 'Recognized Status', image: imageAssets.branding.accreditation.ugc },
  { id: 'auto', title: 'Autonomous', sub: 'Since 2018', image: imageAssets.branding.accreditation.autonomous },
  { id: 'jntua', title: 'JNTUA Affiliated', sub: 'Permanently Affiliated', image: imageAssets.branding.accreditation.jntua },
];

export interface Department {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  level: 'UG' | 'PG' | 'Both';
  degreeLabel: string;
  established?: number;
  intake?: number | null;
  exam: string;
  summary: string;
  focusAreas: string[];
  labs: string[];
  image: ImageAsset;
}

export const departments: Department[] = [
  {
    slug: 'cse',
    code: 'CSE',
    name: 'Computer Science and Engineering',
    shortName: 'CSE',
    level: 'Both',
    degreeLabel: 'B.Tech & M.Tech',
    established: 2007,
    intake: 540,
    exam: 'AP-EAPCET / AP-PGECET',
    summary: 'Core computing foundations, algorithms, cloud systems, and full-stack software engineering.',
    focusAreas: ['Algorithms & Software Systems', 'Cloud & DevOps', 'Cybersecurity', 'Data Management'],
    labs: ['Data Structures Lab', 'DBMS & Big Data Lab', 'Cloud & Web Technologies Lab', 'Networks Lab'],
    image: imageAssets.departments.cse,
  },
  {
    slug: 'cse-ai',
    code: 'CSE-AI',
    name: 'CSE (Artificial Intelligence)',
    shortName: 'CSE (AI)',
    level: 'UG',
    degreeLabel: 'B.Tech',
    established: 2020,
    intake: 180,
    exam: 'AP-EAPCET',
    summary: 'Intelligent agents, natural language processing, computer vision, and cognitive computing.',
    focusAreas: ['Intelligent Systems', 'Natural Language Processing', 'Computer Vision', 'Ethical AI'],
    labs: ['AI Foundations Lab', 'Python Computing Lab', 'NLP Analytics Lab'],
    image: imageAssets.departments.cseAi,
  },
  {
    slug: 'ece',
    code: 'ECE',
    name: 'Electronics and Communication Engineering',
    shortName: 'ECE',
    level: 'Both',
    degreeLabel: 'B.Tech & M.Tech DECS',
    established: 2007,
    intake: 180,
    exam: 'AP-EAPCET / AP-PGECET',
    summary: 'Low-power VLSI design, embedded systems, wireless networks, and GNSS research.',
    focusAreas: ['VLSI Design', 'Embedded Systems', 'Wireless Communications', 'GNSS Navigation'],
    labs: ['Electronic Circuits Lab', 'VLSI & DSP Lab', 'Embedded Lab', 'Communications Lab'],
    image: imageAssets.departments.ece,
  },
  {
    slug: 'eee',
    code: 'EEE',
    name: 'Electrical and Electronics Engineering',
    shortName: 'EEE',
    level: 'Both',
    degreeLabel: 'B.Tech & M.Tech EPS',
    established: 2007,
    intake: 60,
    exam: 'AP-EAPCET / AP-PGECET',
    summary: 'Electrical power systems, machines, power electronics, drives, and smart energy grids.',
    focusAreas: ['Power Systems', 'Power Electronics', 'Control Automation', 'Renewable Energy'],
    labs: ['Electrical Machines Lab', 'Power Electronics Lab', 'Control Systems Lab', 'Power Systems Lab'],
    image: imageAssets.departments.eee,
  },
  {
    slug: 'mechanical',
    code: 'ME',
    name: 'Mechanical Engineering',
    shortName: 'Mechanical',
    level: 'UG',
    degreeLabel: 'B.Tech',
    established: 2013,
    intake: 30,
    exam: 'AP-EAPCET',
    summary: 'CAD/CAM modeling, CNC machining, 3D printing, thermal engineering, and manufacturing.',
    focusAreas: ['CAD/CAM', 'CNC & Additive Mfg', 'Thermal Systems', 'Engineering Dynamics'],
    labs: ['CAD/CAM Lab', 'CNC & 3D Printing Lab', 'Thermal Engineering Lab'],
    image: imageAssets.departments.mechanical,
  },
  {
    slug: 'civil',
    code: 'CE',
    name: 'Civil Engineering',
    shortName: 'Civil',
    level: 'UG',
    degreeLabel: 'B.Tech',
    established: 2011,
    intake: 30,
    exam: 'AP-EAPCET',
    summary: 'Structural design, geotechnical analysis, surveying, and sustainable infrastructure.',
    focusAreas: ['Structural Design', 'Geotechnical Engineering', 'Transportation', 'Water Resources'],
    labs: ['Structural Testing Lab', 'Geotechnical Lab', 'Surveying Lab', 'Hydraulics Lab'],
    image: imageAssets.departments.civil,
  },
  {
    slug: 'mba',
    code: 'MBA',
    name: 'Master of Business Administration (MBA)',
    shortName: 'MBA',
    level: 'PG',
    degreeLabel: 'MBA',
    established: 2009,
    intake: 60,
    exam: 'AP-ICET',
    summary: 'Management foundations across finance, marketing, human resources, and analytics.',
    focusAreas: ['Finance & Banking', 'Marketing Strategy', 'Human Resources', 'Business Analytics'],
    labs: ['Business Analytics Lab', 'Soft Skills Studio', 'Case Discussion Hall'],
    image: imageAssets.departments.mba,
  },
];

export const whyTabs = [
  {
    id: 'idea-lab',
    label: 'AICTE IDEA Lab',
    title: 'Hands-On Prototyping & Design Thinking',
    description:
      'Equipped with 3D printers, laser cutters, IoT kits, and design software — guiding students from raw concepts to functional prototypes across every department.',
    href: '/research',
    highlights: ['3D Printers & Laser Cutters', 'IoT & Sensor Prototyping', 'Tech Gurus Mentorship'],
  },
  {
    id: 'research',
    label: 'Research & Patents',
    title: 'Applied Research With National Impact',
    description:
      'With 650+ publications, 15 patents, 1300+ citations, AICTE MODROBS grants, and a NavIC & Multi-GNSS station in collaboration with ISRO SAC.',
    href: '/research',
    highlights: ['650+ Publications', '15 Patents Filed/Published', 'ISRO SAC GNSS Collaboration'],
  },
  {
    id: 'smart-campus',
    label: 'Smart Campus',
    title: '20+ ICT Classrooms & Digital Library',
    description:
      'A 10.17-acre connected campus featuring lecture-capture smart classrooms, 24,500+ library volumes, IEEE/IET Electronic Library, DELNET, and NPTEL terminals.',
    href: '/facilities',
    highlights: ['20+ Smart Classrooms', '24,500+ Library Volumes', 'Campus-Wide Wi-Fi'],
  },
  {
    id: 'training',
    label: 'Career Readiness',
    title: 'Year-Round Training & Placement Cell',
    description:
      'The Career & Employability Center (CEC / PAT) delivers coding, aptitude, communication, mock interviews, and internship coordination.',
    href: '/placements',
    highlights: ['Technical & Coding Prep', 'Aptitude & Soft Skills', 'Internship Guidance'],
  },
  {
    id: 'clubs',
    label: 'Student Chapters',
    title: 'Vibrant Clubs, Sports & Campus Life',
    description:
      'Active IEEE, IEI, and ISTE student chapters, Innovatia Makers’ Forge, hackathons, cultural events, and dedicated physical education hours.',
    href: '/facilities#clubs',
    highlights: ['IEEE, IEI & ISTE Chapters', 'Innovatia Makers’ Forge', 'Outdoor & Indoor Sports'],
  },
];

export const researchCards = [
  {
    title: 'AICTE IDEA Lab',
    sub: 'Design thinking, rapid prototyping & product fabrication',
    image: imageAssets.research.ideaLab,
  },
  {
    title: 'Innovatia – Mechanical EV Buggy & Makers',
    sub: 'Student engineering prototypes, IoT, drones & 3D printing',
    image: imageAssets.research.innovation,
  },
  {
    title: '4-Star IIC Rating & Research Ecosystem',
    sub: 'Institution’s Innovation Council (MoE) & MODROBS initiatives',
    image: imageAssets.research.gnss,
  },
];

export const facilitiesGrid = [
  { title: 'ICT & ELCS Classrooms', image: imageAssets.infrastructure.classrooms },
  { title: 'Central Library', image: imageAssets.infrastructure.library },
  { title: 'Digital Library', image: imageAssets.infrastructure.digitalLibrary },
  { title: 'Computer Labs', image: imageAssets.infrastructure.laboratories },
  { title: 'Campus Transport', image: imageAssets.infrastructure.transport },
  { title: 'Sports & Activities', image: imageAssets.infrastructure.sports },
];

export const managementMembers = [
  {
    name: 'Sri G. Pullaiah',
    role: 'Founder & Educationalist',
    bio: 'Visionary founder behind Sri Sai Krishna Educational Society and the institutional mission of accessible technical excellence.',
    image: imageAssets.faculty.pullaiah,
  },
  {
    name: 'Sri G. V. M. Mohan Kumar',
    role: 'Chairman',
    bio: 'Guides institutional growth, autonomous academic quality, and research infrastructure.',
    image: imageAssets.faculty.chairman,
  },
  {
    name: 'Dr. C. Srinivasa Rao',
    role: 'Principal',
    bio: 'Oversees academic governance, outcome-based autonomous regulations, and faculty mentorship.',
    image: imageAssets.faculty.principal,
  },
];

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  image?: ImageAsset;
  tone?: 'orange' | 'blue' | 'photo';
}

export const newsItems: NewsItem[] = [
  {
    id: 'n1',
    title: 'Admissions Open: B.Tech, M.Tech & MBA Pathways',
    date: 'Dec 2026',
    category: 'Admissions',
    summary: 'APSCHE Category-A web counseling (AP-EAPCET, ECET, PGECET/GATE, ICET) & Category-B guidelines.',
    image: imageAssets.events.event1,
    tone: 'photo',
  },
  {
    id: 'n2',
    title: 'AICTE IDEA Lab Prototyping & Design Thinking Workshops',
    date: 'Dec 2026',
    category: 'Workshops',
    summary: 'Hands-on training in 3D printing, laser cutting, and IoT sensors at the campus IDEA Lab.',
    tone: 'orange',
  },
  {
    id: 'n3',
    title: 'NavIC & Multi-GNSS Research Station Highlight',
    date: 'Nov 2026',
    category: 'Research',
    summary: 'Ongoing applied research in satellite navigation and ionosphere studies with ISRO SAC collaboration.',
    tone: 'blue',
  },
  {
    id: 'n4',
    title: 'Technical Symposia, Clubs & Student Activities',
    date: 'Nov 2026',
    category: 'Events',
    summary: 'Editable event slot for IEEE, IEI, ISTE chapter events and annual cultural/sports meets.',
    image: imageAssets.events.event2,
    tone: 'photo',
  },
  {
    id: 'n5',
    title: 'Academic Calendar & Examination Circulars',
    date: 'Nov 2026',
    category: 'Academics',
    summary: 'Official notices and autonomous examination timetables updated here.',
    tone: 'blue',
  },
  {
    id: 'n6',
    title: 'Campus Placements & Career Training Updates',
    date: 'Oct 2026',
    category: 'Placements',
    summary: '550+ placements in 2025–26 with top offers up to 25 LPA across IT, AI, and core engineering.',
    tone: 'orange',
  },
];

export const placementHighlights = [
  { value: '25 LPA', label: 'Highest Package', sub: 'Catalog · 2025–26', accent: 'border-brand-blue' },
  { value: '550+', label: 'Placements in 2025–26', sub: 'Official GPCET Record', accent: 'border-brand-orange' },
  { value: '83%', label: 'Placement Rate', sub: '2025–26 Academic Year', accent: 'border-brand-gold' },
  { value: '+10%', label: '6-Year Growth', sub: '73% (2020–21) → 83%', accent: 'border-brand-navy' },
];

export const placementTrend = [
  { year: '2020-21', pct: 73 },
  { year: '2021-22', pct: 75 },
  { year: '2022-23', pct: 76 },
  { year: '2023-24', pct: 81 },
  { year: '2024-25', pct: 82 },
  { year: '2025-26', pct: 83 },
];

export const placementTrailblazers = [
  { name: 'G. Sainath Reddy', package: '25 LPA', company: 'Catalog', image: imageAssets.placements.student1 },
  { name: 'A. Ram Vamshi', package: '11.45 LPA', company: 'Omneky', image: imageAssets.placements.student2 },
  { name: 'Y. Bhumika', package: '11 LPA', company: 'Mahindra', image: imageAssets.placements.student3 },
  { name: 'K. Waseem', package: '10 LPA', company: 'Springworks', image: imageAssets.placements.student4 },
  { name: 'Kamatam Pujitha', package: '10 LPA', company: 'Skillsoft', image: imageAssets.placements.student5 },
  { name: 'P. Lakshmi Sravya', package: '10 LPA', company: 'Springworks', image: imageAssets.placements.student6 },
];

export const busRoutes = [
  'Old Bus Stand',
  'Prakash Nagar',
  'C-Camp',
  'Santhosh Nagar',
  'Sitaram Nagar',
  'Kallur Estate',
];
