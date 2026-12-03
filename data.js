export const HEX_R = 2.02;
export const HEX_SPACING = 2.34;

/**
 * 全球與台灣 航空 × 觀光旅遊產業鏈 20 座 3D 六角浮島資料庫
 * 空間地理配置（西 ➔ 東）：
 *   q = -2      ：上游航太製造與能源（波音/空巴、漢翔引擎零組件、航空燃油 SAF、長榮航太 MRO）
 *   q = -1 ~ 0  ：中游航空運輸與樞紐（長榮航、華航、台灣虎航、星宇航空、桃園機場免稅、空廚地勤）
 *   q = 1       ：下游旅遊通路與郵輪（雄獅、山富/五福、鳳凰/燦星、國際郵輪、全球 OTA 平台）
 *   q = 2       ：終端飯店與主題樂園（晶華、雲品、寒舍/老爺、六福/劍湖山摩天輪、免稅餐飲）
 */
export const ISLANDS = [
  // ======================== 1. 航太製造與能源（上游） ========================
  {
    id: 'boeing_airbus',
    num: '01',
    ticker: 'BA / AIR.PA',
    name: '波音 & 空中巴士',
    subtitle: 'BOEING · AIRBUS COMMERCIAL',
    district: '上游航太・全球民航機雙寡頭',
    category: '航太製造',
    landmark: 'aircraft_factory',
    q: -2,
    r: 0,
    accentColor: '#3b69b8',
    deckColor: '#e2eaf7',
    metrics: '在手未交機訂單 >14,000 架｜交機遞延反推升航空票價與維修需求',
    transit: '產業連動：新機交機瓶頸使全球機隊運力吃緊 ➔ 有利航空公司維持高票價、並引爆台廠航太維修大單',
    summary: '掌握全球逾九成民航客機製造的雙寡頭！空中巴士 (A320neo / A350) 市佔領先、波音 (737 MAX / 787) 積極重整產能。龐大的交機積壓訂單直接造就台灣航太零組件廠逾十年的長線能見度。',
    items: [
      { title: 'A350 / B787 寬體長程客機', tag: '複材新世代', desc: '大量採用碳纖維複合材料，較舊型客機省油 20%~25%，長榮與星宇主力採購機型。' },
      { title: 'A321neo / B737 MAX 窄體機', tag: '區域主力', desc: '主攻亞太日韓與歐美中短程航線，全球累積訂單超過一萬架。' },
      { title: '交機遞延的雙面效應', tag: '投資眉角', desc: '新機延遲交機迫使舊機延長服役，直接帶旺長榮航太、亞航與漢翔的高毛利售後維修零件。' }
    ]
  },
  {
    id: 'aero_parts',
    num: '02',
    ticker: '2634 / 8222 / 4572',
    name: '漢翔・寶一・駐龍航太群',
    subtitle: 'AIDC · JPP · DREWLOONG · GE',
    district: '上游零組件・引擎葉片與機身結構',
    category: '航太製造',
    landmark: 'jet_engine',
    q: -2,
    r: 1,
    accentColor: '#4a77c4',
    deckColor: '#e5ecf8',
    metrics: '毛利率 15% ~ 32%｜切入 GE / Safran LEAP 引擎與波音空巴一階鏈',
    transit: '代表台廠：漢翔(2634 台灣航太龍頭)、寶一(8222 引擎高溫段)、駐龍(4572 波音機身)、千附精密(6829)',
    summary: '台灣航太精密製造國家隊！航太認證週期動輒 5~10 年、客戶黏著度極高，一旦打入 GE、Rolls-Royce、Safran 引擎熱段零組件或波音機身結構，即享有長達數十年的穩定長約與售後備品商機。',
    items: [
      { title: '漢翔航空 (2634) 民機＋軍機雙軌', tag: '台灣航太龍頭', desc: '承製空中巴士與波音發動機機匣與機身複材，同時握有勇鷹高教機維保長約。' },
      { title: '寶一 (8222) / 晟田 (4541) 引擎核心', tag: 'LEAP 引擎鏈', desc: '專攻航空發動機燃燒室、冷卻片與高溫鎳基合金精密加工，受惠全球新引擎換裝潮。' },
      { title: '駐龍 (4572) / 豐達科 (3004)', tag: '結構件與扣件', desc: '駐龍深耕波音機體結構件；豐達科為亞洲唯一切入全球四大引擎廠航太扣件大廠。' }
    ]
  },
  {
    id: 'jet_fuel',
    num: '03',
    ticker: '6505.TW / Jet A-1',
    name: '航空燃油與永續燃油 SAF',
    subtitle: 'JET A-1 · SUSTAINABLE AVIATION FUEL',
    district: '上游能源・航空業最大成本變數',
    category: '航太製造',
    landmark: 'fuel_depot',
    q: -2,
    r: 2,
    accentColor: '#d99a2b',
    deckColor: '#f2ead6',
    metrics: '航油佔航空營運成本 25%~35%｜油價每跌 $10/桶大幅拉升航空 EPS',
    transit: '淨零轉型：歐盟與國際民航組織強制逐年提高永續航空燃油 (SAF) 添加比例，台塑化加速認證佈局',
    summary: '決定航空股獲利彈性的「頭號成本開關」！航空燃油 (Jet A-1) 與新加坡航空煤油裂解價差，搭配美元兌台幣匯率，直接牽動長榮航、華航與虎航每一季的毛利率與淨利表現。',
    items: [
      { title: '新加坡航空燃油報價連動', tag: '毛利核心開關', desc: '當國際油價溫和回落而客運票價維持高檔，航空公司將迎來最甜美的獲利爆發期。' },
      { title: '永續航空燃油 (SAF) 減碳潮', tag: 'ESG 強制規範', desc: '以廢棄食用油 (UCO) 與生質原料提煉，可減碳高達 80%，成為歐美航線必備入場券。' },
      { title: '台塑化 (6505) 航油供應', tag: '國內航油主力', desc: '供應桃園機場主要航空燃油，並積極推進共煉技術切入 SAF 永續航空燃油市場。' }
    ]
  },
  {
    id: 'aero_mro',
    num: '04',
    ticker: '2645 / 2630',
    name: '長榮航太・亞航 MRO',
    subtitle: 'EGAT · AIR ASIA MRO',
    district: '上游維保・機體大修與客改貨機',
    category: '航太製造',
    landmark: 'mro_hangar',
    q: -1,
    r: -1,
    accentColor: '#36759c',
    deckColor: '#e2eef4',
    metrics: '毛利率 ~20%｜全球前十大第三方 MRO｜舊機延役最大受益者',
    transit: '雙引擎業務：高毛利機體維修 (維修佔比 >75%) ＋ 航太零組件製造（波音改裝貨機／無人機）',
    summary: '波音與空巴新機交機越慢，全球航空公司就越必須延長舊機壽命——這讓具備 FAA/EASA 國際認證的「長榮航太 (2645)」成為最大贏家！機棚排程滿載、議價能力強，並切入無人機與衛星結構製造。',
    items: [
      { title: '長榮航太 (2645) 機體與引擎大修', tag: '全球前十 MRO', desc: '承接波音 787/777、空巴 A350 及國際航空客戶機體翻修，維修報價穩步調漲。' },
      { title: '客機改貨機 (P2F) 高階改裝', tag: '高門檻工程', desc: '與以色列航太 IAI 合作波音 777 客改貨認證，搶佔電商與半導體長線空運改裝需求。' },
      { title: '亞航 (2630) 軍機維修與光纖陀螺儀', tag: '軍民雙軌', desc: '深耕台灣軍機與直昇機大修，並承接亞太區窄體民航機 C-Check 定期維修。' }
    ]
  },

  // ======================== 2. 航空運輸與樞紐（中游） ========================
  {
    id: 'eva_air',
    num: '05',
    ticker: '2618.TW',
    name: '長榮航空',
    subtitle: 'EVA AIRWAYS · 2618',
    district: '中游航空・北美轉機與五星客運王',
    category: '航空運輸',
    landmark: 'eva_hub',
    q: -1,
    r: 0,
    accentColor: '#1f8a5b',
    deckColor: '#e0f1e8',
    metrics: 'SKYTRAX 五星航空｜北美航點台灣最多｜高股息現金牛',
    transit: '獲利密碼：高毛利北美商務艙＋東南亞經台北轉機北美＋台灣 AI 伺服器高運價急件空運',
    summary: '台灣客運與獲利規模雙冠王！長榮航憑藉密集的北美航網（洛杉磯、舊金山、紐約、西雅圖、休士頓等）與頂級服務口碑，成功鎖定高單價商務客與東南亞轉機人潮，同時掌握 AI 伺服器空運高運價紅利。',
    items: [
      { title: '北美長程黃金航線霸主', tag: '高票價護城河', desc: '每周飛往北美逾 80 班次，皇璽桂冠艙載客率極高，支撐整體客運單位收益。' },
      { title: 'AI 伺服器與電商高價貨運', tag: '客貨雙引擎', desc: '9 架波音 777F 全貨機搭配客機腹艙，精準卡位台灣半導體與 AI 伺服器出貨急單。' },
      { title: 'B787 與 A350-1000 新世代機隊', tag: '節油升級', desc: '陸續引進超省油旗艦寬體機，大幅降低長程航線油耗並提升旅客體驗。' }
    ]
  },
  {
    id: 'china_airlines',
    num: '06',
    ticker: '2610.TW',
    name: '中華航空',
    subtitle: 'CHINA AIRLINES · 2610',
    district: '中游航空・台灣最大航空貨運王者',
    category: '航空運輸',
    landmark: 'cal_cargo',
    q: -1,
    r: 1,
    accentColor: '#8c569c',
    deckColor: '#efe6f5',
    metrics: '全貨機機隊台灣第一 (777F + 747F)｜天合聯盟歐美澳廣域航網',
    transit: '核心優勢：全台最龐大航空貨運運能（佔營收近三成）＋ 歐洲/大洋洲直飛航點優勢',
    summary: '台灣歷史最悠久、航空貨運運能最龐大的旗艦航空！除了歐美日澳綿密客運航網與天合聯盟優勢，其龐大的波音 777F/747F 全貨機機隊在台灣 AI 科技業出口旺季展現驚人的獲利爆發力。',
    items: [
      { title: '台灣最大全貨機艦隊', tag: '貨運市佔第一', desc: '專精半導體曝光機、精密溫控醫藥與 AI 伺服器跨洲急件運輸，運價具高度彈性。' },
      { title: '歐洲與紐澳直飛航點領先', tag: '長程佈局', desc: '直飛法蘭克福、阿姆斯特丹、維也納、羅馬、布拉格與雪梨／布里斯本，搶攻長程深度遊。' },
      { title: '控股台灣虎航 (6757) 綜效', tag: '集團雙品牌', desc: '結合華航全服務與子公司虎航低成本雙品牌，完整覆蓋商務客與精打細算自由行族群。' }
    ]
  },
  {
    id: 'tigerair_tw',
    num: '07',
    ticker: '6757.TW',
    name: '台灣虎航',
    subtitle: 'TIGERAIR TAIWAN · 6757',
    district: '中游航空・日韓低成本航空獲利黑馬',
    category: '航空運輸',
    landmark: 'tiger_gate',
    q: 0,
    r: -1,
    accentColor: '#e87c24',
    deckColor: '#f8ebdc',
    metrics: '毛利率 >30%｜ROE >40%｜日本逾 20 個航點稱霸全台',
    transit: '神級定位：全台唯一純低成本航空 (LCC)，獨家直飛日本眾多二三線機場，包機＋散客通吃',
    summary: '台灣航空股中最具獲利爆發力與高股息魅力的純 LCC 霸主！專注航程 4 小時內黃金圈（日本、韓國、澳門、泰國），擁有全台最密的日本二三線直飛航點，單一 A320 機隊維修簡化、載客率長年突破 85%！',
    items: [
      { title: '日本二三線獨飛航點霸權', tag: '護城河最深', desc: '獨飛岡山、佐賀、花卷、秋田、高知、福島等地，幾乎無同業競爭且與旅行社包機雙贏。' },
      { title: '單一機型與高附加服務收入', tag: '極致成本控管', desc: '全機隊採 A320/A320neo，透過選位、托運行李、機上餐與免稅品拉高純利潤。' },
      { title: '高配息與高週轉率', tag: '高 ROE 標竿', desc: '航程短、每日飛機起降架次高，受惠日圓匯率與台日旅遊熱潮創造驚人股東報酬率。' }
    ]
  },
  {
    id: 'starlux',
    num: '08',
    ticker: '2646.TW',
    name: '星宇航空',
    subtitle: 'STARLUX AIRLINES · 2646',
    district: '中游航空・精品航空與北美轉機新星',
    category: '航空運輸',
    landmark: 'starlux_hq',
    q: 0,
    r: 0,
    accentColor: '#b58d3d',
    deckColor: '#f3eee2',
    metrics: '全機隊新世代空巴 (A350/A330neo/A321neo)｜精品高票價定位',
    transit: '戰略擴張：佈局洛杉磯、舊金山、西雅圖並開闢美國中岸與歐洲航點，攜手阿拉斯加航空聯營',
    summary: '以「航空界精品」改寫台灣航空市場的成長新星！全面採用最新一代空中巴士省油機隊，提供頭等艙、胡同燒肉機上餐與高質感設計美學，隨著 A350 陸續交機與跨太平洋轉機網成型，規模經濟加速顯現。',
    items: [
      { title: '全空巴新世代低油耗機隊', tag: '節能高效率', desc: '機齡全台最年輕，A350-900/1000 與 A330neo 兼顧長程燃油效率與頂級客艙靜謐度。' },
      { title: '北美 × 東南亞轉機樞紐戰略', tag: '成長主軸', desc: '與美國阿拉斯加航空深度聯營，將東南亞旅客經桃園轉往北美各大內陸城市。' },
      { title: '跨界品牌聯名與高黏著粉絲', tag: '精品溢價', desc: '結合史努比主題航班、米其林星廚機上餐與玉山聯名卡，打造超高品牌忠誠度。' }
    ]
  },
  {
    id: 'tpe_airport',
    num: '09',
    ticker: 'TPE T1/T2/T3',
    name: '桃園機場與航空城',
    subtitle: 'TAOYUAN INTL AIRPORT HUB',
    district: '中游樞紐・東亞黃金轉機門戶',
    category: '航空運輸',
    landmark: 'airport_hub',
    q: 0,
    r: 1,
    accentColor: '#0284c7',
    deckColor: '#e1f0f8',
    metrics: '年旅運目標 8,200 萬人次｜T3 第三航廈陸續啟用｜東亞 4 小時航程核心',
    transit: '地理奇蹟：飛抵東京、首爾、香港、馬尼拉、新加坡平均僅 2.5~4 小時，天然跨太平洋轉運站',
    summary: '台灣連結全球航空與觀光產業的「物理心臟」！隨著第三航廈北登機廊廳與主體工程推進，加上航空城自由貿易港區冷鏈與免稅商場擴張，將大幅舒緩停機坪瓶頸並釋放轉機與免稅消費動能。',
    items: [
      { title: '第三航廈 (T3) 擴容大計', tag: '運能倍增', desc: '英國名師打造波浪雲頂美學航廈，完工後大幅增加登機門與年旅客承載量。' },
      { title: '東亞跨太平洋轉機樞紐', tag: '地緣紅利', desc: '承接東南亞逾 6 億人口往返北美之轉機人潮，讓台籍三雄航網效益倍增。' },
      { title: '免稅購物與貴賓室經濟', tag: '高客單變現', desc: '昇恆昌與采盟進駐精品免稅、菸酒與台灣伴手禮，把出境等待時間轉化為高毛利零售。' }
    ]
  },
  {
    id: 'global_air_catering',
    num: '10',
    ticker: 'DAL / UAL / ANA / 空廚',
    name: '國際航空聯盟與空廚地勤',
    subtitle: 'STAR ALLIANCE · SKYTEAM · CATERING',
    district: '中游配套・全球航網與機上餐食',
    category: '航空運輸',
    landmark: 'catering_hub',
    q: -1,
    r: 2,
    accentColor: '#3a9ea5',
    deckColor: '#e0f0f0',
    metrics: '美股達美 (DAL) / 聯合 (UAL) 獲利領先｜空廚日產數萬份機上餐',
    transit: '關鍵配套：長榮空廚、華膳空廚、高雄空廚、桃園航勤＋國際航空聯盟代碼共享聯營',
    summary: '支撐全球每趟航班準時起飛的幕後神經網！涵蓋國際航空巨頭（達美航空、聯合航空、全日空 ANA）的跨國代碼共享合作，以及台灣兩大空廚與地勤系統，將航運與食品加工無縫銜接。',
    items: [
      { title: '達美 (DAL) / 聯合 (UAL) / ANA', tag: '國際風向球', desc: '歐美與日本大型航空財報與商務艙需求，是觀察全球航空景氣循環的領先指標。' },
      { title: '長榮空廚／華膳空廚中央廚房', tag: '食旅樞紐', desc: '每日依據航班精準配餐數萬份，並跨足超商鮮食與星級冷凍牛肉麵零售市場。' },
      { title: '地勤裝卸與冷鏈貨運站', tag: '安全準點', desc: '包含行李分檢、機艙清消、航機拖曳與半導體溫控貨櫃裝載，隨航班數成長受惠。' }
    ]
  },

  // ======================== 3. 旅遊通路・郵輪・OTA（下游） ========================
  {
    id: 'lion_travel',
    num: '11',
    ticker: '2731.TW',
    name: '雄獅旅遊',
    subtitle: 'LION TRAVEL SERVICE · 2731',
    district: '旅遊通路・台灣旅行社市佔霸主',
    category: '旅遊通路',
    landmark: 'travel_station',
    q: 1,
    r: -1,
    accentColor: '#db6a41',
    deckColor: '#f5e6de',
    metrics: '毛利率 ~15%｜台灣營收最大旅行社｜日歐長程＋鐵道＋郵輪',
    transit: '升級轉型：從傳統組團社進化為「軌道觀光 (鳴日號/海風號) ＋ 全球高端深度遊」生活品牌',
    summary: '台灣規模最大、數位系統最完整的旅遊龍頭！疫後積極切入高毛利歐洲／日本深度主題團，並獨家營運台鐵「鳴日號、海風號、山嵐號」美學觀光列車，將台灣鐵道旅遊推向國際奢華等級。',
    items: [
      { title: '日本與歐洲高單價主題團', tag: '毛利核心', desc: '主打鐵道秘境、賞楓滑雪、極光與北美國家公園，客單價與毛利率遠勝低價購物團。' },
      { title: '鳴日號／海風號／山嵐號鐵道觀光', tag: '獨家護城河', desc: '與五星級飯店合作移動式米其林美學列車，創造高黏著度國旅與入境高端商機。' },
      { title: '國際郵輪包船與北美直營據點', tag: '全球化佈局', desc: '整合基隆／高雄郵輪包船與北美、東京直營分公司，直接掌握當地地接資源。' }
    ]
  },
  {
    id: 'richmond_lifetour',
    num: '12',
    ticker: '2743 / 2745',
    name: '山富・五福旅遊',
    subtitle: 'RICHMOND · LIFETOUR',
    district: '旅遊通路・日韓包機與獎勵旅遊黑馬',
    category: '旅遊通路',
    landmark: 'japan_gate',
    q: 1,
    r: 0,
    accentColor: '#e05336',
    deckColor: '#f6e4df',
    metrics: '輕資產高 EPS 彈性｜強攻中南部包機、日韓團與企業 MICE 獎勵旅遊',
    transit: '雙雄強項：山富(2743 高雄/台中包機＋歌詩達郵輪)、五福(2745 日本線機位配額雄厚)',
    summary: '台灣出境旅遊浪潮中業績爆發力最強的雙強旅行社！由於股本輕巧、無沉重實體建築折舊，在寒暑假旺季、賞櫻賞楓與企業千人海外獎勵旅遊 (MICE) 訂單湧入時，獲利彈性極高。',
    items: [
      { title: '山富旅遊 (2743) 地方包機＋郵輪', tag: '高週轉成長', desc: '深耕高雄／台中直飛日韓越包機並拿下多航次郵輪銷售，AI 系統精準控管機位風險。' },
      { title: '五福旅遊 (2745) 日本線與東南亞王者', tag: '日旅專家', desc: '長期與航空雙雄及虎航緊密配額合作，受惠台灣赴日人次創高，營益率大幅躍升。' },
      { title: '企業獎勵旅遊 (MICE) 訂單', tag: '大單動能', desc: '科技業與壽險業海外年會動輒數百至上千人，一次挹注龐大高毛利團費收入。' }
    ]
  },
  {
    id: 'phoenix_star',
    num: '13',
    ticker: '5706 / 2719 / 2734',
    name: '鳳凰・燦星・易飛網',
    subtitle: 'PHOENIX · STAR TRAVEL · EZFLY',
    district: '旅遊通路・歐洲河輪、包機與電商票務',
    category: '旅遊通路',
    landmark: 'balloon_agency',
    q: 1,
    r: 1,
    accentColor: '#d97c38',
    deckColor: '#f5eadb',
    metrics: '鳳凰長年高配息｜燦星強攻普吉／四國包機｜易飛網切入自由行票務',
    transit: '差異化利基：歐美河輪精緻團 (鳳凰)、台鋼集團資源包機 (燦星)、網路機加酒與日本鐵道券 (易飛網)',
    summary: '各自佔據獨特細分市場的三大特色旅行社！鳳凰是老牌歐洲線與高殖利率定存代表；燦星在台鋼集團入主後積極操作日泰獨家包機；易飛網則深耕自由行機票、虎航機加酒與海外免稅優惠券。',
    items: [
      { title: '鳳凰旅遊 (5706) 歐洲長程與河輪', tag: '高殖利率長青', desc: '專精義大利、瑞士、土耳其與歐洲多瑙河河輪，財務穩健且股息政策大方。' },
      { title: '燦星旅 (2719) 獨家包機策略', tag: '集團整合', desc: '與台灣虎航合作直飛日本四國高知、秋田與泰國普吉島，打造高辨識度獨家航線。' },
      { title: '易飛網 (2734) 自由行與數位票務', tag: '線上靈活', desc: '主打機加酒自由行、JR Pass 交通票券與航空公司官方代理合作。' }
    ]
  },
  {
    id: 'cruise_lines',
    num: '14',
    ticker: 'CCL / RCL / NCLH',
    name: '國際郵輪與海上假期',
    subtitle: 'ROYAL CARIBBEAN · CARNIVAL · NCL',
    district: '旅遊通路・移動式海上度假村',
    category: '旅遊通路',
    landmark: 'cruise_pier',
    q: 0,
    r: 2,
    accentColor: '#2d8f8b',
    deckColor: '#dff1f0',
    metrics: '皇家加勒比 (RCL) 股價創歷史新高｜基隆港躍升亞洲重要郵輪母港',
    transit: '商業魔力：包吃包住包娛樂，船上酒水／博弈／岸上觀光二次消費毛利率高達 60%+',
    summary: '全球旅遊業疫後復甦最強勢的黃金板塊之一！皇家加勒比 (RCL)、嘉年華 (CCL) 與挪威郵輪 (NCLH) 透過超大型新船（如海洋標誌號）拉高票價與船上消費；台灣基隆與高雄港則迎來日韓跳島郵輪大爆發。',
    items: [
      { title: '皇家加勒比 (RCL) 巨型新船效應', tag: '美股郵輪霸主', desc: '結合私屬島嶼 (Perfect Day at CocoCay) 與超高載客率，EBITDA 利潤率領先同業。' },
      { title: '基隆／高雄雙母港跳島熱潮', tag: '免拉車旅遊', desc: '歌詩達、MSC 地中海與名勝世界郵輪靠泊台灣，成為銀髮族與三代親子出遊首選。' },
      { title: 'Fly-Cruise 機加船長程旅遊', tag: '高客單升級', desc: '台灣旅客飛往歐洲地中海、阿拉斯加與北歐峽灣搭乘大型郵輪，客單價突破十萬台幣。' }
    ]
  },
  {
    id: 'global_ota',
    num: '15',
    ticker: 'BKNG / ABNB / TCOM',
    name: '全球 OTA 線上旅遊平台',
    subtitle: 'BOOKING · AIRBNB · TRIP.COM',
    district: '旅遊通路・全球訂房與機票流量霸主',
    category: '旅遊通路',
    landmark: 'ota_cloud',
    q: 1,
    r: 2,
    accentColor: '#4888b8',
    deckColor: '#e2eef8',
    metrics: '毛利率 80% ~ 95%｜輕資產雙邊網路效應｜AI 行程規劃導入',
    transit: '三大巨頭：Booking Holdings (Booking.com/Agoda)、Airbnb (ABNB)、攜程集團 (TCOM / Trip.com)',
    summary: '整個航空與旅遊產業鏈中「毛利率最高、網路效應最強」的超級平台！無須養一架飛機或蓋一間飯店，卻能對全球數百萬間旅宿與機票收取 12%~20% 平台佣金，並正全面導入 AI 旅遊助理提升轉化率。',
    items: [
      { title: 'Booking Holdings (BKNG)', tag: '全球訂房霸主', desc: '旗下 Booking.com 與 Agoda 稱霸歐亞訂房，高自由現金流並持續鉅額回購股票。' },
      { title: 'Airbnb (ABNB) 非標旅宿之王', tag: '體驗經濟', desc: '掌握全球數百萬間特色民宿與長住需求，幾乎零重資產資本支出。' },
      { title: 'Trip.com 攜程集團 (TCOM)', tag: '亞洲增速冠軍', desc: '稱霸亞洲出入境機票飯店，國際版 Trip.com 在台灣、日韓與東南亞市佔高速狂飆。' }
    ]
  },

  // ======================== 4. 終端飯店與主題樂園（東岸） ========================
  {
    id: 'silks_hotel',
    num: '16',
    ticker: '2707.TW',
    name: '晶華國際酒店',
    subtitle: 'SILKS HOTEL GROUP · 2707',
    district: '飯店樂園・台灣五星級飯店股王',
    category: '飯店樂園',
    landmark: 'luxury_hotel',
    q: 2,
    r: -1,
    accentColor: '#8b5cf6',
    deckColor: '#ece6f8',
    metrics: '毛利率 ~35%｜ROE >30%｜餐飲＋客房＋麗晶精品收租三引擎',
    transit: '品牌矩陣：台北晶華、晶英酒店 (台南/太魯閣)、北投晶泉丰旅、捷絲旅 (Just Sleep)',
    summary: '台灣觀光飯店業的獲利標竿！結合高人氣栢麗廳自助餐、地下室麗晶精品國際名牌收租，以及輕資產管理輸出的晶英／捷絲旅品牌，讓晶華無論在商務客或國旅旺季都保有極高獲利穩定度。',
    items: [
      { title: '台北晶華 × 國際商務客回流', tag: '高 ADR 房價', desc: '外籍高階商務與會展旅客回流推升平均房價，館內餐飲與外帶年菜同步創高。' },
      { title: '麗晶精品奢華商場收租', tag: '超高毛利租金', desc: 'CHANEL、Hermès、Harry Winston 等一線品牌進駐，提供不受淡旺季影響的穩定租金。' },
      { title: '北投晶泉丰旅與台南晶英', tag: '高端度假版圖', desc: '以委託經營模式搶進頂級溫泉與文化古都市場，極大化品牌資本報酬率。' }
    ]
  },
  {
    id: 'fdc_hotel',
    num: '17',
    ticker: '2748.TW',
    name: '雲品國際酒店',
    subtitle: 'F-D-C INTERNATIONAL · 2748',
    district: '飯店樂園・頂級溫泉與輕資產宴會王',
    category: '飯店樂園',
    landmark: 'resort_villa',
    q: 2,
    r: 0,
    accentColor: '#9b6bc9',
    deckColor: '#efe7f7',
    metrics: '毛利率 ~36%｜日月潭雲品平均房價破萬｜君品 Collection 委託經營',
    transit: '獨門商模：以「君品 Collection」輕資產代管全台古蹟、莊園與高端婚宴餐飲，零土地重壓',
    summary: '台灣最成功的「高端度假＋輕資產代管」典範！日月潭雲品溫泉酒店長年穩坐全台平均房價前段班，更透過君品 Collection 輸出餐飲與婚宴管理團隊至全台 20+ 處特色場域，打造高 ROE 成長曲線。',
    items: [
      { title: '日月潭雲品溫泉酒店', tag: '全台房價天花板', desc: '獨占日月潭湖光山色與頂級溫泉，推出「行政酒廊＋米其林聯名」拉高奢華客單。' },
      { title: '君品 Collection 委託經營', tag: '輕資產擴張', desc: '進駐茹絲葵、台中蘭克斯特、台南安平亞果遊艇會與古蹟園區，快速複製高毛利宴會。' },
      { title: '海外義大利莊園旅宿佈局', tag: '跨國品味', desc: '背靠雲朗觀光集團資源，串聯台灣高端客群前往歐洲古堡莊園深度旅遊。' }
    ]
  },
  {
    id: 'humble_royal',
    num: '18',
    ticker: '2739 / 5704 / 2722',
    name: '寒舍・老爺・夏都飯店群',
    subtitle: 'MY HUMBLE HOUSE · ROYAL · CHATEAU',
    district: '飯店樂園・信義商務與溫泉沙灘度假',
    category: '飯店樂園',
    landmark: 'beach_resort',
    q: 2,
    r: 1,
    accentColor: '#c95c78',
    deckColor: '#f7e6ec',
    metrics: '台北信義區高檔房價受惠 COMPUTEX 與國際展覽｜東部溫泉剛需',
    transit: '三大特色：寒舍(2739 喜來登/艾美/寒沐)、知本老爺(5704 台東溫泉)、夏都(2722 墾丁唯一私房沙灘)',
    summary: '匯聚台北核心商務飯店與花東／南台灣稀缺自然景觀度假村！COMPUTEX 台北國際電腦展、國際演唱會與外資商務訪台讓寒舍房價大漲；老爺與夏都則靠稀缺溫泉與海景沙灘抓住高階親子客。',
    items: [
      { title: '寒舍餐旅 (2739) 台北信義黃金聚落', tag: '會展商務大贏家', desc: '台北喜來登、寒舍艾美與寒居酒店坐落精華區，國際級科技展期間一房難求。' },
      { title: '知本老爺 (5704) / 礁溪寒沐', tag: '溫泉療癒經濟', desc: '主打一泊二食精緻溫泉假期，秋冬泡湯旺季住房率與餐飲收入雙升。' },
      { title: '夏都 (2722) 獨家潔白沙灘', tag: '稀缺自然資產', desc: '擁有墾丁獨一無二的綿長私房沙灘，搭配台南安平夏都城旅分散季節波動。' }
    ]
  },
  {
    id: 'theme_parks',
    num: '19',
    ticker: '2705 / 5701 / 2712',
    name: '六福・劍湖山・遠雄來',
    subtitle: 'LEOFOO · JANFUSUN · FARGORY',
    district: '飯店樂園・主題遊樂園與生態旅宿',
    category: '飯店樂園',
    landmark: 'ferris_park',
    q: 2,
    r: 2,
    accentColor: '#d45a7a',
    deckColor: '#f8e6ec',
    metrics: '親子體驗剛需＋萬聖節/跨年檔期爆量＋南港六福萬怡三鐵共構',
    transit: '指標體驗：六福村＆關西六福莊 (2705)、劍湖山摩天輪 (5701)、遠雄悅來＆海洋公園 (2712)',
    summary: '台灣最具代表性的主題樂園與親子生態旅宿聚落！六福成功以「墓碑鎮萬聖節」與「開窗看長頸鹿」的關西六福莊創造超高話題度，並搭配南港三鐵共構六福萬怡酒店推升整體營運轉強。',
    items: [
      { title: '六福 (2705) 六福村＋關西六福莊', tag: '稀缺生態旅宿', desc: '亞洲唯一野生動物生態飯店搭配萬聖節爆款 IP，並結合南港六福萬怡商務餐飲。' },
      { title: '劍湖山 (5701) 巨型摩天輪地標', tag: '中南部親子王', desc: '結合跨年摩天輪煙火秀、咖啡主題文化與渡假大飯店，主打家庭兩天一夜輕旅行。' },
      { title: '遠雄來 (2712) 花蓮海洋公園', tag: '東部海景旗艦', desc: '坐擁太平洋無敵海景的遠雄悅來大飯店與海洋公園，升級全包式親子假期體驗。' }
    ]
  },
  {
    id: 'dutyfree_dining',
    num: '20',
    ticker: '2727 / 1268 / 昇恆昌',
    name: '免稅零售與觀光餐飲',
    subtitle: 'DUTY FREE · WOWPRIME · HI-LAI',
    district: '飯店樂園・免稅精品與旅遊餐飲變現',
    category: '飯店樂園',
    landmark: 'dutyfree_mall',
    q: 1,
    r: 3,
    accentColor: '#b96d40',
    deckColor: '#f4e8dd',
    metrics: '餐飲毛利率 48% ~ 55%｜出入境免稅精品、機場美食與伴手禮終點站',
    transit: '終端變現：機場昇恆昌免稅、王品(2727)、漢來美食(1268 島語自助餐)、瓦城(2729)、八方雲集(2753)',
    summary: '旅途從起點到終點最直接的消費出口！旅客出國前在機場免稅店採買精品菸酒與台灣伴手禮，回國或國內旅遊則湧入漢來「島語」頂級自助餐、王品多品牌聚餐，將旅遊人潮轉化為高毛利現金流。',
    items: [
      { title: '漢來美食 (1268) 島語頂級自助餐', tag: '一位難求爆款', desc: '以「一餐檯搭一佐餐酒」顛覆飯店 Buffet 市場，成功進駐台北南港與漢神大店。' },
      { title: '王品 (2727) / 瓦城 (2729) 連鎖霸主', tag: '觀光商圈主力', desc: '密集進駐全台百貨與觀光商圈，受惠入境觀光客與國人假日聚餐消費成長。' },
      { title: '機場免稅精品與伴手禮專區', tag: '出入境金礦', desc: '隨桃園機場國際旅運人次突破 4,500 萬，免稅精品、美妝與鳳梨酥禮盒銷售同步暢旺。' }
    ]
  }
];

/**
 * 18 條跨島「航太製造 ➔ 航空運輸 ➔ 旅遊通路 ➔ 飯店樂園」產業鏈動線
 */
export const FLOWS = [
  {
    id: 'A01',
    from: 'boeing_airbus',
    to: 'eva_air',
    role: '新機交付官',
    resource: 'B787 / A350 客機',
    color: '#3b69b8',
    title: '寬體省油新機交付主線',
    description: '波音與空中巴士交付最新世代複材寬體客機給長榮航空，大幅降低長程航線油耗並擴充北美運能。'
  },
  {
    id: 'A02',
    from: 'aero_parts',
    to: 'boeing_airbus',
    role: '航太品保師',
    resource: 'LEAP 引擎葉片',
    color: '#4a77c4',
    title: '台灣航太零組件 ➔ 國際總裝線',
    description: '漢翔、寶一、駐龍與豐達科製造的引擎高溫段零件與機體結構件，出口組裝至全球波音與空巴新機。'
  },
  {
    id: 'A03',
    from: 'aero_mro',
    to: 'eva_air',
    role: 'MRO 檢修長',
    resource: '機體大修與改裝',
    color: '#36759c',
    title: '長榮航太 MRO 機隊維保動脈',
    description: '長榮航太為長榮航與全球國際航空提供高規格機體大修、引擎翻修與客機改貨機認證，新機延交反而更旺。'
  },
  {
    id: 'A04',
    from: 'jet_fuel',
    to: 'china_airlines',
    role: '航油調度官',
    resource: 'Jet A-1 與 SAF 燃油',
    color: '#d99a2b',
    title: '航空燃油 × 永續 SAF 成本命脈',
    description: '台塑化與國際航油供應 Jet A-1 與減碳永續燃油 SAF，油價每回落 10 美元直接替華航與航空群釋放龐大獲利。'
  },
  {
    id: 'A05',
    from: 'boeing_airbus',
    to: 'starlux',
    role: '機隊規劃師',
    resource: 'A350 精品客機',
    color: '#b58d3d',
    title: '全空巴精品機隊交付線',
    description: '空中巴士陸續交付 A350-900/1000 與 A330neo 給星宇航空，加速建構北美與歐洲長程精品航網。'
  },
  {
    id: 'A06',
    from: 'eva_air',
    to: 'tpe_airport',
    role: '轉機運務長',
    resource: '跨太平洋轉機客流',
    color: '#1f8a5b',
    title: '長榮北美航網 ➔ 桃園轉機樞紐',
    description: '長榮航把東南亞旅客高效引流至桃園機場轉乘北美長程航班，放大台灣作為東亞航空門戶的樞紐價值。'
  },
  {
    id: 'A07',
    from: 'global_air_catering',
    to: 'china_airlines',
    role: '空廚行政主廚',
    resource: '星級機上餐食',
    color: '#3a9ea5',
    title: '空廚配餐與地勤支援線',
    description: '華膳空廚、長榮空廚與桃園航勤每日精準配餐與裝卸貨櫃，隨國際航班增班創造穩定配套營收。'
  },
  {
    id: 'A08',
    from: 'tigerair_tw',
    to: 'lion_travel',
    role: '日韓包機經理',
    resource: '日本二三線包機',
    color: '#e87c24',
    title: '虎航獨家日本航點 ➔ 雄獅包機線',
    description: '台灣虎航超過 20 個日本直飛航點搭配雄獅龐大客源，聯手操作獨家賞楓、滑雪與二三線秘境團。'
  },
  {
    id: 'A09',
    from: 'starlux',
    to: 'richmond_lifetour',
    role: '精緻團控員',
    resource: '精品機位配額',
    color: '#e05336',
    title: '星宇精品航班 ➔ 山富／五福組團線',
    description: '星宇高質感航班攜手山富與五福旅遊打造高單價日本與北美精緻旅遊團，雙雙提升毛利與客單價。'
  },
  {
    id: 'A10',
    from: 'tpe_airport',
    to: 'phoenix_star',
    role: '領隊導遊',
    resource: '出入境旅遊人潮',
    color: '#0284c7',
    title: '桃園機場出境 ➔ 歐洲河輪／包機線',
    description: '大批出境旅客自桃園機場啟程，搭乘鳳凰歐洲長程河輪團、燦星獨家包機與易飛網自由行前往全球。'
  },
  {
    id: 'A11',
    from: 'china_airlines',
    to: 'cruise_lines',
    role: '郵輪航務師',
    resource: 'Fly-Cruise 聯票',
    color: '#2d8f8b',
    title: '華航長程航線 × 國際郵輪 Fly-Cruise',
    description: '結合華航歐洲與北美直飛航點，串聯皇家加勒比與嘉年華地中海／阿拉斯加豪華郵輪假期。'
  },
  {
    id: 'A12',
    from: 'global_ota',
    to: 'fdc_hotel',
    role: '數位收益經理',
    resource: '線上自由行訂房',
    color: '#4888b8',
    title: '全球 OTA 流量 ➔ 雲品高端訂房線',
    description: 'Booking、Agoda 與 Trip.com 將國際與國旅自由行高消費客群精準導流至日月潭雲品與全台精品飯店。'
  },
  {
    id: 'A13',
    from: 'lion_travel',
    to: 'silks_hotel',
    role: '美學列車長',
    resource: '鳴日號五星餐飲',
    color: '#8b5cf6',
    title: '雄獅鳴日號 × 晶華五星食旅線',
    description: '雄獅「鳴日廚房」與晶華國際酒店強強聯手，將五星級料理搬上觀光列車並串聯晶英酒店住房。'
  },
  {
    id: 'A14',
    from: 'richmond_lifetour',
    to: 'fdc_hotel',
    role: 'MICE 策劃師',
    resource: '企業獎勵宴會團',
    color: '#9b6bc9',
    title: '獎勵旅遊 ➔ 君品 Collection 宴會線',
    description: '旅行社承接大型企業年會與入境獎勵旅遊團，直接導入雲品溫泉酒店與君品 Collection 特色宴會館。'
  },
  {
    id: 'A15',
    from: 'phoenix_star',
    to: 'humble_royal',
    role: '度假規劃師',
    resource: '溫泉海景套票',
    color: '#c95c78',
    title: '旅行社套裝 ➔ 寒舍・老爺・夏都線',
    description: '透過高鐵假期與航空機加酒套票，把海內外旅客送往台北寒舍艾美、知本老爺溫泉與墾丁夏都沙灘。'
  },
  {
    id: 'A16',
    from: 'cruise_lines',
    to: 'theme_parks',
    role: '岸上導覽員',
    resource: '親子樂園行程',
    color: '#d45a7a',
    title: '郵輪靠港 ➔ 主題樂園岸上觀光線',
    description: '國際郵輪旅客與親子國旅家庭串聯六福村野生動物、劍湖山摩天輪與遠雄海洋公園，帶動全天體驗消費。'
  },
  {
    id: 'A17',
    from: 'global_ota',
    to: 'theme_parks',
    role: '電子票務官',
    resource: '快速通關電子票',
    color: '#7c5cbf',
    title: 'OTA 數位票務 ➔ 主題樂園入園線',
    description: '國際 OTA 與旅遊電商一站式整合機票、飯店與主題樂園電子門票，大幅推升散客即時購票轉換率。'
  },
  {
    id: 'A18',
    from: 'tpe_airport',
    to: 'dutyfree_dining',
    role: '免稅精品顧問',
    resource: '免稅精品與美食',
    color: '#b96d40',
    title: '機場出入境 ➔ 免稅與觀光餐飲變現',
    description: '桃園機場龐大出入境人流直接帶動昇恆昌免稅精品、伴手禮，以及漢來島語自助餐與王品商圈聚餐消費。'
  }
];

export const DAY_PRESETS = {
  dawn: {
    label: '清晨',
    zenith: '#5f86ba',
    horizon: '#f7c59f',
    ground: '#e9c7b0',
    sunPos: [30, 12, 16],
    sunColor: '#ffbe82',
    sunIntensity: 1.45,
    hemiSky: '#ffd9b8',
    hemiGround: '#7e6d68',
    hemiIntensity: 0.95,
    waterColor: '#4f92a8',
    nightFactor: 0.15
  },
  day: {
    label: '白天',
    zenith: '#6cb2dc',
    horizon: '#f5efe6',
    ground: '#e6dad0',
    sunPos: [20, 28, 16],
    sunColor: '#fff5e4',
    sunIntensity: 2.15,
    hemiSky: '#fffaf0',
    hemiGround: '#8b7b70',
    hemiIntensity: 1.15,
    waterColor: '#4fa8ba',
    nightFactor: 0.0
  },
  dusk: {
    label: '黃昏',
    zenith: '#42497a',
    horizon: '#ee8b68',
    ground: '#9d6a64',
    sunPos: [-28, 10, 14],
    sunColor: '#ff8e5c',
    sunIntensity: 1.55,
    hemiSky: '#ff9d78',
    hemiGround: '#51414e',
    hemiIntensity: 0.85,
    waterColor: '#3f728b',
    nightFactor: 0.45
  },
  night: {
    label: '夜晚',
    zenith: '#0f172a',
    horizon: '#243254',
    ground: '#151b2c',
    sunPos: [-14, 20, -16],
    sunColor: '#9ab6ff',
    sunIntensity: 0.72,
    hemiSky: '#435a8a',
    hemiGround: '#1b2030',
    hemiIntensity: 0.58,
    waterColor: '#1d4057',
    nightFactor: 1.0
  }
};
