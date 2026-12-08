const ALLOWED_PROJECT_TYPES = new Set([
  'Cinematography',
  'Real Shoots',
  'Content Creation',
  'Video Editing',
  'Brand Collaboration',
  'Other',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory rate limit and duplicate-submission guard per warm serverless instance
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DEDUP_WINDOW_MS = 60 * 1000;

const ipHits = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: { headers?: Record<string, string | string[] | undefined> }): string {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].trim();
  }
  return 'unknown';
}

function isRateLimited(ip: string, now: number): boolean {
  const timestamps = (ipHits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

export interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  projectType?: unknown;
  budget?: unknown;
  projectDetails?: unknown;
  selectedPackage?: unknown;
  selectedProject?: unknown;
  website?: unknown; // honeypot
}

interface ReqLike {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface ResLike {
  status: (code: number) => ResLike;
  json: (data: unknown) => void;
}

export default async function handler(req: ReqLike, res: ResLike): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!resendApiKey || !toEmail || !fromEmail) {
    res.status(500).json({
      ok: false,
      error: 'Email service is not configured. Missing required server environment variables.',
    });
    return;
  }

  let body: ContactPayload;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : ((req.body || {}) as ContactPayload);
  } catch {
    res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    return;
  }

  // Honeypot spam check
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(400).json({ ok: false, error: 'Invalid submission.' });
    return;
  }

  const now = Date.now();
  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp, now)) {
    res.status(429).json({
      ok: false,
      error: 'Too many enquiries sent recently. Please wait a few minutes or reach out via WhatsApp.',
    });
    return;
  }

  const fullName = typeof body.fullName === 'string' ? stripHeaderBreaks(body.fullName) : '';
  const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : '';
  const projectType = typeof body.projectType === 'string' ? stripHeaderBreaks(body.projectType) : '';
  const budget = typeof body.budget === 'string' ? stripHeaderBreaks(body.budget) : '';
  const projectDetails = typeof body.projectDetails === 'string' ? body.projectDetails.trim() : '';
  const selectedPackage =
    typeof body.selectedPackage === 'string' ? stripHeaderBreaks(body.selectedPackage) : '';
  const selectedProject =
    typeof body.selectedProject === 'string' ? stripHeaderBreaks(body.selectedProject) : '';

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = 'Please enter your full name (2–120 characters).';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
    fieldErrors.projectType = 'Please select a valid project type.';
  }
  if (budget.length > 80) {
    fieldErrors.budget = 'Budget selection is too long.';
  }
  if (projectDetails.length < 10 || projectDetails.length > 4000) {
    fieldErrors.projectDetails = 'Please share project details (10–4000 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      ok: false,
      error: 'Please check the highlighted fields and try again.',
      fieldErrors,
    });
    return;
  }

  // Duplicate submission guard
  const dedupKey = `${email.toLowerCase()}::${projectType}::${projectDetails.slice(0, 120)}`;
  const lastSentAt = recentSubmissions.get(dedupKey);
  if (lastSentAt && now - lastSentAt < DEDUP_WINDOW_MS) {
    res.status(429).json({
      ok: false,
      error: 'This enquiry was just submitted. Please wait a moment before sending again.',
    });
    return;
  }

  const subjectParts = [`New Portfolio Enquiry: ${projectType}`, `from ${fullName}`];
  if (selectedPackage) subjectParts.push(`[${selectedPackage}]`);
  const safeSubject = stripHeaderBreaks(subjectParts.join(' ')).slice(0, 200);

  const safeHtml = `
    <div style="font-family: Inter, Arial, sans-serif; color: #111111; background-color: #F3ECE0; padding: 24px;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #D9C3A5; padding: 28px;">
        <p style="font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #F26118; margin: 0 0 8px;">
          Aryan Sawant Portfolio
        </p>
        <h2 style="margin: 0 0 20px; font-size: 22px; color: #111111;">New Project Enquiry</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #4D4842; width: 150px;"><strong>Name</strong></td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #4D4842;"><strong>Email</strong></td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 8px 0; color: #4D4842;"><strong>Project Type</strong></td><td style="padding: 8px 0;">${escapeHtml(projectType)}</td></tr>
          <tr><td style="padding: 8px 0; color: #4D4842;"><strong>Budget Range</strong></td><td style="padding: 8px 0;">${escapeHtml(budget || 'Not specified')}</td></tr>
          ${selectedPackage ? `<tr><td style="padding: 8px 0; color: #4D4842;"><strong>Selected Package</strong></td><td style="padding: 8px 0;">${escapeHtml(selectedPackage)}</td></tr>` : ''}
          ${selectedProject ? `<tr><td style="padding: 8px 0; color: #4D4842;"><strong>Referenced Project</strong></td><td style="padding: 8px 0;">${escapeHtml(selectedProject)}</td></tr>` : ''}
        </table>
        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #D9C3A5;">
          <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #4D4842; margin: 0 0 8px;">Project Details</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(projectDetails)}</p>
        </div>
      </div>
    </div>
  `.trim();

  const safeText = [
    'New Project Enquiry — Aryan Sawant Portfolio',
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Project Type: ${projectType}`,
    `Budget Range: ${budget || 'Not specified'}`,
    selectedPackage ? `Selected Package: ${selectedPackage}` : null,
    selectedProject ? `Referenced Project: ${selectedProject}` : null,
    '',
    'Project Details:',
    projectDetails,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: stripHeaderBreaks(fromEmail),
        to: [stripHeaderBreaks(toEmail)],
        reply_to: email,
        subject: safeSubject,
        html: safeHtml,
        text: safeText,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text().catch(() => '');
      res.status(502).json({
        ok: false,
        error: 'Unable to send email notification right now. Please try again or reach out via WhatsApp.',
        details: errorText ? `Resend HTTP ${resendResponse.status}` : undefined,
      });
      return;
    }

    const resendData = (await resendResponse.json().catch(() => ({}))) as { id?: string };
    recentSubmissions.set(dedupKey, now);

    res.status(200).json({
      ok: true,
      id: resendData.id || null,
      message: 'Your enquiry has been sent. Aryan will get back to you soon.',
    });
  } catch {
    res.status(502).json({
      ok: false,
      error: 'Network error while contacting the email service. Please try again or use WhatsApp.',
    });
  }
}
