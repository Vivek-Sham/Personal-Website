// ─── Career Timeline Data ─────────────────────────────────────────
// Add or remove items to update the timeline on the About page.

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  description: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
}

export interface CareerSection {
  category: "Experience" | "Education";
  items: ExperienceItem[] | EducationItem[];
}

export const experienceItems: ExperienceItem[] = [
  {
    title: "Cybersecurity Consultant",
    company: "Ernst & Young (EY) Ltd",
    location: "Ebene, Mauritius",
    duration: "Oct 2023 – Dec 2023",
    type: "Internship",
    description: [
      "Conducted vulnerability assessments to mitigate digital security risks in client consultancy projects.",
      "Supported the creation of comprehensive cybersecurity reports enabling effective risk management and informed decision-making.",
      "Applied theoretical knowledge to real-world scenarios, gaining hands-on experience enhancing digital security measures.",
    ],
  },
];

export const educationItems: EducationItem[] = [
  {
    degree: "BSc (Hons) Applied Computing",
    institution: "University of Mauritius",
    location: "Réduit, Mauritius",
    duration: "Nov 2021 – 2024",
  },
  {
    degree: "Cambridge A Levels",
    institution: "Piton State College",
    location: "Piton, Mauritius",
    duration: "2019 – Jun 2021",
  },
  {
    degree: "Cambridge O Levels",
    institution: "Piton State College",
    location: "Piton, Mauritius",
    duration: "2017 – 2018",
  },
];
