export type AspectRatioType = 'portrait' | 'landscape';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  aspect: AspectRatioType;
  duration: string;
  videoSrc: string;
  originalFile: string;
  posterSrc: string;
  description: string;
  relatedIds: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  details: string[];
  posterSrc: string;
  videoSrc: string;
  aspect: AspectRatioType;
  inquiryLabel: string;
}

export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  deliverables: string[];
  priceNote?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_MEDIA = {
  videoSrc: '/media/videos/project_2.mp4',
  posterSrc: '/media/posters/project_2.webp',
  originalFile: 'sample_video/project_2.MOV',
};

export const ABOUT_MEDIA = {
  posterSrc: '/media/posters/project_5.webp',
  alt: 'Filmmaking frame by Aryan Sawant',
};

/**
 * Editable portfolio projects mapped directly to the uploaded footage
 * in sample_video/. Titles and descriptions are kept neutral and ready
 * to be customized with final project names and notes.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-1',
    title: 'Project 01',
    category: 'Visual Study',
    year: '2025',
    role: 'Direction & Cinematography',
    aspect: 'portrait',
    duration: '0:13',
    videoSrc: '/media/videos/project_1.mp4',
    originalFile: 'sample_video/project_1.MOV',
    posterSrc: '/media/posters/project_1.webp',
    description:
      'Vertical visual study from the uploaded archive (project_1.MOV). Edit this summary to add shoot context, location, and creative notes.',
    relatedIds: ['project-3', 'project-9'],
  },
  {
    id: 'project-2',
    title: 'Project 02',
    category: 'Cinematic Reel',
    year: '2025',
    role: 'Cinematography & Edit',
    aspect: 'landscape',
    duration: '0:32',
    videoSrc: '/media/videos/project_2.mp4',
    originalFile: 'sample_video/project_2.MOV',
    posterSrc: '/media/posters/project_2.webp',
    description:
      'Widescreen motion piece from the uploaded archive (project_2.MOV). Also featured as the hero background sequence.',
    relatedIds: ['project-4', 'project-6'],
  },
  {
    id: 'project-3',
    title: 'Project 03',
    category: 'Short Form',
    year: '2025',
    role: 'Filmmaking & Color',
    aspect: 'portrait',
    duration: '0:31',
    videoSrc: '/media/videos/project_3.mp4',
    originalFile: 'sample_video/project_3.MOV',
    posterSrc: '/media/posters/project_3.webp',
    description:
      'Vertical narrative sequence from the uploaded archive (project_3.MOV). Replace with project-specific story details when ready.',
    relatedIds: ['project-1', 'project-8'],
  },
  {
    id: 'project-4',
    title: 'Project 04',
    category: 'Real Shoot',
    year: '2025',
    role: 'Direction & Camera',
    aspect: 'landscape',
    duration: '0:24',
    videoSrc: '/media/videos/project_4.mp4',
    originalFile: 'sample_video/project_4.MOV',
    posterSrc: '/media/posters/project_4.webp',
    description:
      'Landscape production sequence from the uploaded archive (project_4.MOV). Ready for final client or shoot notes.',
    relatedIds: ['project-2', 'project-5'],
  },
  {
    id: 'project-5',
    title: 'Project 05',
    category: 'Visual Storytelling',
    year: '2025',
    role: 'Cinematography & Edit',
    aspect: 'portrait',
    duration: '0:35',
    videoSrc: '/media/videos/project_5.mp4',
    originalFile: 'sample_video/project_5.MOV',
    posterSrc: '/media/posters/project_5.webp',
    description:
      '4K vertical study from the uploaded archive (project_5.MOV). Customize with your shoot title and creative brief.',
    relatedIds: ['project-6', 'project-7'],
  },
  {
    id: 'project-6',
    title: 'Project 06',
    category: 'Editorial Frame',
    year: '2025',
    role: 'Camera & Post-Production',
    aspect: 'portrait',
    duration: '0:27',
    videoSrc: '/media/videos/project_6.mp4',
    originalFile: 'sample_video/project_6.MOV',
    posterSrc: '/media/posters/project_6.webp',
    description:
      '4K vertical sequence from the uploaded archive (project_6.MOV). Update this text with your final project description.',
    relatedIds: ['project-5', 'project-8'],
  },
  {
    id: 'project-7',
    title: 'Project 07',
    category: 'Long Form Cut',
    year: '2025',
    role: 'Direction, Camera & Edit',
    aspect: 'portrait',
    duration: '1:13',
    videoSrc: '/media/videos/project_7.mp4',
    originalFile: 'sample_video/project_7.MOV',
    posterSrc: '/media/posters/project_7.webp',
    description:
      'Extended 4K vertical edit from the uploaded archive (project_7.MOV). Add behind-the-scenes context or pacing notes here.',
    relatedIds: ['project-5', 'project-6'],
  },
  {
    id: 'project-8',
    title: 'Project 08',
    category: 'Movement Study',
    year: '2025',
    role: 'Cinematography & Sound',
    aspect: 'portrait',
    duration: '0:37',
    videoSrc: '/media/videos/project_8.mp4',
    originalFile: 'sample_video/project_8.MOV',
    posterSrc: '/media/posters/project_8.webp',
    description:
      'Vertical motion cut from the uploaded archive (project_8.MOV). Ready for final project title and notes.',
    relatedIds: ['project-3', 'project-9'],
  },
  {
    id: 'project-9',
    title: 'Project 09',
    category: 'Short Reel',
    year: '2025',
    role: 'Filmmaking & Edit',
    aspect: 'portrait',
    duration: '0:13',
    videoSrc: '/media/videos/project_9.mp4',
    originalFile: 'sample_video/project_9.MOV',
    posterSrc: '/media/posters/project_9.webp',
    description:
      'Concise vertical cut from the uploaded archive (project_9.MOV). Customize with shoot details when available.',
    relatedIds: ['project-1', 'project-8'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'real-shoots',
    number: '01',
    title: 'Real Shoots',
    shortDescription:
      'On-location production built around natural light, honest movement, and intentional framing.',
    details: [
      'Pre-shoot creative direction and shot planning',
      'On-set camera operation and visual pacing',
      'Adaptable setups for intimate or dynamic environments',
    ],
    posterSrc: '/media/posters/project_4.webp',
    videoSrc: '/media/videos/project_4.mp4',
    aspect: 'landscape',
    inquiryLabel: 'Inquire about Real Shoots',
  },
  {
    id: 'cinematography',
    number: '02',
    title: 'Cinematography',
    shortDescription:
      'Atmospheric visual language focused on composition, texture, and emotional continuity.',
    details: [
      'Mood-driven lighting and lens selection',
      'Deliberate camera movement and framing',
      'Color-conscious capture ready for finishing',
    ],
    posterSrc: '/media/posters/project_2.webp',
    videoSrc: '/media/videos/project_2.mp4',
    aspect: 'landscape',
    inquiryLabel: 'Inquire about Cinematography',
  },
  {
    id: 'content-creation',
    number: '03',
    title: 'Content Creation',
    shortDescription:
      'Vertical and widescreen stories shaped for modern audiences without losing cinematic craft.',
    details: [
      '9:16 vertical reels and 16:9 story cuts',
      'Cohesive visual identity across deliverables',
      'Pacing tailored to retain attention naturally',
    ],
    posterSrc: '/media/posters/project_1.webp',
    videoSrc: '/media/videos/project_1.mp4',
    aspect: 'portrait',
    inquiryLabel: 'Inquire about Content Creation',
  },
  {
    id: 'video-editing',
    number: '04',
    title: 'Video Editing',
    shortDescription:
      'Rhythm, sound, and color grading that turn raw footage into a cohesive emotional arc.',
    details: [
      'Narrative assembly and rhythmic cutting',
      'Sound design layering and audio polish',
      'Editorial color grading and final exports',
    ],
    posterSrc: '/media/posters/project_7.webp',
    videoSrc: '/media/videos/project_7.mp4',
    aspect: 'portrait',
    inquiryLabel: 'Inquire about Video Editing',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'single-frame',
    name: 'Single Frame',
    tagline: 'Focused & Concise',
    description:
      'Designed for standalone short films, campaign reels, or single-concept visual pieces.',
    deliverables: [
      'Creative concept & shot outline',
      'Half-day or focused shoot coverage',
      '1 primary edited & color-graded film',
      'Vertical or widescreen master export',
    ],
    priceNote: 'Custom quote upon inquiry',
  },
  {
    id: 'story-arc',
    name: 'Story Arc',
    tagline: 'Full Production',
    description:
      'End-to-end filmmaking for brands, artists, and stories that need depth and multiple cuts.',
    deliverables: [
      'Full creative direction & moodboard',
      'Dedicated production shoot',
      '1 hero film + 2–3 supporting short cuts',
      'Sound design & editorial color grade',
    ],
    priceNote: 'Custom quote upon inquiry',
  },
  {
    id: 'post-cut',
    name: 'The Post Cut',
    tagline: 'Edit & Finishing',
    description:
      'For projects with existing footage that need editorial rhythm, sound polish, and color.',
    deliverables: [
      'Footage review & narrative structuring',
      'Rhythmic edit & sound layering',
      'Consistent color grading pass',
      'Platform-ready delivery formats',
    ],
    priceNote: 'Custom quote upon inquiry',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What type of projects do you accept?',
    answer:
      'I take on narrative visual pieces, brand films, creative reels, documentary-style stories, and post-production editing projects where atmosphere and storytelling matter.',
  },
  {
    id: 'faq-2',
    question: 'Do you work with brands?',
    answer:
      'Yes. I collaborate with brands, founders, and creative teams to craft visual stories that feel human and cinematic rather than overly scripted.',
  },
  {
    id: 'faq-3',
    question: 'Do you travel for shoots?',
    answer:
      'Travel for shoots can be arranged depending on the project scope, schedule, and location logistics. Share your location details when reaching out.',
  },
  {
    id: 'faq-4',
    question: 'What is the delivery timeline?',
    answer:
      'Timelines vary based on shoot complexity and edit length. Once we align on your brief and deliverables, I will confirm a clear production and delivery schedule.',
  },
  {
    id: 'faq-5',
    question: 'How can someone book a project?',
    answer:
      'Use the "Start a Project" section below or select a package in Choose Your Frame to share your idea, timeline, and preferred format.',
  },
];

export const CONTACT_PLACEHOLDERS = {
  email: 'hello@aryansawant.example',
  instagramHandle: '@aryansawant',
  instagramUrl: '#contact',
  whatsappLabel: 'WhatsApp Placeholder',
  whatsappUrl: '#contact',
};
