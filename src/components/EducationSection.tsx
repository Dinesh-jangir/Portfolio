import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/education";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function EducationSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-zinc-800/70 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <SectionHeader eyebrow="Academic Background" title="Education" />
      </Reveal>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <Reveal key={edu.id} delay={index * 0.08}>
            <div className="rounded-2xl border border-zinc-800 bg-[#111114] p-6 transition-colors hover:border-zinc-700 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-blue-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-50 sm:text-xl">
                      {edu.degree}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-1.5 text-sm text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                      <span>{edu.institution}</span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex w-fit items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 font-mono text-xs text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{edu.period}</span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
