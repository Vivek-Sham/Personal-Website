// ─── Technologies Data ────────────────────────────────────────────
// Edit categories/items to update the toolkit displayed on the site.
// SVGs are imported as React components via @svgr/webpack.

import CSharpIcon from "@/assets/logos/CSharp.svg";
import ColabIcon from "@/assets/logos/Colab.svg";
import DotNetIcon from "@/assets/logos/DotNet.svg";
import FastApiIcon from "@/assets/logos/FastAPI.svg";
import FirebaseIcon from "@/assets/logos/Firebase.svg";
import GitIcon from "@/assets/logos/Git.svg";
import GithubIcon from "@/assets/logos/Github.svg";
import HuggingfaceIcon from "@/assets/logos/Huggingface.svg";
import JavaIcon from "@/assets/logos/Java.svg";
import JavascriptIcon from "@/assets/logos/Javascript.svg";
import MongoDbIcon from "@/assets/logos/MongoDB.svg";
import NextJsIcon from "@/assets/logos/NextJS.svg";
import NumPyIcon from "@/assets/logos/Numpy.svg";
import PandasIcon from "@/assets/logos/Pandas.svg";
import PythonIcon from "@/assets/logos/Python.svg";
import PyTorchIcon from "@/assets/logos/PyTorch.svg";
import ReactIcon from "@/assets/logos/React.svg";
import SeabornIcon from "@/assets/logos/Seaborn.svg";
import ShadcnIcon from "@/assets/logos/Shadcn.svg";
import TailwindIcon from "@/assets/logos/Tailwind.svg";
import TensorflowIcon from "@/assets/logos/Tensorflow.svg";
import TypescriptIcon from "@/assets/logos/Typescript.svg";
import VercelIcon from "@/assets/logos/Vercel.svg";
import VsCodeIcon from "@/assets/logos/VSCode.svg";
import ThreeJsIcon from "@/assets/logos/Threejs.svg";

import { Languages } from "@/assets/icons/Languages";
import { Web } from "@/assets/icons/WebDev";
import { AI } from "@/assets/icons/AI";
import { Tools } from "@/assets/icons/Tools";

export const technologies = [
  {
    category: "Languages",
    icon: Languages,
    items: [
      { name: "Java", icon: JavaIcon },
      { name: "C#", icon: CSharpIcon },
      { name: "Python", icon: PythonIcon },
      { name: "JavaScript", icon: JavascriptIcon },
      { name: "TypeScript", icon: TypescriptIcon },
    ],
  },
  {
    category: "Web Development",
    icon: Web,
    items: [
      { name: "React", icon: ReactIcon },
      { name: "Next.js", icon: NextJsIcon },
      { name: "ASP.NET", icon: DotNetIcon },
      { name: "FastAPI", icon: FastApiIcon },
      { name: "Tailwind", icon: TailwindIcon },
      { name: "Shadcn", icon: ShadcnIcon },
      { name: "MongoDB", icon: MongoDbIcon },
      { name: "Three.js", icon: ThreeJsIcon },
    ],
  },
  {
    category: "AI & Data Science",
    icon: AI,
    items: [
      { name: "PyTorch", icon: PyTorchIcon },
      { name: "TensorFlow", icon: TensorflowIcon },
      { name: "Pandas", icon: PandasIcon },
      { name: "NumPy", icon: NumPyIcon },
      { name: "Seaborn", icon: SeabornIcon },
      { name: "Hugging Face", icon: HuggingfaceIcon },
      { name: "Colab", icon: ColabIcon },
    ],
  },
  {
    category: "Tools",
    icon: Tools,
    items: [
      { name: "VSCode", icon: VsCodeIcon },
      { name: "Git", icon: GitIcon },
      { name: "GitHub", icon: GithubIcon },
      { name: "Vercel", icon: VercelIcon },
      { name: "Firebase", icon: FirebaseIcon },
    ],
  },
];
