# Source registry（`inputs/SOURCES.md`）

登記後即從 conversation-fact path 升級為 registry path，`ad-creative` 等技能可依 `claim_locator` 逐句核對來源，而不只是靠對話中的口頭陳述。

| Field | Value |
|---|---|
| `source_id` | `productfact-20260811-001` |
| `evidence_class` | `A`（品牌自有產品文件） |
| `source_license` | `brand_owned` |
| Source type | 建商正式銷售手冊（product doc） |
| File path | `inputs/productfacts/吉隆天曜-銷售手冊.pdf` |
| Content hash（SHA-256） | `ab131d0122b4fc95effdef36185150878ba78a7cd07b9e672aa2d1ec9df15b94` |
| Registration date | 2026-08-11 |
| Authorization proof | 不適用（`brand_owned`） |
| `attribution` | 不適用 |
| License terms | 不適用 |
| Citable scope | 不適用 |

## 這份來源支持的主張（claim locator 對照，供後續文案逐句核對用）

| 主張 | Locator |
|---|---|
| 建商為吉隆建設股份有限公司，1982年成立，邁向45年 | `productfact-20260811-001/A @p.3 貳、公司簡介` |
| 累積超過2000戶家庭選擇吉隆建設（社會證明數字，需標註為 E 類使用） | `productfact-20260811-001/E @p.3 貳、公司簡介` |
| 代表作：楠梓「吉隆森淼」、鳳山「吉隆上雲」、鳳山「吉隆天森」 | `productfact-20260811-001/A @p.3 貳、公司簡介一、建築` |
| 基地：高雄市大寮區會社段424等2筆地號，面積515.76坪 | `productfact-20260811-001/A @p.2 壹、基本資料` |
| 建築規劃：A棟地上15樓、B棟地上9樓、地下3樓，住家104戶＋店面1戶，共105戶 | `productfact-20260811-001/A @p.19 肆、產品規劃` |
| 標準層配置：A棟每層5戶（A1/A2/A3/A5/A6）、B棟每層4戶（B1/B2/B3/B5） | `productfact-20260811-001/A @p.20 標準層平面` |
| 全平面車位95位（無機械車位），對比104住家+1店面共105戶 | `productfact-20260811-001/A @p.19, p.21 車位配置` |
| 戶型：2房約24.7-26.2坪、3房約33.3-39.1坪 | `productfact-20260811-001/A @p.20 標準層配置表` |
| 鄰近永芳國小（1908年創校，具無障礙通道與無障礙停車場） | `productfact-20260811-001/A @p.9 學區` |
| 鄰近大寮國中（1968年創校） | `productfact-20260811-001/A @p.10 學區` |
| 大寮/會社里為大寮區行政與商業核心，鄰大寮區公所 | `productfact-20260811-001/A @p.8 會社里` |
| 高雄捷運橘線大寮站（OT1終點站），設輪椅無障礙坡道、電梯、無障礙廁所 | `productfact-20260811-001/A @p.12 交通機能` |
| 台88線快速公路大寮交流道、國道七號（2026年動工、2030通車） | `productfact-20260811-001/A @p.11, p.14 交通機能` |
| 出門即是鳳林商圈；8分鐘捷運橘線、5分鐘上寮商圈、12分鐘鳳山火車站商圈、13分鐘後庄商圈 | `productfact-20260811-001/A @p.18 機能商圈` |

---

| Field | Value |
|---|---|
| `source_id` | `productfact-20260811-002` |
| `evidence_class` | `A`（業主自陳事項） |
| `source_license` | `brand_owned` |
| Source type | 業主對話確認事項記錄（product doc） |
| File path | `inputs/productfacts/業主對話確認事項-20260811.md` |
| Content hash（SHA-256） | `b878863bb37865ed091500d2ad5bde4cdcc8ea188b343a7160537c7b293f5d70` |
| Registration date | 2026-08-11 |
| Authorization proof | 不適用（`brand_owned`） |
| `attribution` | 不適用 |
| License terms | 不適用 |
| Citable scope | 不適用 |

### 這份來源支持的主張

| 主張 | Locator |
|---|---|
| 吉隆天曜為電梯大樓 | `productfact-20260811-002/A @第1點` |
| 大寮地區高齡化明顯，長輩住透天/公寓爬樓梯行動不便，是換屋族換屋動機 | `productfact-20260811-002/A @第2點` |
| 車位數（95）少於總戶數（105），部分首購/自備款有限買方可選不含車位方案，降低總價門檻 | `productfact-20260811-002/A @第3點` |
| 建商為吉隆建設，龍登國際廣告為執行本案廣告投放的廣告公司，非建商 | `productfact-20260811-002/A @第4點` |

## 使用備註

- **社會證明類數字**（「2000+戶家庭」）需標 `evidence_class: E`，不可跟一般產品規格（`A`）混用同一類；文案裡若引用，要註明是吉隆建設全公司累積數字，非本案已售數字。
- 建蔽率/容積率等技術參數（本案容積率329.99%，遠高於法定240%）屬工程/法規資訊，非銷售賣點，一般不進廣告文案。
- 完整手冊還有建材設備（p.31起）、區域分析（p.47起）、答客問題（p.63起）尚未逐頁登記 locator，後續如需更細的建材/貸款話術可再補登記。
