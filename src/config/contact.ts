export const PROJECT_TYPES = [
  'Cinematography',
  'Real Shoots',
  'Content Creation',
  'Video Editing',
  'Brand Collaboration',
  'Other',
] as const;

export type ProjectTypeOption = (typeof PROJECT_TYPES)[number];

/**
 * Editable budget options. Update ranges or currency as needed.
 */
export const BUDGET_RANGES = [
  'Under ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000+',
  'Flexible / To be discussed',
] as const;

/**
 * Central configurable contact settings.
 * Set VITE_WHATSAPP_NUMBER in your environment (international format without + or spaces,
 * e.g. 919876543210) or replace the fallback value below.
 */
export const CONTACT_CONFIG = {
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || '918380909799',
  emailPlaceholder: 'hello@aryansawant.example',
  instagramHandle: '@aryansawant',
  instagramUrl: '#contact',
} as const;

export interface WhatsAppMessageParams {
  name?: string;
  projectType?: string;
  budget?: string;
  projectDetails?: string;
  selectedPackage?: string | null;
  selectedProject?: string | null;
}

/**
 * Builds the exact prefilled WhatsApp URL using https://wa.me/WHATSAPP_NUMBER.
 */
export function buildWhatsAppUrl(params: WhatsAppMessageParams = {}): string {
  const cleanNumber = CONTACT_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  const baseNumber = cleanNumber || CONTACT_CONFIG.whatsappNumber;

  const lines = [
    'Hello Aryan! I visited your portfolio and would like to discuss a project with you.',
    '',
    `Name: ${params.name?.trim() || ''}`,
    `Project Type: ${params.projectType?.trim() || ''}`,
    `Budget: ${params.budget?.trim() || ''}`,
  ];

  if (params.selectedPackage) {
    lines.push(`Selected Package: ${params.selectedPackage}`);
  }
  if (params.selectedProject) {
    lines.push(`Selected Project: ${params.selectedProject}`);
  }

  lines.push(`Project Details: ${params.projectDetails?.trim() || ''}`);

  const message = lines.join('\n');
  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(message)}`;
}
