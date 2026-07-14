# UTM 命名規範

> **鐵律：沒帶 UTM 的連結不准對外發。** 全部小寫、用底線、不用中文。

## 參數定義

| 參數 | 允許值 | 說明 |
|---|---|---|
| `utm_source` | `meta` / `google` / `threads` / `line` | 流量來源平台 |
| `utm_medium` | `paid` / `organic` / `crm` | 付費、自然、名單推播 |
| `utm_campaign` | `warmup`（造勢期）/ `convert`（轉換期） | 階段 |
| `utm_content` | `local`（換屋族）/ `firsthome`（首購族）/ 素材代號 | 客群或素材識別 |

## 標準組合範例

| 情境 | URL 參數 |
|---|---|
| 造勢期 Meta 換屋族廣告（素材A1） | `?utm_source=meta&utm_medium=paid&utm_campaign=warmup&utm_content=local_a1` |
| 轉換期 Google 首購搜尋 | `?utm_source=google&utm_medium=paid&utm_campaign=convert&utm_content=firsthome#first-home` |
| Threads 貼文導流 | `?utm_source=threads&utm_medium=organic&utm_campaign=warmup&utm_content=post_0801` |
| LINE 名單推播（開樽邀請） | `?utm_source=line&utm_medium=crm&utm_campaign=convert&utm_content=opening_invite` |

## 素材代號規則

`{客群}_{視覺線}{序號}`，例：`local_a1`（換屋族/在地認同線/第1支）、`local_b2`（痛點線/第2支）。
對照表維護於 [素材測試紀錄表](素材測試紀錄表.md)。

## 檢查

- 著陸頁 JS 會自動把 UTM 塞入表單隱藏欄位 → 名單可回溯到素材層級
- 每週五 GA4 對照 Spreadsheet UTM 分布，發現 `(not set)` 就回頭抓漏
