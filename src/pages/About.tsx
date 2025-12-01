import { useEffect } from "react";
import { motion } from "framer-motion";
import { ProfileSection } from "../components/about/ProfileSection";
import { ExperienceSection } from "../components/about/ExperienceSection";

import { SkillsSection } from "../components/SkillsSection";

export function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white pt-20"
    >
      {/* Page Header (01 Personal Intro style) */}
      <div className="container mx-auto max-w-5xl px-6 mb-8">
        <div className="flex items-end justify-start gap-4 border-b border-neutral-200 pb-4">
          <span className="text-6xl font-serif italic text-neutral-200 leading-none">01</span>
          <h1 className="text-3xl font-bold text-neutral-300 leading-none mb-1">個人簡介</h1>
        </div>
      </div>

      <ProfileSection />
      <ExperienceSection />
      <SkillsSection />
    </motion.div>
  );
}
