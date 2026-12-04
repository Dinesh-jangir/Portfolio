export interface SocialLink {
  label: string;
  href: string;
  key: "github" | "linkedin" | "email";
}

export const personalData = {
  name: "Dinesh Jangir",
  subtitle: "AI/ML Engineer",
  location: "Jaipur, Rajasthan, India",
  email: "dineshjangir887766@gmail.com",
  availability: "Open to AI/ML Opportunities",
  profileImage: "/assets/dinesh-jangir.jpg",
  resumePath: "/assets/Dinesh_Jangir_Resume.pdf",
  resumeFileName: "Dinesh_Jangir_Resume.pdf",
  hero: {
    intro: "HELLO, I'M DINESH JANGIR",
    headline: "Building Intelligent Systems That Solve Real Problems.",
    supportingText:
      "I'm a Computer Science Engineering student passionate about Machine Learning, Generative AI, NLP, and building practical AI-powered applications.",
    specialties: [
      "AI/ML Engineer",
      "Machine Learning",
      "Generative AI",
      "NLP & Multi-Agent Systems",
    ],
  },
  about: {
    heading: "Behind the Code",
    paragraphs: [
      "I'm Dinesh Jangir, a Computer Science Engineering student at Poornima University, Jaipur, with a strong interest in Artificial Intelligence and Machine Learning.",
      "I enjoy transforming ideas into practical applications through machine learning, natural language processing, and Generative AI.",
      "Through internships and independent projects, I have gained experience working with data, developing AI-powered systems, and building end-to-end applications.",
      "My goal is to engineer intelligent solutions that create meaningful real-world impact.",
    ],
    highlights: [
      {
        title: "RAG & Multi-Agent Workflows",
        description:
          "Hands-on experience building retrieval-augmented QA systems and multi-step research pipelines using LangChain and FAISS.",
      },
      {
        title: "End-to-End ML Engineering",
        description:
          "From exploratory data analysis and feature engineering to model evaluation and deployment with Flask and Streamlit.",
      },
      {
        title: "Industry Data Science Experience",
        description:
          "Practical internship experience in competitive intelligence benchmarking and production AI pipeline refinement.",
      },
    ],
  },
  contact: {
    heading: "Let's Build Something Intelligent.",
    supportingText:
      "I'm always interested in connecting with developers, AI enthusiasts, recruiters, and teams working on meaningful technology.",
  },
  footer: {
    closingStatement: "Designed and built with curiosity and code.",
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Dinesh-jangir",
      key: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dinesh-jangir-4b9915290/",
      key: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:dineshjangir887766@gmail.com",
      key: "email",
    },
  ] satisfies SocialLink[],
};
