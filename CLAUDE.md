# Tina Portfolio — CLAUDE.md

> 這份文件是 Claude Code 的 context 檔案，放在專案根目錄。
> 每次開新 session 時 Claude Code 會自動讀取。

---

## 專案基本資訊

- **專案名稱**：tina-portfolio
- **框架**：Next.js
- **部署平台**：Vercel
- **設計稿來源**：Figma（檔案名稱：Tina's resume）
- **Figma File Key**：`bU2IvHeeztWWqpEzPqsLp0`

---

## 品牌設計規範

### 色彩
| 用途 | 色碼 |
|------|------|
| 主色（黃） | `#FFCD4C` |
| 文字 / 背景（深） | `#000000` |
| 文字 / 背景（淺） | `#FFFFFF` |

### 字體
| 語言 | 字體 |
|------|------|
| 英文／中文 內文 | PingFang TC |
| 數字大標題 | Arial Bold Italic |
| 中文 | PingFang TC |

### Shadow
| 用途 | 數值 |
|------|------|
| 卡片預設 | `0 4px 16px rgba(0,0,0,0.08)` |
| 卡片 hover | `0 8px 32px rgba(0,0,0,0.16)` |
| 手機 mockup | `0 16px 48px rgba(0,0,0,0.24)` |

### RWD 斷點
| 裝置 | 寬度 |
|------|------|
| Desktop | 1024px |
| Tablet | 768px |
| Mobile | 480px |

---

## 頁面結構（依 Figma 順序）

### 主頁面段落
1. Thumbnail（封面）
2. 個人簡介
3. 工作經歷
4. 性格分析
5. 專業技術
6. 載具經驗
7. 作品總覽

### 作品專案頁（6 個）
| 專案名稱 | Figma Node ID |
|----------|--------------|
| LiTV APP 直式播放 | `258:3276` |
| ofiii CTV | `258:2048` |
| Apple TV | `258:952` |
| Design System | `271:5400` |
| e訂潔 | `258:1788` |
| M-site | `258:4208` |

---

## 動畫規範

- **技術**：`IntersectionObserver` API（scroll-triggered 動畫）
- **原則**：元素進入 viewport 時觸發淡入 / 上移效果
- **效能**：優先 CSS transition，JS 只負責加 class

```js
// 標準 IntersectionObserver 寫法
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.animate').forEach(el => observer.observe(el));
```

---

## 開發注意事項

- Figma MCP 整合已設定，可透過 node ID 直接抓取組件規格
- 若 Figma MCP call limit 到達，改用截圖或手動輸入 spec
- 新增頁面前請確認對應 Figma node ID
- 部署前在本地跑 `next build` 確認無錯誤

---

## 常用指令

```bash
npm run dev       # 本地開發
npm run build     # 建置確認
vercel --prod     # 手動部署（通常由 git push 自動觸發）
```

---

## Claude Code 使用提示

- 要求修改 UI 時，請附上 Figma node ID 或截圖
- 詢問動畫效果時，說明「哪個 section」+「想要什麼觸發方式」
- 跨 session 時提醒 Claude 讀這份 CLAUDE.md
