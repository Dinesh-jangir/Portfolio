"use client";

import { useSyncExternalStore } from "react";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { personalData } from "@/data/personal";

const emptySubscribe = () => () => {};

export function Footer() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-zinc-100">
            {personalData.name}
          </p>
          <p className="font-mono text-xs text-zinc-400">
            {personalData.subtitle}
          </p>
          <p className="mt-2 text-xs text-zinc-500">
            {personalData.footer.closingStatement}
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Dinesh-jangir"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-[#111114] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/dinesh-jangir-4b9915290/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-[#111114] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalData.email}`}
              aria-label="Email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-[#111114] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
          <p className="font-mono text-xs text-zinc-500">
            © {year} {personalData.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
