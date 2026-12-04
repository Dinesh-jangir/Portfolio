import Image from "next/image";
import { GraduationCap, Sparkles } from "lucide-react";
import { personalData } from "@/data/personal";
import { education } from "@/data/education";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  const primaryEdu = education[0];

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-zinc-800/70 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <SectionHeader eyebrow="About Me" title={personalData.about.heading} />
      </Reveal>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Portrait & Education Card */}
        <Reveal delay={0.08} className="lg:col-span-5">
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114] p-2">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-zinc-900">
                <Image
                  src={personalData.profileImage}
                  alt="Dinesh Jangir portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {primaryEdu ? (
              <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-blue-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      Education
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-zinc-100">
                      {primaryEdu.shortDegree}
                    </h3>
                    <p className="mt-0.5 text-sm text-zinc-400">
                      {primaryEdu.institution}
                    </p>
                    <p className="mt-1.5 inline-block rounded bg-zinc-900 px-2 py-0.5 font-mono text-xs text-zinc-400">
                      {primaryEdu.period}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </Reveal>

        {/* Right: Narrative & Highlights */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <Reveal delay={0.12}>
            <div className="space-y-4 text-base leading-relaxed text-zinc-300">
              {personalData.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                <span>Engineering Focus</span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {personalData.about.highlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="rounded-xl border border-zinc-800/90 bg-[#111114] p-4 transition-colors hover:border-zinc-700"
                  >
                    <h3 className="text-sm font-medium text-zinc-100">
                      {highlight.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
