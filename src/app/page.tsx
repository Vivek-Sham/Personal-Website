import { Tiles } from "@/components/ui/tiles";
export default function Home() {
  return (
    <main>
      {/* Tiled Background */}
      <Tiles tileSize="md" />

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-start justify-center min-h-screen px-4 md:px-16 py-8 gap-8">
        {/* Image Section */}
        <div className="w-full md:w-2/5 flex justify-center">
          <div className="border-2 border-foreground rounded-lg overflow-hidden max-w-[320px] max-h-[425px]">
            <img alt="Your portrait" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Description Section */}
        <div className="w-full md:w-3/5">
          <h1 className="text-2xl font-semibold mb-2">Hi, I'm [Your Name]</h1>
          <p className="text-base text-gray-700 dark:text-gray-300">
            I'm a cybersecurity enthusiast exploring modern technologies. This
            site showcases my work, certifications, and the tools I use to build
            secure and efficient systems.
          </p>
        </div>
      </div>
    </main>
  );
}
