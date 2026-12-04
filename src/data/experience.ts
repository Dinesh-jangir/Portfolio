export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "cueratio-consulting",
    role: "Data Science Intern",
    company: "Cueratio Consulting Pvt. Ltd.",
    period: "May 2026 – July 2026",
    responsibilities: [
      "Worked on competitive intelligence benchmarking for an insurance industry client.",
      "Analyzed competitor products and marketing strategies.",
      "Built structured benchmarking and comparison sheets.",
      "Compiled findings into client-facing reports with product improvement recommendations.",
    ],
  },
  {
    id: "celebal-technologies",
    role: "Data Science Intern",
    company: "Celebal Technologies",
    period: "May 2025 – July 2025",
    responsibilities: [
      "Developed a RAG-based question-answering system using embeddings, FAISS, and LangChain.",
      "Designed prompt engineering strategies and LLM workflows.",
      "Improved response relevance and reduced irrelevant outputs.",
      "Collaborated with AI engineers to document progress and improve AI pipeline quality.",
    ],
  },
];
