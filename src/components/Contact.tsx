import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  BUDGET_RANGES,
  buildWhatsAppUrl,
  CONTACT_CONFIG,
  PROJECT_TYPES,
} from '../config/contact';
import { Button } from './ui/Button';
import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';

interface ContactProps {
  selectedPackage: string | null;
  selectedProject: string | null;
  selectedService: string | null;
  onClearPackage: () => void;
  onClearProject: () => void;
}

interface FormValues {
  fullName: string;
  email: string;
  projectType: string;
  budget: string;
  projectDetails: string;
  website: string; // honeypot
}

interface FormErrors {
  fullName?: string;
  email?: string;
  projectType?: string;
  projectDetails?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  projectType: '',
  budget: '',
  projectDetails: '',
  website: '',
};

export function Contact({
  selectedPackage,
  selectedProject,
  selectedService,
  onClearPackage,
  onClearProject,
}: ContactProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'idle' | 'success' | 'error';
    message?: string;
  }>({ type: 'idle' });
  const [lastSubmittedSignature, setLastSubmittedSignature] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService && PROJECT_TYPES.includes(selectedService as (typeof PROJECT_TYPES)[number])) {
      setValues((prev) => ({ ...prev, projectType: selectedService }));
      setErrors((prev) => ({ ...prev, projectType: undefined }));
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.projectType) {
      next.projectType = 'Please select a project type.';
    }
    if (values.projectDetails.trim().length < 10) {
      next.projectDetails = 'Please share at least 10 characters about your project.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitState({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    const signature = JSON.stringify({
      fullName: values.fullName.trim(),
      email: values.email.trim().toLowerCase(),
      projectType: values.projectType,
      budget: values.budget,
      projectDetails: values.projectDetails.trim(),
      selectedPackage,
      selectedProject,
    });

    if (lastSubmittedSignature === signature && submitState.type === 'success') {
      setSubmitState({
        type: 'error',
        message: 'This enquiry was already submitted. Update your details to send a new enquiry.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ type: 'idle' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          projectType: values.projectType,
          budget: values.budget,
          projectDetails: values.projectDetails.trim(),
          selectedPackage: selectedPackage || '',
          selectedProject: selectedProject || '',
          website: values.website,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; message?: string; fieldErrors?: FormErrors }
        | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitState({
          type: 'error',
          message:
            data?.error ||
            'Could not send your enquiry right now. Your details are preserved—please retry or message via WhatsApp.',
        });
        return;
      }

      setLastSubmittedSignature(signature);
      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmitState({
        type: 'success',
        message: data.message || 'Thank you! Your enquiry has been sent.',
      });
    } catch {
      setSubmitState({
        type: 'error',
        message:
          'Network error while sending your enquiry. Your details are preserved—please try again or reach out via WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl({
    name: values.fullName,
    projectType: values.projectType,
    budget: values.budget,
    projectDetails: values.projectDetails,
    selectedPackage,
    selectedProject,
  });

  const inputBaseClass =
    'mt-2 w-full border border-[#F3ECE0]/20 bg-[#1A1918] px-4 py-3 text-sm text-[#F3ECE0] placeholder:text-[#D9C3A5]/45 transition-colors focus:border-[#F26118] focus:outline-none';

  return (
    <section
      id="contact"
      className="border-t border-[#111111]/12 bg-[#111111] py-24 text-[#F3ECE0] sm:py-32"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Heading + Inquiry Form */}
          <div className="lg:col-span-7">
            <p className="mb-5 text-xs font-medium tracking-[0.22em] text-[#F26118] uppercase">
              Contact
            </p>
            <h2 className="font-display text-4xl leading-[1.02] font-semibold tracking-tight text-[#F3ECE0] sm:text-6xl">
              Let&apos;s make something{' '}
              <span className="font-serif-editorial font-normal italic text-[#D9C3A5]">
                move.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D9C3A5]/85">
              Share your vision, timeline, and goals below, or start a direct
              conversation on WhatsApp.
            </p>

            {/* Selected Context Badges */}
            {(selectedPackage || selectedProject) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {selectedPackage && (
                  <div className="inline-flex items-center gap-2.5 border border-[#F26118]/60 bg-[#F26118]/15 px-3.5 py-2 text-xs tracking-[0.14em] text-[#F3ECE0] uppercase">
                    <span>Package: {selectedPackage}</span>
                    <button
                      type="button"
                      onClick={onClearPackage}
                      aria-label="Clear selected package"
                      className="cursor-pointer text-[#D9C3A5] hover:text-[#F3ECE0]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
                {selectedProject && (
                  <div className="inline-flex items-center gap-2.5 border border-[#D9C3A5]/50 bg-[#F3ECE0]/10 px-3.5 py-2 text-xs tracking-[0.14em] text-[#F3ECE0] uppercase">
                    <span>Project: {selectedProject}</span>
                    <button
                      type="button"
                      onClick={onClearProject}
                      aria-label="Clear selected project"
                      className="cursor-pointer text-[#D9C3A5] hover:text-[#F3ECE0]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-10 space-y-6 border border-[#F3ECE0]/12 bg-[#161514] p-6 sm:p-8"
            >
              {/* Honeypot spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-xs font-medium tracking-[0.16em] text-[#D9C3A5] uppercase"
                  >
                    Full Name <span className="text-[#F26118]">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your name"
                    value={values.fullName}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    className={inputBaseClass}
                  />
                  {errors.fullName && (
                    <p id="error-full-name" className="mt-1.5 text-xs text-[#F26118]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium tracking-[0.16em] text-[#D9C3A5] uppercase"
                  >
                    Email Address <span className="text-[#F26118]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    className={inputBaseClass}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-[#F26118]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-medium tracking-[0.16em] text-[#D9C3A5] uppercase"
                  >
                    Project Type <span className="text-[#F26118]">*</span>
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    required
                    value={values.projectType}
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={errors.projectType ? 'error-project-type' : undefined}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, projectType: e.target.value }));
                      if (errors.projectType)
                        setErrors((prev) => ({ ...prev, projectType: undefined }));
                    }}
                    className={inputBaseClass}
                  >
                    <option value="">Select project type</option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p id="error-project-type" className="mt-1.5 text-xs text-[#F26118]">
                      {errors.projectType}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-medium tracking-[0.16em] text-[#D9C3A5] uppercase"
                  >
                    Budget Range <span className="text-[#D9C3A5]/60">(Optional)</span>
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={values.budget}
                    onChange={(e) => setValues((prev) => ({ ...prev, budget: e.target.value }))}
                    className={inputBaseClass}
                  >
                    <option value="">Select budget range</option>
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-details"
                  className="block text-xs font-medium tracking-[0.16em] text-[#D9C3A5] uppercase"
                >
                  Project Details <span className="text-[#F26118]">*</span>
                </label>
                <textarea
                  id="contact-details"
                  name="projectDetails"
                  rows={4}
                  required
                  placeholder="Tell me about your story, shoot location, timeline, and goals..."
                  value={values.projectDetails}
                  aria-invalid={Boolean(errors.projectDetails)}
                  aria-describedby={errors.projectDetails ? 'error-details' : undefined}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, projectDetails: e.target.value }));
                    if (errors.projectDetails)
                      setErrors((prev) => ({ ...prev, projectDetails: undefined }));
                  }}
                  className={inputBaseClass}
                />
                {errors.projectDetails && (
                  <p id="error-details" className="mt-1.5 text-xs text-[#F26118]">
                    {errors.projectDetails}
                  </p>
                )}
              </div>

              {submitState.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 border p-4 text-sm ${
                    submitState.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-[#F26118]/60 bg-[#F26118]/12 text-[#F3ECE0]'
                  }`}
                >
                  {submitState.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F26118]" />
                  )}
                  <p>{submitState.message}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className="disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Enquiry
                    </>
                  ) : (
                    <>
                      Start a Project
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </Button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#F3ECE0]/30 px-5 py-3.5 text-xs font-medium tracking-[0.14em] text-[#F3ECE0] uppercase transition-colors hover:border-[#F26118] hover:text-[#F26118]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F26118]" />
                  Send via WhatsApp
                </a>
              </div>
            </form>
          </div>

          {/* Right Column: Direct Channels */}
          <div className="space-y-4 border-t border-[#F3ECE0]/15 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D9C3A5]/70 uppercase">
              Direct Channels
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-b border-[#F3ECE0]/15 py-4 text-sm text-[#F3ECE0] transition-colors hover:border-[#F26118] hover:text-[#F26118]"
            >
              <span className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 text-[#F26118]" />
                Chat on WhatsApp
              </span>
              <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={`mailto:${CONTACT_CONFIG.emailPlaceholder}`}
              className="group flex items-center justify-between border-b border-[#F3ECE0]/15 py-4 text-sm text-[#F3ECE0] transition-colors hover:border-[#F26118] hover:text-[#F26118]"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#F26118]" />
                {CONTACT_CONFIG.emailPlaceholder}
              </span>
              <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={CONTACT_CONFIG.instagramUrl}
              className="group flex items-center justify-between border-b border-[#F3ECE0]/15 py-4 text-sm text-[#F3ECE0] transition-colors hover:border-[#F26118] hover:text-[#F26118]"
            >
              <span className="flex items-center gap-3">
                <Instagram className="h-4 w-4 text-[#F26118]" />
                Instagram — {CONTACT_CONFIG.instagramHandle}
              </span>
              <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
