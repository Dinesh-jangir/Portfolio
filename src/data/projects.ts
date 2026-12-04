export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  achievement?: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  visualType: "ml-regression" | "multi-agent-rag";
}

export const projects: ProjectItem[] = [
  {
    id: "student-performance-prediction",
    title: "Student Performance Prediction System",
    category: "Predictive Machine Learning",
    description:
      "A machine learning application designed to predict student academic performance using educational and demographic features.",
    achievement: "R² score of 0.92 on test data.",
    features: [
      "Exploratory Data Analysis",
      "Data preprocessing",
      "Feature engineering",
      "Regression model comparison",
      "Model evaluation",
      "Flask and Streamlit deployment",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Flask",
      "Streamlit",
    ],
    visualType: "ml-regression",
  },
  {
    id: "multi-agent-ai-research",
    title: "Multi-Agent AI Research System",
    category: "Generative AI & Multi-Agent RAG",
    description:
      "An AI-powered research workflow designed to automate information retrieval, research assistance, and structured response generation.",
    features: [
      "Multi-agent AI workflow",
      "RAG pipeline",
      "FAISS vector search",
      "Context-aware document retrieval",
      "Multi-step research workflows",
      "AI-assisted summarization",
    ],
    technologies: ["Python", "LangChain", "FAISS", "Generative AI"],
    visualType: "multi-agent-rag",
  },
];
