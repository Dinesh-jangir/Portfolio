"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { personalData } from "@/data/personal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string; isConfigMissing?: boolean };

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
        code?: string;
      };

      if (!response.ok) {
        setStatus({
          type: "error",
          message:
            data.error || "Unable to send your message right now. Please try again.",
          isConfigMissing: data.code === "SMTP_NOT_CONFIGURED",
        });
        return;
      }

      setStatus({
        type: "success",
        message: data.message || "Your message has been sent successfully.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        message: "Network error while sending message. Please try emailing directly.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-zinc-800/70 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <SectionHeader
          eyebrow="Get In Touch"
          title={personalData.contact.heading}
          description={personalData.contact.supportingText}
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Direct Contact Details */}
        <Reveal delay={0.08} className="lg:col-span-5">
          <div className="space-y-4 rounded-2xl border border-zinc-800 bg-[#111114] p-6 sm:p-8">
            <h3 className="text-base font-semibold text-zinc-100">
              Contact Information
            </h3>
            <p className="text-sm leading-relaxed text-zinc-400">
              Reach out directly via email or connect on LinkedIn and GitHub.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${personalData.email}`}
                className="flex items-center gap-3 rounded-xl border border-zinc-800/90 bg-[#09090B] p-3.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                <span className="truncate">{personalData.email}</span>
              </a>

              <a
                href="https://www.linkedin.com/in/dinesh-jangir-4b9915290/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-zinc-800/90 bg-[#09090B] p-3.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4 shrink-0 text-blue-400" />
                <span>linkedin.com/in/dinesh-jangir-4b9915290</span>
              </a>

              <a
                href="https://github.com/Dinesh-jangir"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-zinc-800/90 bg-[#09090B] p-3.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <GithubIcon className="h-4 w-4 shrink-0 text-blue-400" />
                <span>github.com/Dinesh-jangir</span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-zinc-800/90 bg-[#09090B] p-3.5 text-sm text-zinc-300">
                <MapPin className="h-4 w-4 shrink-0 text-blue-400" />
                <span>{personalData.location}</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Contact Form */}
        <Reveal delay={0.14} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-zinc-800 bg-[#111114] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-blue-500/70 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-blue-500/70 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-zinc-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, subject: e.target.value }))
                }
                placeholder="Project collaboration, AI/ML role, or inquiry"
                className="w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-blue-500/70 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-y rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-blue-500/70 focus:outline-none"
              />
            </div>

            {status.type === "success" ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{status.message}</span>
              </div>
            ) : null}

            {status.type === "error" ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div className="space-y-1">
                  <p>{status.message}</p>
                  {status.isConfigMissing ? (
                    <p className="text-zinc-300">
                      You can email me directly at{" "}
                      <a
                        href={`mailto:${personalData.email}?subject=${encodeURIComponent(
                          form.subject || "Portfolio Inquiry"
                        )}`}
                        className="underline decoration-blue-400 underline-offset-2 hover:text-white"
                      >
                        {personalData.email}
                      </a>
                      .
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status.type === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-all hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status.type === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
