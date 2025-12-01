import imgOfiii from "../assets/8a62e9ff2fe1da9a41926bcf268902ead07ad166.png";
import imgLiTvApp from "../assets/06bb6108643a5a0a4fcb03bae897681f7d1851e0.png";
import imgLiTvAppleTv from "../assets/f6ec8e0762b31401e3ac9b897c0dc55759bb6dab.png";
import imgLiTvMsite from "../assets/4c279b359fa42567b00519de1af94ada107feb0d.png";
import imgEding from "../assets/12531b9b31a0cfcac0e25ea86aa44e0411fa1c88.png";
import imgLiTvDS from "../assets/bd6e3ed1f8cd89f592864039953e1566819ee0dd.png";

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  tags: string[];
  year: string;
  role: string;
  description: string;
  coverImage: string;
  images: string[];
  challenge: string;
  solution: string;
  isWide?: boolean; // For layout
}

export const projects: Project[] = [
  {
    id: 'litv-app',
    title: 'LiTV APP 直式播放頁',
    subtitle: 'APP design project based on iOS/Android system.',
    category: 'Mobile App',
    tags: ['In operation', 'APP', 'UIUX design'],
    year: '2023',
    role: 'Senior UI Designer',
    description: '改良既有舊版APP播放頁，除了優化觀影體感，同時提升影音廣告曝光機會。',
    coverImage: imgLiTvApp,
    images: [imgLiTvApp],
    challenge: '平衡觀影體驗與商業變現需求，確保廣告不干擾用戶。',
    solution: '重新設計播放介面佈局，將廣告自然融入介面結構中。',
    isWide: true
  },
  {
    id: 'ofiii-ctv',
    title: 'ofiii CTV',
    subtitle: 'TV design project based on tvOS/Android TV system.',
    category: 'TV Design',
    tags: ['In operation', 'TV', 'UIUX design', '0to1Project'],
    year: '2024',
    role: 'Lead UI/UX Designer',
    description: '從0到1的全新品牌OTT平台，主導TV整體專案的UIUX設計，包含Design system及後續上線測試回饋。',
    coverImage: imgOfiii,
    images: [imgOfiii],
    challenge: '如何在TV大螢幕上呈現豐富的OTT內容，同時保持操作的流暢度與視覺的舒適性。',
    solution: '建立了一套完整的TV Design System，並針對遙控器操作進行了深度的優化。',
    isWide: true
  },
  {
    id: 'litv-appletv',
    title: 'LiTV Apple TV',
    subtitle: 'TV design project based on tvOS system.',
    category: 'TV Design',
    tags: ['In operation', 'TV', 'UI design'],
    year: '2023',
    role: 'UI Designer',
    description: 'LiTV Apple TV 版本的介面設計與優化。',
    coverImage: imgLiTvAppleTv,
    images: [imgLiTvAppleTv],
    challenge: '遵循 Apple tvOS 的嚴格設計規範，同時保有品牌特色。',
    solution: '深度研究 tvOS Human Interface Guidelines，打造原生般的流暢體驗。',
    isWide: false
  },
  {
    id: 'litv-msite',
    title: 'LiTV M-site',
    subtitle: 'Rebuild mobile site of LiTV streaming server.',
    category: 'Web Design',
    tags: ['In operation', 'UI design', 'Web', 'First work in LiTV'],
    year: '2022',
    role: 'UI Designer',
    description: 'LiTV 行動版網頁的重構與設計。',
    coverImage: imgLiTvMsite,
    images: [imgLiTvMsite],
    challenge: 'Mobile Web 的效能與操作體驗優化。',
    solution: '簡化介面層級，提升載入速度與觸控友善度。',
    isWide: false
  },
  {
    id: 'eding-clean',
    title: 'e訂潔清潔平台',
    subtitle: 'Website & RWD design project for a cleaning business.',
    category: 'Web Platform',
    tags: ['UIUX design', 'Web', 'Visual design'],
    year: '2022',
    role: 'Visual Designer',
    description: '為清潔服務商打造的響應式官方網站與預約平台。',
    coverImage: imgEding,
    images: [imgEding],
    challenge: '建立信任感與專業形象，簡化預約流程。',
    solution: '使用明亮乾淨的視覺語彙，設計直覺的步驟式預約表單。',
    isWide: false
  },
  {
    id: 'litv-ds',
    title: 'LiTV Design system',
    subtitle: 'LiTV UI components of all devices.',
    category: 'Design System',
    tags: ['Design system', 'Multiple devices'],
    year: '2023',
    role: 'Product Designer',
    description: 'LiTV 全平台的設計系統建置。',
    coverImage: imgLiTvDS,
    images: [imgLiTvDS],
    challenge: '統一跨平台（iOS, Android, Web, TV）的視覺語言。',
    solution: '建立原子化設計系統，定義統一的色彩、字型與元件庫。',
    isWide: false
  }
];
