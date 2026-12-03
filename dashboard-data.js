/**
 * 航空 × 觀光旅遊產業鏈深度旗艦儀表板資料庫
 * 財報來源：公開資訊觀測站 (MOPS) 2025/2024 合併財報、SEC Form 10-K/20-F、交通部觀光署官方統計
 * 註：股價與累計走勢序列為區間參考基準值，實際即時報價請以交易所／券商為準。
 */

export const MARKET_CONTEXT = {
  usdTwd: 32.65,
  jpyTwd: 0.214,
  jetFuelUsd: 89.5,
  brentUsd: 73.8,
  asOf: '2025 財報基準 / 2026 產業追蹤'
};

export const SECTORS = [
  { id: 'all', label: '全產業 (22 檔)', color: '#0f172a' },
  { id: '航空運輸與貨運', label: '航空運輸與貨運', color: '#0284c7' },
  { id: '航太製造與維保', label: '航太製造與維保', color: '#3b69b8' },
  { id: '旅遊通路與高鐵', label: '旅遊通路與高鐵 OTA', color: '#db6a41' },
  { id: '飯店樂園與餐飲', label: '飯店樂園與餐飲', color: '#8b5cf6' }
];

export const RETURN_MONTHS = [
  '25/12', '26/01', '26/02', '26/03', '26/04', '26/05',
  '26/06', '26/07', '26/08', '26/09', '26/10', '26/11', '26/12'
];

export const STOCKS = [
  // ======================== 航空運輸與貨運 ========================
  {
    code: '2618',
    name: '長榮航空',
    islandId: 'eva_air',
    sector: '航空運輸與貨運',
    tag: '北美轉機王 · SKYTRAX 五星 · 客貨雙引擎',
    currency: 'NT$',
    price: 41.2,
    rev2025: 'NT$2,203.33 億',
    eps2025: 4.84,
    epsLabel: 'NT$4.84',
    divCash: 2.0,
    pe: 8.5,
    yield: 4.85,
    grossMargin: 20.9,
    roe: 16.8,
    payout: 41.3,
    payoutStability: 76,
    ocfToNetIncome: 192,
    capexRatio: 48,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 2,210.09 億｜EPS 5.37 元；2025 稅後純益 261.46 億',
    returns12m: [0, 3.2, 5.8, 9.4, 7.1, 11.5, 14.2, 12.6, 15.8, 17.4, 16.2, 19.5, 22.1],
    scissors: {
      lag: '約 1 ~ 1.5 季（航油現貨＋燃油附加費與票價轉嫁遞延）',
      passThrough: '依 Koopmans & Lieshout (2016) 實證，全產業油價衝擊轉嫁至票價率 >50%，部分反映在獲利、部分反映在票價；避險僅平抑 EBIT 波動。',
      fxUsd: '油料、租機與維修為美元支出，但北美票款與 AI 空運貨款具龐大美元自然避險部位。',
      fxJpy: '日圓偏弱推升台灣赴日客運載客率，但同時對日圓計價營收產生小幅折算影響。',
      sectorKpiTitle: '長程客運單位收益 (Yield) × 貨運 FTK',
      sectorKpiValue: '北美每週 >80 班｜2026/12 新開台北－德里航線搶攻印度北美轉機'
    },
    moats: [
      { title: '軸輻式北美轉機霸權', desc: '北美航點全台最多，匯聚東南亞與印度轉機客源，皇璽桂冠艙載客率支撐高單位收益（Brueckner 2004）。' },
      { title: 'AI 伺服器 × 全貨機雙引擎', desc: '9 架 777F 全貨機搭配寬體客機腹艙，客運淡季由台灣半導體與 AI 伺服器急單撐住高毛利。' },
      { title: 'SKYTRAX 五星品牌與長榮航太垂直整合', desc: '高飛安紀錄與集團 MRO 維保支援，使機隊準點率與商務客回頭率位居亞洲前段班。' }
    ]
  },
  {
    code: '2610',
    name: '中華航空',
    islandId: 'china_airlines',
    sector: '航空運輸與貨運',
    tag: '台灣貨運市佔第一 · 歐洲直飛最多 · 三創歷史新高',
    currency: 'NT$',
    price: 22.3,
    rev2025: 'NT$2,091.39 億',
    eps2025: 2.42,
    epsLabel: 'NT$2.42',
    divCash: 0.82,
    pe: 9.2,
    yield: 3.68,
    grossMargin: 17.8,
    roe: 16.75,
    payout: 33.9,
    payoutStability: 70,
    ocfToNetIncome: 215,
    capexRatio: 52,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2025 營收、淨利 (147 億)、EPS 三創歷史新高；貨運營收 668.31 億 (+10.08%)',
    returns12m: [0, 2.1, 4.0, 7.6, 6.2, 8.9, 10.4, 9.8, 12.1, 14.5, 13.8, 16.2, 18.4],
    scissors: {
      lag: '約 1 ~ 1.5 季（長約貨運與客運票價動態調整）',
      passThrough: '油價下跌僅部分轉為淨利、部分回饋票價（Dong et al. 2025）；歐線占比高須提早消化 ReFuelEU SAF 法規溢價。',
      fxUsd: '全貨機跨太平洋美元運費收入豐厚，大幅抵銷美元航油與購機折舊支出。',
      fxJpy: '日圓偏弱帶動東北亞客運滿載，控股子公司台灣虎航同步貢獻業外投資收益。',
      sectorKpiTitle: '全貨機載貨量 × 歐洲直飛航網密度',
      sectorKpiValue: '2025 貨運營收 668.31 億（占營收約 32%），穩居全台第一'
    },
    moats: [
      { title: '台灣最龐大全貨機艦隊', desc: '777F + 747F 艦隊專攻曝光機、溫控醫藥與 AI 伺服器急件，在科技出貨旺季具無可取代運能。' },
      { title: '歐洲直飛航點與天合聯盟優勢', desc: '直飛法蘭克福、阿姆斯特丹、維也納、羅馬、布拉格，掌握高單價歐洲商務與深度旅遊客群。' },
      { title: '全服務＋LCC 集團雙品牌', desc: '控股台灣虎航 (6757)，一次涵蓋商務全服務客群與精打細算日韓自由行市場。' }
    ]
  },
  {
    code: '6757',
    name: '台灣虎航',
    islandId: 'tigerair_tw',
    sector: '航空運輸與貨運',
    tag: '純 LCC 高 ROE 標竿 · 日本二三線獨飛王',
    currency: 'NT$',
    price: 56.5,
    rev2025: 'NT$168.99 億',
    eps2025: 5.37,
    epsLabel: 'NT$5.37',
    divCash: 2.42,
    pe: 10.5,
    yield: 4.28,
    grossMargin: 25.0,
    roe: 28.5,
    payout: 45.1,
    payoutStability: 72,
    ocfToNetIncome: 168,
    capexRatio: 44,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 164.23 億｜EPS 6.16 元；2025 淨利 24.67 億，連續兩年賺逾半股本',
    returns12m: [0, 4.8, 8.2, 6.5, 3.4, 7.9, 13.5, 16.2, 14.0, 11.2, 14.8, 17.6, 15.9],
    scissors: {
      lag: '約 0.5 ~ 1 季（短程高週轉，票價動態定價反應最即時）',
      passThrough: '單一 A320 機隊與短程點對點結構使燃油占成本比高，靠動態票價與高毛利附加服務（行李／選位）緩衝。',
      fxUsd: '租機、備用發動機維修準備金與油料以美元計價，台幣升值對毛利屬正向因子。',
      fxJpy: '全市場對日圓貶值最敏感的純受惠股之一！日圓低檔直接引爆日本二三線載客率 (>90%)。',
      sectorKpiTitle: '單機日利用率 × 附加服務營收占比',
      sectorKpiValue: '載客率長年突破 90%｜日本直飛航點逾 20 個全台之冠'
    },
    moats: [
      { title: 'LCC 次級機場點對點利基', desc: '印證 Dobruszkes (2006) LCC 理論：獨飛岡山、佐賀、花卷、秋田、高知等二三線機場，避開樞紐紅海。' },
      { title: '單一機型極致單位成本', desc: '全機隊採 A320/A320neo，大幅簡化機師訓考、維修備料與航班調度，毛利率居航空四雄之冠。' },
      { title: '旅行社包機＋散客彈性雙收', desc: '與雄獅、燦星、五福深度合作獨家包機，淡季鎖定基本載客率、旺季衝刺散客高票價。' }
    ]
  },
  {
    code: '2646',
    name: '星宇航空',
    islandId: 'starlux',
    sector: '航空運輸與貨運',
    tag: '精品航空新星 · 全空巴年輕機隊 · 高速擴張期',
    currency: 'NT$',
    price: 24.8,
    rev2025: 'NT$440.53 億',
    eps2025: 0.09,
    epsLabel: 'NT$0.09',
    divCash: 0.0,
    pe: 42.0,
    peDisplay: '>100x (擴張期)',
    yield: 0.0,
    grossMargin: 9.9,
    roe: 1.07,
    payout: 0.0,
    payoutStability: 18,
    ocfToNetIncome: 420,
    capexRatio: 85,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2025 營收年增 +24% 創高；受新機交付前置與開航成本影響，淨利 2.73 億、暫不配息',
    returns12m: [0, -1.8, 2.4, 5.1, 1.2, -2.5, -0.8, 3.6, 2.1, -1.4, 0.9, 4.2, 3.5],
    scissors: {
      lag: '約 1 ~ 2 季（新機擴張期固定折舊占比高，載客率爬坡為關鍵）',
      passThrough: '新世代 A350/A330neo 單位油耗低於舊機約 20%~25%，待航網達規模經濟後轉嫁力將明顯提升。',
      fxUsd: '大量新機租賃負債與交機前置費用以美元計價，美元匯率與利率對業外影響較大。',
      fxJpy: '日本航線為早期高營收主力，日圓弱勢支撐精品客群赴日高載客率。',
      sectorKpiTitle: 'A350 交機進度 × 跨太平洋轉機比重',
      sectorKpiValue: '2025 營收年增 +24%（四雄最快）｜積極開闢鳳凰城、布拉格等長程線'
    },
    moats: [
      { title: '全空巴最年輕節油機隊', desc: '全數採用 A350/A330neo/A321neo，客艙靜謐度與燃油效率兼備，長期有利因應碳排法規。' },
      { title: '精品美學與高忠誠粉絲經濟', desc: '胡同燒肉機上餐、頭等艙與跨界聯名打造差異化品牌溢價，吸引高消費世代客群。' },
      { title: '阿拉斯加航空聯營轉機網', desc: '深度串聯北美內陸航點，加速累積東南亞經台北轉機北美之長程規模。' }
    ]
  },
  {
    code: '5609',
    name: '中菲行',
    islandId: 'air_cargo_hub',
    sector: '航空運輸與貨運',
    tag: 'AI 科技空運承攬 · 輕資產高現金流',
    currency: 'NT$',
    price: 86.0,
    rev2025: 'NT$296.80 億',
    eps2025: 8.0,
    epsLabel: 'NT$8.00',
    divCash: 6.0,
    pe: 10.8,
    yield: 6.98,
    grossMargin: 15.8,
    roe: 19.4,
    payout: 75.0,
    payoutStability: 88,
    ocfToNetIncome: 118,
    capexRatio: 11,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2025 稅後純益 11.36 億 (+17.9%)｜2024 EPS 6.78 元',
    returns12m: [0, 2.5, 4.9, 6.8, 5.4, 8.2, 11.0, 12.8, 10.5, 13.2, 15.1, 14.4, 17.8],
    scissors: {
      lag: '即時 ~ 0.5 季（輕資產承攬模式，報價隨航空運價與燃油附加費滾動調整）',
      passThrough: '無需自行負擔機隊固定折舊，核心獲利來自空運艙位採購價差與高附加價值溫控報關服務。',
      fxUsd: '亞太至北美空運以美元結算，自然對沖且受惠美元強勢換算利益。',
      fxJpy: '日圓影響極低，核心變數為北美 AI 伺服器拉貨與海空運運價差。',
      sectorKpiTitle: '空運營收占比 × 科技客戶比重',
      sectorKpiValue: '2025 EPS 8.00 元 (+18%)｜深度綁定半導體與 AI 伺服器急運鏈'
    },
    moats: [
      { title: '輕資產全球 130+ 自有據點', desc: '不養飛機卻握有航空公司優先包艙權，景氣下行時資本支出壓力遠低於航司。' },
      { title: '半導體與 AI 溫控物流認證', desc: '具備高價值精密設備無塵溫控與危機改道調度能力，客戶黏著度極高。' },
      { title: '數位物流雲端平台', desc: '整合報關、碳足跡追蹤與即時貨態，符合跨國科技品牌 ESG 供應鏈查核。' }
    ]
  },
  {
    code: '2636',
    name: '台驊投控',
    islandId: 'air_cargo_hub',
    sector: '航空運輸與貨運',
    tag: '海空運全方位承攬 · 高配息彈性',
    currency: 'NT$',
    price: 78.5,
    rev2025: 'NT$208.00 億',
    eps2025: 7.74,
    epsLabel: 'NT$7.74',
    divCash: 5.5,
    pe: 10.1,
    yield: 7.01,
    grossMargin: 16.5,
    roe: 14.2,
    payout: 71.1,
    payoutStability: 80,
    ocfToNetIncome: 112,
    capexRatio: 14,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 254.00 億｜EPS 9.39 元；2025 淨利 10.5 億',
    returns12m: [0, 1.4, -1.2, 3.5, 4.8, 6.2, 4.1, 2.9, 5.6, 7.2, 6.0, 8.1, 9.4],
    scissors: {
      lag: '即時 ~ 1 個月（連動 SCFI 海運與 TAC 空運指數）',
      passThrough: '海空運互補調度：海運塞港或關稅搶運時空運急單暴增，承攬毛利率具雙向彈性。',
      fxUsd: '運費收付以美元為主，美元走升有利帳面營收與匯兌表現。',
      fxJpy: '日圓影響有限，主要觀察美中關稅與東南亞供應鏈移轉。',
      sectorKpiTitle: '海運／空運／內貿三引擎毛利結構',
      sectorKpiValue: '2025 EPS 7.74 元｜連年維持高現金股利配發'
    },
    moats: [
      { title: '海空陸鐵一站式整合', desc: '橫跨海運、空運、中歐鐵路與中國內貿倉儲，能協助客戶快速切換多式聯運。' },
      { title: '航運股策略投資視野', desc: '長期深耕全球航商關係網，兼具產業景氣前瞻判讀與豐厚股利現金流。' },
      { title: '東南亞新據點佈局', desc: '隨台商供應鏈南移加速切入越南、泰國與印度電子零組件空運市場。' }
    ]
  },
  {
    code: 'DAL',
    name: '達美航空 Delta',
    islandId: 'global_air_catering',
    sector: '航空運輸與貨運',
    tag: '美股航空獲利標竿 · 商務艙與哩程金融化',
    currency: 'US$',
    price: 62.5,
    rev2025: 'US$63.36B',
    eps2025: 7.66,
    epsLabel: 'US$7.66',
    divCash: 0.6,
    pe: 8.2,
    yield: 0.96,
    grossMargin: 24.5,
    roe: 31.2,
    payout: 10.5,
    payoutStability: 55,
    ocfToNetIncome: 162,
    capexRatio: 55,
    source: 'SEC Form 10-K (FY2025/2024)',
    prevNote: 'FY24 營收 US$61.64B｜GAAP EPS US$5.33',
    returns12m: [0, 3.8, 6.4, 8.9, 5.2, 9.5, 12.1, 14.6, 13.0, 16.8, 19.2, 21.4, 24.0],
    scissors: {
      lag: '約 1 季（自有煉油廠 Trainer Refinery 提供獨特裂解價差對沖）',
      passThrough: '透過高端艙等與美國運通 (Amex) 聯名卡分潤，大幅降低單純靠經濟艙票價轉嫁油價的依賴。',
      fxUsd: '美元本位收入為主，強勢美元反而刺激美國旅客赴歐亞長程旅遊。',
      fxJpy: '強勢美元／弱勢日圓推升美國赴日高端商務與觀光艙位需求。',
      sectorKpiTitle: '高端艙等 (Premium) ＋ Amex 聯名分潤占比',
      sectorKpiValue: 'FY2025 營收 US$63.36B｜GAAP EPS US$7.66 (+43.7% YoY)'
    },
    moats: [
      { title: 'Amex 哩程金融生態系', desc: '與美國運通長期合作每年貢獻數十億美元超高毛利分潤，把航空業金融化。' },
      { title: '亞特蘭大等核心樞紐霸權', desc: '在全美最繁忙樞紐握有絕對市佔，商務客票價定價權居全美航空之首。' },
      { title: '自有煉油廠成本對沖', desc: '全球少見自有航油煉廠之航空公司，直接緩衝航空煤油裂解價差驟升風險。' }
    ]
  },

  // ======================== 航太製造與維保 ========================
  {
    code: '2645',
    name: '長榮航太',
    islandId: 'aero_mro',
    sector: '航太製造與維保',
    tag: '全球前十 MRO · 舊機延役最大贏家 · EPS 創高',
    currency: 'NT$',
    price: 112.0,
    rev2025: 'NT$146.97 億',
    eps2025: 5.46,
    epsLabel: 'NT$5.46',
    divCash: 4.5,
    pe: 20.5,
    yield: 4.02,
    grossMargin: 21.8,
    roe: 16.4,
    payout: 82.4,
    payoutStability: 86,
    ocfToNetIncome: 134,
    capexRatio: 26,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2025 營業利益 36.96 億｜EPS 5.46 元 (+11% YoY 創歷史新高)',
    returns12m: [0, 2.8, 5.4, 8.1, 10.2, 9.6, 12.4, 15.1, 14.3, 16.9, 18.2, 20.5, 23.4],
    scissors: {
      lag: '約 2 ~ 3 季（MRO 維修排程多為 1~3 年期長約，換約時調漲工時費率）',
      passThrough: '波音／空巴新機延交迫使舊機延長服役並擴大外包（Al-kaabi et al. 2007），賣方市場議價力強。',
      fxUsd: '國際航司維修報價多以美元計價，美元升值直接挹注營收與毛利率。',
      fxJpy: '日圓影響極微，受惠全球機隊年齡老化與維修排程爆滿。',
      sectorKpiTitle: '機棚排程滿載率 × 維修毛利率',
      sectorKpiValue: '維修業務占營收 >75%｜2025 EPS 5.46 元創歷史新高'
    },
    moats: [
      { title: 'FAA / EASA 雙重國際頂規認證', desc: '全球少數具備波音 787/777 與空巴 A350 完整大修與改裝能量之第三方 MRO 大廠。' },
      { title: '反景氣循環的舊機延役紅利', desc: '上游新機交機越慢、舊機檢修與零件更換頻率越高，營運波動度遠低於純航空公司。' },
      { title: '客改貨 (P2F) 與無人機製造第二曲線', desc: '跨足高門檻 777 客改貨認證與國防無人機／衛星結構製造，拉升估值天花板。' }
    ]
  },
  {
    code: '2634',
    name: '漢翔',
    islandId: 'aero_parts',
    sector: '航太製造與維保',
    tag: '台灣航太國家隊 · 軍民雙軌 · 發動機機匣',
    currency: 'NT$',
    price: 45.8,
    rev2025: 'NT$354.52 億',
    eps2025: 0.78,
    epsLabel: 'NT$0.78',
    divCash: 0.5,
    pe: 38.0,
    peDisplay: '58.7x (過渡期)',
    yield: 1.09,
    grossMargin: 10.6,
    roe: 4.5,
    payout: 64.1,
    payoutStability: 72,
    ocfToNetIncome: 115,
    capexRatio: 38,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 393.38 億｜EPS 2.30 元；2025 受高教機交機尾聲與供應鏈遞延影響',
    returns12m: [0, -2.5, -4.1, -1.8, -5.2, -7.0, -4.5, -2.8, -6.1, -8.4, -5.9, -3.2, -4.8],
    scissors: {
      lag: '約 2 ~ 4 季（航太金屬原物料與長約議價重談存在遞延）',
      passThrough: '民機零組件長約價格調整較慢，需靠產能利用率回升與高毛利軍機維保／儲能專案彌補。',
      fxUsd: '民用航太出口以美元計價，美元匯率與原物料採購雙向影響毛利。',
      fxJpy: '日圓影響低，核心觀察 GE / 波音 / 空巴實際月產量爬坡速度。',
      sectorKpiTitle: '民用引擎機匣出貨 × 軍機維保長約',
      sectorKpiValue: '2025 營收 354.52 億｜正值勇鷹交機轉型維保＋民機復甦銜接期'
    },
    moats: [
      { title: '台灣唯一軍民機整機系統整合商', desc: '承擔國防空軍機隊研發與數十年後勤維保，具備不可替代的國家級航太地位。' },
      { title: 'GE / Rolls-Royce / 空巴一階認證', desc: '航太熱段與複材認證動輒 5~10 年，一旦切入即享有長達 15~20 年穩定訂單。' },
      { title: '航空科技轉進儲能與電力系統', desc: '運用渦輪機與系統整合技術拓展台灣微電網與儲能業務，開闢第三成長引擎。' }
    ]
  },
  {
    code: '2630',
    name: '亞航',
    islandId: 'aero_mro',
    sector: '航太製造與維保',
    tag: '軍機維修＋窄體民機 MRO · 2025 獲利跳增',
    currency: 'NT$',
    price: 36.2,
    rev2025: 'NT$54.54 億',
    eps2025: 0.99,
    epsLabel: 'NT$0.99',
    divCash: 0.65,
    pe: 36.6,
    yield: 1.8,
    grossMargin: 11.4,
    roe: 6.8,
    payout: 65.7,
    payoutStability: 66,
    ocfToNetIncome: 122,
    capexRatio: 32,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 52.00 億｜EPS 0.67 元；2025 EPS 年增 +48%',
    returns12m: [0, 1.2, 3.5, 5.8, 4.1, 7.6, 9.2, 8.0, 11.4, 13.8, 12.1, 14.5, 16.2],
    scissors: {
      lag: '約 2 季（軍民維修專案依驗收進度認列）',
      passThrough: '亞太窄體客機 C-Check 維修供不應求，推動民機維修工時報價穩步上揚。',
      fxUsd: '外籍廉航與租機商維修合約以美元計價，具正向美元曝險。',
      fxJpy: '受惠日韓與東南亞低成本航空機隊擴大委外大修需求。',
      sectorKpiTitle: '窄體機維修架次 × 光纖陀螺儀軍工進展',
      sectorKpiValue: '2025 營收 54.54 億 (+4.9%)｜EPS 0.99 元 (+48%)'
    },
    moats: [
      { title: '逾 70 年軍機與直升機維修底蘊', desc: '長期承接台灣陸海空軍與空勤總隊定翼機／旋翼機大修，現金流底盤穩健。' },
      { title: '亞太窄體民機維修樞紐', desc: '地理位置鄰近東北亞與東南亞 LCC 機隊，承接 A320/B737 定期翻修具地利優勢。' },
      { title: '自主研發光纖陀螺儀與無人機', desc: '跨入軍規慣性導航核心元件，切入國防自主高毛利零組件市場。' }
    ]
  },
  {
    code: '4572',
    name: '駐龍',
    islandId: 'aero_parts',
    sector: '航太製造與維保',
    tag: '波音機體結構件精兵 · 高毛利小股本',
    currency: 'NT$',
    price: 118.0,
    rev2025: 'NT$6.71 億',
    eps2025: 3.0,
    epsLabel: 'NT$3.00',
    divCash: 2.5,
    pe: 39.3,
    yield: 2.12,
    grossMargin: 33.5,
    roe: 9.8,
    payout: 83.3,
    payoutStability: 78,
    ocfToNetIncome: 128,
    capexRatio: 22,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 EPS 7.29 元；2025 受波音罷工與遞延去庫存影響營收年減 23%',
    returns12m: [0, -3.2, -5.8, -8.4, -10.2, -7.6, -9.1, -6.4, -4.8, -2.5, -3.9, -1.2, 0.8],
    scissors: {
      lag: '約 2 ~ 3 季（高度連動波音 737 MAX 實際月產能拉貨）',
      passThrough: '特殊航太金屬精密加工技術門檻極高，即使量縮仍能守住逾 30% 高毛利率。',
      fxUsd: '外銷比重逾九成且美元收款，美元升值有利毛利與業外匯兌。',
      fxJpy: '日圓影響極微，關鍵催化劑為波音 FAA 產能上限解除。',
      sectorKpiTitle: '波音 737 MAX 月交機數 × 特殊製程認證數',
      sectorKpiValue: '毛利率逾 33% 居台廠航太前段｜待波音拉貨回溫重啟彈性'
    },
    moats: [
      { title: '逾百項波音／Spirit 特殊製程認證', desc: '從板金成形、CNC 加工到熱處理表面塗裝一條龍自主完成，競爭對手難以複製。' },
      { title: '高毛利利基型結構件', desc: '聚焦高難度機身與起落架周邊金屬件，常態毛利率遠高於一般精密機械廠。' },
      { title: '波音復產高彈性純度', desc: '股本輕巧、財務零負債壓力，一旦波音月產量回升至 38~42 架，獲利反彈力道驚人。' }
    ]
  },
  {
    code: 'AIR',
    name: '空中巴士 Airbus',
    islandId: 'boeing_airbus',
    sector: '航太製造與維保',
    tag: '全球民航機市佔第一 · 逾萬架積壓訂單',
    currency: '€',
    price: 168.0,
    rev2025: '€73.42B',
    eps2025: 6.61,
    epsLabel: '€6.61',
    divCash: 2.0,
    pe: 25.4,
    yield: 1.19,
    grossMargin: 16.4,
    roe: 22.8,
    payout: 30.3,
    payoutStability: 74,
    ocfToNetIncome: 145,
    capexRatio: 36,
    source: 'Airbus FY2025 IFRS 年報',
    prevNote: 'FY24 營收 €69.20B｜EPS €5.36；FY25 EPS 年增 +23.3%',
    returns12m: [0, 2.4, 4.8, 6.2, 8.5, 7.1, 10.4, 12.6, 11.2, 14.8, 16.5, 18.0, 20.6],
    scissors: {
      lag: '約 4 ~ 8 季（飛機採長期目錄價與通膨調價公式交機認列）',
      passThrough: '雙寡頭定價權強，但受制於發動機與航電供應商零組件瓶頸限制交付增速。',
      fxUsd: '民航機以美元報價但歐洲總裝以歐元計成本，採多年期外匯避險鎖定 EUR/USD。',
      fxJpy: '日圓影響微弱，受亞太與歐美航空公司換機潮驅動。',
      sectorKpiTitle: '全年商務客機交付架數 × A320neo 積壓訂單',
      sectorKpiValue: 'FY2025 營收 €73.42B｜EPS €6.61，穩坐全球最大民航機製造商'
    },
    moats: [
      { title: 'A320neo / A321XLR 窄體機霸主', desc: '超長程單走道機改寫跨大西洋與亞太航網規則，市佔遙遙領先波音。' },
      { title: '逾十年能見度在手訂單', desc: '全球民航機雙寡頭壟斷結構，新進入者認證與資金壁壘近乎不可跨越。' },
      { title: 'SAF 100% 相容與氫能領跑', desc: '提前針對歐盟 ReFuelEU 法規推進 100% SAF 適航認證，強化歐美航司採購黏著度。' }
    ]
  },

  // ======================== 旅遊通路與高鐵 OTA ========================
  {
    code: '2731',
    name: '雄獅旅遊',
    islandId: 'lion_travel',
    sector: '旅遊通路與高鐵',
    tag: '台灣旅行社龍頭 · 2025 EPS 17.49 創高 · 高殖利率',
    currency: 'NT$',
    price: 164.0,
    rev2025: 'NT$300.28 億',
    eps2025: 17.49,
    epsLabel: 'NT$17.49',
    divCash: 12.8,
    pe: 9.4,
    yield: 7.8,
    grossMargin: 16.8,
    roe: 35.11,
    payout: 73.2,
    payoutStability: 82,
    ocfToNetIncome: 142,
    capexRatio: 12,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 283.00 億｜EPS 9.81 元；2025 擬配息 12.80 元創新高',
    returns12m: [0, 3.6, 7.2, 12.5, 10.8, 15.4, 19.8, 22.1, 20.5, 24.6, 27.8, 29.4, 33.2],
    scissors: {
      lag: '約 0.5 ~ 1 季（預收團費與機位切位差價於出團日認列）',
      passThrough: '轉型高端深度主題團與美學觀光列車，團費定價權顯著提升，帶動毛利率走升至 16.8%。',
      fxUsd: '歐美長程團地接與郵輪以美元／歐元報價，多採預購外匯鎖定毛利。',
      fxJpy: '日圓弱勢是超級引擎！2025 出國破 1,894 萬人次讓日本深度團量價齊揚（Song & Li 2008）。',
      sectorKpiTitle: '高毛利長程／鐵道占比 × 預收團費現金流',
      sectorKpiValue: '2025 營收破 300 億｜ROE 高達 35.11%｜現金殖利率逼近 7.8%'
    },
    moats: [
      { title: '鳴日號／海風號／山嵐號獨家鐵道 IP', desc: '壟斷台鐵美學觀光列車營運權，結合米其林星廚打造高毛利體驗護城河。' },
      { title: '最大出境規模與全球直營地接', desc: '在東京、北美、歐洲設直營分公司直接採購飯店遊覽車，省去中間抽成拉高毛利。' },
      { title: '輕資產負營運資金現金流模式', desc: '先收團費再付出團款，OCF 遠高於淨利，支撐高達 73% 以上豐厚現金配息。' }
    ]
  },
  {
    code: '2745',
    name: '五福旅遊',
    islandId: 'richmond_lifetour',
    sector: '旅遊通路與高鐵',
    tag: '日本線專家 · 2025 賺逾一個股本 (EPS 10.01)',
    currency: 'NT$',
    price: 102.0,
    rev2025: '約 NT$97.5 億',
    eps2025: 10.01,
    epsLabel: 'NT$10.01',
    divCash: 7.0,
    pe: 10.2,
    yield: 6.86,
    grossMargin: 15.2,
    roe: 32.4,
    payout: 69.9,
    payoutStability: 78,
    ocfToNetIncome: 135,
    capexRatio: 8,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收約 92 億｜EPS 9.07 元；2025 營收逼近百億、EPS 首破 10 元',
    returns12m: [0, 2.9, 6.1, 9.8, 8.4, 13.2, 16.5, 18.9, 17.2, 21.0, 23.4, 25.1, 27.6],
    scissors: {
      lag: '約 1 個月（航空機位配額與出團認列高度同步）',
      passThrough: '掌握東北亞航線穩定系列機位，團費隨旺季與郵輪檔期靈活定價。',
      fxUsd: '郵輪與歐美長程線涉美元報價，整體外匯敞口透過動態團費轉嫁。',
      fxJpy: '日本線為最核心營收金雞母，日圓低檔直接推升赴日參團意願與毛利率。',
      sectorKpiTitle: '日本線市佔 × 企業 MICE 獎勵團大單',
      sectorKpiValue: '2025 EPS 10.01 元｜ROE 逾 32%｜輕資產高配息代表'
    },
    moats: [
      { title: '深厚日韓航空配額關係', desc: '長期與航空雙雄及台灣虎航密切配額合作，賞櫻、賞楓旺季機位取得力強。' },
      { title: '極致輕資產營運槓桿', desc: '資本支出比率低於 10%，旺季營收放大直接轉化為驚人的 ROE 與配息能力。' },
      { title: '中南部與郵輪多元佈局', desc: '深耕高雄、台中出發航線與歌詩達／MSC 郵輪銷售，分散台北單一客源。' }
    ]
  },
  {
    code: '2743',
    name: '山富旅遊',
    islandId: 'richmond_lifetour',
    sector: '旅遊通路與高鐵',
    tag: '中南部包機＋郵輪專家 · AI 數位營運',
    currency: 'NT$',
    price: 74.5,
    rev2025: 'NT$67.19 億',
    eps2025: 3.94,
    epsLabel: 'NT$3.94',
    divCash: 3.0,
    pe: 18.9,
    yield: 4.03,
    grossMargin: 13.8,
    roe: 19.6,
    payout: 76.1,
    payoutStability: 70,
    ocfToNetIncome: 118,
    capexRatio: 10,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 68.37 億｜EPS 7.24 元；2025 業外與包機基期調整回穩',
    returns12m: [0, -1.5, 1.8, 3.2, -0.5, -2.8, 0.4, 2.1, -1.9, -3.5, -2.0, 0.6, 1.4],
    scissors: {
      lag: '約 1 個月（包機／郵輪切位風險集中於旺季檔期）',
      passThrough: '自有包機在旺季具超額利潤，但淡季需靠降價促銷消化餘位，毛利波動度較大。',
      fxUsd: '郵輪切位合約以美元計價，需嚴控匯率與載客達成率。',
      fxJpy: '日圓偏弱有利中南部直飛日本包機滿載。',
      sectorKpiTitle: '包機／郵輪銷售率 × 數位直客轉換率',
      sectorKpiValue: '2025 營收 67.19 億｜EPS 3.94 元｜高配息率 76%'
    },
    moats: [
      { title: '高雄／台中直飛包機利基', desc: '搶攻中南部出國免北上剛需，在區域市場建立高品牌心佔率。' },
      { title: '自研 AI 行程與機位控管系統', desc: '高度資訊化降低人工成本，提升散客與企業差旅即時報價效率。' },
      { title: '郵輪包船操作經驗豐富', desc: '深度參與基隆／高雄母港國際郵輪銷售，掌握銀髮與三代同堂客群。' }
    ]
  },
  {
    code: '5706',
    name: '鳳凰旅遊',
    islandId: 'phoenix_star',
    sector: '旅遊通路與高鐵',
    tag: '歐洲長程河輪專家 · 老牌高殖利率定存股',
    currency: 'NT$',
    price: 55.2,
    rev2025: '約 NT$29.5 億',
    eps2025: 3.39,
    epsLabel: 'NT$3.39',
    divCash: 2.8,
    pe: 16.3,
    yield: 5.07,
    grossMargin: 17.5,
    roe: 16.8,
    payout: 82.6,
    payoutStability: 90,
    ocfToNetIncome: 126,
    capexRatio: 15,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 31.45 億｜EPS 3.75 元；財務穩健、長年穩定配息',
    returns12m: [0, 1.1, 2.5, 4.2, 3.0, 5.1, 6.8, 5.9, 7.4, 8.2, 7.5, 9.1, 10.2],
    scissors: {
      lag: '約 1 ~ 2 季（歐洲長程團提前 3~6 個月報名收訂）',
      passThrough: '高消費歐洲河輪與金質旅遊團客群價格敏感度較低，毛利率穩定維持 17% 上下。',
      fxUsd: '以歐元與美元支付歐洲河輪及地接費用，歐元走勢影響團費報價。',
      fxJpy: '日圓影響度低於日系旅行社，反而在日圓波動時展現分散配置價值。',
      sectorKpiTitle: '歐洲長程團客單價 × 連續配息穩定度',
      sectorKpiValue: '2025 EPS 3.39 元｜配息率逾 82%｜旅遊股防禦配息標竿'
    },
    moats: [
      { title: '金質旅遊獎歐洲線金字招牌', desc: '深耕義大利、瑞士、土耳其與多瑙河河輪，鎖定高資產退休族群與回頭客。' },
      { title: '極佳財務結構與配息紀錄', desc: '帳上現金充裕且跨足小琉球旅宿與餐飲投資，抗景氣循環能力居同業前段。' },
      { title: 'Fly-Cruise 豪華長程郵輪操作力', desc: '具備歐洲地中海與北歐峽灣高單價郵輪包套專業，客單價突破十萬元。' }
    ]
  },
  {
    code: '2633',
    name: '台灣高鐵',
    islandId: 'thsr_ground',
    sector: '旅遊通路與高鐵',
    tag: '全台空鐵聯運骨幹 · 運量破 8,207 萬創高 · 防禦存股',
    currency: 'NT$',
    price: 26.2,
    rev2025: 'NT$546.48 億',
    eps2025: 1.17,
    epsLabel: 'NT$1.17',
    divCash: 1.15,
    pe: 22.4,
    yield: 4.39,
    grossMargin: 43.3,
    roe: 4.8,
    payout: 98.3,
    payoutStability: 95,
    ocfToNetIncome: 310,
    capexRatio: 58,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 531.85 億｜EPS 1.15 元；2025 旅運量突破 8,207 萬人次創新高',
    returns12m: [0, 0.8, 1.4, 2.2, 1.9, 3.1, 4.0, 3.6, 4.5, 5.2, 4.8, 5.9, 6.4],
    scissors: {
      lag: '票價受公共政策管制（幾乎無法隨電價即時調漲），獲利成長仰賴運量規模與高鐵假期聯票',
      passThrough: '高折舊、極高營業現金流（OCF/淨利 >300%），台電電價上調為主要成本變數。',
      fxUsd: '營運收入 100% 新台幣，幾乎無美元營運匯兌波動。',
      fxJpy: '向日本採購 N700ST 新世代列車以日圓計價，日圓偏弱反而降低購車資本支出！',
      sectorKpiTitle: '年旅運總人次 × 列車準點率 × 高鐵假期銷量',
      sectorKpiValue: '2025 運量破 8,207 萬人次創高｜配息率高達 98.3% 具類債券特質'
    },
    moats: [
      { title: '西部走廊獨家高速鐵路特許權', desc: '自然獨佔全台南北商務與觀光動脈，無直接同級競爭對手，護城河最寬。' },
      { title: '桃園機捷 × 飯店國旅最後一哩', desc: '無縫串接國際機場與全台星級飯店「高鐵假期」，承接國內外自由行剛需。' },
      { title: '超強現金流與近 100% 配息率', desc: '營運現金流極度穩定，連年穩定發放股利，為退休與法人防禦配置核心。' }
    ]
  },
  {
    code: 'BKNG',
    name: 'Booking Holdings',
    islandId: 'global_ota',
    sector: '旅遊通路與高鐵',
    tag: '全球訂房 OTA 霸主 · 超高毛利 · 巨額庫藏股',
    currency: 'US$',
    price: 4980.0,
    rev2025: 'US$26.92B',
    eps2025: 165.57,
    epsLabel: 'US$165.57',
    divCash: 35.0,
    pe: 30.1,
    yield: 0.7,
    grossMargin: 86.2,
    roe: 92.0,
    payout: 21.1,
    payoutStability: 84,
    ocfToNetIncome: 148,
    capexRatio: 5,
    source: 'SEC Form 10-K (FY2025/2024)',
    prevNote: 'FY24 營收 US$23.74B｜GAAP Diluted EPS US$172.69；FY25 淨利 US$5.40B',
    returns12m: [0, 3.1, 5.6, 8.2, 6.8, 11.4, 14.2, 16.9, 15.1, 18.6, 20.4, 22.8, 25.5],
    scissors: {
      lag: '即時（採房價抽成制，全球飯店房價通膨直接放大平台佣金營收！）',
      passThrough: '抗通膨完美商模：無需負擔油價與飯店水電人力，房價每漲 10% 佣金同步成長 10%。',
      fxUsd: '歐洲與亞洲訂房比重高，歐元／日圓相對美元走強有利換算營收。',
      fxJpy: '日圓便宜引爆全球旅客湧入日本，Agoda / Booking 亞洲間夜數高速成長。',
      sectorKpiTitle: '總預訂間夜數 (Room Nights) × 直客 App 占比',
      sectorKpiValue: 'FY2025 營收 US$26.92B (+13.4%)｜毛利率高達 86%'
    },
    moats: [
      { title: '全球雙邊網路效應霸權', desc: 'Booking.com + Agoda 匯聚數百萬旅宿與億級旅客評價（Xiang et al. 2015），中小飯店離不開其導流。' },
      { title: '極致輕資產高自由現金流', desc: '資本支出僅占營收約 2%~5%，連年鉅額回購股票大幅縮減股本推升每股盈餘。' },
      { title: 'Connected Trip AI 一站式生態', desc: '從訂房延伸至機票、租車、景點與支付，導入 AI 行程規劃大幅降低對外部搜尋引擎依賴。' }
    ]
  },

  // ======================== 飯店樂園與餐飲 ========================
  {
    code: '2707',
    name: '晶華國際酒店',
    islandId: 'silks_hotel',
    sector: '飯店樂園與餐飲',
    tag: '台灣飯店股王 · 商務＋餐飲＋精品收租三引擎',
    currency: 'NT$',
    price: 174.0,
    rev2025: 'NT$68.33 億',
    eps2025: 11.42,
    epsLabel: 'NT$11.42',
    divCash: 10.75,
    pe: 15.2,
    yield: 6.18,
    grossMargin: 31.8,
    roe: 28.5,
    payout: 94.1,
    payoutStability: 94,
    ocfToNetIncome: 138,
    capexRatio: 18,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 62.97 億｜EPS 10.57 元；2025 配息 10.75 元、配息率達 94.1%',
    returns12m: [0, 1.8, 3.4, 5.2, 4.6, 6.8, 8.9, 9.5, 8.1, 10.4, 11.8, 12.6, 14.5],
    scissors: {
      lag: '約 1 季（食材與薪資通膨透過自助餐調價與旺季商務房價轉嫁）',
      passThrough: '高端商務客與麗晶精品租金抗通膨力強，且較不受 Airbnb 共享旅宿替代衝擊（Zervas et al. 2017）。',
      fxUsd: '新台幣偏弱有利吸引外籍高階商務客來台消費與入住。',
      fxJpy: '日圓弱勢分流部分國旅，但台北晶華主攻國際商務與館內餐飲，防禦力居同業之冠。',
      sectorKpiTitle: '台北晶華平均房價 (ADR) × 麗晶精品租金收益率',
      sectorKpiValue: '2025 EPS 11.42 元 (+8%)｜現金殖利率逾 6.1%｜配息率 94%'
    },
    moats: [
      { title: '麗晶精品奢華商場穩定收租', desc: '地下一線國際精品商場提供超高毛利租金底氣，大幅平抑旅宿淡旺季波動。' },
      { title: '栢麗廳餐飲與外帶年菜品牌力', desc: '餐飲營收占比高且週轉快，搭配星級牛肉麵與禮盒零售把品牌變現到館外。' },
      { title: '晶英／捷絲旅輕資產管理輸出', desc: '以委託代管輸出團隊至台南、北投與各縣市，免背重土地資本卻享高 ROE。' }
    ]
  },
  {
    code: '2748',
    name: '雲品國際',
    islandId: 'fdc_hotel',
    sector: '飯店樂園與餐飲',
    tag: '日月潭頂級溫泉 · 君品 Collection 輕資產代管王',
    currency: 'NT$',
    price: 53.5,
    rev2025: 'NT$24.25 億',
    eps2025: 2.17,
    epsLabel: 'NT$2.17',
    divCash: 2.0,
    pe: 24.7,
    yield: 3.74,
    grossMargin: 34.2,
    roe: 12.4,
    payout: 92.2,
    payoutStability: 84,
    ocfToNetIncome: 145,
    capexRatio: 24,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 24.36 億｜EPS 3.13 元；2025 持續擴張委託代管據點',
    returns12m: [0, -0.8, 0.5, 1.9, -1.2, -3.4, -2.1, -0.6, -2.8, -1.5, 0.2, 1.4, 2.1],
    scissors: {
      lag: '約 1 ~ 2 季（宴會桌價與頂級溫泉房價隨原物料與人事微調）',
      passThrough: '透過「君品 Collection」輕資產代管免除建築折舊，將資本集中於高毛利餐飲與品牌服務。',
      fxUsd: '受外籍自由行與高端商務宴會回流度影響。',
      fxJpy: '2025 國人赴日旅遊大爆發對台灣破萬元高價溫泉房造成直接比價競爭壓力。',
      sectorKpiTitle: '日月潭 ADR 房價 × 君品 Collection 委託據點數',
      sectorKpiValue: '毛利率逾 34%｜委託經營全台逾 20 處莊園與古蹟宴會場域'
    },
    moats: [
      { title: '日月潭稀缺湖景頂級溫泉資產', desc: '坐擁全台指標觀光地景，長年維持破萬元平均房價天花板。' },
      { title: '君品 Collection 輕資產複製模式', desc: '將高端婚宴與餐飲管理輸出至全台特色莊園與古蹟，大幅降低重資本風險。' },
      { title: '雲朗集團跨國義大利莊園串聯', desc: '結合集團歐洲莊園與米其林星廚資源，鞏固台灣頂端消費會員黏著度。' }
    ]
  },
  {
    code: '2739',
    name: '寒舍餐旅',
    islandId: 'humble_royal',
    sector: '飯店樂園與餐飲',
    tag: '台北信義會展贏家 · 喜來登／艾美／礁溪寒沐',
    currency: 'NT$',
    price: 46.5,
    rev2025: 'NT$51.70 億',
    eps2025: 2.36,
    epsLabel: 'NT$2.36',
    divCash: 1.5,
    pe: 19.7,
    yield: 3.23,
    grossMargin: 36.8,
    roe: 14.5,
    payout: 63.6,
    payoutStability: 68,
    ocfToNetIncome: 158,
    capexRatio: 30,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 50.33 億｜EPS 5.39 元（含業外基期）；2025 本業營收續增 +2.7%',
    returns12m: [0, 1.2, 2.8, 1.5, -0.9, 2.4, 4.8, 3.2, 1.9, 3.6, 5.1, 4.4, 6.2],
    scissors: {
      lag: '約 1 季（展覽檔期動態拉高房價，平時受食材與租賃折舊成本牽動）',
      passThrough: '台北核心商圈受惠 COMPUTEX、國際演唱會與商務訪台，具備高度動態漲價彈性。',
      fxUsd: '國際萬豪會員系統以美元結算分潤，外籍商務客回流直接推升 RevPAR。',
      fxJpy: '礁溪寒沐溫泉館受國人赴日泡湯分流影響，台北館則受惠國際會展抗跌。',
      sectorKpiTitle: '台北館 RevPAR × 國際商務客住房占比',
      sectorKpiValue: '2025 營收 51.70 億創高｜台北喜來登與寒舍艾美稱霸信義／中正商圈'
    },
    moats: [
      { title: '萬豪國際集團 (Marriott) 導流紅利', desc: '掛牌喜來登與艾美品牌直接串接全球億級萬豪常客系統，大幅降低單打獨鬥獲客成本。' },
      { title: '台北會展與科技總部黃金地段', desc: 'COMPUTEX 與外資科技高層訪台首選據點，高檔商務房價支撐力強。' },
      { title: '館內米其林中餐與自助餐實力', desc: '請客樓與十二廚高人氣餐飲挹注穩定本地內需現金流。' }
    ]
  },
  {
    code: '2727',
    name: '王品集團',
    islandId: 'dutyfree_dining',
    sector: '飯店樂園與餐飲',
    tag: '台灣連鎖餐飲霸主 · 毛利率 47.5% · 超額配息 16.12 元',
    currency: 'NT$',
    price: 238.0,
    rev2025: 'NT$234.50 億',
    eps2025: 16.02,
    epsLabel: 'NT$16.02',
    divCash: 16.12,
    pe: 14.9,
    yield: 6.77,
    grossMargin: 47.46,
    roe: 27.08,
    payout: 100.6,
    payoutStability: 92,
    ocfToNetIncome: 146,
    capexRatio: 26,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 222.70 億｜EPS 15.66 元；2025 擬配息 16.12 元創歷史新高',
    returns12m: [0, 1.5, 3.1, 4.8, 6.2, 5.4, 7.9, 9.6, 11.2, 10.4, 12.8, 14.1, 16.5],
    scissors: {
      lag: '約 0.5 ~ 1 季（透過菜單改版與高毛利鍋物／燒肉品牌組合即時轉嫁食材通膨）',
      passThrough: '全台最大規模採購議價力＋中央廚房標準化，讓毛利率穩居 47.46% 超高水準。',
      fxUsd: '進口美牛、澳牛與海鮮以美元計價，台幣升值直接降低食材採購成本。',
      fxJpy: '日圓影響極微，且台灣內需假日聚餐剛需較不受出國逆差拖累。',
      sectorKpiTitle: '同店營收成長 (SSSG) × 台灣事業群營益率',
      sectorKpiValue: '2025 營收 234.5 億創高｜EPS 16.02 元｜現金殖利率 ~6.8%'
    },
    moats: [
      { title: '逾 20 品牌全價格帶矩陣', desc: '橫跨平價石二鍋到頂級和牛燒肉與鐵板燒，完整鎖定百貨與觀光商圈聚餐人潮。' },
      { title: '千萬級王品瘋美食會員生態', desc: '高黏著度 App 點數跨品牌導流，大幅降低新品牌拓店行銷費用。' },
      { title: '超強現金流與 100% 配息率', desc: '收現快、存貨週轉極快，2025 年度大方配發 16.12 元現金股利回饋股東。' }
    ]
  },
  {
    code: '1268',
    name: '漢來美食',
    islandId: 'dutyfree_dining',
    sector: '飯店樂園與餐飲',
    tag: '島語頂級自助餐爆款 · 連兩年賺逾一股本',
    currency: 'NT$',
    price: 158.0,
    rev2025: '逾 NT$62.0 億',
    eps2025: 10.12,
    epsLabel: 'NT$10.12',
    divCash: 7.8,
    pe: 15.6,
    yield: 4.94,
    grossMargin: 45.8,
    roe: 24.6,
    payout: 77.1,
    payoutStability: 88,
    ocfToNetIncome: 138,
    capexRatio: 28,
    source: '公開資訊觀測站 MOPS 2025 合併財報',
    prevNote: '2024 營收 59.30 億｜EPS 10.06 元；2025 續賺逾一股本',
    returns12m: [0, 2.0, 3.8, 5.1, 4.4, 6.9, 8.5, 10.2, 9.4, 11.6, 13.0, 12.4, 14.8],
    scissors: {
      lag: '約 1 季（頂級自助餐單價具強大品牌定價權，有效吸收海鮮與食材通膨）',
      passThrough: '「島語」高客單價定位搭配一位難求訂位熱度，毛利率維持 45% 以上高水準。',
      fxUsd: '進口帝王蟹、雪場蟹與和牛採美元／日圓報價，匯率波動透過季節菜單調配緩衝。',
      fxJpy: '日圓偏弱反而降低部分日本進口高檔海鮮與酒水採購成本。',
      sectorKpiTitle: '島語／海港單店月營收 × 展店進度',
      sectorKpiValue: '2025 EPS 10.12 元｜連續兩年賺逾一股本｜南北大店陸續開出'
    },
    moats: [
      { title: '島語自助餐現象級品牌護城河', desc: '以「一餐檯搭一佐餐酒」重塑頂級 Buffet 標準，訂位長期秒殺帶動超高翻桌效率。' },
      { title: '漢來海港 × 名人坊雙星級布局', desc: '兼顧大型商場高現金流自助餐與米其林星級粵菜宴會，涵蓋觀光與商務聚餐。' },
      { title: '南北大百貨與南港漢來飯店綜效', desc: '卡位台北南港展覽館、桃園與高雄核心商圈，承接科技展覽與演唱會觀光財。' }
    ]
  }
];

export const PRESET_COMBOS = [
  { id: 'airlines', label: '✈️ 航空四雄 PK', codes: ['2618', '2610', '6757', '2646'] },
  { id: 'agencies', label: '🧳 出境旅行社三傑', codes: ['2731', '2745', '5706'] },
  { id: 'hotels', label: '🏨 飯店餐飲高息王', codes: ['2707', '2727', '1268', '2748'] },
  { id: 'chain', label: '🌐 航太×貨運×高鐵全鏈', codes: ['2645', '5609', '2633', 'BKNG'] }
];

export const PRICE_DRIVERS = [
  {
    icon: '⛽',
    title: '國際航油與 ReFuelEU SAF 法規',
    impact: '航空 / 航太 / 旅行社',
    horizon: '1 ~ 1.5 季傳導',
    desc: '航油占航空成本 25%~35%。實證顯示全產業油價衝擊有 >50% 轉嫁至票價（Koopmans & Lieshout 2016），避險僅降 EBIT 波動；歐盟 ReFuelEU（2025 2% ➔ 2050 70%）正推升歐線長期合規成本。'
  },
  {
    icon: '💱',
    title: 'USD/TWD 與 JPY/TWD 雙匯率剪刀差',
    impact: '全產業鏈核心變數',
    horizon: '即時 ~ 1 季',
    desc: '美元牽動航空油料、租機與航太外銷毛利；日圓貶值則直接引爆國人赴日旅遊熱潮（虎航、雄獅、五福大受惠），卻同步擠壓台灣高端溫泉與國旅住房（Song & Li 2008）。'
  },
  {
    icon: '🛩️',
    title: '波音／空巴交機遞延與引擎檢修',
    impact: '航太製造 / MRO / 航空',
    horizon: '中期 2 ~ 4 季',
    desc: '新機延交限制全球航空運能擴張，反而支撐機票高檔並引爆舊機延役商機（長榮航太、亞航 MRO 滿載），但上游結構件廠（駐龍、漢翔）則需度過波音拉貨遞延陣痛。'
  },
  {
    icon: '🌐',
    title: '地緣政治領空與美中關稅（T86 條款）',
    impact: '航空貨運 / 歐美長程線',
    horizon: '即時事件衝擊',
    desc: '俄烏領空禁飛拉長歐洲航線飛行時間與油耗；美國對小額免稅包裹 (T86) 與 AI 伺服器關稅政策，直接決定華航、長榮航與中菲行／台驊的高價空運需求。'
  },
  {
    icon: '🛂',
    title: '觀光逆差、兩岸政策與鄰國簽證戰',
    impact: '台灣飯店 / 樂園 / 免稅',
    horizon: '結構性長線因子',
    desc: '2025 出入境逆差達 1,037 萬人次（約 NT$7,010 億），日韓東南亞免簽搶客與兩岸團客進度直接決定台灣旅宿與樂園能否迎來入境客流補齊。'
  },
  {
    icon: '🦠',
    title: '重大公衛疫情、強震與極端氣候',
    impact: '郵輪 / 航空 / 東部旅宿',
    horizon: '突發黑天鵝',
    desc: '航旅與郵輪屬高度群聚與交通依賴產業（Gössling et al. 2021），傳染病、強震（如花蓮地震影響東部鐵公路）與颱風停飛會造成立即性退訂與固定成本壓力。'
  }
];

export const TOURISM_SERIES = {
  years: [
    { year: '2019 疫前巔峰', inbound: 1186.4, outbound: 1710.1, note: '史上來台最高 1,186 萬人次' },
    { year: '2023 疫後首年', inbound: 648.7, outbound: 1179.6, note: '來台恢復 55%／出國恢復 69%' },
    { year: '2024 加速復甦', inbound: 785.8, outbound: 1685.0, note: '來台 +21.1%／出國逼近疫前' },
    { year: '2025 官方實績', inbound: 857.5, outbound: 1894.4, note: '出國創歷史新高！逆差 1,037 萬人' },
    { year: '2030 政策目標', inbound: 1000.0, outbound: null, note: '政府設定來台千萬人次目標' }
  ],
  hubStats: [
    { label: '2025 來台旅客', value: '857.5 萬', sub: '年增 +9.1%（恢復至 2019 年 72.3%）', tone: 'blue' },
    { label: '2025 國人出國', value: '1,894.4 萬', sub: '年增 +12.4% 創歷史新高（觀光署口徑）', tone: 'red' },
    { label: '桃園機場年旅運', value: '衝破 5,000 萬', sub: '2026 估超越疫前 4,869 萬高峰｜T3 進度 >91%', tone: 'amber' },
    { label: '台灣高鐵年運量', value: '8,207 萬+', sub: '2025 創歷史新高，串接機捷與國旅最後一哩', tone: 'green' }
  ],
  deficitSummary: '2025 年出入境人次差距達 1,037 萬人次，依 2024 年平均消費推估觀光逆差約 NT$7,010 億元（註：VisitBritain 估算台灣出國約 1,440 萬，本平台統一採交通部觀光署官方統計 1,894.4 萬）。此「出境旺、入境弱」結構直接推升雄獅 (EPS 17.49)、五福 (EPS 10.01) 與台灣虎航 (EPS 5.37) 創佳績，同時迫使國內飯店轉向商務會展（晶華、寒舍）與輕資產餐飲代管（雲品、王品）突圍。'
};

export const FOCUS_NEWS = [
  {
    date: '2026-12-01',
    tag: '航網擴張',
    tagColor: '#15803d',
    title: '長榮航空正式開航「台北－印度德里」每週 5 班，搶攻科技設廠與北美—印度轉機大餅',
    summary: '中斷 6 年台印直航重啟，長榮航成為台灣唯一直飛印度國籍航空，精準卡位台灣科技業赴印商務剛需與每年近 900 萬人次的北美—印度跨洲轉機市場。',
    stocks: ['2618', '2645'],
    impact: '利多長榮航軸輻轉機密度與商務艙收益，擴大桃園樞紐價值。'
  },
  {
    date: '2026-12-02',
    tag: '機場樞紐',
    tagColor: '#0284c7',
    title: '桃園機場 2026 年旅運量估衝破 5,000 萬人次超越疫前巔峰，第三航廈總進度破 91%',
    summary: '受惠國際觀光與科技商務雙升溫，桃機年旅運正式超越 2019 年 4,869 萬歷史高點；T3 北登機廊廳率先啟用並定調以國籍航空進駐為主，全力舒緩尖峰壅塞。',
    stocks: ['2618', '2610', '2646', '2633'],
    impact: '大幅舒緩樞紐壅塞外部性（Mayer & Sinai 2003），利多航空四雄轉機與機捷／高鐵接駁運量。'
  },
  {
    date: '2026-03-25',
    tag: '財報亮點',
    tagColor: '#db6a41',
    title: '出國潮引爆獲利！雄獅 2025 EPS 飆 17.49 元、配息 12.8 元；五福 EPS 破 10 元',
    summary: '受惠 2025 年國人出國衝破 1,894 萬人次歷史新高，雄獅營收突破 300 億元、ROE 高達 35.11%，大方配發 12.8 元現金股利；五福亦賺逾一個股本。',
    stocks: ['2731', '2745', '5706'],
    impact: '印證出境大潮下輕資產旅行社極高的營運槓桿與高殖利率吸引力。'
  },
  {
    date: '2026-03-18',
    tag: 'AI 空運紅利',
    tagColor: '#0f766e',
    title: '華航 2025 營收／淨利／EPS 三創歷史新高！AI 伺服器貨運年增逾 10% 成關鍵推手',
    summary: '華航全年貨運營收達 668.31 億元穩居全台第一，長榮航亦靠北美客運與 AI 急單連兩年營收破 2,200 億元；中菲行受惠科技空運 EPS 跳升至 8.00 元。',
    stocks: ['2610', '2618', '5609', '2636'],
    impact: 'AI 伺服器跨太平洋高運價急件成為台灣航空與貨代業抗客運淡季的核心護城河。'
  },
  {
    date: '2026-02-15',
    tag: '減碳法規',
    tagColor: '#d99a2b',
    title: '歐盟 ReFuelEU 2% SAF 強制上路滿周年，航空業面對長期減碳與票價轉嫁考題',
    summary: 'EASA 報告顯示 2024 年歐盟航空 SAF 實際占比僅 0.6%，距 2030 年 6%、2035 年 20% 仍有龐大產能缺口；歐洲線比重高之航司加速評估長約與票價轉嫁策略。',
    stocks: ['2610', '2618', 'AIR'],
    impact: '長期墊高歐美線合規成本，但加速新世代省油寬體機（A350/B787）汰換優勢。'
  },
  {
    date: '2026-01-27',
    tag: '總體逆差',
    tagColor: '#e11d48',
    title: '2025 台灣觀光逆差推估達 NT$7,010 億！飯店餐飲轉向商務會展與內需餐飲突圍',
    summary: '觀光署公布 2025 來台 857 萬 vs 出國 1,894 萬，差距逾千萬人次；在國旅外流考驗下，晶華 (EPS 11.42)、王品 (EPS 16.02) 與漢來美食 (EPS 10.12) 憑商務、租金與餐飲內需逆勢創佳績。',
    stocks: ['2707', '2727', '1268', '2748', '2739'],
    impact: '凸顯國內飯店餐飲分化：具備都會商務、商場收租與爆款餐飲護城河者完勝純國旅景區。'
  }
];
