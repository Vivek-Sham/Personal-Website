import { Metadata } from "next";
import { Tiles } from "@/components/ui/tiles";
import MaskText from "@/components/MaskText";

export const metadata: Metadata = {
  title: "Home | Vivek Sham",
  description: "Home Page",
};
export default function Home() {
  return (
    <main className="relative p-6 flex flex-col items-center justify-center flex-grow overflow-hidden">
      <Tiles tileSize="md" />

      {/* Mask Cursor Text */}
      <div className="mt-12">
        <MaskText
          text="A visual designer — with skills that haven't been replaced by A.I (yet)."
          backgroundText="I'm a selectively skilled product designer with strong focus on producing high quality & impactful digital experiences."
          hoverSize={340}
          minSize={4}
        />
      </div>
    </main>
  );
}
