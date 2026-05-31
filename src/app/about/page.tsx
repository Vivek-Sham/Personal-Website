import { Metadata } from "next";
import { Tiles } from "@/components/ui/tiles";

export const metadata: Metadata = {
  title: "About Me | Vivek Sham",
  description: "About Page",
};
export default function About() {
  return (
    <main>
      {/* Tiled Background */}
      <Tiles tileSize="md" />

      {/* Content */}
      <div className="z-10">
        <h1 className="text-3xl font-bold mb-4">About Me</h1>
        <p className="text-lg leading-relaxed">
          Hello! I'm a cybersecurity enthusiast with a passion for securing
          digital systems and solving complex problems.
        </p>
      </div>
    </main>
  );
}
