export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  slotLabel: string;
}

/**
 * Centralized image map — strictly active, rendered assets in `public/images/`.
 * Replace any file using the exact same filename — zero code edits needed.
 */
export const imageAssets = {
  branding: {
    logoMark: { src: '/images/branding/logo-mark.png', alt: 'G Pullaiah University Logo', width: 468, height: 320, slotLabel: 'Logo Mark' },
    favicon: { src: '/images/branding/favicon.png', alt: 'G Pullaiah University Crest', width: 128, height: 128, slotLabel: 'Favicon' },
  },
  hero: {
    campus2: { src: '/images/hero/campus-2.jpg', alt: 'G Pullaiah University Campus Main Building', width: 1600, height: 1187, slotLabel: 'Campus Main' },
  },
  schools: {
    engineering: { src: '/images/schools/engineering.jpg', alt: 'School of Engineering', width: 1200, height: 800, slotLabel: 'School of Engineering' },
    computing: { src: '/images/schools/computing.jpg', alt: 'School of Computing', width: 1200, height: 800, slotLabel: 'School of Computing' },
    business: { src: '/images/schools/business.jpg', alt: 'School of Business', width: 1200, height: 800, slotLabel: 'School of Business' },
    sciences: { src: '/images/schools/sciences.jpg', alt: 'School of Sciences and Humanities', width: 1200, height: 800, slotLabel: 'School of Sciences & Humanities' },
  },
  testimonials: {
    student1: { src: '/images/testimonials/student-1.jpg', alt: 'Student computing facility portrait', width: 600, height: 600, slotLabel: 'Student 1' },
    student2: { src: '/images/testimonials/student-2.jpg', alt: 'Student computing batch portrait', width: 600, height: 600, slotLabel: 'Student 2' },
    student3: { src: '/images/testimonials/student-3.jpg', alt: 'Student computer-based learning portrait', width: 600, height: 600, slotLabel: 'Student 3' },
  },
  placements: {
    placementCell: { src: '/images/placements/placement-cell.jpg', alt: 'G Pullaiah Placement Cell', width: 1200, height: 772, slotLabel: 'Placement Cell' },
    roboticsLab: { src: '/images/placements/robotics-lab.jpg', alt: 'Student working with robotics equipment', width: 1200, height: 818, slotLabel: 'Robotics Lab' },
    automationLab: { src: '/images/placements/automation-lab.jpg', alt: 'Student in automation laboratory', width: 1200, height: 818, slotLabel: 'Automation Lab' },
    libraryStudy: { src: '/images/placements/library-study.jpg', alt: 'Student studying in central library', width: 1200, height: 772, slotLabel: 'Library Study' },
  },
} as const;
