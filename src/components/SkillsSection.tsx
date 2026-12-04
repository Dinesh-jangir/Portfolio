import { Code2, Cpu, Database, Layers, Terminal } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  "ai-ml": Cpu,
  frameworks: Layers,
  "web-dev": Terminal,
  databases: Database,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-zinc-800/70 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <SectionHeader
          eyebrow="Capabilities"
          title="Technical Skills"
          description="Core languages, machine learning disciplines, frameworks, and infrastructure tools used across my projects and internships."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((group, index) => {
          const Icon = categoryIcons[group.id] || Code2;
          return (
            <Reveal key={group.id} delay={index * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-zinc-800 bg-[#111114] p-6 transition-colors hover:border-zinc-700">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-blue-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-zinc-800/90 bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-blue-500/40 hover:text-zinc-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
