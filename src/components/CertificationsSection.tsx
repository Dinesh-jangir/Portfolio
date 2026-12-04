import { Award } from "lucide-react";
import { certifications } from "@/data/certifications";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-zinc-800/70 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications"
          description="Verified foundational credentials in data science and artificial intelligence."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {certifications.map((cert, index) => (
          <Reveal key={cert.id} delay={index * 0.08}>
            <div className="flex items-start gap-4 rounded-2xl border border-zinc-800 bg-[#111114] p-6 transition-colors hover:border-zinc-700">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-blue-400">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-xs tracking-wider text-blue-400 uppercase">
                  {cert.issuer}
                </span>
                <h3 className="mt-1 text-base font-semibold text-zinc-100 sm:text-lg">
                  {cert.title}
                </h3>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
