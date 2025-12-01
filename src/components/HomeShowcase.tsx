import { motion } from "framer-motion";
import { Project } from "../data/projects";

interface ShowcaseCardProps {
  project: Project;
  onClick: (id: string) => void;
}

// Component for the Tags/Categories pill
function Tag({ text }: { text: string }) {
  return (
    <div className="bg-[#ebebeb] px-3 py-1 rounded-full">
      <span className="text-[10px] font-medium text-[#333333] block whitespace-nowrap">
        {text}
      </span>
    </div>
  );
}

// Component for the Black "Start" Button
function StartButton() {
  return (
    <div className="bg-black px-6 py-4 flex items-center justify-center w-[128px] cursor-pointer hover:bg-neutral-800 transition-colors">
      <span className="text-white text-[16px] font-semibold tracking-wider whitespace-nowrap">
        前往專案→
      </span>
    </div>
  );
}

export function WideCard({ project, onClick }: ShowcaseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col lg:flex-row w-full mb-12 group cursor-pointer hover:shadow-xl transition-shadow duration-300"
      onClick={() => onClick(project.id)}
    >
      {/* Image Side */}
      <div className="lg:w-1/2 h-[300px] lg:h-auto bg-neutral-100 relative overflow-hidden">
        <img
          src={project.coverImage}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Content Side */}
      <div className="lg:w-1/2 p-8 md:p-10 flex flex-col items-start justify-between gap-8">
        <div className="w-full">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, i) => (
              <Tag key={i} text={tag} />
            ))}
          </div>

          <h3 className="text-[18px] font-medium text-[#333333] tracking-wide mb-2">
            {project.title}
          </h3>

          {project.subtitle && (
            <p className="text-[14px] text-[#979797] mb-4 font-normal">
              {project.subtitle}
            </p>
          )}

          <p className="text-[16px] font-medium text-[#333333] leading-relaxed">
            {project.description}
          </p>
        </div>

        <StartButton />
      </div>
    </motion.div>
  );
}

export function GridCard({ project, onClick }: ShowcaseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col w-full h-full group cursor-pointer hover:shadow-xl transition-shadow duration-300"
      onClick={() => onClick(project.id)}
    >
      {/* Image */}
      <div className="w-full aspect-video bg-neutral-100 relative overflow-hidden">
        <img
          src={project.coverImage}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col justify-between flex-grow gap-6">
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, i) => (
              <Tag key={i} text={tag} />
            ))}
          </div>

          <h3 className="text-[18px] font-medium text-[#333333] tracking-wide mb-2">
            {project.title}
          </h3>

          {project.subtitle && (
            <p className="text-[14px] text-[#979797] font-normal">
              {project.subtitle}
            </p>
          )}
        </div>

        <StartButton />
      </div>
    </motion.div>
  );
}
