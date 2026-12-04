"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { personalData } from "@/data/personal";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-4 pt-24 pb-16 sm:px-6 lg:px-8 lg:pt-28 lg:pb-24"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <motion.p
            {...fadeUp(0.05)}
            className="mb-4 font-mono text-xs font-medium tracking-[0.2em] text-blue-400 uppercase"
          >
            {personalData.hero.intro}
          </motion.p>

          <motion.h1
            {...fadeUp(0.12)}
            className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
          >
            {personalData.hero.headline}
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {personalData.hero.supportingText}
          </motion.p>

          {/* Specialties */}
          <motion.div
            {...fadeUp(0.26)}
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {personalData.hero.specialties.map((item) => (
              <span
                key={item}
                className="rounded-md border border-zinc-800 bg-[#111114] px-3 py-1 font-mono text-xs text-zinc-300"
              >
                {item}
              </span>
            ))}
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            {...fadeUp(0.32)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-all hover:bg-white hover:shadow-[0_0_24px_rgba(59,130,246,0.25)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={personalData.resumePath}
              download={personalData.resumeFileName}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#111114] px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
            >
              <Download className="h-4 w-4 text-blue-400" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-900/70 hover:text-white"
            >
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            {...fadeUp(0.38)}
            className="mt-8 flex items-center gap-4 border-t border-zinc-800/80 pt-6"
          >
            <span className="font-mono text-xs text-zinc-500">CONNECT</span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Dinesh-jangir"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800/80 bg-[#111114] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/dinesh-jangir-4b9915290/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800/80 bg-[#111114] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Send Email"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800/80 bg-[#111114] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Portrait */}
        <motion.div
          {...fadeUp(0.18)}
          className="flex flex-col items-center lg:col-span-5 lg:items-end"
        >
          <div className="relative w-full max-w-[360px]">
            {/* Subtle ambient glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-blue-500/15 via-violet-500/10 to-transparent blur-2xl"
            />

            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114] p-2 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-900">
                <Image
                  src={personalData.profileImage}
                  alt="Dinesh Jangir — AI/ML Engineer"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/55 via-transparent to-transparent"
                />
              </div>

              {/* Availability Status */}
              <div className="mt-2 flex items-center justify-between rounded-lg border border-zinc-800/80 bg-[#09090B]/90 px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-xs font-medium text-zinc-200">
                    {personalData.availability}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-zinc-500">
                  Jaipur, IN
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
