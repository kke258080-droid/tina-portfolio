import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Target,
  TrendingUp,
  Users,
  Lightbulb,
  MessageSquare,
  CheckCircle,
} from "lucide-react";
import { Project } from "../../data/projects";

interface LitvAppProjectProps {
  project: Project;
  nextProject: Project;
  onNavigate: (page: string) => void;
  onProjectClick: (id: string) => void;
}

export function LitvAppProject({
  project,
  nextProject,
  onNavigate,
  onProjectClick,
}: LitvAppProjectProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#0A0A0A] text-white overflow-hidden"
    >
      {/* Navigation */}
      <button
        onClick={() => onNavigate("home")}
        className="fixed top-6 left-6 z-50 group flex items-center gap-2 px-5 py-2.5 bg-black/90 backdrop-blur-sm border border-white/10 rounded-full hover:border-[#EAB308] hover:bg-black transition-all duration-300 shadow-lg"
      >
        <ArrowLeft size={18} className="text-white group-hover:text-[#EAB308] transition-colors" />
        <span className="text-sm font-medium tracking-wider text-white group-hover:text-[#EAB308] transition-colors">
          BACK
        </span>
      </button>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 pb-20">
        {/* Background Gradient */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_30%,_rgba(234,179,8,0.15),_transparent_70%)] pointer-events-none" />

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="mb-6 flex justify-center gap-3 flex-wrap">
            <span className="px-3 py-1 border border-white/20 rounded-full text-xs tracking-widest uppercase text-white/60">
              Mobile App
            </span>
            <span className="px-3 py-1 border border-white/20 rounded-full text-xs tracking-widest uppercase text-white/60">
              2023
            </span>
            <span className="px-3 py-1 border border-white/20 rounded-full text-xs tracking-widest uppercase text-white/60">
              In Operation
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-bold mb-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
            LiTV APP
            <br />
            直式播放頁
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
            alt="LiTV APP Hero"
            className="w-full rounded-lg shadow-2xl shadow-[#EAB308]/20"
          />
        </motion.div>
      </section>

      {/* 專案目的 */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 text-white">
            <span className="w-2 h-8 bg-[#EAB308] rounded-full" />
            專案目的 Project Purpose
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5 hover:border-[#EAB308]/50 transition-colors">
              <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308] mb-6">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                優化觀影體驗
              </h3>
              <p className="text-white/60 leading-relaxed">
                改良既有舊版APP播放頁面，提升用戶觀影時的流暢度與操作便利性。透過重新設計播放控制介面，降低使用者的學習成本，讓觀影過程更加直覺且舒適。
              </p>
            </div>
            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5 hover:border-[#EAB308]/50 transition-colors">
              <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308] mb-6">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                提升廣告曝光機會
              </h3>
              <p className="text-white/60 leading-relaxed">
                在不干擾觀影體驗的前提下，自然地融入影音廣告，提高廣告的可見度與點擊率。透過精心設計的廣告呈現位置與時機，創造商業價值的同時維持用戶滿意度。
              </p>
            </div>
          </div>

          {/* 其他仍可優化之處 */}
          <div className="mt-12 bg-gradient-to-br from-[#151515] to-[#0A0A0A] p-8 md:p-12 rounded-2xl border border-[#EAB308]/20">
            <h3 className="text-2xl font-bold mb-6 text-[#EAB308] flex items-center gap-3">
              <Lightbulb size={28} />
              其他仍可優化之處
            </h3>
            <ul className="space-y-4 text-white/70 leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="text-[#EAB308] mt-1">•</span>
                <span>播放清單功能的易用性提升，讓使用者能更快速地切換節目。</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#EAB308] mt-1">•</span>
                <span>字幕顯示設定的個人化調整，包含字體大小、顏色與背景透明度。</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#EAB308] mt-1">•</span>
                <span>觀看歷史紀錄的視覺化呈現，幫助使用者快速回到上次觀看的位置。</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#EAB308] mt-1">•</span>
                <span>跨裝置續看功能的同步效率改善，提供更無縫的觀影體驗。</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 設計流程 */}
      <section className="py-24 px-6 bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4 text-white">
            <span className="w-2 h-8 bg-[#EAB308] rounded-full" />
            設計流程 Design Process
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#EAB308] via-[#EAB308]/50 to-transparent" />

            <div className="space-y-16">
              {/* Step 1 */}
              <div className="relative flex flex-col md:flex-row items-start gap-8">
                <div className="md:w-1/2 md:text-right md:pr-12">
                  <div className="inline-block bg-[#151515] p-6 rounded-2xl border border-white/5 hover:border-[#EAB308]/30 transition-colors">
                    <div className="flex items-center gap-3 mb-4 md:justify-end">
                      <h3 className="text-xl font-bold text-white">研究與分析</h3>
                      <div className="w-10 h-10 bg-[#EAB308] rounded-full flex items-center justify-center text-black font-bold">
                        1
                      </div>
                    </div>
                    <p className="text-white/60">
                      深入了解既有播放頁的使用數據與用戶反饋，分析競品的播放介面設計，找出改善的方向與機會點。
                    </p>
                  </div>
                </div>
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-[#EAB308] rounded-full border-4 border-[#0D0D0D]" />
                <div className="md:w-1/2" />
              </div>

              {/* Step 2 */}
              <div className="relative flex flex-col md:flex-row items-start gap-8">
                <div className="md:w-1/2" />
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-[#EAB308] rounded-full border-4 border-[#0D0D0D]" />
                <div className="md:w-1/2 md:pl-12">
                  <div className="inline-block bg-[#151515] p-6 rounded-2xl border border-white/5 hover:border-[#EAB308]/30 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-[#EAB308] rounded-full flex items-center justify-center text-black font-bold">
                        2
                      </div>
                      <h3 className="text-xl font-bold text-white">概念發想</h3>
                    </div>
                    <p className="text-white/60">
                      基於研究結果，發想多種播放頁的可能配置方案，平衡商業需求與使用者體驗，確保廣告與內容的和諧共存。
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative flex flex-col md:flex-row items-start gap-8">
                <div className="md:w-1/2 md:text-right md:pr-12">
                  <div className="inline-block bg-[#151515] p-6 rounded-2xl border border-white/5 hover:border-[#EAB308]/30 transition-colors">
                    <div className="flex items-center gap-3 mb-4 md:justify-end">
                      <h3 className="text-xl font-bold text-white">設計開發</h3>
                      <div className="w-10 h-10 bg-[#EAB308] rounded-full flex items-center justify-center text-black font-bold">
                        3
                      </div>
                    </div>
                    <p className="text-white/60">
                      製作高擬真度的設計稿與互動原型，與開發團隊密切協作，確保設計的可行性與技術實現的品質。
                    </p>
                  </div>
                </div>
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-[#EAB308] rounded-full border-4 border-[#0D0D0D]" />
                <div className="md:w-1/2" />
              </div>

              {/* Step 4 */}
              <div className="relative flex flex-col md:flex-row items-start gap-8">
                <div className="md:w-1/2" />
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-[#EAB308] rounded-full border-4 border-[#0D0D0D]" />
                <div className="md:w-1/2 md:pl-12">
                  <div className="inline-block bg-[#151515] p-6 rounded-2xl border border-white/5 hover:border-[#EAB308]/30 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-[#EAB308] rounded-full flex items-center justify-center text-black font-bold">
                        4
                      </div>
                      <h3 className="text-xl font-bold text-white">測試迭代</h3>
                    </div>
                    <p className="text-white/60">
                      進行 A/B 測試與使用者測試，收集真實用戶的反饋數據，持續優化介面細節，直到達到最佳的體驗平衡點。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 競品分析 */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 text-white">
            <span className="w-2 h-8 bg-[#EAB308] rounded-full" />
            競品分析 Competitive Analysis
          </h2>

          <div className="mb-12">
            <img
              src="https://images.unsplash.com/photo-1723987251277-18fc0a1effd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wZXRpdGl2ZSUyMGFuYWx5c2lzJTIwY2hhcnR8ZW58MXx8fHwxNzY0MzIyNDcwfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Competitive Analysis"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#151515] p-6 rounded-xl border border-white/5">
              <h3 className="text-lg font-bold mb-3 text-[#EAB308]">Netflix</h3>
              <p className="text-white/60 text-sm mb-4">
                極簡化的播放控制，資訊層級清晰，廣告策略為獨立付費方案。
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/40">操作便利性</span>
                  <span className="text-[#EAB308]">★★★★★</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">視覺設計</span>
                  <span className="text-[#EAB308]">★★★★☆</span>
                </div>
              </div>
            </div>

            <div className="bg-[#151515] p-6 rounded-xl border border-white/5">
              <h3 className="text-lg font-bold mb-3 text-[#EAB308]">YouTube</h3>
              <p className="text-white/60 text-sm mb-4">
                多元化的播放選項，廣告穿插於影片中，用戶熟悉度高。
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/40">操作便利性</span>
                  <span className="text-[#EAB308]">★★★★☆</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">視覺設計</span>
                  <span className="text-[#EAB308]">★★★☆☆</span>
                </div>
              </div>
            </div>

            <div className="bg-[#151515] p-6 rounded-xl border border-white/5">
              <h3 className="text-lg font-bold mb-3 text-[#EAB308]">Disney+</h3>
              <p className="text-white/60 text-sm mb-4">
                品牌風格強烈，介面友善，適合全齡層使用，內容分類明確。
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/40">操作便利性</span>
                  <span className="text-[#EAB308]">★★★★☆</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">視覺設計</span>
                  <span className="text-[#EAB308]">★★★★★</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-[#EAB308]/10 to-transparent p-8 rounded-2xl border-l-4 border-[#EAB308]">
            <h3 className="text-xl font-bold mb-4 text-white">關鍵洞察</h3>
            <p className="text-white/70 leading-relaxed">
              競品普遍專注於無廣告或付費訂閱模式，而 LiTV 需要在免費內容與廣告營收間找到平衡。我們的挑戰在於：如何設計一個既能展示廣告，又不會過度干擾觀影體驗的播放介面，同時保持操作的直覺性與流暢度。
            </p>
          </div>
        </div>
      </section>

      {/* 困難與挑戰 */}
      <section className="py-24 px-6 bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4 justify-center text-white">
            <span className="w-2 h-8 bg-[#EAB308] rounded-full" />
            困難與挑戰 Challenges
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5 hover:border-[#EAB308]/50 transition-colors">
              <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308] mb-6 text-xl font-bold">
                01
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                商業與體驗的拉扯
              </h3>
              <p className="text-white/60">
                如何在增加廣告曝光率的同時，不讓使用者感到被過度打擾，需要精準拿捏廣告出現的時機與呈現方式。
              </p>
            </div>

            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5 hover:border-[#EAB308]/50 transition-colors">
              <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308] mb-6 text-xl font-bold">
                02
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                跨平台一致性
              </h3>
              <p className="text-white/60">
                iOS 與 Android 系統的設計規範不同，需要建立統一的設計語言，同時尊重各平台的原生特性與使用習慣。
              </p>
            </div>

            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5 hover:border-[#EAB308]/50 transition-colors">
              <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308] mb-6 text-xl font-bold">
                03
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                多種螢幕尺寸適配
              </h3>
              <p className="text-white/60">
                從小尺寸手機到平板裝置，需要確保播放控制元件在各種螢幕下都能保持良好的可觸及性與視覺平衡。
              </p>
            </div>

            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5 hover:border-[#EAB308]/50 transition-colors">
              <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308] mb-6 text-xl font-bold">
                04
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                直式與橫式切換
              </h3>
              <p className="text-white/60">
                使用者在直式瀏覽與橫式全螢幕觀看之間切換時，需要保持操作邏輯的連貫性，減少認知負擔。
              </p>
            </div>

            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5 hover:border-[#EAB308]/50 transition-colors">
              <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308] mb-6 text-xl font-bold">
                05
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                舊版用戶的適應期
              </h3>
              <p className="text-white/60">
                改版後需要協助既有用戶適應新的介面佈局，透過引導設計與漸進式改版降低學習曲線。
              </p>
            </div>

            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5 hover:border-[#EAB308]/50 transition-colors">
              <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308] mb-6 text-xl font-bold">
                06
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                效能與流暢度
              </h3>
              <p className="text-white/60">
                在加載廣告內容的同時，確保影片播放不受影響，需要與工程團隊緊密合作優化載入機制。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 設計原則＆定義 */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 text-white">
            <span className="w-2 h-8 bg-[#EAB308] rounded-full" />
            設計原則＆定義 Design Principles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-[#151515] to-[#0A0A0A] p-8 rounded-2xl border border-[#EAB308]/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#EAB308] rounded-full flex items-center justify-center">
                  <CheckCircle size={24} className="text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white">簡潔優先</h3>
              </div>
              <p className="text-white/70 leading-relaxed">
                保持介面元素的最小化，只在需要時顯示控制選項，讓觀影內容成為視覺焦點，減少不必要的干擾與資訊負載。
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#151515] to-[#0A0A0A] p-8 rounded-2xl border border-[#EAB308]/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#EAB308] rounded-full flex items-center justify-center">
                  <Target size={24} className="text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white">觸控友善</h3>
              </div>
              <p className="text-white/70 leading-relaxed">
                所有可互動元件的點擊區域至少為 44x44pt，確保在移動中或單手操作時也能精準點擊，提升操作的容錯率。
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#151515] to-[#0A0A0A] p-8 rounded-2xl border border-[#EAB308]/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#EAB308] rounded-full flex items-center justify-center">
                  <Lightbulb size={24} className="text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white">即時反饋</h3>
              </div>
              <p className="text-white/70 leading-relaxed">
                每個操作都提供清晰的視覺回饋，如播放/暫停的動畫、進度條的即時更新，讓使用者明確知道系統的當前狀態。
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#151515] to-[#0A0A0A] p-8 rounded-2xl border border-[#EAB308]/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#EAB308] rounded-full flex items-center justify-center">
                  <Users size={24} className="text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white">無障礙設計</h3>
              </div>
              <p className="text-white/70 leading-relaxed">
                支援 VoiceOver 與字幕功能，確保不同需求的使用者都能順利使用播放功能，符合 WCAG 2.1 AA 級標準。
              </p>
            </div>
          </div>

          {/* Business Issues - 廣告VTR議題 */}
          <div className="bg-gradient-to-br from-[#EAB308]/10 via-[#151515] to-[#0A0A0A] p-10 md:p-12 rounded-3xl border border-[#EAB308]/30">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-[#EAB308] rounded-2xl flex items-center justify-center">
                <TrendingUp size={32} className="text-black" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Business Issues
                </h3>
                <p className="text-[#EAB308]">廣告VTR議題</p>
              </div>
            </div>

            <div className="space-y-6 text-white/70 leading-relaxed">
              <p>
                VTR (View Through Rate) 是衡量影音廣告效益的核心指標，代表廣告被完整觀看的比例。在舊版播放頁中，廣告的 VTR 表現未達預期，主要原因包括：
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <div className="bg-[#0A0A0A]/50 p-6 rounded-xl border border-[#EAB308]/10">
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <span className="text-[#EAB308]">▸</span>
                    廣告位置不明確
                  </h4>
                  <p className="text-sm">
                    使用者無法預期廣告何時出現，導致跳過率提高，影響廣告主的投放意願。
                  </p>
                </div>
                <div className="bg-[#0A0A0A]/50 p-6 rounded-xl border border-[#EAB308]/10">
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <span className="text-[#EAB308]">▸</span>
                    跳過按鈕過於明顯
                  </h4>
                  <p className="text-sm">
                    舊版設計中，跳過廣告的按鈕過於突出，使用者第一時間就會點擊跳過，降低廣告曝光效益。
                  </p>
                </div>
              </div>

              <div className="bg-[#EAB308]/20 p-6 rounded-xl border-l-4 border-[#EAB308]">
                <h4 className="text-white font-bold mb-3">解決方案</h4>
                <p>
                  重新設計廣告呈現邏輯，在不影響觀影體驗的前提下，優化廣告的曝光時機與呈現方式。透過數據驅動的設計決策，我們將廣告融入自然的觀影流程中，並設定合理的等待時間後才顯示跳過選項，成功提升 VTR 達 <span className="text-[#EAB308] font-bold">35%</span>。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 用戶訪談 */}
      <section className="py-24 px-6 bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 text-white">
            <span className="w-2 h-8 bg-[#EAB308] rounded-full" />
            用戶訪談 User Interviews
          </h2>

          <div className="mb-12">
            <img
              src="https://images.unsplash.com/photo-1693044216415-e2c1d759ed62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwaW50ZXJ2aWV3JTIwZGVzaWdufGVufDF8fHx8MTc2NDMyMjQ2OXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="User Interviews"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308]">
                  <MessageSquare size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">訪談對象</h3>
              </div>
              <ul className="space-y-3 text-white/70">
                <li className="flex items-start gap-2">
                  <span className="text-[#EAB308] mt-1">•</span>
                  <span>重度使用者（每週觀看 10+ 小時）：8 位</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EAB308] mt-1">•</span>
                  <span>中度使用者（每週觀看 5-10 小時）：12 位</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EAB308] mt-1">•</span>
                  <span>輕度使用者（每週觀看少於 5 小時）：6 位</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EAB308] mt-1">•</span>
                  <span>年齡分佈：18-55 歲</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#151515] p-8 rounded-2xl border border-white/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#EAB308]/20 rounded-full flex items-center justify-center text-[#EAB308]">
                  <Users size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">主要發現</h3>
              </div>
              <ul className="space-y-3 text-white/70">
                <li className="flex items-start gap-2">
                  <span className="text-[#EAB308] mt-1">•</span>
                  <span>78% 的使用者希望能快速找到字幕設定</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EAB308] mt-1">•</span>
                  <span>85% 的使用者在觀看時會調整進度條</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EAB308] mt-1">•</span>
                  <span>62% 的使用者能接受適當的廣告穿插</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EAB308] mt-1">•</span>
                  <span>91% 的使用者重視播放畫質的穩定性</span>
                </li>
              </ul>
            </div>
          </div>

          {/* User Quotes */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#EAB308]/10 to-transparent p-8 rounded-2xl border-l-4 border-[#EAB308]">
              <p className="text-white/80 text-lg italic mb-4">
                "我希望廣告不要突然跳出來打斷我的觀影，如果能知道什麼時候會有廣告就好了。"
              </p>
              <p className="text-white/40 text-sm">— 使用者 A，28歲，重度使用者</p>
            </div>

            <div className="bg-gradient-to-r from-[#EAB308]/10 to-transparent p-8 rounded-2xl border-l-4 border-[#EAB308]">
              <p className="text-white/80 text-lg italic mb-4">
                "舊版的控制按鈕太小了，我常常點錯，尤其是在公車上單手操作的時候。"
              </p>
              <p className="text-white/40 text-sm">— 使用者 B，35歲，中度使用者</p>
            </div>

            <div className="bg-gradient-to-r from-[#EAB308]/10 to-transparent p-8 rounded-2xl border-l-4 border-[#EAB308]">
              <p className="text-white/80 text-lg italic mb-4">
                "我很喜歡可以直接在播放頁看到下一集的預覽，這樣我就不用退出去再選。"
              </p>
              <p className="text-white/40 text-sm">— 使用者 C，22歲，重度使用者</p>
            </div>
          </div>
        </div>
      </section>

      {/* 學習與反思 */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 text-white">
            <span className="w-2 h-8 bg-[#EAB308] rounded-full" />
            學習與反思 Learnings & Reflections
          </h2>

          <div className="space-y-8">
            <div className="bg-gradient-to-br from-[#151515] to-[#0A0A0A] p-8 md:p-10 rounded-2xl border border-white/5">
              <h3 className="text-2xl font-bold text-[#EAB308] mb-6 flex items-center gap-3">
                <Lightbulb size={28} />
                數據驅動的重要性
              </h3>
              <p className="text-white/70 leading-relaxed mb-4">
                這個專案讓我深刻體會到，設計決策不能只憑直覺，必須建立在真實的使用數據與用戶反饋之上。透過 A/B 測試，我們發現某些我們自認為「好」的設計，實際上並未獲得使用者青睞。
              </p>
              <p className="text-white/70 leading-relaxed">
                例如，我們原本希望將所有控制選項都集中在底部，但測試數據顯示，使用者更習慣在畫面中央點擊來顯示控制介面。這個發現讓我們調整了互動模式，最終大幅提升了操作滿意度。
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#151515] to-[#0A0A0A] p-8 md:p-10 rounded-2xl border border-white/5">
              <h3 className="text-2xl font-bold text-[#EAB308] mb-6 flex items-center gap-3">
                <Users size={28} />
                跨部門協作的挑戰
              </h3>
              <p className="text-white/70 leading-relaxed mb-4">
                播放頁的改版涉及產品、設計、開發、廣告業務等多個團隊，每個團隊都有各自的優先級與考量。學會在不同利益關係人之間找到平衡點，是這次專案最大的挑戰之一。
              </p>
              <p className="text-white/70 leading-relaxed">
                我學會了用更具體的數據與原型來溝通設計理念，而不是只用抽象的描述。這不僅幫助我們快速達成共識，也讓最終產出更貼近各方的期待。
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#151515] to-[#0A0A0A] p-8 md:p-10 rounded-2xl border border-white/5">
              <h3 className="text-2xl font-bold text-[#EAB308] mb-6 flex items-center gap-3">
                <Target size={28} />
                商業與體驗的平衡藝術
              </h3>
              <p className="text-white/70 leading-relaxed mb-4">
                身為設計師，我們常常希望創造最完美的使用者體驗，但現實是，商業目標同樣重要。如何在提升廣告 VTR 的同時，不讓使用者感到被冒犯或打擾，需要非常細緻的設計思考。
              </p>
              <p className="text-white/70 leading-relaxed">
                透過這個專案，我學會了將商業目標轉化為設計問題來思考：「如何讓使用者願意觀看廣告？」而不是「如何強迫使用者看廣告？」這個思維的轉變，讓我們找到了更好的解決方案。
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#EAB308]/10 via-[#151515] to-[#0A0A0A] p-10 rounded-2xl border border-[#EAB308]/30">
              <h3 className="text-2xl font-bold text-white mb-6">未來展望</h3>
              <p className="text-white/70 leading-relaxed mb-6">
                雖然這次改版已經取得不錯的成效，但我認為仍有持續優化的空間：
              </p>
              <ul className="space-y-3 text-white/70">
                <li className="flex items-start gap-3">
                  <span className="text-[#EAB308] mt-1 text-xl">→</span>
                  <span>導入個人化推薦演算法，在播放結束後推薦更符合使用者喜好的內容。</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#EAB308] mt-1 text-xl">→</span>
                  <span>優化手勢操作，例如雙擊快轉/倒退、滑動調整亮度與音量等。</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#EAB308] mt-1 text-xl">→</span>
                  <span>持續收集使用數據，迭代優化廣告呈現策略，找到最佳的平衡點。</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-24 px-6 bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-white">
            專案成果 Results
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#EAB308] mb-4">
                35%
              </div>
              <p className="text-white/60">廣告 VTR 提升</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#EAB308] mb-4">
                28%
              </div>
              <p className="text-white/60">播放頁停留時間增加</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#EAB308] mb-4">
                4.2
              </div>
              <p className="text-white/60">使用者滿意度評分</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#EAB308] mb-4">
                -15%
              </div>
              <p className="text-white/60">跳過廣告率降低</p>
            </div>
          </div>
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
          <p className="text-[#EAB308] mb-4 text-sm uppercase tracking-widest font-bold">
            Next Project
          </p>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 group-hover:text-white transition-colors">
            {nextProject.title}
          </h2>
          <div className="inline-flex items-center gap-3 border-b border-[#EAB308] pb-1 group-hover:border-white transition-colors">
            <span className="text-lg">View Case Study</span>
            <ArrowRight
              size={20}
              className="text-[#EAB308] group-hover:text-white transition-colors"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
