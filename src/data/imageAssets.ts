export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  slotLabel: string;
}

/**
 * Single centralized image map.
 * Replace files in `public/images/` with the exact same filename — no code changes needed.
 */
export const imageAssets = {
  branding: {
    logoMark: { src: '/images/branding/logo-mark.png', alt: 'G Pullaiah University Logo', width: 468, height: 320, slotLabel: 'Logo Mark' },
    logo: { src: '/images/branding/university-logo.png', alt: 'G Pullaiah University', width: 520, height: 120, slotLabel: 'Logo' },
    logoWhite: { src: '/images/branding/university-logo-white.png', alt: 'G Pullaiah University', width: 520, height: 120, slotLabel: 'Logo White' },
    favicon: { src: '/images/branding/favicon.png', alt: 'G Pullaiah University Crest', width: 128, height: 128, slotLabel: 'Favicon' },
    accreditation: {
      naac: { src: '/images/branding/accreditation/naac.png', alt: "NAAC 'A' Grade", width: 320, height: 140, slotLabel: 'NAAC' },
      nba: { src: '/images/branding/accreditation/nba.png', alt: 'NBA Accredited', width: 320, height: 140, slotLabel: 'NBA' },
      aicte: { src: '/images/branding/accreditation/aicte.png', alt: 'AICTE Approved', width: 320, height: 140, slotLabel: 'AICTE' },
      ugc: { src: '/images/branding/accreditation/ugc.png', alt: 'UGC 2(f) & 12(B)', width: 320, height: 140, slotLabel: 'UGC' },
      autonomous: { src: '/images/branding/accreditation/autonomous.png', alt: 'Autonomous Since 2018', width: 320, height: 140, slotLabel: 'Autonomous' },
      jntua: { src: '/images/branding/accreditation/jntua.png', alt: 'JNTUA Affiliated', width: 320, height: 140, slotLabel: 'JNTUA' },
    },
  },
  hero: {
    main: { src: '/images/hero/campus-main.jpg', alt: 'G Pullaiah University Campus', width: 1600, height: 900, slotLabel: 'Campus Main' },
    campus2: { src: '/images/hero/campus-2.jpg', alt: 'G Pullaiah College of Engineering & Technology Main Building', width: 1600, height: 1187, slotLabel: 'Campus 2' },
    campus3: { src: '/images/hero/campus-3.jpg', alt: 'Campus Life', width: 1600, height: 900, slotLabel: 'Campus 3' },
  },
  departments: {
    cse: { src: '/images/departments/cse.jpg', alt: 'Computer Science and Engineering', width: 1200, height: 800, slotLabel: 'CSE' },
    cseAi: { src: '/images/departments/cse-ai.jpg', alt: 'CSE (Artificial Intelligence)', width: 1200, height: 800, slotLabel: 'CSE-AI' },
    ece: { src: '/images/departments/ece.jpg', alt: 'Electronics and Communication Engineering', width: 1200, height: 800, slotLabel: 'ECE' },
    eee: { src: '/images/departments/eee.jpg', alt: 'Electrical and Electronics Engineering', width: 1200, height: 800, slotLabel: 'EEE' },
    mechanical: { src: '/images/departments/mechanical.jpg', alt: 'Mechanical Engineering', width: 1200, height: 800, slotLabel: 'Mechanical' },
    civil: { src: '/images/departments/civil.jpg', alt: 'Civil Engineering', width: 1200, height: 800, slotLabel: 'Civil' },
    mba: { src: '/images/departments/mba.jpg', alt: 'MBA Department', width: 1200, height: 800, slotLabel: 'MBA' },
  },
  research: {
    rd: { src: '/images/research/research-lab.jpg', alt: 'Research & Development Cell', width: 1200, height: 800, slotLabel: 'R&D' },
    ideaLab: { src: '/images/research/idea-lab.jpg', alt: 'AICTE IDEA Lab', width: 1200, height: 800, slotLabel: 'IDEA Lab' },
    innovation: { src: '/images/research/innovation.jpg', alt: 'Innovatia Makers Forge', width: 1200, height: 800, slotLabel: 'Innovation' },
    gnss: { src: '/images/research/projects.jpg', alt: 'NavIC & Multi-GNSS Station', width: 1200, height: 800, slotLabel: 'GNSS' },
  },
  infrastructure: {
    classrooms: { src: '/images/infrastructure/classrooms.jpg', alt: 'Smart Classrooms', width: 1200, height: 800, slotLabel: 'Classrooms' },
    library: { src: '/images/infrastructure/library.jpg', alt: 'Central Library', width: 1200, height: 800, slotLabel: 'Library' },
    digitalLibrary: { src: '/images/infrastructure/digital-library.jpg', alt: 'Digital Library', width: 1200, height: 800, slotLabel: 'Digital Library' },
    laboratories: { src: '/images/infrastructure/laboratories.jpg', alt: 'Laboratories', width: 1200, height: 800, slotLabel: 'Labs' },
    auditorium: { src: '/images/infrastructure/auditorium.jpg', alt: 'Auditorium', width: 1200, height: 800, slotLabel: 'Auditorium' },
    hostel: { src: '/images/infrastructure/hostel.jpg', alt: 'Campus Hostel', width: 1200, height: 800, slotLabel: 'Hostel' },
    transport: { src: '/images/infrastructure/transport.jpg', alt: 'Campus Transportation', width: 1200, height: 800, slotLabel: 'Transport' },
    sports: { src: '/images/infrastructure/sports.jpg', alt: 'Sports Grounds', width: 1200, height: 800, slotLabel: 'Sports' },
    cafeteria: { src: '/images/infrastructure/cafeteria.jpg', alt: 'Cafeteria & Wi-Fi', width: 1200, height: 800, slotLabel: 'Cafeteria' },
  },
  placements: {
    statsBanner: { src: '/images/placements/stats-banner.jpg', alt: 'GPCET Official Placement Highlights 2025-26', width: 1200, height: 406, slotLabel: 'Placement Stats' },
    trailblazers: { src: '/images/placements/trailblazers.jpg', alt: 'GPCET Official Placement Trailblazers', width: 1200, height: 406, slotLabel: 'Trailblazers' },
    student1: { src: '/images/placements/student-1.jpg', alt: 'G. Sainath Reddy - 25 LPA Catalog', width: 320, height: 320, slotLabel: 'G. Sainath Reddy' },
    student2: { src: '/images/placements/student-2.jpg', alt: 'A. Ram Vamshi - 11.45 LPA Omneky', width: 320, height: 320, slotLabel: 'A. Ram Vamshi' },
    student3: { src: '/images/placements/student-3.jpg', alt: 'Y. Bhumika - 11 LPA Mahindra', width: 320, height: 320, slotLabel: 'Y. Bhumika' },
    student4: { src: '/images/placements/student-4.jpg', alt: 'K. Waseem - 10 LPA Springworks', width: 320, height: 320, slotLabel: 'K. Waseem' },
    student5: { src: '/images/placements/student-5.jpg', alt: 'Kamatam Pujitha - 10 LPA Skillsoft', width: 320, height: 320, slotLabel: 'Kamatam Pujitha' },
    student6: { src: '/images/placements/student-6.jpg', alt: 'P. Lakshmi Sravya - 10 LPA Springworks', width: 320, height: 320, slotLabel: 'P. Lakshmi Sravya' },
  },
  recruiters: [
    { src: '/images/recruiters/company-1.png', alt: 'TCS', width: 300, height: 140, slotLabel: 'TCS' },
    { src: '/images/recruiters/company-2.png', alt: 'Infosys', width: 300, height: 140, slotLabel: 'Infosys' },
    { src: '/images/recruiters/company-3.png', alt: 'IBM', width: 300, height: 140, slotLabel: 'IBM' },
    { src: '/images/recruiters/company-4.png', alt: 'Accenture', width: 300, height: 140, slotLabel: 'Accenture' },
    { src: '/images/recruiters/company-5.png', alt: 'Tech Mahindra', width: 300, height: 140, slotLabel: 'Tech Mahindra' },
    { src: '/images/recruiters/company-6.png', alt: 'EPAM', width: 300, height: 140, slotLabel: 'EPAM' },
  ],
  events: {
    event1: { src: '/images/events/event-1.jpg', alt: 'Campus Event 1', width: 1200, height: 750, slotLabel: 'Event 1' },
    event2: { src: '/images/events/event-2.jpg', alt: 'Campus Event 2', width: 1200, height: 750, slotLabel: 'Event 2' },
    event3: { src: '/images/events/event-3.jpg', alt: 'IEEE ETECIS 2026 Conference', width: 1200, height: 750, slotLabel: 'Event 3' },
  },
  faculty: {
    pullaiah: { src: '/images/faculty/pullaiah.jpg', alt: 'Sri G. Pullaiah', width: 200, height: 200, slotLabel: 'Founder' },
    chairman: { src: '/images/faculty/chairman.jpg', alt: 'Sri G. V. M. Mohan Kumar, Chairman', width: 200, height: 200, slotLabel: 'Chairman' },
    principal: { src: '/images/faculty/principal.jpg', alt: 'Dr. C. Srinivasa Rao, Principal', width: 200, height: 239, slotLabel: 'Principal' },
  },
  campusLife: {
    clubs: { src: '/images/campus-life/clubs.jpg', alt: 'Student Clubs', width: 1200, height: 800, slotLabel: 'Clubs' },
    sports: { src: '/images/campus-life/sports.jpg', alt: 'Sports', width: 1200, height: 800, slotLabel: 'Sports' },
    cultural: { src: '/images/campus-life/cultural-events.jpg', alt: 'Cultural Events', width: 1200, height: 800, slotLabel: 'Cultural' },
    technical: { src: '/images/campus-life/technical-events.jpg', alt: 'Technical Events', width: 1200, height: 800, slotLabel: 'Technical' },
  },
} as const;
