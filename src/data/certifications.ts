export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
}

export const certifications: CertificationItem[] = [
  {
    id: "ibm-data-science",
    issuer: "IBM SkillsBuild",
    title: "Data Science Foundations Certification",
  },
  {
    id: "oracle-ai-foundation",
    issuer: "Oracle",
    title: "AI Foundation Associate",
  },
];
