import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { About } from './pages/About';
import { motion, AnimatePresence } from "framer-motion";

type Page = 'home' | 'project' | 'about' | 'contact';

interface HistoryState {
  page: Page;
  projectId: string | null;
}

// ── 從目前 URL 解析出初始狀態 ──────────────────────────────────────────────
function parseURL(): HistoryState {
  const path = window.location.pathname;
  if (path.startsWith('/project/')) {
    return { page: 'project', projectId: path.replace('/project/', '') };
  }
  if (path === '/about')   return { page: 'about',   projectId: null };
  if (path === '/contact') return { page: 'contact', projectId: null };
  return { page: 'home', projectId: null };
}

// ── 把狀態轉成對應的 pathname ──────────────────────────────────────────────
function toPath(page: Page, projectId: string | null): string {
  if (page === 'project' && projectId) return `/project/${projectId}`;
  if (page === 'about')   return '/about';
  if (page === 'contact') return '/contact';
  return '/';
}

export default function App() {
  const initial = parseURL();
  const [currentPage, setCurrentPage]       = useState<Page>(initial.page);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(initial.projectId);

  // 捲回頂部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, selectedProjectId]);

  // ── 監聽瀏覽器上一頁 / 下一頁 ──────────────────────────────────────────
  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      const state: HistoryState = e.state ?? parseURL();
      setCurrentPage(state.page);
      setSelectedProjectId(state.projectId);
    };
    window.addEventListener('popstate', onPopState);

    // 把目前狀態寫進 history（replace，不新增一筆）
    const path = toPath(initial.page, initial.projectId);
    history.replaceState({ page: initial.page, projectId: initial.projectId }, '', path);

    return () => window.removeEventListener('popstate', onPopState);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── 導航函式：更新 state + pushState ───────────────────────────────────
  const handleNavigate = useCallback((page: string) => {
    if (!['home', 'about', 'contact'].includes(page)) return;
    const p = page as Page;
    const projectId = p === 'home' ? null : selectedProjectId;
    const newProjectId = p === 'home' ? null : null; // home 時清除
    setCurrentPage(p);
    setSelectedProjectId(newProjectId);
    history.pushState({ page: p, projectId: null }, '', toPath(p, null));
  }, [selectedProjectId]);

  const handleProjectClick = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('project');
    history.pushState({ page: 'project', projectId }, '', toPath('project', projectId));
  }, []);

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
              key={`project-${selectedProjectId}`}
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
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <About />
            </motion.div>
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
