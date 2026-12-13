import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { SOCIAL_LINKS } from "../data/portfolio";
import { SectionHeader } from "./SectionHeader";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; detail: string }
  | { state: "error"; detail: string };

const FORM_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT ||
  `https://formsubmit.co/ajax/${SOCIAL_LINKS.email}`;

export function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable; fallback handled by mailto link
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard API unavailable; fallback handled by tel link
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.state === "error" || status.state === "success") {
      setStatus({ state: "idle" });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || "Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setStatus({
        state: "error",
        detail: "Please complete all fields before sending your message.",
      });
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: form.subject.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          _template: "table",
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isConfirmed =
        response.ok &&
        (payload?.success === true ||
          payload?.success === "true" ||
          payload?.success === undefined);

      if (!isConfirmed) {
        throw new Error(
          payload?.message ||
            "The form service could not deliver your message right now."
        );
      }

      setStatus({
        state: "success",
        detail:
          "Your message has been sent successfully. Thank you for reaching out!",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const reason =
        err instanceof Error
          ? err.message
          : "Network error while sending the message.";
      setStatus({
        state: "error",
        detail: `${reason} You can also email directly using the button below.`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 / Contact"
          title="Have a project in mind? Let's connect."
          description="I'm always interested in connecting with people, exploring opportunities, and discussing innovative ideas in technology."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-xl border border-white/[0.1] bg-[#0B0B10]/80 p-5 backdrop-blur-md transition-colors hover:border-white/[0.18]">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent-soft">
                  <Mail className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                      Email
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 text-xs text-zinc-300 transition-colors hover:border-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="mt-1.5 block text-[13px] font-medium text-zinc-100 transition-colors hover:text-accent-soft sm:text-sm"
                  >
                    {SOCIAL_LINKS.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.1] bg-[#0B0B10]/80 p-5 backdrop-blur-md transition-colors hover:border-white/[0.18]">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent-soft">
                  <Phone className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                      Phone
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy phone number"
                      className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 text-xs text-zinc-300 transition-colors hover:border-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={SOCIAL_LINKS.phoneHref}
                    className="mt-1.5 block font-mono text-[13px] font-medium text-zinc-100 transition-colors hover:text-accent-soft sm:text-sm"
                  >
                    {SOCIAL_LINKS.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.1] bg-[#0B0B10]/80 p-5 backdrop-blur-md transition-colors hover:border-white/[0.18]">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent-soft">
                  <FileText className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                    Resume
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-100">
                    Mubashir Momin &mdash; CV (PDF)
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={SOCIAL_LINKS.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-100 transition-colors hover:border-white/25 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-accent-soft" />
                      <span>View</span>
                    </a>
                    <a
                      href={SOCIAL_LINKS.resumeUrl}
                      download="Mubashir_Momin_Resume.pdf"
                      className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-accent/15 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-accent hover:bg-accent/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Download className="h-3.5 w-3.5 text-accent-soft" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-xl border border-white/[0.1] bg-[#0B0B10]/80 p-5 backdrop-blur-md transition-colors hover:border-white/[0.18] hover:bg-[#111118]/88 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent-soft transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
                <Github className="h-[18px] w-[18px]" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  GitHub
                </p>
                <p className="mt-1 truncate text-sm font-medium text-zinc-100 group-hover:text-white">
                  github.com/mubashirmomin
                </p>
              </div>
            </a>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-xl border border-white/[0.1] bg-[#0B0B10]/80 p-5 backdrop-blur-md transition-colors hover:border-white/[0.18] hover:bg-[#111118]/88 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent-soft transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
                <Linkedin className="h-[18px] w-[18px]" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  LinkedIn
                </p>
                <p className="mt-1 truncate text-sm font-medium text-zinc-100 group-hover:text-white">
                  linkedin.com/in/mubashir-momin-1a9894395
                </p>
              </div>
            </a>
          </motion.div>

          {/* Functional Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-2xl border border-white/[0.1] bg-[#0B0B10]/82 p-6 backdrop-blur-md sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-white/[0.1] bg-canvas px-4 py-2.5 text-sm text-white placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-white/[0.1] bg-canvas px-4 py-2.5 text-sm text-white placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project, internship, or inquiry"
                  className="w-full rounded-lg border border-white/[0.1] bg-canvas px-4 py-2.5 text-sm text-white placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about what you're building or how I can help..."
                  className="w-full resize-y rounded-lg border border-white/[0.1] bg-canvas px-4 py-2.5 text-sm text-white placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {status.state === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{status.detail}</span>
                </div>
              )}

              {status.state === "error" && (
                <div
                  role="alert"
                  className="flex flex-col gap-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs leading-relaxed text-rose-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{status.detail}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex w-fit items-center gap-1.5 rounded-md border border-rose-400/30 bg-rose-400/10 px-3 py-1.5 font-medium text-rose-100 transition-colors hover:bg-rose-400/20"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Send via Email Client</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status.state === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                {status.state === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
