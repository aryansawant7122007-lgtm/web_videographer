import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Instagram,
  MessageCircle,
  X,
} from 'lucide-react';
import {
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
  projectType: string;
  location: string;
  projectDetails: string;
}

interface FormErrors {
  fullName?: string;
  projectType?: string;
  location?: string;
  projectDetails?: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  projectType: '',
  location: '',
  projectDetails: '',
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

  useEffect(() => {
    if (
      selectedService &&
      PROJECT_TYPES.includes(selectedService as (typeof PROJECT_TYPES)[number])
    ) {
      setValues((prev) => ({ ...prev, projectType: selectedService }));
      setErrors((prev) => ({ ...prev, projectType: undefined }));
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.projectType) {
      next.projectType = 'Please select a project type.';
    }
    if (values.location.trim().length < 2) {
      next.location = 'Please enter your shoot location or address.';
    }
    if (values.projectDetails.trim().length < 10) {
      next.projectDetails = 'Please share at least 10 characters about your project.';
    }
    return next;
  };

  const whatsappUrl = buildWhatsAppUrl({
    name: values.fullName,
    projectType: values.projectType,
    location: values.location,
    projectDetails: values.projectDetails,
    selectedPackage,
    selectedProject,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const inputBaseClass =
    'mt-2 w-full border border-[#F3ECE0]/20 bg-[#1A1918] px-4 py-3 text-sm text-[#F3ECE0] placeholder:text-[#D9C3A5]/45 transition-colors focus:border-[#F26118] focus:outline-none';

  return (
    <section
      id="contact"
      className="border-t border-[#111111]/12 bg-[#111111]/84 py-24 text-[#F3ECE0] backdrop-blur-sm sm:py-32"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Heading + WhatsApp Brief Form */}
            <div className="lg:col-span-7">
              <p className="mb-5 text-xs font-bold tracking-[0.22em] text-[#F26118] uppercase sm:text-sm">
                Contact
              </p>
              <h2 className="font-display pb-1.5 text-4xl leading-[1.12] font-bold tracking-tight text-[#F3ECE0] sm:text-6xl">
                Let&apos;s make something{' '}
                <span className="font-serif-editorial font-semibold italic text-[#D9C3A5]">
                  move.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed font-medium text-[#D9C3A5]/90 sm:text-lg">
                Fill in your project details below to send a prefilled enquiry
                directly on WhatsApp.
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
                      if (errors.fullName)
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    className={inputBaseClass}
                  />
                  {errors.fullName && (
                    <p id="error-full-name" className="mt-1.5 text-xs text-[#F26118]">
                      {errors.fullName}
                    </p>
                  )}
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
                      htmlFor="contact-location"
                      className="block text-xs font-medium tracking-[0.16em] text-[#D9C3A5] uppercase"
                    >
                      Location / Address <span className="text-[#F26118]">*</span>
                    </label>
                    <input
                      id="contact-location"
                      name="location"
                      type="text"
                      required
                      placeholder="City, venue, or shoot address"
                      value={values.location}
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={errors.location ? 'error-location' : undefined}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, location: e.target.value }));
                        if (errors.location)
                          setErrors((prev) => ({ ...prev, location: undefined }));
                      }}
                      className={inputBaseClass}
                    />
                    {errors.location && (
                      <p id="error-location" className="mt-1.5 text-xs text-[#F26118]">
                        {errors.location}
                      </p>
                    )}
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
                    placeholder="Tell me about your story, shoot timeline, and goals..."
                    value={values.projectDetails}
                    aria-invalid={Boolean(errors.projectDetails)}
                    aria-describedby={errors.projectDetails ? 'error-details' : undefined}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        projectDetails: e.target.value,
                      }));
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

                <div className="pt-2">
                  <Button type="submit" variant="primary">
                    <MessageCircle className="h-4 w-4" />
                    Send via WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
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
