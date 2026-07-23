import { useState } from 'react';
import { NextProjectCard } from './NextProjectCard';
import { CaseStudyHero } from './CaseStudyHero';
import { GoToTop } from '../ui/GoToTop';
import { useReveal } from '../../hooks/useReveal';
import { motion } from 'framer-motion';
import { Project } from '../../data/projects';
import '../../styles/cs-base.css';
import '../../styles/litv-case-study.css';

// ── Available images ────────────────────────────────────────────────────────
import imgHero from '../../assets/litv-app/LiTV-APP-Hero.png';
import imgMsite from '../../assets/litv-app/Msite-image.png';
import imgOldApp1 from '../../assets/litv-app/old-app-1.png';
import imgOldApp2 from '../../assets/litv-app/old-app-2.png';
import imgOldApp3 from '../../assets/litv-app/old-app-3.png';
import imgOldApp4 from '../../assets/litv-app/old-app-4.png';
import imgLogoYT from '../../assets/litv-app/logo-youtube.png';
import imgLogoIQ from '../../assets/litv-app/logo-iqiyi.png';
import imgLogoMV from '../../assets/litv-app/logo-myvideo.png';
import imgWireframe from '../../assets/litv-app/app-wireframe.png';
import imgOldIPad1 from '../../assets/litv-app/old-iPad-1.png';
import imgTabletSpec from '../../assets/litv-app/tablet-detail-page-ui-spec.png';
import imgIPadSpec from '../../assets/litv-app/iPad-detail-page-ui-spec.png';
import imgCompareVODOld from '../../assets/litv-app/compare-vod-old.png';
import imgCompareVODNew from '../../assets/litv-app/compare-vod-new.png';
import imgCompareChOld from '../../assets/litv-app/compare-ch-old.gif';
import imgCompareChNew from '../../assets/litv-app/compare-ch-new.png';
import imgInteractionWireframe from '../../assets/litv-app/interaction-wireframe.png';
import imgChannelSpecial from '../../assets/litv-app/channel-special.png';
import imgChannelSpecialFlow from '../../assets/litv-app/channel-special-flow.png';
import imgInteractionGif from '../../assets/litv-app/interaction.gif';
import imgPhoneMask from '../../assets/litv-app/phone-mask.png';
import imgPlayerIdentifyFlow from '../../assets/litv-app/player-identify-flow.png';
import imgOsdOld from '../../assets/litv-app/old-OSD.png';
import imgOsdNew from '../../assets/litv-app/new-OSD.png';
import imgBizPlayer from '../../assets/litv-app/business-img-player.png';
import imgLogoLitv from '../../assets/litv-app/logo-litv.png';
import imgUser1 from '../../assets/litv-app/user-1.png';
import imgUser2 from '../../assets/litv-app/user-2.png';
import imgUser3 from '../../assets/litv-app/user-3.png';
import imgUser4 from '../../assets/litv-app/user-4.png';
import imgInterview from '../../assets/litv-app/interview-sheet.png';
import imgInterviewImg from '../../assets/litv-app/interview.png';
import imgCoreIssue1 from '../../assets/litv-app/core-issue-1.gif';
import imgCoreIssue2 from '../../assets/litv-app/core-issue-2.png';
import imgCoreIssue3 from '../../assets/litv-app/core-issue-3.gif';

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

  // ── Tab state (VOD / CH) ─────────────────────────────────────────────────
  const [activeTab, setActiveTab] = useState<'vod' | 'ch'>('vod');

  const pageRef = useReveal<HTMLDivElement>();

  return (
    <motion.div
      ref={pageRef}
      className="litv-cs-page cs-page cs-theme-light"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >

      {/* ── Back to work ── */}
      <div className="cs-topbar">
        <a onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to work
        </a>
      </div>

      <CaseStudyHero
        eyebrow="APP UIUX design"
        title="LiTV APP 直式播放頁"
        meta={[
          { label: 'Role', value: 'UI/UX Designer' },
          { label: 'Device', value: 'iOS / Android' },
          { label: 'Period', value: '2021 – 2022' },
        ]}
      >
        <div className="reveal">
          <div className="cs-hero-banner">
            <img src={imgHero} alt="LiTV APP Hero" />
          </div>
        </div>
      </CaseStudyHero>

      {/* ════════════════════════════════════════════════
          01 專案目的
          ════════════════════════════════════════════════ */}
      <section className="section page">
        <div className="two-col-head">
          <h2 className="cs-h2 reveal">專案目的</h2>
          <p className="cs-body reveal reveal-d1">
            針對現今用戶使用型態轉變（例如通勤中）：邊觀看影片＋瀏覽其他相關內容，
            我們期望將<strong>播放器（Player）拉出一個層級，直接將影片內容規劃在同一頁</strong>，
            改變以往只能開啟全螢幕模式（Full screen）觀賞，使用上更為彈性。
          </p>
        </div>

        <div className="bignum-row">
          {([
            { n: '01', t: '新增直式小 player（同步競品已有功能）' },
            { n: '02', t: '提升宣傳影視及廣告曝光，增加收益' },
          ] as const).map((c, i) => (
            <div key={c.n} className={`bignum reveal${i > 0 ? ' reveal-d1' : ''}`}>
              <div className="n">{c.n}</div>
              <div className="t">{c.t}</div>
            </div>
          ))}
        </div>

        <h3 className="cs-h3 reveal" style={{ marginTop: 56 }}>其他仍可優化之處</h3>
        <p className="cs-body reveal">
          原 APP 於 2015 年 2 月上架至今已超過百萬下載數，但時代演進，我們的 UI / UX 已不符合市場需求，團隊也希望此次優化可一併考量提升。
        </p>

        {/* 三張舊版截圖 */}
        <div className="reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginTop: 24 }}>
          {[
            { src: imgOldApp1, alt: '舊版截圖 1' },
            { src: imgOldApp2, alt: '舊版截圖 2' },
            { src: imgOldApp3, alt: '舊版截圖 3' },
          ].map(img => (
            <img key={img.alt} src={img.src} alt={img.alt} style={{ width: '100%', height: 'auto', display: 'block' }} />
          ))}
        </div>
        <p className="cs-caption reveal">
          舊版 LiTV APP 介面設計過時，且文字過多，導致 CTA 按鈕不明顯。
        </p>
      </section>


      {/* ════════════════════════════════════════════════
          02 競品分析
          ════════════════════════════════════════════════ */}
      <section className="section page">
        <div className="two-col-head">
          <h2 className="cs-h2 reveal">競品分析</h2>
          <p className="cs-body reveal reveal-d1">
            我挑選三種不同地區的競品進行分析，他們都
            <strong>擁有直式小播放器的功能，且在台灣有一定數量的用戶群</strong>。
          </p>
        </div>

        <div className="compare-scroll">
          <div className="compare reveal">
            {/* Header row */}
            <div className="compare-head">
              <div className="logo-cell" />
              {([
                { cls: 'youtube', logo: imgLogoYT, name: 'YouTube', region: '（全球）' },
                { cls: 'iqiyi', logo: imgLogoIQ, name: '愛奇藝 iQIYI', region: '（中國）' },
                { cls: 'myvideo', logo: imgLogoMV, name: 'myVideo', region: '（台灣）' },
              ] as const).map(b => (
                <div key={b.name} className={`brand ${b.cls}`}>
                  <div className="logo">
                    <img src={b.logo} alt={b.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                  <div className="name">{b.name}</div>
                  <div className="region">{b.region}</div>
                </div>
              ))}
            </div>

            {/* 特色 row */}
            <div className="compare-row">
              <div className="rowlabel">特色</div>
              {([
                ['全球最大影片分享平台', '介面主推影片，簡單上手', 'Player 功能直覺'],
                ['外觀新穎，第一屏可視性高', 'Dark mode 觀看更沉浸', '功能豐富、完善'],
                ['介面依序排列好瀏覽', '有影片熱門標籤'],
              ] as const).map((items, i) => (
                <div key={i} className="compare-cell cs-small">
                  <ul className="cs-list">{items.map((t: string) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>

            {/* 痛點 row */}
            <div className="compare-row">
              <div className="rowlabel">痛點</div>
              {([
                ['功能較單一', '廣告版位多', 'Seekbar 使用不易'],
                ['播放正片前廣告多', '按鍵小，容易誤觸', '下載、收藏等常用功能較隱性'],
                ['可點擊物件未做成按鈕，不易察覺且不好點擊', '集數欄位過大'],
              ] as const).map((items, i) => (
                <div key={i} className="compare-cell cs-small">
                  <ul className="cs-list">{items.map((t: string) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>

            {/* 客群 row */}
            <div className="compare-row">
              <div className="rowlabel">客群</div>
              {([
                ['客群分佈較廣', '用戶黏著度高'],
                ['年輕族群', '特定需求用戶居多（陸劇）'],
                ['家庭族群', '電影強片租借用戶'],
              ] as const).map((items, i) => (
                <div key={i} className="compare-cell cs-small">
                  <ul className="cs-list">{items.map((t: string) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════
          03 遇到的挑戰
          ════════════════════════════════════════════════ */}
      <section className="section page">
        <h2 className="cs-h2 reveal">困難與挑戰</h2>

        {/* Challenge 01 */}
        <div className="challenge-layout" style={{ marginTop: 40 }}>
          <div className="reveal">
            <div className="challenge-card">
              <span className="num">01</span>
              <span className="title">使用裝置情境不同</span>
              <p className="cs-body">
                為了節省開發時間，PO 希望直接套用目前 Mobile web 的 UI 架構在 APP 上，
                但在設計時，我發現<strong>網頁一頁式瀏覽並不適合APP操作習慣</strong>。
              </p>
            </div>
          </div>
          <div className="challenge-phone reveal reveal-d1">
            <img src={imgMsite} alt="Mobile web 截圖" style={{ width: '80%', maxWidth: 360, height: 'auto', display: 'block', borderRadius: 12, margin: '0 auto' }} />
            <p className="cs-caption">Mobile web 習慣一頁式上下滑動瀏覽，但套用在 APP 上並不適合。</p>
          </div>
        </div>

        <div className="solution-lead reveal"><span className="bulb">💡</span>解決</div>
        <p className="cs-body reveal" style={{ marginBottom: 24 }}>
          與團隊討論後，認為<span className="em-yellow">沿用舊有 Tab bar 的設計較適合 APP 操作</span>，
          也可節省開發時間，降低用戶學習曲線。我快速繪製 Wireframe 與 PO 說明、分析利弊後獲得同意並且解決問題。
        </p>

        {/* Wireframe strip */}
        <div className="flow-strip reveal">
          {/* 左：手機截圖 */}
          <div className="flow-phone-col">
            <div className="note" style={{ fontWeight: 600, color: '#333', marginBottom: 8 }}>既有 Tab bar</div>
            <img src={imgOldApp4} alt="舊有 Tab bar" style={{ width: 180, height: 'auto', display: 'block', borderRadius: 8 }} />
          </div>

          {/* 中：引導箭頭（desktop → / mobile ↓） */}
          <div className="flow-arrow">
            <span className="flow-arrow-icon flow-arrow-desktop">→</span>
            <span className="flow-arrow-icon flow-arrow-mobile">↓</span>
            <div style={{ fontSize: 13, color: '#555', textAlign: 'center', lineHeight: 1.6 }}>
              套用至 Wireframe<br />與團隊討論
            </div>
          </div>

          {/* 右：Wireframe 圖 */}
          <img
            src={imgWireframe}
            alt="Wireframe 頁面規劃"
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 8 }}
          />
        </div>

        {/* Challenge 02 */}
        <div className="challenge-layout" style={{ marginTop: 80 }}>
          <div className="reveal">
            <div className="challenge-card">
              <span className="num">02</span>
              <span className="title">平板的配置與呈現</span>
              <p className="cs-body">
                舊版 APP 並沒有特別規劃平板 UI，僅簡單套用手機大小的縮放，
                需考量到 Player 16:9 比例＋內容位置，需重新規劃 Portrait、Landscape 兩種方向規格。
              </p>
            </div>
          </div>
          <div className="challenge-phone reveal reveal-d1">
            <img src={imgOldIPad1} alt="舊版平板截圖" style={{ width: 'min(100%, 320px)', height: 'auto', display: 'block', borderRadius: 12 }} />
            <p className="cs-caption">粗糙的套用手機切版，並未充分利用平板大螢幕的特性。</p>
          </div>
        </div>

        <div className="solution-lead reveal"><span className="bulb">💡</span>解決</div>
        <p className="cs-body reveal" style={{ marginBottom: 24 }}>
          <span className="em-yellow">提出 LiTV 用戶最常使用平板尺寸作為依據</span>，重新定義平板比例，並跟 RD 討論模組彈性度。
        </p>

        <div className="tablet-grid">
          <div className="reveal">
            <img src={imgTabletSpec} alt="Tablet detail page UI spec" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 8 }} />
            <p className="cs-caption">Android Tablet 16:10 (1280×800)</p>
          </div>
          <div className="reveal reveal-d1">
            <img src={imgIPadSpec} alt="iPad detail page UI spec" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 8 }} />
            <p className="cs-caption">iPad 4:3 (1024×768)</p>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════
          04 設計原則＆定義
          ════════════════════════════════════════════════ */}
      <section className="section page">
        <h2 className="cs-h2 reveal" style={{ textAlign: 'center' }}>設計原則 &amp; 定義</h2>

        {/* 01 重新定義資訊架構 */}
        <div style={{ marginTop: 40 }}>
          <div className="reveal">
            <span className="num-xl">01</span>{' '}
            <span className="cs-h3" style={{ display: 'inline' }}>重新定義資訊架構</span>
          </div>
          <p className="cs-body reveal" style={{ margin: '20px 0 16px' }}>
            以用戶行為需求優化的<strong>「觀看 (Player)」</strong>與<strong>「內容 (Tab bar)」</strong>作為重點，
            重新評估頁面位置與層級分配。
          </p>

          {/* Tab bar */}
          <div className="tabs-bar reveal" role="tablist">
            {(['vod', 'ch'] as const).map((t, i) => (
              <button
                key={t}
                className={activeTab === t ? 'is-active' : ''}
                onClick={() => setActiveTab(t)}
              >
                {t === 'vod' ? 'VOD 隨選影片' : 'CH 電視頻道'}
              </button>
            ))}
          </div>

          {/* VOD panel */}
          <div className={`tab-panel${activeTab === 'vod' ? ' is-active' : ''}`}>
            <div className="compare-old-new">
              <div className="compare-old">
                <div className="label">舊版</div>
                <img src={imgCompareVODOld} alt="舊版 VOD" style={{ width: '100%', height: 'auto', display: 'block' }} />
                <div className="note">過大的海報版位，不僅擠壓下方空間，此處更是視覺重點區，需呈現更重要的資訊。</div>
              </div>
              <div className="arrow-big">→</div>
              <div className="compare-new">
                <div className="label">新版</div>
                <img src={imgCompareVODNew} alt="新版 VOD" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 8 }} />
              </div>
              <div className="callouts">
                <div className="callout">
                  <div className="ct">1. 視覺重點化</div>
                  Player 使用頻率高達 82％，最優先級置頂，我將 16:9 影片比例調整，能更有效的空間利用。
                </div>
                <div className="callout">
                  <div className="ct">2. 文字資訊化</div>
                  片名、播放集數、公告等重要資訊拉出，不歸類至 Tab bar 中，用戶進入頁面即可清楚看見。
                </div>
                <div className="callout">
                  <div className="ct">3. Tab bar 內容化</div>
                  依照原 Server 資料規劃，同時也優化 Gird 及 UI 元件等。
                </div>
              </div>
            </div>
          </div>

          {/* CH panel */}
          <div className={`tab-panel${activeTab === 'ch' ? ' is-active' : ''}`}>
            <div className="compare-old-new">
              <div className="compare-old">
                <div className="label">舊版行為</div>
                <img src={imgCompareChOld} alt="舊版 CH 行為" style={{ width: '80%', height: 'auto', display: 'block' }} />
                <div className="note">舊版流程：在列表中點選頻道，直接打橫full screen player，方向突然切換不但令用戶錯愕且難以習慣。</div>
              </div>
              <div className="arrow-big">→</div>
              <div className="compare-new">
                <div className="label">新版</div>
                <img src={imgCompareChNew} alt="新版 CH" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
              <div className="callouts">
                <div className="callout">
                  <div className="ct">1. 視覺重點化</div>
                  對齊 VOD 版型，新增上下選台快速鍵。
                </div>
                <div className="callout">
                  <div className="ct">2. 文字資訊化</div>
                  快速取得頻道台數、名稱及播放中節目資訊。
                </div>
                <div className="callout">
                  <div className="ct">3. Tab bar 內容化</div>
                  預設在頻道列表，方便瀏覽多筆頻道資訊，更新右側 EPG icon 樣式。
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 滾動交互行為 ── */}
        <div style={{ marginTop: 80 }}>
          <span className="tag-black reveal">滾動交互行為</span>
          <div className="scrollflow-layout" style={{ marginTop: 24 }}>
            <div className="scrollflow-head">
              <p className="cs-body reveal">
                為了產品使用更順暢，我定義大方向的 UX 交互行為規範，列舉以下幾點：
              </p>
              <div className="scrollflow-card reveal">
                <ul className="cs-list cs-body">
                  <li>Player fixed 且不可被阻擋</li>
                  <li>文字資訊區滑動消失後，Tab bar fixed</li>
                  <li>避免內容過長難以返回頂部，向上滑動時先拉出文字資訊區，再捲動 Tab 內容</li>
                </ul>
              </div>
            </div>
            <div className="reveal reveal-d1">
              <div className="phone-overlay-wrap">
                <img src={imgInteractionGif} alt="互動情境示意" className="phone-overlay-content" />
                <img src={imgPhoneMask} alt="" className="phone-overlay-mask" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Wireframe stages */}
          <div className="reveal">
            <img src={imgInteractionWireframe} alt="互動行為 Wireframe" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
          <p className="cs-caption reveal">
            Wireframe 先定義UX行為，與 Client 端討論可行性。
          </p>
        </div>

        {/* ── 特殊路徑規劃 ── */}
        <div style={{ marginTop: 80 }}>
          {/* 上排：標題 + channel-special.png */}
          <div className="path-layout">
            <div className="reveal">
              <span className="tag-black">特殊路徑規劃</span>
              <p className="cs-body" style={{ marginTop: 20 }}>
                LiTV 的電視頻道特性，是仿傳統第四台<strong>「即開即看」</strong>的使用場景，
                因此面對這種特殊的層級路徑，也產生<span className="u-line">UX 不一致性</span>的問題，
                我利用 flow 規範路徑，以事先消除用戶迷失方向的風險。
              </p>
            </div>
            <div className="reveal reveal-d1">
              <img src={imgChannelSpecial} alt="頻道特殊路徑示意" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
          {/* 下排：channel-special-flow.png 全寬 */}
          <div className="reveal" style={{ marginTop: 40 }}>
            <img src={imgChannelSpecialFlow} alt="頻道特殊路徑流程" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>

        {/* ── 02 Player 邏輯 & 設計 ── */}
        <div style={{ marginTop: 80 }}>
          <div className="reveal">
            <span className="num-xl">02</span>{' '}
            <span className="cs-h3" style={{ display: 'inline' }}>Player 邏輯 &amp; 設計</span>
          </div>
          <p className="cs-body reveal" style={{ margin: '16px 0 8px' }}>
            Player 觀看權限因受限於用戶身份，我製作泳道圖與團隊討論播放機制、字卡出現以及廣告曝光時機的規範。
          </p>
          <div className="reveal" style={{ marginTop: 18 }}>
            <p className="cs-caption" style={{ textAlign: 'left', marginBottom: 8, marginTop: 0 }}>
              <strong>以VOD為例</strong>　<span className="muted">*排除多裝置重複登入使用與踢出</span>
            </p>
            <img src={imgPlayerIdentifyFlow} alt="Player 身份識別流程" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>

        {/* ── OSD ── */}
        <div style={{ marginTop: 80 }}>
          <span className="tag-black reveal">OSD UI 優化</span>
          <p className="cs-body reveal" style={{ margin: '22px 0 20px' }}>
            競品研究的同時，發現各家 Player UI 皆採用漸層 mask 效果，大幅減少整體畫面的壓迫感，我建議團隊在這次專案中一併優化 OSD 介面，提供更佳的觀影環境給用戶。
          </p>
          <div className="osd-grid reveal">
            <div className="osd-item">
              <div className="label">舊版</div>
              <img src={imgOsdOld} alt="舊版 OSD" style={{ width: '100%', height: 'auto', display: 'block' }} />
              <p className="cs-caption">舊版設計是上下切分的黑底，讓人觀影時感到壓破。</p>
            </div>
            <div className="osd-item">
              <div className="label">新版</div>
              <img src={imgOsdNew} alt="新版 OSD" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          05 商業議題
          ════════════════════════════════════════════════ */}
      <section className="section page">
        <h2 className="cs-h2 reveal">商業議題</h2>
        <span className="tag-black reveal" style={{ marginTop: 18, display: 'inline-block' }}>廣告 VTR → UX 優化</span>

        <p className="cs-body reveal" style={{ margin: '20px 0 28px' }}>
          專案進行中我們面到一個議題，<span className="em-red">廣告部認為 Player 自動播放，會影響 pre-roll 廣告 VTR（完整觀看次數）</span>，擔心用戶僅先瀏覽內容，未必對此片感興趣而跳出頁面，詢問是否能改善此 UX ？
        </p>
        <div className="biz-grid">
          <div className="reveal">
            <img src={imgBizPlayer} alt="商業模式 Player 示意" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>

          <div className="biz-flow reveal reveal-d1">
            <p className="cs-body" style={{ margin: '0 0 8px' }}>
              我觀察競品針對廣告的模式：大多數是進入播放頁後自動播放廣告，主要目的是為增加曝光度；我們<strong>與廣告部門同事討論評估後，放棄曝光度，轉而提升VTR，以確保廣告業主的投放品質。</strong>
            </p>
            <div className="row">
              <div className="brands">
                <img src={imgLogoYT} alt="YouTube" style={{ height: 80, width: 'auto', display: 'block' }} />
                <img src={imgLogoIQ} alt="iQIYI" style={{ height: 80, width: 'auto', display: 'block' }} />
              </div>
              <div className="arrow" />
              <div className="out">
                <span className="arrowlabel">自動播放影片 →</span>
                <strong>廣告曝光 IMP</strong>
              </div>
            </div>
            <div className="row">
              <div className="brands"><img src={imgLogoLitv} alt="LiTV" style={{ height: 80, width: 'auto', display: 'block' }} /></div>
              <div className="arrow" />
              <div className="out">
                <span className="arrowlabel">用戶「主動點擊」播放影片 →</span>
                <strong>提升 廣告觀看率VTR</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          06 用戶訪談
          ════════════════════════════════════════════════ */}
      <section className="section page">
        <div className="int-head">
          <h2 className="cs-h2 reveal">用戶訪談</h2>
          <p className="cs-body reveal reveal-d1">
            新版上架後，我在公司內進行用戶反饋的訪談會議，同時也針對需優化項目對用戶做測試、提問，避免挑選已熟悉產品同事們，我們篩選各部門較無接觸產品相關或新進同仁進行訪問。
          </p>
        </div>
        <img src={imgInterview} alt="訪談紀錄表" className="reveal" style={{ width: '100%', height: 'auto', display: 'block' }} />
        <p className="cs-caption reveal">↑ 當時訪談的其中一頁紀錄 (保密模糊處理)</p>

        <div className="dot-yellow reveal" style={{ marginTop: 56 }}>訪談者背景</div>
        <div className="int-bg">
          <div className="int-bg-card reveal">
            <div><span className="ic">👥</span><strong>6 位</strong>（男:女 = 1:5）</div>
            <ul className="cs-list">
              <li>平均 25 – 43 歲</li>
              <li> <span className="em-red">3 位是新進同事，對原產品還不太熟悉</span></li>
              <li>皆有 <span className="em-red">使用其他影音 APP 的經驗</span></li>
            </ul>
          </div>
          <div className="reveal reveal-d1">
            <img src={imgInterviewImg} alt="訪談情境" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>

        <div className="dot-yellow reveal" style={{ marginTop: 64 }}>測試目的</div>
        <div className="purpose-row" style={{ marginTop: 20 }}>
          <div className="purpose-item reveal">
            <div className="purpose-card">
              <div className="num">01</div>
              <div className="pt">印象 &amp; 互動觀察</div>
            </div>
            <div className="purpose-arrow" />
            <ul className="purpose-list cs-list">
              <li><strong>最優先需求（下意識操作）</strong></li>
              <li>觀察裝置使用的習慣 (慣用手、實體按鍵操作)</li>
              <li>無提示下，操作是否符合預期</li>
            </ul>
          </div>
          <div className="purpose-item reveal reveal-d1">
            <div className="purpose-card">
              <div className="num">02</div>
              <div className="pt">痛點察覺</div>
            </div>
            <div className="purpose-arrow" />
            <ul className="purpose-list cs-list">
              <li>透過任務獲得用戶直覺操作的數據</li>
              <li>是否有其他隱性痛點</li>
            </ul>
          </div>
        </div>

        {/* 核心問題 */}
        <div className="core-block">
          <span className="tag-black reveal">核心問題</span>

          {/* 01 — core-issue-1 */}
          <div className="core-row" style={{ marginTop: 28 }}>
            <div className="core-text reveal">
              <span className="num">01</span>
              <span className="title">點擊範圍不明確</span>
              <p className="cs-body">
                節目列表有 2 種功能「簡介」、「播放」觸發範圍，雖然使用icon作為播放鍵，但我們仍<strong>擔憂用戶會慣性以為點選整個欄位可播放</strong>，因此需訪談數據才能證實修改的必要性。
              </p>
              <div className="arrow-down">↓</div>
              <div className="obs-box">
                <div className="lab">透過任務觀察：</div>
                <p className="cs-small t">執行簡單的任務，例：「請播放 14:00 的節目」，觀察用戶操作並詢問結果是否為受訪者預期？</p>
              </div>
            </div>
            <div className="reveal reveal-d1">
              <div className="phone-overlay-wrap">
                <img src={imgCoreIssue1} alt="核心問題 1" className="phone-overlay-content" />
                <img src={imgPhoneMask} alt="" className="phone-overlay-mask" aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="tip-card reveal">
            <div className="tt"><span className="st">★</span>建議改善</div>
            <ol className="cs-list cs-small">
              <li>6 成的訪談者對節目簡介不是很在意，認為刪掉也可以，將功能重點放在「播放」為主。</li>
              <li>建議加上左、右側欄位的分割線，讓用戶認知：兩者點擊會出現有不同結果。</li>
            </ol>
          </div>

          {/* 02 */}
          <div className="core-row is-reversed" style={{ marginTop: 56 }}>
            <div className="reveal">
              <img src={imgCoreIssue2} alt="頻道選台器" style={{ width: 'min(100%, 260px)', borderRadius: 8, justifySelf: 'center', display: 'block' }} />
            </div>
            <div className="core-text reveal reveal-d1">
              <span className="num" style={{ color: '#d9d9d9' }}>02</span>
              <span className="title">頻道選台器</span>
              <p className="cs-body">
                為了優化選台器介面，將 OK 鍵移除，並把用於秒數預設為輸入不足需要時間到才觸發，
                訪談中，我觀察到受訪者輸入完數字時，會下意識地尋找 OK 鍵，手指會停頓遲疑。
              </p>
              <div className="speech">
                <div className="who">
                  <span className="label">用戶直覺想法</span>
                  <img src={imgUser1} alt="user 1" /></div>
                <div className="bubble cs-small">輸入好數字後，就可以快速轉到那台了吧？</div>
              </div>
              <div className="speech">
                <div className="who">
                  <span className="label">實際行為反饋</span>
                  <img src={imgUser2} alt="user 2" /></div>
                <div className="bubble cs-small">恩...原來沒有 OK 鍵喔，還是再等等吧...</div>
              </div>
            </div>
          </div>
          <div className="tip-card is-centered reveal">
            <div className="tt"><span className="st">★</span>建議改善</div>
            <p>初衷原是精簡介面操作，模仿傳統電視自動轉台的形式，但現在多家 Smart TV 遙控器也有 OK 鍵，因此認為加入此鍵是 Nice to have 的選擇，列入 Phase 2 調整。</p>
          </div>

          {/* 03 */}
          <div className="core-row" style={{ marginTop: 56 }}>
            <div className="core-text reveal">
              <span className="num" style={{ color: '#d9d9d9' }}>03</span>
              <span className="title">影片快/倒轉按鈕</span>
              <p className="cs-body">
                在快/倒轉時，小尺寸的 seek bar 非常不好拖拉，我發現受訪者需將手機轉向，利用全螢幕模式調整進度，他們並未發現手勢也可操作快/倒轉。
              </p>
              <div className="speech">
                <div className="who">
                  <span className="label">實際行為反饋</span>
                  <img src={imgUser3} alt="user 3" />
                </div>
                <div>
                  <div className="bubble cs-small">這進度條有點難拖拉，我只是想倒回去看剛剛沒看到的那句台詞而已...</div>
                </div>
              </div>
              <div className="speech">
                <div className="who">
                  <span className="label">實際行為反饋</span>
                  <img src={imgUser4} alt="user 4" />
                </div>
                <div className="bubble cs-small">喔？原來連點兩下可以快/倒轉 10 秒喔？也太隱性了吧！</div>
              </div>
            </div>
            <div className="reveal reveal-d1">
              <div className="phone-overlay-wrap">
                <img src={imgCoreIssue3} alt="核心問題 3" className="phone-overlay-content" />
                <img src={imgPhoneMask} alt="" className="phone-overlay-mask" aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="tip-card reveal">
            <div className="tt"><span className="st">★</span>建議改善</div>
            <ol className="cs-list cs-small">
              <li>重新規劃 OSD 排版，調整進度條佔比，以及檢視是否在 Player 中央加上快/倒轉按鈕。</li>
              <li>提供新手教學 onboard 引導用戶使用手勢操作 Player 。</li>
            </ol>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          07 學習與反思
          ════════════════════════════════════════════════ */}
      <section className="section page">
        <h2 className="cs-h2 reveal">學習與反思</h2>
        <div className="reflect-grid" style={{ marginTop: 32 }}>
          <div className="reflect-card reveal">
            <div className="head"><span className="tag-black">商業考量與用戶之間的平衡</span></div>
            <p className="cs-body">
              專案主要核心目的是影音廣告的曝光與收益，廣告播放成效與 UX 友善體驗有相互牴觸時，需改變以往「使用者為中心」的概念，在兩者之間取得平衡，也是這次很難得的學習經驗。
            </p>
          </div>
          <div className="reflect-card reveal reveal-d1">
            <div className="head"><span className="tag-black">用戶其他反饋</span></div>
            <p className="cs-body">
              在訪問途中，會有很多驚喜地發現，受訪者對於其他競品有不同的使用觀點會主動分享給我們，也讓我覺得很有趣，會更深度思考「為什麼競品會採用這樣的模式？」、「原來字面上的功能，對於不同使用者的定義是有差異性」，反覆細品各家功能的隱藏含義。
            </p>
          </div>
        </div>
      </section>

      <NextProjectCard nextProject={nextProject} onProjectClick={onProjectClick} />
      <GoToTop />

    </motion.div>
  );
}
