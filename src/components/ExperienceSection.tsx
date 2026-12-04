import { Briefcase, Calendar } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-zinc-800/70 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <SectionHeader
          eyebrow="Experience"
          title="Professional Experience"
          description="Applied data science and AI engineering internships focused on RAG pipelines, LLM workflows, and competitive intelligence."
        />
      </Reveal>

      <div className="relative pl-6 sm:pl-8">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-blue-500/70 via-zinc-700 to-zinc-800/40 sm:left-[11px]"
        />

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 0.08}>
              <article className="relative rounded-2xl border border-zinc-800 bg-[#111114] p-6 transition-colors hover:border-zinc-700 sm:p-8">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border border-blue-500/60 bg-[#09090B] sm:-left-[29px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                </span>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-blue-400">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-semibold text-zinc-50">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="inline-flex w-fit items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/90 px-3 py-1 font-mono text-xs text-zinc-300">
                    <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.responsibilities.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
