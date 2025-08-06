import { Tiles } from "@/components/ui/tiles";
export default function ProjectsPage() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Built with Next.js and Tailwind CSS.",
      link: "https://github.com/yourusername/portfolio",
    },
    {
      title: "Vulnerability Scanner",
      description: "Python-based CLI tool for scanning networks.",
    },
  ];
  return (
    <main className="">
      {/* Tiled Background */}
      <Tiles tileSize="md" />

      {/* Content */}
      <div className="z-10">
        <h1 className="text-3xl font-bold mb-6">Projects</h1>
        <ul className="space-y-6">
          {projects.map((project, i) => (
            <li key={i} className="border p-4 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold">{project.title}</h2>
              <p className="text-gray-700">{project.description}</p>
              {project.link && (
                <a
                  href={project.link}
                  className="text-blue-600 text-sm hover:underline"
                  target="_blank"
                >
                  View
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
