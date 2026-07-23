import { NextProjectCard } from "./NextProjectCard";
import { CaseStudyHero } from "./CaseStudyHero";
import { GoToTop } from "../ui/GoToTop";
import { useReveal } from "../../hooks/useReveal";
import { motion } from "framer-motion";
import { Project } from "../../data/projects";
import "../../styles/cs-base.css";
import "../../styles/ofiii-ctv-case-study.css";

// ── Images ────────────────────────────────────────────────────────────────────
import imgMockups from "../../assets/ofiii-ctv/ofiii-ctv-Hero.png";
import imgBg from "../../assets/ofiii-ctv/project-purpose-TV.png";
import imgStructure from "../../assets/ofiii-ctv/ofiii-07-structure-1.png";
import imgSitemap from "../../assets/ofiii-ctv/ofiii-08-structure-2.png";
import imgUISpec from "../../assets/ofiii-ctv/ofiii-09-uispec.png";
import imgUI1 from "../../assets/ofiii-ctv/ofiii-10-ui-1.png";
import imgVODSpec from "../../assets/ofiii-ctv/spec-VODdetailpage-annotated.png";
import imgPlayerVODSpec from "../../assets/ofiii-ctv/spec-playerVOD-annotated.png";
import imgState1 from "../../assets/ofiii-ctv/player-1.png";
import imgState2 from "../../assets/ofiii-ctv/player-2.png";
import imgState3 from "../../assets/ofiii-ctv/player-3.png";
import imgState4 from "../../assets/ofiii-ctv/player-4.png";
import imgState5 from "../../assets/ofiii-ctv/player-5.png";
import imgState6 from "../../assets/ofiii-ctv/player-6.png";
import imgPlayerCH from "../../assets/ofiii-ctv/player-CH.gif";
import imgAd1 from "../../assets/ofiii-ctv/ofiii-16-ad-1.png";
import imgAd2 from "../../assets/ofiii-ctv/ofiii-17-ad-2.png";
import imgTeam from "../../assets/ofiii-ctv/team-member.png";
import imgMarketPie from "../../assets/ofiii-ctv/market_pie chart.png";
import imgSurveyYt from "../../assets/ofiii-ctv/survey_yt_rgb_dark 1.png";
import imgSurveyIqiyi from "../../assets/ofiii-ctv/survey_iQIY.png";
import imgSurveyLinetv from "../../assets/ofiii-ctv/survey_LINE TV.png";
import imgSurveyNetflix from "../../assets/ofiii-ctv/survey_Netflix__RGB 1.png";
import imgSurveyLitv from "../../assets/ofiii-ctv/survey_LiTV_single-color.png";
import imgSurveyFriday from "../../assets/ofiii-ctv/survey_friDay影音.png";
import imgSurveyKktv from "../../assets/ofiii-ctv/survey_KKTV.png";
import imgSurveyPublic from "../../assets/ofiii-ctv/survey_公視+.png";
import imgSurveyMyvideo from "../../assets/ofiii-ctv/survey_MyVideo.png";
import imgSurveyVidol from "../../assets/ofiii-ctv/survey_Vidol.png";
import imgComp1 from "../../assets/ofiii-ctv/competitor-logo-youtube.png";
import imgComp2 from "../../assets/ofiii-ctv/competitor-logo-ani.png";
import imgComp3 from "../../assets/ofiii-ctv/competitor-logo-piracy.png";
import imgUsermale from "../../assets/ofiii-ctv/user_male.svg";
import imgUserfemale from "../../assets/ofiii-ctv/user_female.svg";
import imgRemote1 from "../../assets/ofiii-ctv/remote_1.png";
import imgHomeSpec from "../../assets/ofiii-ctv/spec-home-annotated.png";
import imgCatregory from "../../assets/ofiii-ctv/spec-category-page.png";


// ── Shared micro-components ────────────────────────────────────────────────────
const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="cs-h2">{children}</h2>
);

const Lead = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <p className="cs-lead" style={style}>{children}</p>
);

const HL = ({ children }: { children: React.ReactNode }) => (
  <span className="cs-hl">{children}</span>
);


const Bar = ({ pct, label, height, dim = false }: { pct: string; label?: string; height: number; dim?: boolean }) => (
  <div className={`oc-bar${dim ? " is-dim" : ""}`} style={{ height: `${height}%` }} data-pct={pct} data-label={label ?? ""} />
);

const SurveyBar = ({ pct, label, height, dim = false, annot, isYt = false }: {
  pct: string; label: string; height: number; dim?: boolean; annot?: string; isYt?: boolean;
}) => (
  <div className={`oc-survey-bar${dim ? " is-dim" : ""}`} style={{ height: `${height}%` }} data-pct={pct}>
    {annot && <span className="annot">{annot}</span>}
    <span className={`lbl${isYt ? " is-yt" : ""}`}>{label}</span>
  </div>
);

// ── Props ──────────────────────────────────────────────────────────────────────
interface OfiiiCtvProjectProps {
  project: Project;
  nextProject: Project;
  onNavigate: (page: string) => void;
  onProjectClick: (id: string) => void;
}

// ── Page ───────────────────────────────────────────────────────────────────────
export function OfiiiCtvProject({
  project: _project,
  nextProject,
  onNavigate,
  onProjectClick,
}: OfiiiCtvProjectProps) {
  const pageRef = useReveal<HTMLDivElement>();

  return (
    <motion.div ref={pageRef} className="ofiii-cs-page cs-page cs-theme-dark"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
    >
      {/* ── Top bar ── */}
      <div className="oc-topbar">
        <div className="page">
          <button onClick={() => onNavigate("home")} aria-label="Back to work">
            <span aria-hidden="true">←</span><span>Back to work</span>
          </button>
        </div>
      </div>

      <CaseStudyHero
        eyebrow="TV UIUX design"
        title="ofiii CTV"
        meta={[
          { label: 'Role', value: 'UI/UX Designer' },
          { label: 'Device', value: 'CTV', sub: '(Android TV / tvOS / Web TV)' },
          { label: 'Period', value: '2023–2024' },
        ]}
      >
        {/* full-bleed banner — outside max-width */}
        <div className="oc-hero-stage reveal reveal-d1">
          <img src={imgMockups} alt="ofiii CTV — TV mockups" />
        </div>
      </CaseStudyHero>


      {/* ════════════════════════════════════════════
          02 背景
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <SectionTitle><span className="reveal">專案背景</span></SectionTitle>
          <div className="oc-bg-grid">
            <ul className="oc-bg-list reveal">
              <li>
                <h3>提供免費影音服務</h3>
                <p>串流服務蓬勃發展至今，許多品牌都推出無廣告訂閱服務，我們反其道而行，推出全新品牌「歐飛 ofiii」提供免費的正版內容，其意代表 All free for everyone。</p>
              </li>
              <li>
                <h3>提高收益且持續提供更多內容</h3>
                <p>免註冊即可免費觀看的同時，導入 CTV 廣告系統，爭取更多廠商合作，賺取穩定收入且提供更多影視內容給用戶，創造雙贏局面。</p>
              </li>
            </ul>
            <div className="oc-bg-screen reveal reveal-d1">
              <img src={imgBg} alt="ofiii TV 介面預覽" />
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          03 Team
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <div className="oc-team-grid">
            <div className="reveal">
              <img src={imgTeam} alt="團隊成員示意圖" style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <div className="oc-team-text reveal reveal-d1">
              <SectionTitle>我在團隊中…</SectionTitle>
              <Lead style={{ marginBottom: 24 }}>
                這是一個從 0 到 1 的大專案，<HL>我主要領導 TV 設計，也是品牌誕生的第一個平台</HL>，我負責規劃框架、Wireframe 及 Mockup、後續 review 等，與各團隊合作模式：
              </Lead>
              <ul className="cs-list" style={{ marginTop: 18 }}>
                <li>前期：<ul className="cs-list"><li>商討產品定位、競品分析。</li><li>與內容營運團隊（CO）討論架構輪廓及內容曝光。</li></ul></li>
                <li>中期：與 RD team（Client &amp; Sever）解決開發問題及資料設定等。</li>
                <li>後期：UIUX review，與 QE 測試產品功能與穩定性。</li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          04 競品分析
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <SectionTitle>
            <span className="reveal">競品分析</span>
          </SectionTitle>
          <div className="oc-comp-card reveal">
            <div className="compare-scroll">
              <div className="compare">
                <div className="logo-cell" />
                {[imgComp1, imgComp2, imgComp3].map((src, i) => (
                  <div key={i}>
                    <div className="logo"><img src={src} alt={`競品 ${i + 1}`} /></div>
                  </div>
                ))}

                <div className="compare-row">
                  <div className="rowlabel">特色</div>
                  {[
                    '全球最大影音分享平台 — 發展至今已涵括音樂、社群、網紅等產業。',
                    '由巴哈姆特電玩資訊站營運，台灣知名動畫串流影音平台。',
                    '全站內容免費，無正版授權的盜版影音網站。',
                  ].map((t, i) => <div key={i} className="cs-small">{t}</div>)}
                </div>
                <hr className="compare-divider" />
                <div className="compare-row">
                  <div className="rowlabel">優點</div>
                  {([
                    ['內容豐富多元，全部都可免費觀看。（除會員專屬影片）', '頻道訂閱及小鈴鐺機制，用戶可第一時間接收最新影片通知。'],
                    ['全站幾乎 90% 可免費觀看，免費登入後可用 720p 畫質觀看。', '分類 Tag 可複選多個項目，方便用戶找尋影片。', '彈幕功能，可即時在線與網友交流劇情。'],
                    ['全站內容免費觀看，有時會有高清畫質。', '免註冊、登入會員。', '有分流來源，分散觀看流量。'],
                  ] as const).map((items, i) => (
                    <div key={i} className="cs-small">
                      <ul className="cs-list">{items.map((t: string) => <li key={t}>{t}</li>)}</ul>
                    </div>
                  ))}
                </div>
                <hr className="compare-divider" />
                <div className="compare-row">
                  <div className="rowlabel">缺點</div>
                  {([
                    ['影片中會有廣告干擾。（購買 Premium 才可去除廣告）', '介面分類較少，需靠「搜尋」找相似影片。'],
                    ['需巴哈姆特會員帳號註冊、登入，才能使用。', '僅限於動畫內容。'],
                    ['非法取得影片來源。', '成人內容無分級。', 'Display ads 時常有成人廣告。', '有些影片無繁體中文字幕。'],
                  ] as const).map((items, i) => (
                    <div key={i} className="cs-small">
                      <ul className="cs-list">{items.map((t: string) => <li key={t}>{t}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          05 CTV 市場分析
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <SectionTitle><span className="reveal">CTV 市場分析</span></SectionTitle>
          <Lead>根據《2023 台灣 CTV 連網電視調查報告》，擁有聯網電視的用戶高達 92.7%，其中 51.9% 無訂閱有線電視，說明用戶逐漸轉向使用 OTT 服務。男性比例高於女性，且年齡層平均在 25–44 歲，也因連網電視較以往視覺體感更佳，許多用戶紛紛從個人裝置轉向大電視螢幕。</Lead>
          <div className="oc-market-grid reveal reveal-d1">
            <div className="oc-market-card">
              <p className="oc-card-label">有無訂閱「有線」電視：</p>
              <div className="oc-bars" role="img" aria-label="有線電視訂閱比例">
                <Bar height={80} pct="51.9%" label="無訂閱" />
                <Bar height={65} pct="40.8%" label="有訂閱" />
                <Bar height={12} pct="4.6%" dim />
                <Bar height={6} pct="2.7%" dim />
              </div>
              <div className="oc-bar-axis" />
            </div>
            <div className="oc-market-card oc-pie-wrap">
              <div className="oc-market-headline">
                <div className="pct">92.7%</div>
                <div className="cs-h3">連網電視家庭佔比</div>
              </div>
              <img src={imgMarketPie} alt="OTT vs 有線電視收視習慣分布" />
            </div>
            <div className="oc-market-card oc-age-card">
              <p className="oc-card-label">平均用戶年齡：</p>
              <div className="oc-age-num cs-h3">25 ~ 44 歲</div>
              <div className="oc-age-gender">
                <div className="oc-gender">男性
                  <img src={imgUsermale} alt="男性圖示" /></div>
                <span className="oc-gt">&gt;</span>
                <div className="oc-gender">女性<img src={imgUserfemale} alt="女性圖示" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          06 用戶調查
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <SectionTitle><span className="reveal">用戶調查</span></SectionTitle>
          <Lead>
            根據《Kantar 凱度洞察_台灣 OTT 市場隨選影視戰況分析（上篇）》我們發現
            <HL>免費觀看的 YouTube，在台灣使用率高達 94%</HL>
            ，相較其他付費 OTT 平台，幾乎佔有 2 倍數量，尤其
            <HL>盜版影音網站竟也有 38% 使用率，以此可知台灣用戶仍喜好觀看免費內容。</HL>
          </Lead>
          <div className="oc-survey-chart reveal reveal-d1">
            <div className="oc-survey-bars" role="img" aria-label="台灣 OTT 平台使用率">
              <SurveyBar height={94} pct="94%" label="YouTube" isYt />
              <SurveyBar height={41} pct="41%" label="iQIYI" />
              <SurveyBar height={40} pct="40%" label="LINE TV" />
              <SurveyBar height={21} pct="21%" label="NETFLIX" dim />
              <SurveyBar height={15} pct="15%" label="LiTV" dim />
              <SurveyBar height={11} pct="11%" label="friDay 影音" dim />
              <SurveyBar height={8} pct="8%" label="KKTV" dim />
              <SurveyBar height={8} pct="8%" label="公視+" dim />
              <SurveyBar height={6} pct="6%" label="MyVideo" dim />
              <SurveyBar height={6} pct="6%" label="Vidol" dim />
              <SurveyBar height={38} pct="38%" label="" annot="非法盜版網站" />
            </div>
            <div className="oc-survey-logos">
              {[
                { src: imgSurveyYt, alt: 'YouTube' },
                { src: imgSurveyIqiyi, alt: 'iQIYI' },
                { src: imgSurveyLinetv, alt: 'LINE TV' },
                { src: imgSurveyNetflix, alt: 'Netflix' },
                { src: imgSurveyLitv, alt: 'LiTV' },
                { src: imgSurveyFriday, alt: 'friDay影音' },
                { src: imgSurveyKktv, alt: 'KKTV' },
                { src: imgSurveyPublic, alt: '公視+' },
                { src: imgSurveyMyvideo, alt: 'MyVideo' },
                { src: imgSurveyVidol, alt: 'Vidol' },
                { src: null, alt: '非法盜版網站' },
              ].map((item, i) => (
                <div key={i} className="oc-survey-logo-cell">
                  {item.src
                    ? <img src={item.src} alt={item.alt} />
                    : <span>{item.alt}</span>}
                </div>
              ))}
            </div>
            <p className="oc-survey-foot">＊資料來源：Kantar 凱度洞察_台灣 OTT 市場隨選影視戰況分析（上篇）</p>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          07 內容架構
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <SectionTitle><span className="reveal">內容架構</span></SectionTitle>
          <Lead>為了與原產品（LiTV）有不同市場定位，起初架構非常模糊，<HL>某些流量相當不錯的內容歸納在大分類中，不易被搜尋到</HL>，如：政論節目、時事短片等，我們希望利用這些流量吸引用戶，我將這些初步發想劃分頁面區塊、定義整體框架。</Lead>
          <div className="oc-embed reveal reveal-d1">
            <img src={imgStructure} alt="內容架構分類及首頁預想架構" />
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          08 Sitemap
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <SectionTitle><span className="reveal">Sitemap</span></SectionTitle>
          <Lead>在內容架構定義完之後，我繪製完整的功能 Sitemap，串接 Home、Filter、Search 等所有頁面層級。</Lead>
          <div className="oc-embed reveal reveal-d1">
            <img src={imgSitemap} alt="ofiii APP Sitemap" />
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          09 UI spec
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <SectionTitle><span className="reveal">UI spec</span></SectionTitle>
          <Lead>為加速前期討論，繪製 Wireframe 的同時，我也同步定義 UI spec，包含元件使用規格、各類模組套用等等。</Lead>
          <div className="oc-embed reveal reveal-d1">
            <img src={imgUISpec} alt="ofiii UI spec wireframes" />
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          10 介面設計
            ⌙ 推薦首頁 / VOD 詳細頁 / Player / Player CH
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <SectionTitle><span className="reveal">介面設計</span></SectionTitle>
          <Lead>原品牌 LiTV 是很早期的左右切換的 UI 設計，用戶需動用遙控器所有方向鍵（上下左右），操作繁瑣。</Lead>
          <div className="oc-ui-compare reveal reveal-d1">
            <img src={imgUI1} alt="LiTV 舊版首頁與遙控器示意" />
            <div className="oc-col-note">
              <h3>← 原品牌 LiTV 首頁：</h3>
              <p>左側清單與下排縮圖，需使用遙控器左右上下移動，較難瀏覽內容。</p>
              <img src={imgRemote1} alt="遙控器示意" />
            </div>
          </div>
          <div className="oc-arrow-down reveal reveal-d1">
            <div className="arrow" aria-hidden="true" />
            <div className="oc-arrow-label">新版設計</div>
          </div>

          {/* ── 推薦首頁 ── */}
          <div className="oc-sub">
            <div className="oc-screen-chip">推薦首頁</div>
            <Lead>將原本的左右切換改為頂部 Topic nav bar，引入用戶熟悉的 OTT 操作習慣；首頁加入「繼續觀看」、「熱門排行」、「分類片單」等模組，並在底部放置高頻使用功能（回到頂部、側欄、篩選），降低遙控器來回滾動的負擔。</Lead>
            <div className="oc-home-anno reveal reveal-d1">
              {/* Left: UI screenshot */}
              <figure className="oc-home-screen">
                <img src={imgHomeSpec} alt="ofiii 推薦首頁 介面" />
              </figure>

              {/* Right: annotation notes */}
              <div className="oc-home-notes">
                <div className="oc-home-note oc-note-1">
                  <div className="oc-note-label">各館 Topic</div>
                  <div className="oc-note-card">
                    <ul className="oc-note-list">
                      <li>可更快速地切換想看的內容。</li>
                      <li>觀察各家競品，也是 top nav bar 方式呈現，相同使用習性可更快上手。</li>
                    </ul>
                  </div>
                </div>

                <div className="oc-home-note oc-note-2">
                  <div className="oc-note-label">Display ad banner</div>
                  <div className="oc-note-card">
                    <p>放置主頁輪播 banner 的廣告版位，因不是預設首張，<span className="oc-note-hl">不干擾用戶瀏覽，又可確保觸及率。</span></p>
                  </div>
                </div>

                <div className="oc-home-note oc-note-3">
                  <div className="oc-note-label">繼續觀看</div>
                  <div className="oc-note-card">
                    <p>續看功能放在首頁最上方，便於用戶續接上次觀看的影片，<span className="oc-note-hl">目前統計點擊率已達 77%，用戶使用度非常高。</span></p>
                  </div>
                </div>

                <div className="oc-home-note oc-note-4">
                  <div className="oc-note-label">分類片單頁</div>
                  <img src={imgCatregory} alt="分類片單頁截圖" className="oc-note-img" />
                </div>

                <div className="oc-home-note oc-note-5">
                  <div className="oc-note-label">Function button</div>
                  <div className="oc-note-card">
                    <p><span className="oc-note-hl">將使用頻率高的功能鍵放置底部</span>，用戶瀏覽至底部時，無需辛苦滑動至上方：</p>
                    <ul className="oc-note-list">
                      <li>Go to top：快速返回頂部 Topic nav bar</li>
                      <li>Open side bar：開啟左側漢堡選單</li>
                      <li>Filter：開啟篩選頁</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── VOD 詳細頁 ── */}
          <div className="oc-sub">
            <div className="oc-screen-chip">VOD 詳細頁</div>
            <Lead>播放與切換集數是用戶最高頻使用的功能，將「播放第 N 集」CTA Btn 與劇集列表放在最上方；下方依序為預告花絮、演員、導演、編劇、推薦影片，提升相似內容的曝光與用戶停留時間。</Lead>
            <div className="oc-vod-anno reveal reveal-d1">
              {/* Left: chip + annotation notes */}
              <div className="oc-vod-side">
                <div className="oc-vod-notes">
                  <div className="oc-vod-note oc-vod-note-1">
                    <div className="oc-note-label">播放影片 button（預設）& 集數資訊</div>
                    <div className="oc-note-card">
                      <p>播放影片、切換集數是用戶使用最高的功能之一，將此放置最上方，利於用戶自由點選。</p>
                    </div>
                  </div>
                  <div className="oc-vod-note oc-vod-note-2">
                    <div className="oc-note-label">推薦影片</div>
                    <div className="oc-note-card">
                      <p>推薦更多相似內容或同演員影片，<span className="oc-note-hl">提升用戶停留在平台的使用時間。</span></p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Right: UI screenshot */}
              <figure className="oc-vod-screen">
                <img src={imgVODSpec} alt="ofiii VOD 詳細頁 介面標註圖" />
              </figure>
            </div>
          </div>

          {/* ── Player VOD + Player states ── */}
          <div className="oc-sub">
            <div className="oc-screen-chip">Player_VOD</div>
            <Lead>原 Player 功能是由遙控器按鍵喚起操作來控制，非常隱性導致易用性極差。新品牌改善了 OSD 介面，明確的將按鍵放置 UI 中，用戶可直覺使用功能；<HL>整體高度不超過畫面 30%</HL>，不打擾觀看。</Lead>
            <div className="oc-player-vod-wrap reveal reveal-d1">
              <img src={imgPlayerVODSpec} alt="ofiii Player VOD 介面" />
              <div className="oc-player-note">
                <div className="oc-note-label">進度條 & 功能欄</div>
                <div className="oc-note-card">
                  <ul className="oc-note-list">
                    <li>功能欄顯示在 UI 上，可直觀操作。</li>
                    <li>整體高度不超過畫面 30%，不打擾觀看。</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="oc-states-grid reveal reveal-d1">
              {([
                [imgState1, "劇集列表"],
                [imgState2, "預告花絮"],
                [imgState3, "推薦影片"],
                [imgState4, "倍數播放"],
                [imgState5, "略過片頭片尾"],
                [imgState6, "畫質"],
              ] as [string, string][]).map(([src, label]) => (
                <div key={label} className="oc-state-item">
                  <img src={src} alt={label} />
                  <p className="oc-state-label">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Player CH ── */}
          <div className="oc-sub">
            <div className="oc-screen-chip">Player_CH</div>
            <Lead>頻道需同時呈現「頻道 + 節目資訊」給用戶，我們利用 slide menu 將資訊分層展開，引導用戶使用。</Lead>
            <div className="oc-embed reveal reveal-d1">
              <img src={imgPlayerCH} alt="頻道 Player 介面" />
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          11 播放器與廣告交互行為
          ════════════════════════════════════════════ */}
      <section className="oc-s">
        <div className="page">
          <SectionTitle><span className="reveal">播放器與廣告交互行為</span></SectionTitle>
          <Lead>免費影音平台勢必有廣告存在，所以 Player 與廣告之間的串接行為更顯得重要，<HL>用戶大約會有 82% 時間停留在 Player 之中，最低程度的廣告打擾為最優先設計考量。</HL></Lead>
          <div className="oc-ad-card reveal reveal-d1">
            <img src={imgAd1} alt="Pre-roll 廣告 — 秒數 Tips、隱藏 OSD、保留 back 鍵" />
            <div>
              <h3 className="cs-h3">Pre-roll 廣告</h3>
              <p className="cs-body" style={{ margin: 0 }}>
                正片開始前會先有 pre-roll 廣告，<HL>為提高廣告完成率（VTR），設定為不可略過</HL>，但同時加強介面友善及限縮部分功能，確保使用體驗之間的平衡性。
              </p>
            </div>
          </div>
          <div className="oc-ad-points reveal reveal-d1">
            <ul className="cs-list">
              <li><strong>秒數 Tips：</strong>畫面左下角顯示廣告秒數提醒用戶。</li>
              <li><strong>隱藏 Player OSD：</strong>限制使用 Player 功能，維持廣告播放，且不擋住廣告內容。</li>
              <li><strong>Back 鍵：</strong>用戶仍可離開 Player。</li>
            </ul>
          </div>
          <div className="oc-ad-card is-alt reveal reveal-d1" style={{ marginTop: 56 } as React.CSSProperties}>
            <img src={imgAd2} alt="頻道切換 — 上下轉台 Toast 提示" />
            <div>
              <div className="oc-toast">在頻道 Player 中，上下轉台時廣告也是不中斷，但會有 Toast 提示用戶即將播放的節目。</div>
              <h3 className="cs-h3">轉台 Tips</h3>
              <p className="cs-body" style={{ margin: 0 }}>上下轉台時廣告不中斷，畫面右上角以 Toast 提示用戶「即將播放」的節目資訊。</p>
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════
          12 心得感想 + Next Project
          ════════════════════════════════════════════ */}
      <section className="oc-s oc-s--last">
        <div className="page">
          <SectionTitle><span className="reveal">心得感想</span></SectionTitle>
          <div className="oc-reflection-tag reveal reveal-d1">從無到有的大旅程</div>
          <p className="oc-reflection reveal reveal-d1">
            我全程參與 ofiii 這個新品牌發想到產品落地，甚至在公司海選的品牌命名大賽獲得冠軍～！從初期的內容資訊架構討論，再到 UIUX 設計 &amp; Design system、廣告版位曝光應用，連平面設計的 guideline 定義都需要兼顧，跨部門溝通數來有快 30 場，與同事合作完成了超過百頁的 spec 規格書，產品上線後我們也有 review 商城的用戶評價也有<HL> 4.8 顆星的好評</HL>，帶著滿滿的成就感與感謝，後續與團隊也延續 TV 版本的精華，製作其他載具平台。
          </p>
        </div>
      </section>
      <NextProjectCard nextProject={nextProject} onProjectClick={onProjectClick} />
      <GoToTop />


    </motion.div>
  );
}
