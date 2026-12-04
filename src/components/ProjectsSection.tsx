import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  GitBranch,
  Globe,
  LineChart,
  Network,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projects, type ProjectItem } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

function ProjectArchitectureVisual({
  visualType,
}: {
  visualType: ProjectItem["visualType"];
}) {
  if (visualType === "ml-regression") {
    return (
      <div className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-xl border border-zinc-800/90 bg-[#09090B] p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
            <LineChart className="h-3.5 w-3.5 text-blue-400" />
            <span>REGRESSION PIPELINE</span>
          </span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-400">
            R² = 0.92
          </span>
        </div>

        <div className="my-4 grid grid-cols-3 gap-2">
          {["EDA & Cleaning", "Feature Eng.", "Model Tuning"].map((step, i) => (
            <div
              key={step}
              className="rounded-lg border border-zinc-800 bg-[#111114] p-2.5 text-center"
            >
              <p className="font-mono text-[10px] text-zinc-500">0{i + 1}</p>
              <p className="mt-0.5 text-[11px] font-medium text-zinc-200">
                {step}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-zinc-800/80 bg-[#111114]/80 px-3 py-2 font-mono text-[11px] text-zinc-400">
          <span>Scikit-learn Evaluation</span>
          <span className="text-blue-400">Flask + Streamlit</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-xl border border-zinc-800/90 bg-[#09090B] p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
          <Network className="h-3.5 w-3.5 text-violet-400" />
          <span>MULTI-AGENT RAG WORKFLOW</span>
        </span>
        <span className="rounded border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[11px] text-violet-300">
          FAISS + LangChain
        </span>
      </div>

      <div className="my-4 space-y-2">
        <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#111114] px-3 py-2">
          <GitBranch className="h-3.5 w-3.5 shrink-0 text-blue-400" />
          <span className="text-xs text-zinc-200">
            Query Decomposition &amp; Multi-Step Reasoning
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#111114] px-3 py-2">
          <GitBranch className="h-3.5 w-3.5 shrink-0 text-violet-400" />
          <span className="text-xs text-zinc-200">
            FAISS Vector Retrieval &amp; Context Grounding
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-zinc-800/80 bg-[#111114]/80 px-3 py-2 font-mono text-[11px] text-zinc-400">
        <span>Output Generation</span>
        <span className="text-violet-300">Structured Summary</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-zinc-800/70 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <SectionHeader
          eyebrow="Featured Work"
          title="Featured Projects"
          description="End-to-end machine learning and generative AI systems built with a focus on practical engineering and measurable results."
        />
      </Reveal>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08}>
            <article className="group rounded-2xl border border-zinc-800 bg-[#111114] p-6 transition-all duration-300 hover:border-zinc-700 sm:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Details */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-blue-400">
                        {project.category}
                      </span>
                      {project.achievement ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                          <Award className="h-3 w-3" />
                          <span>{project.achievement}</span>
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5">
                      <p className="mb-2.5 font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                        Key Functionality
                      </p>
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-2 text-xs text-zinc-300 sm:text-sm"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tech Stack & Actions */}
                  <div className="mt-6 border-t border-zinc-800/80 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-800 bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>View Source</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-zinc-800/80 bg-[#09090B] px-3.5 py-2 text-xs font-medium text-zinc-500"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>Repository Coming Soon</span>
                        </span>
                      )}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-white"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-zinc-800/80 bg-[#09090B] px-3.5 py-2 text-xs font-medium text-zinc-500"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>Live Demo Coming Soon</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Architecture Visual */}
                <div className="lg:col-span-5">
                  <ProjectArchitectureVisual visualType={project.visualType} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
