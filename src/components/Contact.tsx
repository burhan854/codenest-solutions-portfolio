import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { images, projectTypes, socialLinks } from "../data/content";

type FormState = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!emailPattern.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.projectType) errors.projectType = "Please select the type of project.";
  if (!values.message.trim()) errors.message = "Please tell us a little about your project.";
  else if (values.message.trim().length < 20) errors.message = "Please share at least 20 characters.";
  return errors;
}

const nextSteps = [
  "We review your brief and goals",
  "We schedule a discovery conversation",
  "We share a tailored plan and proposal",
];

export default function Contact() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setSubmitError("");
    if (Object.keys(found).length > 0) return;

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      setSubmitError("The contact form is not connected yet. Please try again later.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim() || null,
          project_type: values.projectType,
          message: values.message.trim(),
        }),
      });

      if (!response.ok) throw new Error("Unable to save your message.");
      setSubmitted(true);
    } catch {
      setSubmitError("Sorry, your message could not be sent. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setValues(initialState);
    setErrors({});
    setSubmitted(false);
    setSubmitError("");
  };

  const fieldClass = (name: keyof FormState) => `field ${errors[name] ? "field-invalid" : ""}`;

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-electric/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Let's Build Something"
          highlight="Remarkable Together"
          description="Tell us about your business and goals. We'll get back to you with the next steps for your website project."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Info column */}
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <div className="glass relative overflow-hidden rounded-[1.75rem] p-2">
              <img
                src={images.contact}
                alt="Designer sketching website ideas in a notebook"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-[1.25rem] object-cover"
              />
              <div className="absolute inset-2 rounded-[1.25rem] bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
            </div>

            <div className="glass rounded-[1.75rem] p-7">
              <h3 className="font-display text-lg font-semibold">What happens next?</h3>
              <ol className="mt-5 flex flex-col gap-4">
                {nextSteps.map((step, i) => (
                  <li key={step} className="flex items-center gap-4 text-sm text-white/75">
                    <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-electric/20 text-sm font-semibold text-electric-200 ring-1 ring-electric-400/30">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="glass rounded-[1.75rem] p-7">
              <h3 className="font-display text-lg font-semibold">Connect with us</h3>
              <p className="mt-2 text-sm text-white/55">Follow our work and get in touch on social media.</p>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm font-medium text-white/80 transition-all duration-300 hover:border-electric-400/50 hover:bg-electric/10 hover:text-white"
                    >
                      {social.label}
                      <ArrowUpRight className="h-4 w-4 text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={150} className="lg:col-span-7">
            <div className="glass relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-electric/25 blur-3xl" />

              {submitted ? (
                <div className="relative flex min-h-[460px] flex-col items-center justify-center text-center animate-fade-up">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-electric/20 ring-1 ring-electric-400/50 shadow-lg shadow-electric/30">
                    <CheckCircle2 className="h-10 w-10 text-electric-200" />
                  </span>
                  <h3 className="font-display mt-6 text-2xl font-semibold">Thank you for reaching out!</h3>
                  <p className="mt-3 max-w-md text-white/65">
                    Your message has been received. A member of the CodeNest Solutions team will review your brief and
                    follow up with the next steps.
                  </p>
                  <button type="button" onClick={resetForm} className="btn-ghost mt-8">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="relative flex flex-col gap-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">Start your project</h3>
                    <p className="mt-2 text-sm text-white/55">Fields marked with * are required.</p>
                  </div>

                  {submitError && (
                    <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                      {submitError}
                    </p>
                  )}

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-medium text-white/80">
                        Full name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Jane Doe"
                        value={values.name}
                        onChange={handleChange}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={fieldClass("name")}
                      />
                      {errors.name && (
                        <p id="name-error" className="text-xs text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-medium text-white/80">
                        Email address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="jane@company.com"
                        value={values.email}
                        onChange={handleChange}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={fieldClass("email")}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="company" className="text-sm font-medium text-white/80">
                        Company <span className="text-white/40">(optional)</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Your company name"
                        value={values.company}
                        onChange={handleChange}
                        className={fieldClass("company")}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="projectType" className="text-sm font-medium text-white/80">
                        Project type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={values.projectType}
                        onChange={handleChange}
                        aria-invalid={!!errors.projectType}
                        aria-describedby={errors.projectType ? "type-error" : undefined}
                        className={`${fieldClass("projectType")} cursor-pointer`}
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p id="type-error" className="text-xs text-red-400">
                          {errors.projectType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-medium text-white/80">
                      Project details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us about your business, your goals and any features you have in mind."
                      value={values.message}
                      onChange={handleChange}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`${fieldClass("message")} resize-y`}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-white/45">Your information is used only to respond to your enquiry.</p>
                    <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
