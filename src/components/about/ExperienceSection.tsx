import { motion } from "framer-motion";
import imgLiTvTeam from "../../assets/0472eeab30e68654e81cfcff4f6ad589e2034ccf.png";

interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  desc: string;
  current?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    year: "2019/4~Present",
    role: "Senior UIUX designer",
    company: "替您錄科技股份有限公司 (TGC Taiwan, Inc.)",
    desc: "跨載具設計、 UX定義、使用者情境分析、Design system製作&管理、Spec 文件撰寫",
    current: true,
  },
  {
    year: "2017/5~2019/1",
    role: "UI設計師",
    company: "一訂科技股份有限公司",
    desc: "UI layout、Wireframe及流程規劃、CIS設計及產品VI設計、banner製作、票券設計",
  },
  {
    year: "2016/4~2017/3",
    role: "視覺設計師",
    company: "誠新資訊科技股份有限公司",
    desc: "UI設計、電商網站前端修改、公司CIS、eDM設計、美妝型錄",
  },
  {
    year: "2014/7~2016/2",
    role: "UI/UX designer",
    company: "巍新軟體有限公司",
    desc: "web設計、公司CIS、Wireframe、APP設計",
  },
];

export function ExperienceSection() {
  return (
    <section className="py-20 px-6 bg-neutral-50">
      <div className="container mx-auto max-w-5xl">
        
        {/* Header with Number */}
        <div className="flex items-end justify-start gap-4 border-b border-neutral-200 pb-4">
             <span className="text-6xl font-serif italic text-neutral-200 leading-none">02</span>
             <h1 className="text-3xl font-bold text-neutral-300 leading-none mb-1">工作經歷</h1>
          </div>

        <div className="flex flex-col lg:flex-row gap-16 px-[0px] py-[80px]">
          
          {/* Left: Timeline */}
          <div className="lg:w-1/2 relative pl-8 border-l border-neutral-300 space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className={`absolute -left-[41px] top-2 w-5 h-5 rounded-full border-2 ${exp.current ? 'bg-[#ffcd4c] border-[#ffcd4c]' : 'bg-white border-neutral-300'}`} />
                
                {/* Content */}
                <div className="flex flex-col gap-1">
                   <span className="text-sm font-medium text-neutral-400 mb-1 block">{exp.year}</span>
                   <h3 className="text-xl font-bold text-neutral-800">{exp.role}</h3>
                   <h4 className="text-base text-neutral-600 mb-2">{exp.company}</h4>
                   <p className="text-sm text-neutral-500 leading-relaxed">
                     {exp.desc}
                   </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Feature Card */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="lg:w-1/2"
          >
            <div className="bg-white rounded-xl shadow-xl overflow-hidden sticky top-24">
              <div className="h-64 overflow-hidden">
                <img src={imgLiTvTeam} alt="LiTV Team" className="w-full h-full object-cover" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-neutral-900 mb-6">LiTV 立視線上影視</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-neutral-600">
                    <span className="block w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2 shrink-0" />
                    <span className="leading-relaxed">6 年以上 UIUX 經驗，負責多載具專案：PC、Mobile、Pad、TV、車內裝置等。</span>
                  </li>
                  <li className="flex items-start gap-3 text-neutral-600">
                    <span className="block w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2 shrink-0" />
                    <span className="leading-relaxed">熟悉 UIUX SPEC 文件撰寫。</span>
                  </li>
                  <li className="flex items-start gap-3 text-neutral-600">
                    <span className="block w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2 shrink-0" />
                    <span className="leading-relaxed">Design system (components、icons、colors) 建立及管理。</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
