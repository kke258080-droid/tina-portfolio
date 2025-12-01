import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
  onClick: (id: string) => void;
  index: number;
}

export function ProjectCard({ project, onClick, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer"
      onClick={() => onClick(project.id)}
    >
      <div className="overflow-hidden rounded-lg bg-neutral-100 aspect-[4/3] mb-4 relative">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-medium mb-1 group-hover:text-neutral-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-neutral-400">{project.category}</p>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 text-neutral-400">
          <ArrowRight size={20} />
        </div>
      </div>
    </motion.div>
  );
}
