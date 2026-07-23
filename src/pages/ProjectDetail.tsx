import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { projects } from "../data/projects";
import { useEffect } from "react";
import { OfiiiCtvProject } from "../components/projects/OfiiiCtvProject";
import { LitvAppProject } from "../components/projects/LitvAppProject";

interface ProjectDetailProps {
  projectId: string;
  onNavigate: (page: string) => void;
  onProjectClick: (id: string) => void;
}

export function ProjectDetail({ projectId, onNavigate, onProjectClick }: ProjectDetailProps) {
  const projectIndex = projects.findIndex(p => p.id === projectId);
  const project = projects[projectIndex];

  // Calculate next project (loop back to start if at end)
  const nextProjectIndex = (projectIndex + 1) % projects.length;
  const nextProject = projects[nextProjectIndex];

  // Calculate previous project (loop to end if at start)
  const prevProjectIndex = (projectIndex - 1 + projects.length) % projects.length;
  const prevProject = projects[prevProjectIndex];

  // Scroll to top when project changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  // Keyboard navigation: PageUp / ArrowUp / ArrowLeft => previous
  //                      PageDown / ArrowDown / ArrowRight => next
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return; // don't navigate when typing in inputs
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === 'ArrowDown') {
        onProjectClick(nextProject.id);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'ArrowUp') {
        onProjectClick(prevProject.id);
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [projectId, nextProject.id, prevProject.id, onProjectClick]);

  if (!project) return <div>Project not found</div>;

  // Custom layout for ofiii-ctv project
  if (projectId === 'ofiii-ctv') {
    return (
      <OfiiiCtvProject
        project={project}
        nextProject={nextProject}
        onNavigate={onNavigate}
        onProjectClick={onProjectClick}
      />
    );
  }

  // Custom layout for litv-app project
  if (projectId === 'litv-app') {
    return (
      <LitvAppProject
        project={project}
        nextProject={nextProject}
        onNavigate={onNavigate}
        onProjectClick={onProjectClick}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white"
    >
      {/* Back Button */}
      <div className="container mx-auto px-6 pt-12 pb-6">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-neutral-400 hover:text-black transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm">Back to Work</span>
        </button>
      </div>

      {/* Hero / Header */}
      <header className="container mx-auto px-6 mb-16 max-w-6xl">
        <div className="flex flex-wrap gap-3 mb-6">
          {project.tags.map(tag => (
            <span key={tag} className="bg-neutral-100 px-3 py-1 rounded-full text-neutral-600 text-sm">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-4xl md:text-6xl font-semibold mb-4 text-neutral-900 tracking-tight">
          {project.title}
        </h1>
        {project.subtitle && (
          <p className="text-xl text-neutral-500 font-light">{project.subtitle}</p>
        )}
      </header>

      {/* Cover Image */}
      <div className="w-full h-[50vh] md:h-[70vh] overflow-hidden mb-20 bg-neutral-50">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content Grid */}
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
          {/* Meta Info Sidebar */}
          <div className="md:col-span-3 space-y-8">
            <div>
              <h3 className="text-sm font-bold text-black mb-2 uppercase tracking-wider">Role</h3>
              <p className="text-neutral-600">{project.role}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-black mb-2 uppercase tracking-wider">Year</h3>
              <p className="text-neutral-600">{project.year}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-black mb-2 uppercase tracking-wider">Category</h3>
              <p className="text-neutral-600">{project.category}</p>
            </div>
          </div>

          {/* Main Description */}
          <div className="md:col-span-8 md:col-start-5 space-y-12">
            <section>
              <h2 className="text-2xl font-medium mb-4 text-neutral-900">專案概覽 Overview</h2>
              <p className="text-lg text-neutral-600 leading-relaxed">
                {project.description}
              </p>
            </section>

            {project.challenge && (
              <section>
                <h2 className="text-2xl font-medium mb-4 text-neutral-900">挑戰 Challenge</h2>
                <p className="text-lg text-neutral-600 leading-relaxed">
                  {project.challenge}
                </p>
              </section>
            )}

            {project.solution && (
              <section>
                <h2 className="text-2xl font-medium mb-4 text-neutral-900">解決方案 Solution</h2>
                <p className="text-lg text-neutral-600 leading-relaxed">
                  {project.solution}
                </p>
              </section>
            )}
          </div>
        </div>

        {/* Additional Images */}
        {project.images.length > 0 && (
          <div className="space-y-8 mb-32">
            {project.images.map((img, idx) => (
              <div key={idx} className="w-full rounded-lg overflow-hidden bg-neutral-50 shadow-sm">
                <img
                  src={img}
                  alt={`${project.title} screenshot ${idx + 1}`}
                  className="w-full h-auto block"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Next Project Navigation */}
      <div
        className="w-full bg-neutral-900 text-white py-24 cursor-pointer group relative overflow-hidden"
        onClick={() => onProjectClick(nextProject.id)}
      >
        <div className="absolute inset-0 opacity-30">
          <img src={nextProject.coverImage} className="w-full h-full object-cover blur-md group-hover:scale-105 transition-transform duration-700" alt="Next project background" />
        </div>
        <div className="absolute inset-0 bg-black/50" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <p className="text-neutral-400 mb-4 text-sm uppercase tracking-widest">Next Project</p>
          <h2 className="text-3xl md:text-5xl font-light mb-6 group-hover:text-white transition-colors">
            {nextProject.title}
          </h2>
          <div className="inline-flex items-center gap-2 border-b border-white/30 pb-1 group-hover:border-white transition-colors">
            <span className="text-lg">View Case Study</span>
            <ArrowRight size={20} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
