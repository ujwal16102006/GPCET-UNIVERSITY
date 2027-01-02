import { imageAssets, type ImageAsset } from './imageAssets';

/**
 * SINGLE EDITABLE DATA FILE for G Pullaiah University website.
 * Update text, links, stats, or programs right here.
 */

export const siteInfo = {
  brandName: 'G Pullaiah University',
  officialLegalName: 'G Pullaiah University',
  motto: 'Pioneering Innovative Education',
  established: 2027,
  officialWebsite: 'https://www.gpcet.ac.in/',
  mapQuery: 'G Pullaiah University, Kurnool, Andhra Pradesh',
  disclosure:
    'G Pullaiah University, Kurnool, Andhra Pradesh — advancing excellence in engineering, research, and management.',
  vision:
    'To prepare professionally superior and ethically strong global manpower in technology and management to serve the nation and the world in the 21st Century.',
  mission:
    'To strive hard in training the students with the current technology and motivate them to take up research problems and innovations associated with professional, personality development programs to meet the challenges in this competitive world in an efficient manner.',
  aboutText:
    'Established in 2027 in Kurnool, Andhra Pradesh, G Pullaiah University is a modern engineering, research, and management campus.',
};

export const navLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Programs', href: '/programs' },
  { label: 'Research', href: '/research' },
  { label: 'Placements', href: '/placements' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Contact', href: '/contact' },
];

export const statsAndBadges = [
  { value: '2027', label: 'Established', sub: 'Kurnool, Andhra Pradesh' },
  { value: '4', label: 'Academic Schools', sub: 'Engg, Computing, Business, Sciences' },
  { value: '20', label: 'UG Programmes', sub: '2,700 Intake Seats' },
  { value: '16', label: 'PG Programmes', sub: '414 Intake Seats' },
  { value: '15', label: 'Ph.D. Areas', sub: '180 Overall Intake' },
  { value: '15.68', label: 'Acres Campus', sub: 'Modern Green Campus' },
];

export const whyTabs = [
  {
    id: 'idea-lab',
    label: 'Innovation Labs',
    title: 'Hands-On Prototyping & Design Thinking',
    description:
      'Dedicated prototyping spaces equipped for 3D printing, laser fabrication, IoT development, and interdisciplinary design thinking across every school.',
    href: '/research',
    highlights: ['3D Printing & Prototyping', 'IoT & Sensor Labs', 'Project-Based Learning'],
  },
  {
    id: 'research',
    label: 'Research Vision',
    title: 'Interdisciplinary Doctoral & Applied Research',
    description:
      'Building a strong research ecosystem across 15 proposed Ph.D. specialisations in engineering, computing, sciences, humanities, and management.',
    href: '/research',
    highlights: ['15 Proposed Ph.D. Areas', '4 Academic Schools', 'Industry-Oriented Projects'],
  },
  {
    id: 'smart-campus',
    label: 'Smart Campus',
    title: 'Modern Classrooms & Connected Learning',
    description:
      'A 15.68-acre Kurnool campus designed around ICT-enabled classrooms, digital library resources, computing laboratories, and campus-wide connectivity.',
    href: '/facilities',
    highlights: ['ICT Smart Classrooms', 'Central & Digital Library', 'Campus-Wide Wi-Fi'],
  },
  {
    id: 'training',
    label: 'Career Readiness',
    title: 'Structured Training & Placement Cell',
    description:
      'A dedicated Career & Placement Cell focused on coding proficiency, aptitude, communication skills, mock interviews, and industry internships.',
    href: '/placements',
    highlights: ['Technical & Coding Prep', 'Aptitude & Soft Skills', 'Internship Pathways'],
  },
  {
    id: 'clubs',
    label: 'Student Life',
    title: 'Clubs, Events, Sports & Holistic Growth',
    description:
      'A vibrant university community fostering technical clubs, hackathons, innovation challenges, cultural festivals, and outdoor and indoor sports.',
    href: '/facilities#clubs',
    highlights: ['Technical & Coding Clubs', 'Cultural & Arts Events', 'Outdoor & Indoor Sports'],
  },
];

export const researchCards = [
  {
    id: 'prototyping',
    tag: 'Innovation',
    title: 'IDEA & Prototyping Lab',
    sub: 'Design thinking, rapid prototyping, 3D printing & product fabrication.',
  },
  {
    id: 'engineering',
    tag: 'Applied Tech',
    title: 'Engineering & Maker Projects',
    sub: 'Hands-on student builds spanning AI, robotics, quantum systems, IoT & VLSI.',
  },
  {
    id: 'doctoral',
    tag: 'Ph.D. Vision',
    title: 'Interdisciplinary Research Ecosystem',
    sub: '15 proposed Ph.D. specialisations across engineering, sciences, humanities & management.',
  },
];

export const facilitiesGrid = [
  { id: 'classrooms', title: 'ICT Smart Classrooms', sub: 'Digital projection & connected seating' },
  { id: 'library', title: 'Central Library', sub: 'Curated collections & quiet reading halls' },
  { id: 'digital-library', title: 'Digital Library', sub: 'E-resources & online learning terminals' },
  { id: 'labs', title: 'Computing & Core Labs', sub: 'Hands-on engineering & software facilities' },
  { id: 'transport', title: 'Campus Transport', sub: 'Scheduled student bus connectivity' },
  { id: 'sports', title: 'Sports & Student Life', sub: 'Outdoor grounds, indoor games & clubs' },
];

export const tickerAnnouncements = [
  { id: 'a1', category: 'Admissions', title: 'Admissions Enquiry Open for 2027–28 Academic Year', href: '/admissions' },
  { id: 'a2', category: 'Programs', title: '20 UG (2,700 Seats) & 16 PG (414 Seats) Programmes Announced', href: '/programs' },
  { id: 'a3', category: 'Ph.D.', title: '15 Proposed Ph.D. Areas · 180 Overall Intake (3 Years)', href: '/programs?level=PhD' },
  { id: 'a4', category: 'Schools', title: '4 Academic Schools: Engineering, Computing, Business & Sciences', href: '/programs' },
];

/**
 * Editable homepage testimonial slots (3 staggered cards with vector wave emblem).
 * Replace photos in `public/images/testimonials/` and update quotes below.
 */
export const studentTestimonials = [
  {
    id: 't1',
    quote:
      'Life at G Pullaiah University is supportive and inspiring, making it a welcoming place for both students and parents. Dedicated faculty and practical learning labs genuinely build skills and confidence.',
    image: imageAssets.testimonials.student1,
  },
  {
    id: 't2',
    quote:
      'The structured career training and hands-on workshops helped me prepare for real-world engineering roles. Continuous mentorship and project opportunities brought out my very best.',
    image: imageAssets.testimonials.student2,
  },
  {
    id: 't3',
    quote:
      'A focused academic environment shaped my university journey. The balance between research, technical clubs, and co-curricular life encouraged me to turn creative ideas into working prototypes.',
    image: imageAssets.testimonials.student3,
  },
];

/**
 * Official logos sourced from https://www.gpcet.ac.in/
 */
export const associatedOrganizations = [
  { name: 'AICTE', src: '/images/organizations/aicte.png' },
  { name: 'UGC', src: '/images/organizations/ugc.png' },
  { name: 'NAAC', src: '/images/organizations/naac.png' },
  { name: 'NBA', src: '/images/organizations/nba.png' },
  { name: 'NIRF', src: '/images/organizations/nirf.png' },
  { name: 'IEEE', src: '/images/organizations/ieee.jpeg' },
  { name: 'AICTE IDEA Lab', src: '/images/organizations/aicte-idealab.png' },
];

export type SchoolId = 'engineering' | 'computing' | 'business' | 'sciences';
export type ProgramLevel = 'UG' | 'PG' | 'PhD';

export interface SchoolInfo {
  id: SchoolId;
  name: string;
  shortName: string;
  description: string;
  image: ImageAsset;
}

export interface AcademicProgram {
  id: string;
  title: string;
  degreeName: string;
  category: string;
  level: ProgramLevel;
  school: SchoolId;
  duration: string;
  intake: number | null;
  status?: string;
  exam: string;
  deptSlug?: string;
}

export const schools: SchoolInfo[] = [
  {
    id: 'engineering',
    name: 'School of Engineering',
    shortName: 'Engineering',
    description: 'Core and emerging B.Tech, M.Tech & Ph.D. programmes across Civil, ECE, EEE, Mechanical, Quantum, Robotics, VLSI, Mining & Chemical Engineering.',
    image: imageAssets.schools.engineering,
  },
  {
    id: 'computing',
    name: 'School of Computing',
    shortName: 'Computing',
    description: 'CSE, Artificial Intelligence, Data Science, Cyber Security, Medical Engineering, B.Sc./M.Sc. Computer Science, BCA, MCA & Ph.D.',
    image: imageAssets.schools.computing,
  },
  {
    id: 'business',
    name: 'School of Business',
    shortName: 'Business',
    description: 'Industry-ready BBA, MBA, MBA Data Analytics & Ph.D. programmes in management and business strategy.',
    image: imageAssets.schools.business,
  },
  {
    id: 'sciences',
    name: 'School of Sciences & Humanities',
    shortName: 'Sciences & Humanities',
    description: 'Biotechnology, Mathematics, Physics, Chemistry, English & Economics across UG, PG & Ph.D. pathways.',
    image: imageAssets.schools.sciences,
  },
];

export const programCatalog: AcademicProgram[] = [
  // === 1A. UG - B.Tech (16 Courses | 2,400 Seats) ===
  { id: 'ug-btech-biotech', title: 'B.Tech - Biotechnology', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'sciences', duration: '4 Years', intake: 60, exam: 'AP-EAPCET' },
  { id: 'ug-btech-civil', title: 'B.Tech - Civil Engineering', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'engineering', duration: '4 Years', intake: 60, exam: 'AP-EAPCET', deptSlug: 'civil' },
  { id: 'ug-btech-cse', title: 'B.Tech - Computer Science and Engineering', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'computing', duration: '4 Years', intake: 900, exam: 'AP-EAPCET', deptSlug: 'cse' },
  { id: 'ug-btech-cse-ai', title: 'B.Tech - CSE (Artificial Intelligence)', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'computing', duration: '4 Years', intake: 360, exam: 'AP-EAPCET', deptSlug: 'cse-ai' },
  { id: 'ug-btech-cse-ds', title: 'B.Tech - CSE (Data Science)', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'computing', duration: '4 Years', intake: 60, exam: 'AP-EAPCET' },
  { id: 'ug-btech-csme', title: 'B.Tech - Computer Science and Medical Engineering', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'computing', duration: '4 Years', intake: 60, exam: 'AP-EAPCET' },
  { id: 'ug-btech-cse-cs', title: 'B.Tech - CSE (Cyber Security)', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'computing', duration: '4 Years', intake: 60, exam: 'AP-EAPCET' },
  { id: 'ug-btech-cse-aiml', title: 'B.Tech - CSE (Artificial Intelligence and Machine Learning)', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'computing', duration: '4 Years', intake: 60, exam: 'AP-EAPCET' },
  { id: 'ug-btech-quantum', title: 'B.Tech - Quantum Engineering', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'engineering', duration: '4 Years', intake: 60, exam: 'AP-EAPCET' },
  { id: 'ug-btech-ece', title: 'B.Tech - Electronics and Communication Engineering', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'engineering', duration: '4 Years', intake: 360, exam: 'AP-EAPCET', deptSlug: 'ece' },
  { id: 'ug-btech-vlsi', title: 'B.Tech - Electronics Engineering (VLSI Design and Technology)', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'engineering', duration: '4 Years', intake: 60, exam: 'AP-EAPCET', deptSlug: 'ece' },
  { id: 'ug-btech-ec', title: 'B.Tech - Electronics and Computer Engineering', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'engineering', duration: '4 Years', intake: 60, exam: 'AP-EAPCET', deptSlug: 'ece' },
  { id: 'ug-btech-eee', title: 'B.Tech - Electrical and Electronics Engineering', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'engineering', duration: '4 Years', intake: 60, exam: 'AP-EAPCET', deptSlug: 'eee' },
  { id: 'ug-btech-me', title: 'B.Tech - Mechanical Engineering', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'engineering', duration: '4 Years', intake: 60, exam: 'AP-EAPCET', deptSlug: 'mechanical' },
  { id: 'ug-btech-robotics', title: 'B.Tech - Robotics and Artificial Intelligence', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'engineering', duration: '4 Years', intake: 60, exam: 'AP-EAPCET' },
  { id: 'ug-btech-mining', title: 'B.Tech - Mining Engineering', degreeName: 'Bachelor of Technology (B.Tech)', category: 'Engineering & Technology', level: 'UG', school: 'engineering', duration: '4 Years', intake: 60, exam: 'AP-EAPCET' },

  // === 1B. UG - Science & Humanities (2 Courses | 120 Seats) ===
  { id: 'ug-bsc-cs', title: 'B.Sc. - Computer Science', degreeName: 'Bachelor of Science (B.Sc.)', category: 'Science & Humanities', level: 'UG', school: 'computing', duration: '3 Years', intake: 60, exam: 'Merit / University Norms' },
  { id: 'ug-bsc-mpc', title: 'B.Sc. - Mathematics, Physics, Chemistry', degreeName: 'Bachelor of Science (B.Sc.)', category: 'Science & Humanities', level: 'UG', school: 'sciences', duration: '3 Years', intake: 60, exam: 'Merit / University Norms' },

  // === 1C. UG - Computer Applications (1 Course | 60 Seats) ===
  { id: 'ug-bca', title: 'BCA - Bachelor of Computer Applications', degreeName: 'Bachelor of Computer Applications (BCA)', category: 'Computer Applications', level: 'UG', school: 'computing', duration: '3 Years', intake: 60, exam: 'Merit / University Norms' },

  // === 1D. UG - Management (1 Course | 120 Seats) ===
  { id: 'ug-bba', title: 'BBA - Bachelor of Business Administration', degreeName: 'Bachelor of Business Administration (BBA)', category: 'Management', level: 'UG', school: 'business', duration: '3 Years', intake: 120, exam: 'Merit / University Norms' },

  // === 2A. PG - M.Tech (9 Courses | 162 Seats) ===
  { id: 'pg-mtech-biotech', title: 'M.Tech - Biotechnology', degreeName: 'Master of Technology (M.Tech)', category: 'Engineering & Technology', level: 'PG', school: 'sciences', duration: '2 Years', intake: 18, exam: 'AP-PGECET / GATE' },
  { id: 'pg-mtech-struct', title: 'M.Tech - Structural Engineering', degreeName: 'Master of Technology (M.Tech)', category: 'Engineering & Technology', level: 'PG', school: 'engineering', duration: '2 Years', intake: 18, exam: 'AP-PGECET / GATE', deptSlug: 'civil' },
  { id: 'pg-mtech-cse', title: 'M.Tech - Computer Science and Engineering', degreeName: 'Master of Technology (M.Tech)', category: 'Engineering & Technology', level: 'PG', school: 'computing', duration: '2 Years', intake: 18, exam: 'AP-PGECET / GATE', deptSlug: 'cse' },
  { id: 'pg-mtech-ai', title: 'M.Tech - Artificial Intelligence', degreeName: 'Master of Technology (M.Tech)', category: 'Engineering & Technology', level: 'PG', school: 'computing', duration: '2 Years', intake: 18, exam: 'AP-PGECET / GATE', deptSlug: 'cse-ai' },
  { id: 'pg-mtech-quantum', title: 'M.Tech - Quantum Engineering', degreeName: 'Master of Technology (M.Tech)', category: 'Engineering & Technology', level: 'PG', school: 'engineering', duration: '2 Years', intake: 18, exam: 'AP-PGECET / GATE' },
  { id: 'pg-mtech-vlsi', title: 'M.Tech - VLSI', degreeName: 'Master of Technology (M.Tech)', category: 'Engineering & Technology', level: 'PG', school: 'engineering', duration: '2 Years', intake: 18, exam: 'AP-PGECET / GATE', deptSlug: 'ece' },
  { id: 'pg-mtech-wireless', title: 'M.Tech - Electronics and Communication (Wireless Communication Technology)', degreeName: 'Master of Technology (M.Tech)', category: 'Engineering & Technology', level: 'PG', school: 'engineering', duration: '2 Years', intake: 18, exam: 'AP-PGECET / GATE', deptSlug: 'ece' },
  { id: 'pg-mtech-eps', title: 'M.Tech - Electrical Power Systems', degreeName: 'Master of Technology (M.Tech)', category: 'Engineering & Technology', level: 'PG', school: 'engineering', duration: '2 Years', intake: 18, exam: 'AP-PGECET / GATE', deptSlug: 'eee' },
  { id: 'pg-mtech-md', title: 'M.Tech - Machine Design', degreeName: 'Master of Technology (M.Tech)', category: 'Engineering & Technology', level: 'PG', school: 'engineering', duration: '2 Years', intake: 18, exam: 'AP-PGECET / GATE', deptSlug: 'mechanical' },

  // === 2B. PG - Science & Humanities (4 Courses | 72 Seats) ===
  { id: 'pg-msc-cs', title: 'M.Sc. - Computer Science', degreeName: 'Master of Science (M.Sc.)', category: 'Science & Humanities', level: 'PG', school: 'computing', duration: '2 Years', intake: 18, exam: 'Merit / University Norms' },
  { id: 'pg-msc-chem', title: 'M.Sc. - Chemistry', degreeName: 'Master of Science (M.Sc.)', category: 'Science & Humanities', level: 'PG', school: 'sciences', duration: '2 Years', intake: 18, exam: 'Merit / University Norms' },
  { id: 'pg-ma-eng', title: 'M.A. - English', degreeName: 'Master of Arts (M.A.)', category: 'Science & Humanities', level: 'PG', school: 'sciences', duration: '2 Years', intake: 18, exam: 'Merit / University Norms' },
  { id: 'pg-ma-econ', title: 'M.A. - Economics', degreeName: 'Master of Arts (M.A.)', category: 'Science & Humanities', level: 'PG', school: 'sciences', duration: '2 Years', intake: 18, exam: 'Merit / University Norms' },

  // === 2C. PG - Computer Applications (1 Course | 60 Seats) ===
  { id: 'pg-mca', title: 'MCA - Master of Computer Applications', degreeName: 'Master of Computer Applications (MCA)', category: 'Computer Applications', level: 'PG', school: 'computing', duration: '2 Years', intake: 60, exam: 'AP-ICET' },

  // === 2D. PG - Management (2 Courses | 120 Seats) ===
  { id: 'pg-mba', title: 'MBA - Master of Business Administration', degreeName: 'Master of Business Administration (MBA)', category: 'Management', level: 'PG', school: 'business', duration: '2 Years', intake: 60, exam: 'AP-ICET', deptSlug: 'mba' },
  { id: 'pg-mba-da', title: 'MBA - Data Analytics', degreeName: 'Master of Business Administration (MBA)', category: 'Management', level: 'PG', school: 'business', duration: '2 Years', intake: 60, exam: 'AP-ICET', deptSlug: 'mba' },

  // === 3. Ph.D. Programmes (15 Proposed Specialisations | 180 Overall Intake | 3 Years) ===
  { id: 'phd-biotech', title: 'Ph.D. - Biotechnology', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'sciences', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview' },
  { id: 'phd-chemical', title: 'Ph.D. - Chemical Engineering', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'engineering', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview' },
  { id: 'phd-civil', title: 'Ph.D. - Civil Engineering', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'engineering', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview', deptSlug: 'civil' },
  { id: 'phd-cse', title: 'Ph.D. - Computer Science and Engineering', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'computing', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview', deptSlug: 'cse' },
  { id: 'phd-ece', title: 'Ph.D. - Electronics and Communication Engineering', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'engineering', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview', deptSlug: 'ece' },
  { id: 'phd-eee', title: 'Ph.D. - Electrical and Electronics Engineering', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'engineering', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview', deptSlug: 'eee' },
  { id: 'phd-me', title: 'Ph.D. - Mechanical Engineering', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'engineering', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview', deptSlug: 'mechanical' },
  { id: 'phd-ca', title: 'Ph.D. - Computer Applications', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'computing', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview' },
  { id: 'phd-mgmt', title: 'Ph.D. - Management', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'business', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview', deptSlug: 'mba' },
  { id: 'phd-maths', title: 'Ph.D. - Mathematics', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'sciences', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview' },
  { id: 'phd-physics', title: 'Ph.D. - Physics', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'sciences', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview' },
  { id: 'phd-chem', title: 'Ph.D. - Chemistry', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'sciences', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview' },
  { id: 'phd-eng', title: 'Ph.D. - English', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'sciences', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview' },
  { id: 'phd-econ', title: 'Ph.D. - Economics', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'sciences', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview' },
  { id: 'phd-mining', title: 'Ph.D. - Mining Engineering', degreeName: 'Doctor of Philosophy (Ph.D.)', category: 'Doctoral Research', level: 'PhD', school: 'engineering', duration: '3 Years', intake: null, status: 'Proposed Specialisation', exam: 'Research Entrance / Interview' },
];
