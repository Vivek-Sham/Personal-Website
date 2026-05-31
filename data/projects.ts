// ─── Projects Data ────────────────────────────────────────────────
// Add or edit project entries here. techStack icons use SVG imports.

import CSharpIcon from "@/assets/logos/CSharp.svg";
import DotNetIcon from "@/assets/logos/DotNet.svg";
import FastApiIcon from "@/assets/logos/FastAPI.svg";
import FirebaseIcon from "@/assets/logos/Firebase.svg";
import HuggingfaceIcon from "@/assets/logos/Huggingface.svg";
import JavaIcon from "@/assets/logos/Java.svg";
import JavascriptIcon from "@/assets/logos/Javascript.svg";
import MongoDbIcon from "@/assets/logos/MongoDB.svg";
import NextJsIcon from "@/assets/logos/NextJS.svg";
import PythonIcon from "@/assets/logos/Python.svg";
import PyTorchIcon from "@/assets/logos/PyTorch.svg";
import ReactIcon from "@/assets/logos/React.svg";
import ShadcnIcon from "@/assets/logos/Shadcn.svg";
import TailwindIcon from "@/assets/logos/Tailwind.svg";
import TensorflowIcon from "@/assets/logos/Tensorflow.svg";
import TypescriptIcon from "@/assets/logos/Typescript.svg";
import ThreeJsIcon from "@/assets/logos/Threejs.svg";

export interface TechItem {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  image: string;
  year: string;
  tags: string[];
  techStack: TechItem[];
  url: string;
  github_url: string;
}

const projects: Project[] = [
  {
    id: 1,
    name: "Personal Website",
    description: "Professional portfolio website built with Next.js, Tailwind, and Framer Motion.",
    image: "",
    year: "2025",
    tags: ["Hobby"],
    techStack: [
      { name: "Next.js", icon: NextJsIcon },
      { name: "Tailwind", icon: TailwindIcon },
      { name: "Shadcn", icon: ShadcnIcon },
    ],
    url: "",
    github_url: "https://github.com/Vivek-Sham/Personal-Website",
  },
  {
    id: 2,
    name: "Opinion Mining — Sentiment Analysis",
    description:
      "A UI for scraping and analysing YouTube and Reddit comments using a fine-tuned BERT multi-task model.",
    image: "",
    year: "2024",
    tags: ["Dissertation", "Machine Learning", "NLP"],
    techStack: [
      { name: "Next.js", icon: NextJsIcon },
      { name: "Tailwind", icon: TailwindIcon },
      { name: "Shadcn", icon: ShadcnIcon },
      { name: "FastAPI", icon: FastApiIcon },
      { name: "Hugging Face", icon: HuggingfaceIcon },
      { name: "PyTorch", icon: PyTorchIcon },
    ],
    url: "",
    github_url: "",
  },
];

export default projects;
