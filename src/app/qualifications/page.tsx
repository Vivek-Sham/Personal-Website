import { Metadata } from "next";
import { Tiles } from "@/components/ui/tiles";

export const metadata: Metadata = {
  title: "Qualifications | Vivek Sham",
  description: "Qualifications Page",
};

export default function QualificationsPage() {
  return (
    <main>
      {/* Tiled Background */}
      <Tiles tileSize="md" />

      {/*Content */}
      <div className="z-10">
        <h1 className="text-3xl font-bold mb-6">Qualifications</h1>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Education</h2>
          <ul className="list-disc list-inside">
            <li>BSc (Hons) in Computer Science – University of Mauritius</li>
          </ul>
        </section>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Certifications</h2>
          <ul className="list-disc list-inside">
            <li>CompTIA Security+</li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">Skills</h2>
          <ul className="list-disc list-inside">
            <li>Penetration Testing, Network Analysis, Git</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
