export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    category: "Programming",
    items: ["Python", "SQL"],
  },
  {
    id: "ai-ml",
    category: "AI / Machine Learning",
    items: [
      "Machine Learning",
      "Natural Language Processing",
      "Generative AI",
      "Retrieval-Augmented Generation",
      "Prompt Engineering",
      "Feature Engineering",
      "Model Evaluation",
    ],
  },
  {
    id: "frameworks",
    category: "Frameworks & Libraries",
    items: [
      "Scikit-learn",
      "LangChain",
      "Hugging Face",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "FAISS",
    ],
  },
  {
    id: "web-dev",
    category: "Web & Development",
    items: [
      "Flask",
      "Streamlit",
      "Git",
      "GitHub Actions",
      "Jupyter Notebook",
    ],
  },
  {
    id: "databases",
    category: "Databases",
    items: ["MySQL", "MongoDB", "Vector Databases"],
  },
];
