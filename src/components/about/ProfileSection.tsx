import { motion } from "framer-motion";
import { MapPin, Mail, GraduationCap, Monitor, Smartphone, Tablet, Tv, Star, Linkedin, Globe } from "lucide-react";
import imgProfile from "../../assets/61d0a6ca2e1d4c81ddf58561114c855d488a4aa7.png";

// Custom Behance Icon since it's not in Lucide
function BehanceIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 7h-5v2h5V7zm-11 6H8v-1h3v1zm0-2.5H8v-1h3v1zm-3 6v-1h3v1H8zm7-4.5c0-.8-.7-1.5-1.5-1.5h-4c-.8 0-1.5.7-1.5 1.5v5c0 .8.7 1.5 1.5 1.5h4c.8 0 1.5-.7 1.5-1.5v-5zm-1.5 3.5h-2.5v-2h2.5v2zm-8.5-7H2v9h7v-9H3.5zm-1.5 7v-5h4v5H2z" />
      {/* Simplified path for example, usually we'd use a proper SVG path or library */}
      <path d="M3.58 3.03v4.4h4.2c2.02 0 2.04-2.2 2.04-2.2s0-2.2-2.04-2.2H3.58zM8.08 10.46H3.58v4.76h4.5c.75 0 2.25-.46 2.25-2.12 0-2.25-1.52-2.64-2.25-2.64zM13.9 13.42c0-2.06.65-3.53 2.98-4.59-1.95-1.1-1.4-2.77-1.4-2.77h-8.47v12.27H17s2.8 0 2.8-2.77c0-2.05-1.5-2.14-1.5-2.14H13.9z" fillRule="evenodd" />
    </svg>
  );
}

export function ProfileSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-center gap-16">

        {/* Left: Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full md:w-1/3 flex justify-center md:justify-end"
        >
          <div className="relative w-[280px] h-[280px]">
            {/* Yellow Circle Background */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#ffcd4c] rounded-full opacity-80" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-[#ffcd4c] rounded-full" />

            {/* Image Mask */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <img src={imgProfile} alt="Tina Wang" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-2/3 space-y-8"
        >
          {/* Header */}
          <div>
            <h2 className="text-lg font-medium text-neutral-500 mb-1">Senior UIUX & Visual designer</h2>
            <h1 className="text-4xl font-bold text-neutral-900 mb-1">汪子菁 <span className="font-normal text-2xl ml-2">Tina Wang</span></h1>
          </div>

          {/* Bio */}
          <p className="text-neutral-600 leading-relaxed text-lg">
            擁有知名線上串流影音平台（手機、網頁、電視等）跨載具設計經驗，並具備從0到1產品規劃，包含使用者情境分析、跨部門需求溝通、文件規格撰寫、與研發部門協作及產品迭代優化分析。
          </p>

          {/* Info Grid */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-neutral-700">
              <MapPin size={20} />
              <span>Taipei City, Taiwan</span>
            </div>
            <div className="flex items-center gap-3 text-neutral-700">
              <Mail size={20} />
              <a href="mailto:kke258080@gmail.com" className="hover:text-[#ffcd4c] transition-colors border-b border-neutral-300 hover:border-[#ffcd4c]">kke258080@gmail.com</a>
            </div>
            <div className="flex items-center gap-3 text-neutral-700">
              <GraduationCap size={20} />
              <span>世新大學數位多媒體設計學系 遊戲組</span>
            </div>
          </div>

          {/* Badges & Icons */}
          <div className="pt-4 border-t border-neutral-100 space-y-6">
            {/* Collaboration Badge */}
            <div className="flex items-center gap-2">
              <Star className="text-[#ffcd4c] fill-[#ffcd4c]" size={24} />
              <span className="font-bold text-neutral-900 text-lg">100人以上企業跨部門合作</span>
            </div>

            {/* Device Experience */}
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Star className="text-[#ffcd4c] fill-[#ffcd4c]" size={20} />
                <span className="font-bold text-neutral-900">載具設計經驗：</span>
              </div>
              <div className="flex gap-6">
                <div className="flex flex-col items-center gap-1">
                  <Monitor size={24} />
                  <span className="text-[10px] font-bold uppercase">PC</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Smartphone size={24} />
                  <span className="text-[10px] font-bold uppercase">Mobile</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Tablet size={24} />
                  <span className="text-[10px] font-bold uppercase">Tablet</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Tv size={24} />
                  <span className="text-[10px] font-bold uppercase">TV</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 pt-4">
            <a href="https://www.behance.net/kke2580c02a" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#1769ff] rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity">
              <span className="font-bold text-xl">Bē</span>
            </a>
            <a href="https://www.linkedin.com/in/%E5%AD%90%E8%8F%81-%E6%B1%AA-95b52a209/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#0077b5] rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity">
              <Linkedin size={24} fill="white" />
            </a>
            <a href="https://tinawang-portfolio.surge.sh/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity group flex-col">
              <Globe size={20} />
              <span className="text-[8px] text-neutral-400">Old</span>
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
