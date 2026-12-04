export interface EducationItem {
  id: string;
  degree: string;
  shortDegree: string;
  institution: string;
  period: string;
}

export const education: EducationItem[] = [
  {
    id: "poornima-btech",
    degree: "B.Tech in Computer Science Engineering",
    shortDegree: "B.Tech — Computer Science Engineering",
    institution: "Poornima University, Jaipur",
    period: "2023–2027",
  },
];
