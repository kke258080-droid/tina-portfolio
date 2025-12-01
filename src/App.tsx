import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { About } from './pages/About';
import { motion, AnimatePresence } from "framer-motion";

// Simple page types
type Page = 'home' | 'project' | 'about' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Scroll to top whenever page or project changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, selectedProjectId]);

  const handleNavigate = (page: string) => {
    // Simple routing mapping
    if (['home', 'about', 'contact'].includes(page)) {
      setCurrentPage(page as Page);
      if (page === 'home') setSelectedProjectId(null);
    }
  };

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('project');
  };

  return (
    <div className="bg-white min-h-screen font-sans text-neutral-900 selection:bg-neutral-200">
      <Header
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />

      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Home onProjectClick={handleProjectClick} />
            </motion.div>
          )}

          {currentPage === 'project' && selectedProjectId && (
            <motion.div
              key="project"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProjectDetail
                projectId={selectedProjectId}
                onNavigate={handleNavigate}
                onProjectClick={handleProjectClick}
              />
            </motion.div>
          )}

          {currentPage === 'about' && (
            <About />
          )}

          {currentPage === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="container mx-auto px-6 py-20 max-w-3xl flex flex-col items-center text-center"
            >
              <h1 className="text-4xl font-light mb-8">聯絡我 Contact</h1>
              <p className="text-xl text-neutral-500 mb-12">
                有興趣一起合作嗎？隨時歡迎來信討論。
              </p>
              <a
                href="mailto:kke258080@gmail.com"
                className="text-2xl md:text-4xl font-medium hover:text-neutral-600 transition-colors border-b-2 border-black hover:border-neutral-600 pb-2"
              >
                kke258080@gmail.com
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
