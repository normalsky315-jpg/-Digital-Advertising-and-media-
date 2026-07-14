# 07｜著陸頁與 CRM 技術規格

> 技術架構沿用華雄音樂匯/天地既有模式：**GitHub Pages 靜態頁 ＋ GAS 表單後端 ＋ LINE OA/LIFF CRM**。
> 僅需新建 Spreadsheet DB 與新的 LIFF ID，14天編輯窗、變更紀錄、分眾標籤機制直接沿用。

## 整體資料流

```
訪客點廣告（帶 UTM）
   │
   ▼
GitHub Pages 著陸頁（landing/index.html，雙版本區塊）
   │  填表單（姓名/電話/居住地/預算區間 + 隱藏欄位: UTM、版本）
   ▼
GAS Web App（landing/gas/Code.gs）
   │  1. 驗證 + 防重複（電話為 key）
   │  2. 寫入 Spreadsheet DB（名單庫）
   │  3. 回傳成功 → 前端導向 LINE OA 加好友（帶 LIFF）
   ▼
LINE OA / LIFF
   │  綁定 userId ↔ 名單、依來源打分眾標籤
   ▼
CRM 經營（14天編輯窗、變更紀錄、標籤推播）
```

## 著陸頁規劃（雙版本，單頁雙區塊）

單一 `index.html` 用錨點分流，兩通路導不同入口：

| 版本 | 錨點 | 導流來源 | 內容重點 |
|---|---|---|---|
| 換屋族版 | `#local` （預設首屏） | Meta 廣告 | 坪數配置、學區生活圈、在地認同內容 |
| 首購族版 | `#first-home` | **Google 廣告優先導流至此** | 總價試算工具、貸款方案說明、生活機能地圖 |

### 頁面區塊結構

1. Hero：案名＋一句話定位＋開樽倒數＋主 CTA
2. 換屋族區塊（`#local`）：坪數配置卡、生活圈地圖、在地訴求
3. 首購族區塊（`#first-home`）：總價試算器（互動）、貸款方案、機能地圖
4. 表單區（`#form`）：姓名、電話、目前居住地（選單）、購屋預算區間（選單）
5. Footer：隱私權聲明、建照/廣告合規資訊

### 前端技術要求

- 純靜態 HTML/CSS/JS，無框架（GitHub Pages 直接跑）
- RWD 手機優先（廣告流量 9 成以上是手機）
- 表單以 `fetch` POST 至 GAS Web App URL
- 自動抓取 URL 的 UTM 參數塞入隱藏欄位
- Meta Pixel + GA4 + Google Ads 轉換碼三埋
- 骨架已建於 [`landing/index.html`](../landing/index.html)

## Spreadsheet DB 結構（新建）

工作表 `leads`：

| 欄位 | 說明 |
|---|---|
| `timestamp` | 寫入時間（GAS 自動） |
| `name` | 姓名 |
| `phone` | 電話（唯一 key，防重複） |
| `residence` | 目前居住地 |
| `budget` | 購屋預算區間 |
| `segment` | `換屋族` / `首購族`（依表單入口自動判定） |
| `utm_source` / `utm_medium` / `utm_campaign` / `utm_content` | 來源追蹤 |
| `line_user_id` | LIFF 綁定後回填 |
| `status` | 新名單 / 已電約 / 已到訪 / 成交 / 無效（手動維護） |
| `edit_log` | 變更紀錄（沿用既有 14 天編輯窗機制） |

## GAS 後端（新部署）

- 範例程式：[`landing/gas/Code.gs`](../landing/gas/Code.gs)
- 部署為 Web App（存取權：任何人），URL 填入前端 `FORM_ENDPOINT`
- 功能：欄位驗證、電話防重複、寫入 leads、回傳 JSON
- 選配：寫入成功後以 LINE Notify/Messaging API 通知跑單人員（新名單即時電約）

## LINE OA / LIFF 串接（沿用既有架構）

1. 於既有 LINE Developers Console 新增 **LIFF App**（取得新 LIFF ID）
2. 表單成功頁引導加入 LINE OA → LIFF 開啟綁定頁 → `userId` 回寫 leads
3. 分眾標籤：入會即依 `segment` 與 `utm_source` 打標（`換屋族`/`首購族`/`Threads導流`）
4. 14 天編輯窗、變更紀錄機制直接沿用既有 CRM 程式，不重寫

## 隱私權與個資

- 表單下方附隱私權聲明：蒐集目的（建案資訊通知）、利用範圍、當事人權利（查詢/刪除）
- 名單 Spreadsheet 僅限專案成員存取，不外流
- LINE 推播提供退訂管道

## 上線檢查清單

- [ ] GitHub Pages 部署成功、自訂網域/HTTPS 正常
- [ ] 表單送出 → Spreadsheet 有資料、UTM 正確
- [ ] 重複電話送出 → 被擋且提示友善
- [ ] 成功頁 → LINE 加好友 → userId 回填
- [ ] Meta Pixel `Lead` 事件、GA4、Google Ads 轉換皆測試觸發
- [ ] 手機實機測試（iOS Safari / Android Chrome）
