import { motion } from "framer-motion";
import { projects } from "../data/projects";
import { WideCard, GridCard } from "../components/HomeShowcase";

interface HomeProps {
  onProjectClick: (id: string) => void;
}

export function Home({ onProjectClick }: HomeProps) {
  const wideProjects = projects.filter(p => p.isWide);
  const gridProjects = projects.filter(p => !p.isWide);

  return (
    <div className="min-h-screen bg-white">
      {/* Slogan / Hero Section */}
      <section className="pt-40 pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-light leading-[1.1] text-neutral-900 tracking-tight mb-8">
              Design for Clarity,<br />
              <span className="text-neutral-400">Build for Experience.</span>
            </h1>
            <p className="text-xl text-neutral-500 font-light whitespace-normal lg:whitespace-nowrap leading-relaxed">
              透過清晰的邏輯與簡約的設計，致力於創造直覺、美觀且有溫度的數位產品體驗。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Work Overview Section */}
      <div className="bg-neutral-50 pt-24 pb-32 rounded-t-[60px]">
        <section className="px-6 mb-16">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-start gap-4 mb-8">
              <div className="w-1.5 h-8 bg-[#ffcd4c] rounded-lg"></div>
              <h1 className="text-3xl font-semibold text-black tracking-tight">作品總覽</h1>
            </div>
          </div>
        </section>

        {/* Showcase Cards */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">

            {/* Wide Cards Row */}
            <div className="flex flex-col gap-8 mb-12">
              {wideProjects.map(project => (
                <WideCard
                  key={project.id}
                  project={project}
                  onClick={onProjectClick}
                />
              ))}
            </div>

            {/* Grid Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {gridProjects.map(project => (
                <GridCard
                  key={project.id}
                  project={project}
                  onClick={onProjectClick}
                />
              ))}
            </div>

          </div>
        </section>
      </div>
    </div>
  );
}
