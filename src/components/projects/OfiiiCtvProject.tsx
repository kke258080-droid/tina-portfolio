import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Sparkles,
} from "lucide-react";
import { Project } from "../../data/projects";
import imgFullDesign from "../../assets/bf83271df3098fa4013d61f4fb4aaf67e56815ed.png";

interface OfiiiCtvProjectProps {
  project: Project;
  nextProject: Project;
  onNavigate: (page: string) => void;
  onProjectClick: (id: string) => void;
}

export function OfiiiCtvProject({
  project,
  nextProject,
  onNavigate,
  onProjectClick,
}: OfiiiCtvProjectProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#111111] text-white overflow-hidden"
    >
      {/* Navigation */}
      <div className="fixed top-0 left-0 w-full z-50 px-6 py-6 mix-blend-difference text-white">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 hover:opacity-70 transition-opacity"
        >
          <ArrowLeft size={20} />
          <span className="text-sm font-medium tracking-wider">
            BACK
          </span>
        </button>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 pb-20">
        {/* Background Gradient */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_30%,_rgba(255,0,85,0.15),_transparent_70%)] pointer-events-none" />

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="mb-6 flex justify-center gap-3">
            <span className="px-3 py-1 border border-white/20 rounded-full text-xs tracking-widest uppercase text-white/60">
              TV Design
            </span>
            <span className="px-3 py-1 border border-white/20 rounded-full text-xs tracking-widest uppercase text-white/60">
              2024
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
            ofiii CTV
          </h1>

          <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
            {project.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 w-full max-w-5xl"
        >
          <img
            src={project.coverImage}
            alt="ofiii CTV Hero"
            className="w-full rounded-lg shadow-2xl shadow-[#ff0055]/20"
          />
        </motion.div>
      </section>

      {/* Project Background */}
      <section className="py-24 px-6 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 text-white">
            <span className="w-2 h-8 bg-[#ff0055] rounded-full" />
            專案背景 Background
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#1F1F1F] p-8 rounded-2xl border border-white/5 hover:border-[#ff0055]/50 transition-colors">
              <div className="w-12 h-12 bg-[#ff0055]/20 rounded-full flex items-center justify-center text-[#ff0055] mb-6 text-xl font-bold">
                01
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                提供免費影音服務
              </h3>
              <p className="text-white/60">
                串流服務蓬勃發展至今，許多品牌都推出無廣告訂閱服務，我們反其道而行，推出全新品牌「歐飛ofiii」提供免費的正版內容，其意代表
                All free for everyone。
              </p>
            </div>
            <div className="bg-[#1F1F1F] p-8 rounded-2xl border border-white/5 hover:border-[#ff0055]/50 transition-colors">
              <div className="w-12 h-12 bg-[#ff0055]/20 rounded-full flex items-center justify-center text-[#ff0055] mb-6 text-xl font-bold">
                02
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                提高收益且持續提供更多內容
              </h3>
              <p className="text-white/60">
                免註冊即可免費觀看的同時，導入 CTV
                廣告系統，爭取更多廠商合作，賺取穩定收入且提供更多影視內容給用戶，創造雙贏局面。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Role */}
      <section className="py-24 px-6 bg-[#111111]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Visuals */}
          <div className="bg-[#1a1a1a] p-8 md:p-12 rounded-3xl border border-white/5 p-[48px]">
            <div className="flex flex-col gap-10">
              {/* Row 1 */}
              <div className="flex flex-wrap gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-[#ff0055] rounded-full flex items-center justify-center text-white text-xs font-bold text-center leading-tight shrink-0">
                    UIUX
                    <br />
                    team
                  </div>
                  <div className="flex gap-2">
                    <User className="text-white" size={24} />
                    <User className="text-white" size={24} />
                    <div className="relative">
                      <User
                        className="text-[#ff0055] "
                        fill="currentColor"
                        size={28}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-[#ff0055] rounded-full flex items-center justify-center text-white text-xs font-bold text-center leading-tight shrink-0">
                    PM
                    <br />
                    lead
                  </div>
                  <User className="text-white" size={24} />
                </div>
              </div>

              {/* Row 2: Client RD */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-[#ff0055] rounded-full flex items-center justify-center text-white text-xs font-bold text-center leading-tight shrink-0">
                  Client
                  <br />
                  RD
                </div>
                <div className="flex gap-6 md:gap-8 flex-wrap">
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-1">
                      <User className="text-white" size={24} />
                      <User className="text-white" size={24} />
                      <User className="text-white" size={24} />
                    </div>
                    <span className="text-[10px] text-white/40 tracking-wider">
                      iOS
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-1">
                      <User className="text-white" size={24} />
                      <User className="text-white" size={24} />
                    </div>
                    <span className="text-[10px] text-white/40 tracking-wider">
                      Android
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-1">
                      <User className="text-white" size={24} />
                      <User className="text-white" size={24} />
                    </div>
                    <span className="text-[10px] text-white/40 tracking-wider">
                      Web TV
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex flex-wrap gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-[#ff0055] rounded-full flex items-center justify-center text-white text-xs font-bold text-center leading-tight shrink-0">
                    Server
                    <br />
                    RD
                  </div>
                  <div className="flex gap-1">
                    <User className="text-white" size={24} />
                    <User className="text-white" size={24} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-[#ff0055] rounded-full flex items-center justify-center text-white text-xs font-bold text-center leading-tight shrink-0">
                    CO
                    <br />
                    team
                  </div>
                  <div className="flex gap-1">
                    <User className="text-white" size={24} />
                    <User className="text-white" size={24} />
                    <User className="text-white" size={24} />
                    <User className="text-white" size={24} />
                  </div>
                </div>
              </div>

              {/* Row 4: QE team */}
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-[#ff0055] rounded-full flex items-center justify-center text-white text-xs font-bold text-center leading-tight shrink-0">
                  QE
                  <br />
                  team
                </div>
                <div className="flex gap-1">
                  <User className="text-white" size={24} />
                  <User className="text-white" size={24} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Text */}
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">
              我在團隊中...
            </h2>
            <div className="space-y-6 text-lg text-white/80 leading-relaxed">
              <p>
                這是一個從 0 到 1 的大專案，
                <span className="text-[#ff0055] font-bold">
                  我主要領導 TV 設計，也是品牌誕生的第一個平台
                </span>
                ，負責規劃框架、Wireframe 及 Mockup、後續 review
                等，與各團隊合作模式：
              </p>
              <ul className="space-y-4 list-disc list-outside pl-5">
                <li>
                  <span className="text-white font-bold">
                    前期：
                  </span>
                  <ul className="list-disc list-outside pl-5 mt-2 space-y-1 text-white/60 text-base">
                    <li>商討產品定位、競品分析。</li>
                    <li>
                      與內容營運團隊 (CO)
                      討論架構輪廓及內容曝光。
                    </li>
                  </ul>
                </li>
                <li>
                  <span className="text-white font-bold">
                    中期：
                  </span>
                  與 RD team (Client & Server)
                  解決開發問題及資料設定等。
                </li>
                <li>
                  <span className="text-white font-bold">
                    後期：
                  </span>
                  UIUX review，與 QE 測試產品功能與穩定性。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-24 px-6 bg-[#161616]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4 justify-center">
            <span className="w-2 h-8 bg-[#ff0055] rounded-full" />
            解決痛點 Pain Points
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#1F1F1F] p-8 rounded-2xl border border-white/5 hover:border-[#ff0055]/50 transition-colors">
              <div className="w-12 h-12 bg-[#ff0055]/20 rounded-full flex items-center justify-center text-[#ff0055] mb-6 text-xl font-bold">
                01
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                遙控器操作限制
              </h3>
              <p className="text-white/60">
                TV
                介面依賴方向鍵操作，需減少跳轉層級，確保焦點移動的路徑清晰可預測。
              </p>
            </div>
            <div className="bg-[#1F1F1F] p-8 rounded-2xl border border-white/5 hover:border-[#ff0055]/50 transition-colors">
              <div className="w-12 h-12 bg-[#ff0055]/20 rounded-full flex items-center justify-center text-[#ff0055] mb-6 text-xl font-bold">
                02
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                大螢幕視覺呈現
              </h3>
              <p className="text-white/60">
                需考量客廳觀影距離（1.5m -
                3m），字體與元件尺寸需經過嚴格規範，避免資訊過載。
              </p>
            </div>
            <div className="bg-[#1F1F1F] p-8 rounded-2xl border border-white/5 hover:border-[#ff0055]/50 transition-colors">
              <div className="w-12 h-12 bg-[#ff0055]/20 rounded-full flex items-center justify-center text-[#ff0055] mb-6 text-xl font-bold">
                03
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                跨平台一致性
              </h3>
              <p className="text-white/60">
                需同時兼顧 Android TV 與 tvOS
                的原生規範，建立共用的設計語言以降低開發成本。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Design Image */}
      <section className="py-24 px-6 bg-[#111111]">
        <div className="max-w-6xl mx-auto mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            完整設計展示 Design Showcase
          </h2>
          <p className="text-white/50">
            競品分析、市場調查、Design System 與 UI Flow
          </p>
        </div>
        <div className="max-w-[1200px] mx-auto bg-[#111111] rounded-lg overflow-hidden">
          {/* Displaying the long image provided by the user which contains Analysis, Charts, Design System, Specs etc. */}
          <img
            src={imgFullDesign}
            alt="ofiii CTV Full Design Process"
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Next Project */}
      <div
        className="w-full bg-neutral-900 text-white py-32 cursor-pointer group relative overflow-hidden"
        onClick={() => onProjectClick(nextProject.id)}
      >
        <div className="absolute inset-0 opacity-20">
          <img
            src={nextProject.coverImage}
            className="w-full h-full object-cover blur-lg group-hover:scale-105 transition-transform duration-700"
            alt="Next project"
          />
        </div>
        <div className="absolute inset-0 bg-black/60" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <p className="text-[#ff0055] mb-4 text-sm uppercase tracking-widest font-bold">
            Next Project
          </p>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 group-hover:text-white transition-colors">
            {nextProject.title}
          </h2>
          <div className="inline-flex items-center gap-3 border-b border-[#ff0055] pb-1 group-hover:border-white transition-colors">
            <span className="text-lg">View Case Study</span>
            <ArrowRight
              size={20}
              className="text-[#ff0055] group-hover:text-white transition-colors"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}