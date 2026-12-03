export const HEX_R = 2.02;
export const HEX_SPACING = 2.34;

/**
 * 2025 台灣觀光總體數據與學術實證文獻資料庫
 * 數據口徑：以交通部觀光署官方公布為主（另附國際機構統計差異說明）
 */
export const MACRO_DATA = {
  year: '2025',
  headline: '出境旺、入境弱：台灣 2025 年觀光逆差結構解析',
  kpis: [
    {
      label: '2025 來台旅客人次',
      value: '約 857 萬',
      sub: '年增 +9.12%，仍低於 2019 年 1,184 萬（恢復率約 72%）',
      tone: 'warn'
    },
    {
      label: '2025 國人出國人次',
      value: '約 1,894 萬',
      sub: '年增 +12.43%（採觀光署官方口徑；VisitBritain 估算為 1,440 萬）',
      tone: 'up'
    },
    {
      label: '出入境人次差距',
      value: '1,037 萬人次',
      sub: '結構性外流推升旅行社出境團，同時壓抑國旅與國內旅宿',
      tone: 'danger'
    },
    {
      label: '推估觀光逆差規模',
      value: '約 NT$7,010 億',
      sub: '依 2024 年平均消費估算；政府目標 2030 年來台達 1,000 萬人次',
      tone: 'danger'
    }
  ],
  causes: [
    { title: '匯率與購買力效應', desc: '日圓等鄰近目的地貨幣偏弱，放大國人出國相對性價比，亦墊高外籍旅客來台消費感受。' },
    { title: '航班運能恢復節奏', desc: '東北亞與歐美航線運能快速擴張，雙向復甦不均加劇出境需求釋放。' },
    { title: '地緣政治與區域競合', desc: '兩岸團隊觀光受限與區域安全觀感影響部分國際長程客源來台意願。' },
    { title: '他國簽證放寬分流', desc: '東南亞、日韓與歐洲主要目的地持續簡化簽證與退稅優惠，分流亞太入境客流。' }
  ],
  safSchedule: [
    { year: '2024 實績', pct: '0.6%', note: '歐盟航空燃油實際 SAF 占比僅 0.6%（EASA / S&P Global）' },
    { year: '2025 法定', pct: '2%', note: '歐盟 ReFuelEU（Regulation (EU) 2023/2405）強制起始門檻' },
    { year: '2030 法定', pct: '6%', note: '含合成燃料 e-SAF 次目標（註：文獻對 2030 次目標有 0.7% 與 1.2% 差異，以最終生效條文為準）' },
    { year: '2035 法定', pct: '20%', note: '中長期供應鏈與成本轉嫁壓力顯著升溫' },
    { year: '2050 法定', pct: '70%', note: '配合 ICAO CORSIA 邁向國際航空淨零排放目標' }
  ],
  coreLiterature: [
    {
      topic: '油價成本轉嫁（Pass-through）',
      finding: '全產業共同成本衝擊（如國際油價）轉嫁至票價比例超過一半；單一航空公司特有成本衝擊轉嫁率低於一半，油價下跌不會全部轉化為利潤。',
      refs: 'Koopmans & Lieshout (2016), JATM 53；Dong, Atallah & Galdo (2025), JATM 127；Wolter et al. (2021), JATM 95'
    },
    {
      topic: '航空燃油避險（Fuel Hedging）',
      finding: '燃油避險可有效降低航空公司 EBIT 利潤率的波動風險，但對長期獲利水準本身並無顯著拉升效果。',
      refs: 'Merkert & Swidan, Transportation Research Part E；Carter, Rogers & Simkins (2006), Financial Management 35(1)'
    },
    {
      topic: '軸輻航網、LCC 與航空城理論',
      finding: '軸輻樞紐可放大轉機密度但伴隨尖峰壅塞外部性；LCC 採點對點次級機場策略突圍；大型機場向外輻射形成航空城經濟圈。',
      refs: 'Brueckner (2004), JIE 52(2)；Mayer & Sinai (2003), AER 93(4)；Dobruszkes (2006), JTG 14(3)；Kasarda & Lindsay (2011)'
    },
    {
      topic: '觀光需求、共享旅宿與重大衝擊',
      finding: '匯率與所得是跨國觀光需求核心變數；Airbnb 對傳統飯店（尤其中低價位）具替代衝擊；疫情與碳排構成長線結構性風險。',
      refs: 'Song & Li (2008), TM 29(2)；Zervas et al. (2017), JMR 54(5)；Xiang et al. (2015), JRCS 22；Gössling et al. (2021), JST 29(1)；Lee et al. (2021), Atmos. Env. 244'
    },
    {
      topic: '航空經濟教科書與維修外包',
      finding: '涵蓋航空定價、收益管理、機隊規劃與 MRO 策略外包決策的標準學術框架。',
      refs: 'Doganis, Flying Off Course (5th ed., 2019)；Belobaba, Odoni & Barnhart (2nd ed., 2015)；Al-kaabi, Potter & Naim (2007), JQME 13(3)'
    }
  ],
  disclaimer: '說明：文獻要點係依據同儕審查期刊摘要與官方報告（交通部觀光署、EASA、歐洲議會、Focus Taiwan、Taipei Times）整理，供產業分析與教學參考。'
};

/**
 * 全球與台灣 航空 × 觀光旅遊產業鏈 23 座 3D 六角浮島資料庫
 * 空間地理配置（西 ➔ 東）：
 *   q = -2      ：上游航太製造與能源（波音/空巴、漢翔引擎零組件、航空燃油 SAF、航空貨運專島）
 *   q = -1 ~ 0  ：中游航空運輸與樞紐（長榮航太 MRO、長榮航、華航、台灣虎航、星宇航空、桃園機場、空廚聯盟、郵輪、台灣高鐵）
 *   q = 1       ：下游旅遊通路與變現（雄獅、山富/五福、鳳凰/燦星、全球 OTA、免稅餐飲）
 *   q = 2       ：終端飯店樂園與政策（晶華、雲品、寒舍/老爺/夏都、六福/劍湖山、台灣觀光總體與入境政策）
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
    metrics: '在手未交機訂單 >14,000 架｜交機遞延反推升舊機延役與 MRO 需求',
    transit: '產業連動：新機交機瓶頸使全球機隊運力偏緊 ➔ 支撐航線運價，並拉長台灣航太零組件與維修廠能見度',
    summary: '掌握全球逾九成民航客機製造的雙寡頭！空中巴士 (A320neo / A350) 市佔領先、波音 (737 MAX / 787) 積極重整產能。龐大的交機積壓訂單直接造就台灣航太零組件廠逾十年的長線能見度。',
    financials: [
      { company: "波音 Boeing", code: "BA", period: "FY2025", revenue: "US$89.46B", eps: "US$2.48", prev: "FY24 營收 US$66.52B｜EPS -US$18.36", source: "SEC Form 10-K (FY2025/2024)" },
      { company: "空中巴士 Airbus", code: "AIR.PA", period: "FY2025", revenue: "€73.42B", eps: "€6.61", prev: "FY24 營收 €69.20B｜EPS €5.36", source: "Airbus FY2025 IFRS 年報" }
    ],
    items: [
      { title: 'A350 / B787 寬體長程客機', tag: '複材新世代', desc: '大量採用碳纖維複合材料，較舊型客機省油 20%~25%，長榮與星宇主力採購機型。' },
      { title: 'A321neo / B737 MAX 窄體機', tag: '區域主力', desc: '主攻亞太日韓與歐美中短程航線，全球累積訂單超過一萬架。' },
      { title: '交機遞延的雙面效應', tag: '投資眉角', desc: '新機延遲交機迫使舊機延長服役，直接帶旺長榮航太、亞航與漢翔的高毛利售後維修零件。' }
    ],
    risks: [
      { tag: '交機遞延與品管', desc: '發動機供應商產能瓶頸、勞資罷工與 FAA/EASA 飛安審查，持續壓抑交機節奏與現金流。' },
      { tag: '地緣與關稅衝擊', desc: '美歐中貿易關稅與鈦合金等航太關鍵原物料出口管制，增加跨國總裝供應鏈風險。' },
      { tag: '淨零轉型資本支出', desc: '歐盟與國際航空減碳法規逼近，新一代低排放機體與動力研發投入極為龐大。' }
    ],
    citations: [
      { cite: 'Belobaba, Odoni & Barnhart (2015), The Global Airline Industry (2nd ed.)', note: '系統化解析民航機隊供給週期、資本密集度與全球航空產業結構。' },
      { cite: 'Doganis (2019), Flying Off Course (5th ed.)', note: '經典航空經濟學架構：機隊採購週期與航空景氣循環的結構性落差。' }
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
    financials: [
      { company: "漢翔", code: "2634.TW", period: "2025 全年", revenue: "NT$354.52 億", eps: "NT$0.78", prev: "2024 營收 393.38 億｜EPS 2.30 元", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "寶一", code: "8222.TW", period: "2025 全年", revenue: "NT$9.61 億", eps: "NT$0.55", prev: "2024 營收 8.24 億｜EPS 1.49 元", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "駐龍", code: "4572.TW", period: "2025 全年", revenue: "NT$6.71 億", eps: "NT$3.00", prev: "2024 EPS 7.29 元", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '漢翔航空 (2634) 民機＋軍機雙軌', tag: '台灣航太龍頭', desc: '承製空中巴士與波音發動機機匣與機身複材，同時握有勇鷹高教機維保長約。' },
      { title: '寶一 (8222) / 晟田 (4541) 引擎核心', tag: 'LEAP 引擎鏈', desc: '專攻航空發動機燃燒室、冷卻片與高溫鎳基合金精密加工，受惠全球新引擎換裝潮。' },
      { title: '駐龍 (4572) / 豐達科 (3004)', tag: '結構件與扣件', desc: '駐龍深耕波音機體結構件；豐達科為亞洲唯一切入全球四大引擎廠航太扣件大廠。' }
    ],
    risks: [
      { tag: '單一總裝廠遞延', desc: '波音減產或停線審查將直接造成下游結構件廠拉貨遞延與存貨調整。' },
      { tag: '美元匯率與原物料', desc: '航太外銷多以美元計價，且鎳基超合金與鈦材價格波動易壓縮短期毛利率。' },
      { tag: '國防預算週期', desc: '軍機專案交機進入尾聲後，需靠民機與儲能／維保業務銜接營收空窗。' }
    ],
    citations: [
      { cite: 'Belobaba, Odoni & Barnhart (2015), The Global Airline Industry (2nd ed.)', note: '航太製造多層次供應鏈與引擎售後備品（Aftermarket）高黏著度經濟特性。' }
    ]
  },
  {
    id: 'jet_fuel',
    num: '03',
    ticker: '6505.TW / Jet A-1 / SAF',
    name: '航空燃油與永續燃油 SAF',
    subtitle: 'JET A-1 · EU REFUELEU · CORSIA',
    district: '上游能源・成本轉嫁、避險與減碳法規',
    category: '航太製造',
    landmark: 'fuel_depot',
    q: -2,
    r: 2,
    accentColor: '#d99a2b',
    deckColor: '#f2ead6',
    metrics: '航油佔營運成本 25%~35%｜EU ReFuelEU 2025 2% ➔ 2050 70%（2024 實績僅 0.6%）',
    transit: '實證修正：油價變動具「成本轉嫁」效應（部分反映在票價、部分反映在獲利），而非等額直接轉為利潤',
    summary: '牽動全球航空定價與減碳轉型的核心命脈！學術實證指出，全產業共同面對的油價衝擊有超過一半會轉嫁至機票價格，而燃油避險主要功能是平抑 EBIT 利潤率波動；同時歐盟 ReFuelEU 與 ICAO CORSIA 正強制拉升永續航空燃油 (SAF) 比重。',
    financials: [
      { company: "台塑化", code: "6505.TW", period: "2025 全年", revenue: "NT$6,261.49 億", eps: "NT$1.04", prev: "2024 營收 6,638.23 億｜EPS 0.62 元", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '油價成本轉嫁（Pass-through）機制', tag: '實證經濟修正', desc: '全產業共同成本衝擊（如國際油價）轉嫁率超過 50%，單一公司成本變動轉嫁率則低於 50%；油價下跌會部分回饋票價，不會全數成為超額利潤。' },
      { title: '燃油避險與 EBIT 波動控管', tag: '財務避險真相', desc: '實證研究顯示，航空燃油避險能顯著降低 EBIT 利潤率波動，但對長期平均獲利水準本身並無顯著拉升效果。' },
      { title: '歐盟 ReFuelEU 與 SAF 減碳法規', tag: '2025 2% ➔ 2050 70%', desc: '歐盟 Regulation (EU) 2023/2405 規定 SAF 占比 2025 年 2%、2030 年 6%、2035 年 20%、2050 年 70%（2024 僅 0.6%）；宣稱減碳高達 80% 係指生命週期（LCA）廢食用油（UCO）路線之上限值。' }
    ],
    risks: [
      { tag: 'SAF 溢價與供給缺口', desc: '目前 SAF 價格約為傳統航油 2~4 倍且 2024 歐盟實績僅 0.6%，法規強制加碼將推升歐美航線合規成本（註：2030 e-SAF 次目標各來源有 0.7% 與 1.2% 差異）。' },
      { tag: '地緣油價驟升風險', desc: '中東與俄烏衝突推升新加坡航空煤油裂解價差，短期未及完全轉嫁票價時將擠壓航司現金流。' },
      { tag: '航空氣候與非 CO2 排放', desc: '除二氧化碳外，高空凝結尾與氮氧化物對全球暖化貢獻顯著，未來恐面臨更嚴格碳定價與 ICAO CORSIA 抵換成本。' }
    ],
    citations: [
      { cite: 'Koopmans & Lieshout (2016), J. Air Transport Management 53；Dong, Atallah & Galdo (2025), JATM 127；Wolter et al. (2021), JATM 95', note: '全產業油價衝擊轉嫁率 >50%、單一航司成本變動轉嫁率 <50%。' },
      { cite: 'Merkert & Swidan, Transp. Res. Part E；Carter, Rogers & Simkins (2006), Financial Management 35(1)', note: '燃油避險降低 EBIT 利潤率波動，但對長期獲利水準無顯著效果。' },
      { cite: 'EASA SAF Policy Actions / ReFuelEU (EU) 2023/2405 / ICAO CORSIA / Lee et al. (2021), Atmospheric Environment 244', note: '歐盟 SAF 強制時程（2%→6%→20%→70%）、2024 年 0.6% 占比與航空排放科學評估。' }
    ]
  },
  {
    id: 'aero_mro',
    num: '04',
    ticker: '2645 / 2630',
    name: '長榮航太・亞航 MRO',
    subtitle: 'EGAT · AIR ASIA MRO',
    district: '上游維保・機體大修與維修外包策略',
    category: '航太製造',
    landmark: 'mro_hangar',
    q: -1,
    r: -1,
    accentColor: '#36759c',
    deckColor: '#e2eef4',
    metrics: '毛利率 ~20%｜全球前十大第三方 MRO｜航空公司策略委外受惠者',
    transit: '學理支撐：航空公司為降低機棚重資產固定成本並專注航運核心，持續擴大機體與發動機 MRO 外包比例',
    summary: '波音與空巴新機交機越慢，全球航空公司就越必須延長舊機壽命——這讓具備 FAA/EASA 國際認證的「長榮航太 (2645)」成為重要受惠者！機棚排程滿載、議價能力強，並切入客改貨機與無人機結構製造。',
    financials: [
      { company: "長榮航太", code: "2645.TW", period: "2025 全年", revenue: "NT$146.97 億", eps: "NT$5.46", prev: "2024 EPS 4.90 元（年增 +11%）", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "亞航", code: "2630.TW", period: "2025 全年", revenue: "NT$54.54 億", eps: "NT$0.99", prev: "2024 營收 52.00 億｜EPS 0.67 元", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '長榮航太 (2645) 機體與引擎大修', tag: '全球前十 MRO', desc: '承接波音 787/777、空巴 A350 及國際航空客戶機體翻修，受惠航空公司維修外包趨勢。' },
      { title: '客機改貨機 (P2F) 高階改裝', tag: '高門檻工程', desc: '與以色列航太 IAI 合作波音 777 客改貨認證，搶佔電商與半導體長線空運改裝需求。' },
      { title: '亞航 (2630) 軍機維修與光纖陀螺儀', tag: '軍民雙軌', desc: '深耕台灣軍機與直昇機大修，並承接亞太區窄體民航機 C-Check 定期維修。' }
    ],
    risks: [
      { tag: '專業機務人力短缺', desc: '具國際認證之資深航空維修工程師養成期長，薪資通膨與人力缺口限制棚廠產能擴張速度。' },
      { tag: '航材零組件斷鏈', desc: '發動機與起落架關鍵備品交期拉長，可能拖延單機進場翻修週轉率。' },
      { tag: '單一集團與客戶集中', desc: '關聯企業與大型外籍航司合約換約條件及匯率波動影響短期利潤率。' }
    ],
    citations: [
      { cite: 'Al-kaabi, Potter & Naim (2007), J. Quality in Maintenance Engineering 13(3)', note: '建立航空公司 MRO 維修外包決策模型：平衡機棚固定資本支出、機隊可靠度與核心航運聚焦。' }
    ]
  },

  // ======================== 2. 航空運輸與樞紐（中游） ========================
  {
    id: 'eva_air',
    num: '05',
    ticker: '2618.TW',
    name: '長榮航空',
    subtitle: 'EVA AIRWAYS · 2618',
    district: '中游航空・軸輻轉機與北美客運王',
    category: '航空運輸',
    landmark: 'eva_hub',
    q: -1,
    r: 0,
    accentColor: '#1f8a5b',
    deckColor: '#e0f1e8',
    metrics: 'SKYTRAX 五星航空｜北美航點台灣最多｜軸輻式跨太平洋轉機樞紐',
    transit: '航網經濟學：以桃園為軸心串聯東南亞 ⇄ 北美，放大班次密度與商務艙收益，同時需管理尖峰樞紐壅塞外部性',
    summary: '台灣客運與獲利規模雙冠王！長榮航以桃園機場為核心建立軸輻式（Hub-and-Spoke）航網，憑藉密集的北美航點（洛杉磯、舊金山、紐約、西雅圖等）整合東南亞轉機人潮，並搭配全貨機承接台灣 AI 伺服器高價空運。',
    financials: [
      { company: "長榮航空", code: "2618.TW", period: "2025 全年", revenue: "NT$2,203.33 億", eps: "NT$4.84", prev: "2024 營收 2,210.09 億｜EPS 5.37 元（稅後純益 261.46 億）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '軸輻式北美長程黃金航線', tag: '轉機經濟學', desc: '每周飛往北美逾 80 班次，匯聚東南亞中轉需求拉高寬體機載客率與皇璽桂冠艙收益。' },
      { title: 'AI 伺服器與半導體高價空運', tag: '客貨雙引擎', desc: '9 架波音 777F 全貨機搭配客機腹艙，精準卡位台灣科技業出貨急單。' },
      { title: 'B787 與 A350-1000 新世代機隊', tag: '節油升級', desc: '陸續引進複材旗艦寬體機降低單位油耗，同步因應長程航線減碳合規要求。' }
    ],
    risks: [
      { tag: '樞紐壅塞與延誤成本', desc: '軸輻航網集中起降波次雖提升轉機效率，但也放大桃園機場尖峰跑道壅塞與連鎖誤點外部性。' },
      { tag: '油價轉嫁與 SAF 成本', desc: '油價變動雖逾半可轉嫁票價，但歐美航線 ReFuelEU SAF 強制門檻與匯率波動仍構成長線成本壓力。' },
      { tag: '新機延交與疫情／地緣', desc: '波音／空巴交機遞延限制運能擴張，且跨國疫情或台海／中東地緣升溫將直接衝擊長程旅運與繞飛油耗。' }
    ],
    citations: [
      { cite: 'Brueckner (2004), J. Industrial Economics 52(2)；Mayer & Sinai (2003), American Economic Review 93(4)', note: '軸輻式航網（Hub-and-Spoke）密度經濟與樞紐機場尖峰壅塞外部性實證。' },
      { cite: 'Doganis (2019), Flying Off Course；Gössling, Scott & Hall (2021), J. Sustainable Tourism 29(1)', note: '全服務航空收益管理結構與重大疫情對全球航運之結構衝擊。' }
    ]
  },
  {
    id: 'china_airlines',
    num: '06',
    ticker: '2610.TW',
    name: '中華航空',
    subtitle: 'CHINA AIRLINES · 2610',
    district: '中游航空・台灣最大全貨機與歐澳航網',
    category: '航空運輸',
    landmark: 'cal_cargo',
    q: -1,
    r: 1,
    accentColor: '#8c569c',
    deckColor: '#efe6f5',
    metrics: '全貨機機隊台灣第一 (777F + 747F)｜天合聯盟歐美澳廣域航網',
    transit: '獲利結構：龐大航空貨運運能（佔營收近三成）＋ 歐洲直飛優勢；油價變動部分反映票價、部分反映獲利',
    summary: '台灣航空貨運運能最龐大的旗艦航空！除了歐美日澳綿密客運航網與天合聯盟優勢，其波音 777F/747F 全貨機艦隊在 AI 伺服器與半導體出口旺季展現高度彈性，並控股台灣虎航形成全服務＋LCC 雙品牌佈局。',
    financials: [
      { company: "中華航空", code: "2610.TW", period: "2025 全年", revenue: "NT$2,091.39 億", eps: "NT$2.42", prev: "2024 營收 2,038.79 億｜EPS 2.38 元（2025 三創歷史新高）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '台灣最大全貨機艦隊', tag: '貨運市佔第一', desc: '專精半導體曝光機、精密溫控醫藥與 AI 伺服器跨洲急件運輸，直接連結全球科技供應鏈。' },
      { title: '歐洲與紐澳直飛航點領先', tag: '長程佈局', desc: '直飛法蘭克福、阿姆斯特丹、維也納、羅馬、布拉格與雪梨／布里斯本，搶攻長程深度遊。' },
      { title: '控股台灣虎航 (6757) 雙品牌綜效', tag: '分眾涵蓋', desc: '結合全服務商務客與子公司低成本自由行族群，分散單一市場週期波動。' }
    ],
    risks: [
      { tag: '歐線 ReFuelEU SAF 壓力', desc: '華航歐洲航點占比居台籍航空之冠，歐盟 SAF 強制添加比例逐年提高將直接墊高歐洲線燃油成本。' },
      { tag: '油價轉嫁與避險極限', desc: '油價下跌會部分回饋市場票價而非全數落袋，燃油避險亦僅能降低 EBIT 波動而無法憑空創造超額利潤。' },
      { tag: '空運景氣與地緣領空', desc: '歐洲航線受俄烏領空禁飛繞道增加飛行時數與油耗；美中關稅變化亦直接牽動跨境電商與貨運運價。' }
    ],
    citations: [
      { cite: 'Koopmans & Lieshout (2016), JATM 53；Dong, Atallah & Galdo (2025), JATM 127', note: '油價變動具部分成本轉嫁效應，部分反映在票價、部分反映在獲利。' },
      { cite: 'Merkert & Swidan, Transp. Res. Part E；EASA SAF Policy Actions', note: '燃油避險對 EBIT 波動之抑制效果與歐盟 ReFuelEU 合規成本。' }
    ]
  },
  {
    id: 'tigerair_tw',
    num: '07',
    ticker: '6757.TW',
    name: '台灣虎航',
    subtitle: 'TIGERAIR TAIWAN · 6757',
    district: '中游航空・點對點 LCC 航網策略標竿',
    category: '航空運輸',
    landmark: 'tiger_gate',
    q: 0,
    r: -1,
    accentColor: '#e87c24',
    deckColor: '#f8ebdc',
    metrics: '毛利率 >30%｜ROE >40%｜日本逾 20 個二三線直飛航點',
    transit: 'LCC 學理實證：避開一線樞紐壅塞，以單一 A320 機隊執行點對點（Point-to-Point）次級機場策略建立高毛利利基',
    summary: '台灣航空股中最具獲利彈性與高週轉率的純低成本航空 (LCC)！完全印證低成本航空航網策略理論——避開一線大型機場激烈價格戰，深耕日本二三線獨家航點，搭配旅行社包機與附加服務收入創造超高 ROE。',
    financials: [
      { company: "台灣虎航", code: "6757.TW", period: "2025 全年", revenue: "NT$168.99 億", eps: "NT$5.37", prev: "2024 營收 164.23 億｜EPS 6.16 元（現金股利 2.42 元）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '點對點日本二三線獨飛航網', tag: 'LCC 航網護城河', desc: '直飛岡山、佐賀、花卷、秋田、高知、福島等地，大幅降低場站費與同業正面競爭。' },
      { title: '單一機型與高附加服務收入', tag: '極致成本控管', desc: '全機隊採 A320/A320neo 簡化訓練與備料，透過選位、托運行李、機上餐與免稅品拉高純利。' },
      { title: '短航程高日利用率', tag: '高週轉引擎', desc: '鎖定 4 小時內黃金圈（日韓澳泰），受惠 2025 國人出國近 1,894 萬人次熱潮。' }
    ],
    risks: [
      { tag: '日圓匯率與單一市場集中', desc: '營收高度仰賴赴日旅遊熱潮，若日圓大幅升值或日本觀光需求降溫（Song & Li 需求彈性），載客率與票價將首當其衝。' },
      { tag: '油價與美元租機成本', desc: '窄體機租賃、維修與燃油皆以美元計價，油價急漲或台幣重貶將壓縮單季淨利。' },
      { tag: 'A320neo 引擎檢修與同業增班', desc: '普惠／LEAP 引擎全球召回檢修及日韓籍 LCC 恢復運能，可能帶來局部航線價格競爭。' }
    ],
    citations: [
      { cite: 'Dobruszkes (2006), J. Transport Geography 14(3)', note: '經典 LCC 航網地理實證：透過點對點、次級機場與低競爭利基航點達成高運能週轉。' },
      { cite: 'Song & Li (2008), Tourism Management 29(2)', note: '跨國觀光需求高度受匯率與所得彈性驅動，解釋赴日旅遊爆發與潛在反轉風險。' }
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
    transit: '戰略擴張：佈局北美西岸並拓展中岸／歐洲航點，攜手阿拉斯加航空打造跨太平洋精品轉機網',
    summary: '以「航空界精品」切入市場的成長新星！全面採用最新一代空中巴士省油機隊，鎖定高單價客群並積極建構東南亞經桃園轉機北美之軸輻航網，隨著 A350 陸續交機，規模經濟與品牌溢價逐步顯現。',
    financials: [
      { company: "星宇航空", code: "2646.TW", period: "2025 全年", revenue: "NT$440.53 億", eps: "NT$0.09", prev: "2024 營收 355.47 億｜EPS 0.53 元（營收年增 +24%）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '全空巴新世代低油耗機隊', tag: '節能高效率', desc: '機齡全台最年輕，A350-900/1000 與 A330neo 兼顧長程燃油效率與頂級客艙靜謐度。' },
      { title: '北美 × 東南亞轉機樞紐戰略', tag: '成長主軸', desc: '與美國阿拉斯加航空聯營，將東南亞旅客經桃園轉往北美各大內陸城市。' },
      { title: '跨界品牌聯名與高黏著粉絲', tag: '精品溢價', desc: '結合主題航班、米其林星廚機上餐與銀行聯名卡，打造差異化高票價定位。' }
    ],
    risks: [
      { tag: '高資本支出與租機折舊', desc: '快速擴充寬體新機帶來沉重租賃負債、折舊與開航初期行銷成本，對載客率門檻要求較高。' },
      { tag: '空巴交機遞延與樞紐競爭', desc: 'A350 交機時程變數及在桃園樞紐與長榮、華航正面競逐北美轉機客源之定價壓力。' },
      { tag: '油價、匯率與長程 SAF', desc: '拓展歐美長程航網後將同步面對航油轉嫁波動、美元匯兌與歐盟 SAF 合規成本。' }
    ],
    citations: [
      { cite: 'Brueckner (2004), J. Industrial Economics 52(2)；Doganis (2019), Flying Off Course', note: '新進全服務航空建立軸輻轉機規模與航空聯盟聯營的臨界規模經濟分析。' }
    ]
  },
  {
    id: 'tpe_airport',
    num: '09',
    ticker: 'TPE T1/T2/T3',
    name: '桃園機場與航空城',
    subtitle: 'TAOYUAN AEROTROPOLIS HUB',
    district: '中游樞紐・航空城理論與東亞門戶',
    category: '航空運輸',
    landmark: 'airport_hub',
    q: 0,
    r: 1,
    accentColor: '#0284c7',
    deckColor: '#e1f0f8',
    metrics: '年旅運目標 8,200 萬人次｜T3 第三航廈推進｜航空城產業聚落',
    transit: '航空城（Aerotropolis）理論：以國際機場為城市經濟核心，向外輻射高附加價值製造、冷鏈空運、會展與免稅商務圈',
    summary: '台灣連結全球航空與觀光產業的「物理心臟」！呼應 Kasarda & Lindsay 的航空城（Aerotropolis）理論，隨第三航廈與自由貿易港區冷鏈物流擴張，桃園機場正從單純交通節點升級為結合科技空運、轉機經濟與免稅商場的複合經濟樞紐。',
    financials: [
      { company: "桃園國際機場公司", code: "未上市國營", period: "營運統計", revenue: "客運 4,492 萬人次", eps: "非公開發行", prev: "2024 貨運量 227.1 萬噸（全球第 10）；國營 100% 交通部持股無公開 EPS", source: "桃園國際機場公司營運統計年報" }
    ],
    items: [
      { title: '第三航廈 (T3) 擴容與舒緩壅塞', tag: '運能升級', desc: '波浪雲頂美學航廈陸續啟用，大幅增加登機門與年旅客承載量，緩解既有航廈尖峰壅塞。' },
      { title: '航空城（Aerotropolis）產業聚落', tag: '空間經濟學', desc: '結合 AI 伺服器冷鏈空運、智慧物流、會展中心與機場捷運，放大「時間即價值」的區位紅利。' },
      { title: '免稅購物與轉機商業變現', tag: '非航空收入', desc: '將出入境與轉機等待時間轉化為免稅精品、餐飲與貴賓室高毛利商業收益。' }
    ],
    risks: [
      { tag: '尖峰壅塞與跑道瓶頸', desc: '第三跑道完工前，尖峰時段停機位與跑道容量吃緊易產生延誤外部性（Mayer & Sinai 2003）。' },
      { tag: '公共工程延宕與造價通膨', desc: '大型航廈與航空城徵收開發期長，缺工與建材通膨考驗工程進度與投資回收期。' },
      { tag: '2025 出入境結構失衡', desc: '出境旅客暴增而入境旅客尚未回到 2019 年水準（857 萬 vs 1,184 萬），影響入境免稅與接駁消費均衡。' }
    ],
    citations: [
      { cite: 'Kasarda & Lindsay (2011), Aerotropolis: The Way We\'ll Live Next', note: '航空城理論經典專著：機場如何重塑 21 世紀全球供應鏈、物流與都市空間結構。' },
      { cite: 'Mayer & Sinai (2003), American Economic Review 93(4)', note: '大型樞紐機場尖峰排班所衍生之壅塞外部性與延誤成本實證。' }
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
    metrics: '美股達美 (DAL) / 聯合 (UAL) 領先｜空廚日產數萬份機上餐',
    transit: '關鍵配套：長榮空廚、華膳空廚、桃園航勤＋國際航空聯盟代碼共享聯營，銜接航班與食品供應鏈',
    summary: '支撐全球每趟航班準時起飛的幕後神經網！涵蓋國際航空巨頭（達美航空、聯合航空、全日空 ANA）的跨國代碼共享與里程聯營，以及台灣兩大空廚與地勤系統，將航空運輸與高標準食安中央廚房無縫銜接。',
    financials: [
      { company: "達美航空 Delta", code: "DAL", period: "FY2025", revenue: "US$63.36B", eps: "US$7.66", prev: "FY24 營收 US$61.64B｜GAAP EPS US$5.33", source: "SEC Form 10-K (FY2025/2024)" },
      { company: "聯合航空 United", code: "UAL", period: "FY2025", revenue: "US$59.10B", eps: "US$10.20", prev: "FY24 營收 US$57.10B｜GAAP EPS US$9.45", source: "SEC Form 10-K (FY2025/2024)" }
    ],
    items: [
      { title: '達美 (DAL) / 聯合 (UAL) / ANA', tag: '國際景氣風向球', desc: '歐美與日本大型航空財報、商務艙載客與忠誠度哩程變現，是全球航空循環的領先指標。' },
      { title: '長榮空廚／華膳空廚中央廚房', tag: '食旅樞紐', desc: '每日依航班動態精準配餐數萬份，並跨足超商鮮食與星級冷凍牛肉麵零售分散風險。' },
      { title: '地勤裝卸與溫控作業', tag: '準點基石', desc: '涵蓋行李分檢、機艙清消、航機拖曳與半導體溫控貨櫃裝載，隨航班起降架次穩定受惠。' }
    ],
    risks: [
      { tag: '地勤與餐飲勞工短缺', desc: '高強度輪班與機場作業環境導致基層招募不易，人力不足恐拖累航班準點率。' },
      { tag: '食安合規與減塑成本', desc: '航空配餐食安標準極高，且食材通膨與機上一次性餐具減塑規範墊高單份配餐成本。' },
      { tag: '重大疫情系統性停擺', desc: '邊境封鎖時空廚與地勤固定廠房折舊難以即時縮減，需靠鮮食零售第二曲線緩衝。' }
    ],
    citations: [
      { cite: 'Belobaba, Odoni & Barnhart (2015), The Global Airline Industry；Gössling, Scott & Hall (2021), JST 29(1)', note: '航空聯盟聯營經濟效益與重大公共衛生危機對機場地面配套體系之衝擊。' }
    ]
  },
  {
    id: 'air_cargo_hub',
    num: '21',
    ticker: '777F / AI 空運 / 承攬',
    name: '航空貨運與 AI 空運專島',
    subtitle: 'AI SERVER · SEMICONDUCTOR AIR FREIGHT',
    district: '中游貨運・高單價科技急件與跨境電商',
    category: '航空運輸',
    landmark: 'cargo_hub',
    q: -2,
    r: 3,
    accentColor: '#0f766e',
    deckColor: '#dff2ef',
    metrics: 'AI 伺服器／曝光機高運價急件｜台驊 (2636)・中菲行 (5609)・華航/長榮貨運',
    transit: '產業補齊：台灣是全球 AI 伺服器與半導體重鎮，高單價、重時效出貨使航空貨運成為航司抗淡季的獲利緩衝器',
    summary: '獨立支撐台灣航空業高獲利的「隱形金礦」！不同於純客運受旅遊淡旺季牽動，AI 伺服器機櫃、半導體微影設備、溫控生技醫藥與跨境電商急件對時效極度敏感，搭配中菲行 (5609)、台驊 (2636) 等貨代承攬，成為華航與長榮航最關鍵的獲利雙引擎之一。',
    financials: [
      { company: "中菲行", code: "5609.TW", period: "2025 全年", revenue: "NT$296.80 億", eps: "NT$8.00", prev: "2024 EPS 6.78 元（稅後純益 11.36 億，年增 +17.9%）", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "台驊投控", code: "2636.TW", period: "2025 全年", revenue: "NT$208.00 億", eps: "NT$7.74", prev: "2024 營收 254.00 億｜EPS 9.39 元", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: 'AI 伺服器與半導體跨洲急運', tag: '超高單價貨源', desc: '輝達 AI 伺服器機櫃與先進封裝設備單價動輒數百萬美元，幾乎全數仰賴全貨機跨太平洋空運。' },
      { title: '中菲行 (5609) / 台驊 (2636) 貨運承攬', tag: '輕資產承攬鏈', desc: '整合航空公司艙位、報關與冷鏈溫控門到門服務，受惠亞太至北美航線空運運價走強。' },
      { title: '客機腹艙 × 全貨機彈性調度', tag: '運能互補', desc: '客運復甦增加客機腹艙供給，但超大件與危險品仍需 777F/747F 全貨機專運。' }
    ],
    risks: [
      { tag: '美中關稅與小額免稅收緊', desc: '美國取消或收緊 T86 小額包裹免稅條款，將直接衝擊亞洲跨境電商包機需求與空運運價。' },
      { tag: '客機腹艙運能回補壓價', desc: '全球寬體客機復飛釋出大量腹艙貨運空間，在科技拉貨空窗期易壓抑一般空運運價。' },
      { tag: '油價、地緣與紅海連動', desc: '海運繞道外溢效應消退或國際油價波動，將影響海轉空急單持續性與貨運燃油附加費轉嫁。' }
    ],
    citations: [
      { cite: 'Belobaba, Odoni & Barnhart (2015), The Global Airline Industry (2nd ed.)', note: '航空貨運（Air Cargo）在高價值時間敏感型製造業供應鏈中之定價與運能經濟學。' },
      { cite: 'Doganis (2019), Flying Off Course (5th ed.)', note: '全貨機與客機腹艙（Bellyhold）聯合成本分攤與收益管理結構。' }
    ]
  },

  // ======================== 3. 旅遊通路・郵輪・OTA・軌道（下游） ========================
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
    metrics: '毛利率 ~15%｜受惠 2025 國人出國 1,894 萬人次｜出境＋鐵道觀光雙引擎',
    transit: '總體結構受惠：2025 出境人次年增 +12.43% 強勁推升日歐高端團，並以鳴日號／海風號卡位頂級國旅與入境市場',
    summary: '台灣規模最大、數位系統最完整的旅遊龍頭！直接受惠 2025 年國人出國衝上 1,894 萬人次的出境大浪，主打高毛利歐洲／日本深度主題團，並獨家營運台鐵「鳴日號、海風號、山嵐號」美學觀光列車，打造難以複製的體驗護城河。',
    financials: [
      { company: "雄獅旅遊", code: "2731.TW", period: "2025 全年", revenue: "NT$300.28 億", eps: "NT$17.49", prev: "2024 營收 283.00 億｜EPS 9.81 元（獲利大爆發）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '日本與歐洲高單價主題團', tag: '出境紅利核心', desc: '主打鐵道秘境、賞楓滑雪、極光與北美國家公園，客單價與毛利率遠勝傳統低價購物團。' },
      { title: '鳴日號／海風號／山嵐號鐵道觀光', tag: '獨家護城河', desc: '與五星級飯店合作移動式米其林美學列車，創造高黏著度國旅與國際入境高端商機。' },
      { title: '國際郵輪包船與北美直營據點', tag: '全球化佈局', desc: '整合基隆／高雄郵輪包船與北美、東京直營分公司，直接掌握當地地接與議價資源。' }
    ],
    risks: [
      { tag: '匯率反轉與所得彈性', desc: '依 Song & Li (2008) 觀光需求模型，匯率與實質所得變動顯著影響出境意願；若日圓急升或景氣放緩將壓抑團費毛利。' },
      { tag: 'OTA 與自由行替代', desc: '年輕客群轉向 Booking、Trip.com 自助規劃（Xiang et al. 2015），傳統標準化跟團產品持續面臨數位分流。' },
      { tag: '疫情、天災與地緣停團', desc: '目的地地震、戰爭或傳染病將觸發退團退款與航空包機押金風險（Gössling et al. 2021）。' }
    ],
    citations: [
      { cite: 'Song & Li (2008), Tourism Management 29(2)', note: '觀光需求實證模型：匯率、相對物價與所得是決定跨國出境旅遊需求最關鍵變數。' },
      { cite: 'Xiang, Magnini & Fesenmaier (2015), J. Retailing & Consumer Services 22', note: '網際網路與行動平台重塑旅客資訊搜尋、行程規劃與消費通路之結構轉變。' }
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
    metrics: '輕資產高 EPS 彈性｜強攻中南部日韓包機、郵輪與企業 MICE 獎勵旅遊',
    transit: '雙雄強項：山富(2743 高雄/台中包機＋歌詩達郵輪)、五福(2745 日本線機位配額雄厚)，直接吃滿出境大潮',
    summary: '台灣出境旅遊浪潮中業績爆發力最強的雙強旅行社！由於股本輕巧、無沉重實體建築折舊，在 2025 年國人出國達 1,894 萬人次、寒暑假與企業千人海外獎勵旅遊 (MICE) 湧入時，展現極高營運槓桿。',
    financials: [
      { company: "五福旅遊", code: "2745.TW", period: "2025 全年", revenue: "約 NT$96~99 億", eps: "NT$10.01", prev: "2024 營收約 92 億｜EPS 9.07 元（賺逾一個股本）", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "山富旅遊", code: "2743.TW", period: "2025 全年", revenue: "NT$67.19 億", eps: "NT$3.94", prev: "2024 營收 68.37 億｜EPS 7.24 元", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '山富旅遊 (2743) 地方包機＋郵輪', tag: '高週轉成長', desc: '深耕高雄／台中直飛日韓越包機並拿下多航次郵輪銷售，數位系統精準控管機位風險。' },
      { title: '五福旅遊 (2745) 日本線與東南亞王者', tag: '日旅專家', desc: '長期與航空雙雄及虎航緊密配額合作，受惠台灣赴日人次創高，營益率大幅躍升。' },
      { title: '企業獎勵旅遊 (MICE) 訂單', tag: '大單動能', desc: '科技業與壽險業海外年會動輒數百至上千人，一次挹注龐大高毛利團費收入。' }
    ],
    risks: [
      { tag: '包機／包船保證切位風險', desc: '淡季或突發地緣事件若銷售率低於損益兩平點，預付包機與郵輪切位成本將快速侵蝕獲利。' },
      { tag: '航空票價與油價轉嫁', desc: '上游航空公司透過高票價與燃油成本轉嫁掌握議價主導權，壓縮旅行社跟團毛利空間。' },
      { tag: '匯率與企業預算循環', desc: '景氣下行時企業 MICE 獎勵旅遊預算往往優先刪減，且日韓匯率波動影響散客買氣。' }
    ],
    citations: [
      { cite: 'Song & Li (2008), Tourism Management 29(2)；Gössling, Scott & Hall (2021), JST 29(1)', note: '跨國出境需求之匯率敏感度與外部突發衝擊對旅遊中介業之財務風險。' }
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
    summary: '各自佔據獨特細分市場的三大特色旅行社！鳳凰是老牌歐洲長程與高殖利率代表；燦星在台鋼集團入主後操作日泰獨家包機；易飛網則深耕自由行機票、虎航機加酒與交通票券，切合數位旅遊規劃趨勢。',
    financials: [
      { company: "鳳凰旅遊", code: "5706.TW", period: "2025 全年", revenue: "約 NT$29~30 億", eps: "NT$3.39", prev: "2024 營收 31.45 億｜EPS 3.75 元", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "燦星旅", code: "2719.TW", period: "2025 全年", revenue: "NT$19.63 億", eps: "-NT$0.15", prev: "2024 營收 22.87 億｜EPS 1.26 元", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "易飛網", code: "2734.TW", period: "2025 全年", revenue: "NT$16.43 億", eps: "-NT$1.42", prev: "2024 營收 18.72 億", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '鳳凰旅遊 (5706) 歐洲長程與河輪', tag: '高殖利率長青', desc: '專精義大利、瑞士、土耳其與歐洲多瑙河河輪，財務穩健且長年配息大方。' },
      { title: '燦星旅 (2719) 獨家包機策略', tag: '集團整合', desc: '與台灣虎航合作直飛日本四國高知、秋田與泰國普吉島，打造高辨識度獨家航線。' },
      { title: '易飛網 (2734) 自由行與數位票務', tag: '線上靈活', desc: '主打機加酒自由行、JR Pass 交通票券與航空公司官方代理合作。' }
    ],
    risks: [
      { tag: '歐洲線通膨與 SAF 墊高團費', desc: '歐洲當地飯店通膨、歐元匯率及 ReFuelEU 推升歐線機票成本，考驗長程團客單價接受度。' },
      { tag: '國際 OTA 直接競爭', desc: '自由行票券與機加酒業務高度面臨 Klook、KKday 與 Trip.com 流量與補貼競爭。' },
      { tag: '地緣衝突與包機載客波動', desc: '歐洲／中東地緣風險與獨家包機淡季填補壓力影響單季獲利穩定度。' }
    ],
    citations: [
      { cite: 'Xiang, Magnini & Fesenmaier (2015), J. Retailing & Consumer Services 22', note: '數位搜尋與自助規劃普及化對傳統旅行社產品分眾轉型的推動力。' }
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
    metrics: '皇家加勒比 (RCL) 營運領先｜基隆／高雄躍升亞洲重要郵輪母港',
    transit: '商業魔力：包吃包住包娛樂，船上酒水／博弈／岸上觀光二次消費毛利率高達 60%+',
    summary: '全球旅遊業疫後復甦最強勢的板塊之一！皇家加勒比 (RCL)、嘉年華 (CCL) 與挪威郵輪 (NCLH) 透過超大型新船拉高票價與船上二次消費；台灣基隆與高雄港則迎來日韓跳島郵輪與 Fly-Cruise 雙重爆發。',
    financials: [
      { company: "皇家加勒比 RCL", code: "RCL", period: "FY2025", revenue: "US$17.94B", eps: "US$15.61", prev: "FY24 營收 US$16.48B｜GAAP EPS US$10.94", source: "SEC Form 10-K (FY2025/2024)" },
      { company: "嘉年華郵輪 CCL", code: "CCL", period: "FY2024", revenue: "US$25.02B", eps: "US$1.44", prev: "FY24 淨利 US$1.92B；FY25 營收續創高逾 US$25.8B", source: "SEC Form 10-K (FY2024/2025)" }
    ],
    items: [
      { title: '皇家加勒比 (RCL) 巨型新船效應', tag: '美股郵輪霸主', desc: '結合私屬島嶼 (Perfect Day at CocoCay) 與超高載客率，EBITDA 利潤率領先同業。' },
      { title: '基隆／高雄雙母港跳島熱潮', tag: '免拉車旅遊', desc: '歌詩達、MSC 地中海與名勝世界郵輪靠泊台灣，成為銀髮族與三代親子出遊首選。' },
      { title: 'Fly-Cruise 機加船長程旅遊', tag: '高客單升級', desc: '台灣旅客飛往歐洲地中海、阿拉斯加與北歐峽灣搭乘大型郵輪，客單價突破十萬台幣。' }
    ],
    risks: [
      { tag: '重資產高負債與利率', desc: '疫後累積龐大債務與造船資本支出，高利率環境增加利息負擔；船燃油價亦具波動性。' },
      { tag: '公衛疫情與極端氣候', desc: '密閉郵輪空間對傳染病極為敏感（Gössling et al. 2021），颱風與颶風亦會導致改港退費。' },
      { tag: '海事減碳與港口稅法規', desc: 'IMO 國際海事減碳規範、歐盟碳排放交易體系 (EU ETS) 與各國港口環境稅持續墊高營運成本。' }
    ],
    citations: [
      { cite: 'Gössling, Scott & Hall (2021), J. Sustainable Tourism 29(1)', note: '系統性分析新冠疫情對郵輪、航空與跨國觀光產業之衝擊與永續轉型壓力。' }
    ]
  },
  {
    id: 'global_ota',
    num: '15',
    ticker: 'BKNG / ABNB / TCOM',
    name: '全球 OTA 線上旅遊平台',
    subtitle: 'BOOKING · AIRBNB · TRIP.COM',
    district: '旅遊通路・訂房流量與共享旅宿顛覆',
    category: '旅遊通路',
    landmark: 'ota_cloud',
    q: 1,
    r: 2,
    accentColor: '#4888b8',
    deckColor: '#e2eef8',
    metrics: '毛利率 80% ~ 95%｜輕資產雙邊網路效應｜重塑全球旅客行前規劃',
    transit: '學理實證：網路與 OTA 根本改變旅遊規劃流程，而 Airbnb 供給擴張對傳統中低價飯店房價構成可量化的替代衝擊',
    summary: '整個航旅產業鏈中「毛利率最高、雙邊網路效應最強」的超級流量入口！Booking、Airbnb 與 Trip.com 無須重資本養機隊或蓋飯店，即掌握全球旅宿訂房與機票分銷定價權，並正導入 AI 行程規劃助理深化用戶黏著。',
    financials: [
      { company: "Booking Holdings", code: "BKNG", period: "FY2025", revenue: "US$26.92B", eps: "US$165.57", prev: "FY24 營收 US$23.74B｜GAAP EPS US$172.69", source: "SEC Form 10-K (FY2025/2024)" },
      { company: "Airbnb", code: "ABNB", period: "FY2025", revenue: "US$12.20B", eps: "US$4.03", prev: "FY24 營收 US$11.10B｜GAAP EPS US$4.11", source: "SEC Form 10-K (FY2025/2024)" },
      { company: "攜程集團 Trip.com", code: "TCOM", period: "FY2025", revenue: "RMB 62.4B", eps: "RMB 47.67", prev: "約 US$8.9B / EPS US$6.82（Non-GAAP RMB 45.59）；FY24 營收 RMB 53.3B", source: "SEC Form 20-F (FY2025/2024)" }
    ],
    items: [
      { title: 'Booking Holdings (BKNG)', tag: '全球訂房霸主', desc: '旗下 Booking.com 與 Agoda 稱霸歐亞訂房，高自由現金流並持續鉅額回購股票。' },
      { title: 'Airbnb (ABNB) 非標旅宿顛覆', tag: '替代效應實證', desc: '實證顯示 Airbnb 房源每增加 10%，對當地傳統飯店營收帶來約 0.39% 負向衝擊（中低價與休閒型最明顯）。' },
      { title: 'Trip.com 攜程集團 (TCOM)', tag: '亞洲增速冠軍', desc: '稱霸亞洲出入境機票飯店，國際版 Trip.com 在台灣、日韓與東南亞市佔高速成長。' }
    ],
    risks: [
      { tag: '各國短租管制與反壟斷', desc: '紐約、巴塞隆納、日本等熱門觀光城市嚴格限制日租民宿天數；歐盟 DMA 亦強化對 Booking 平台監管。' },
      { tag: '獲客成本與 AI 搜尋分流', desc: '過度依賴 Google 搜尋流量推升行銷費用，生成式 AI 旅遊代理亦可能改寫傳統比價入口格局。' },
      { tag: '跨國匯兌與消費景氣', desc: '全球旅遊總預訂額 (Gross Bookings) 隨歐美亞總體消費與匯率波動呈現週期起伏。' }
    ],
    citations: [
      { cite: 'Zervas, Proserpio & Byers (2017), J. Marketing Research 54(5)', note: '經典實證：Airbnb 進入市場顯著拉低傳統飯店（尤其低價與非商務型）定價能力與營收。' },
      { cite: 'Xiang, Magnini & Fesenmaier (2015), J. Retailing & Consumer Services 22', note: '網際網路與社群評論如何徹底重構旅客行前資訊搜尋、決策與預訂行為。' }
    ]
  },
  {
    id: 'thsr_ground',
    num: '22',
    ticker: '2633.TW',
    name: '台灣高鐵與地面聯運',
    subtitle: 'TAIWAN HIGH SPEED RAIL · MRT',
    district: '旅遊通路・機場接駁與國旅最後一哩',
    category: '旅遊通路',
    landmark: 'hsr_station',
    q: 0,
    r: 3,
    accentColor: '#ea580c',
    deckColor: '#faeadb',
    metrics: '年運量突破 7,800 萬人次｜高鐵假期串聯全台飯店｜桃園機捷無縫轉乘',
    transit: '產業補齊：串接桃園機場機捷與台北／台中／台南／左營觀光動脈，是國際旅客入境與國旅假期的最後一哩骨幹',
    summary: '補齊「下飛機後如何暢遊全台灣」的核心地面交通骨幹！台灣高鐵 (2633) 在桃園站與機場捷運無縫接軌，將國際入境旅客與國內商務／親子客群在 90 分鐘內高效送達中南部溫泉、古都與度假飯店，並透過「高鐵假期」直接整合飯店與樂園套票。',
    financials: [
      { company: "台灣高鐵", code: "2633.TW", period: "2025 全年", revenue: "NT$546.48 億", eps: "NT$1.17", prev: "2024 營收 531.85 億｜EPS 1.15 元（2025 旅運突破 8,207 萬人次）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '桃園機捷 × 高鐵南北動脈', tag: '入境轉乘樞紐', desc: '讓抵台國際自由行旅客快速由桃園機場直通台南古都、台中日月潭與高雄港灣。' },
      { title: '高鐵假期 × 飯店樂園聯票', tag: '國旅導流引擎', desc: '與晶華、雲品、寒舍、老爺及各大旅行社深度合作「車票＋住宿」套裝，提升淡季住房率。' },
      { title: 'N700ST 新世代列車增購', tag: '運能升級', desc: '引進新一代省能高運量列車因應連假與週末尖峰爆量旅運需求。' }
    ],
    risks: [
      { tag: '票價凍漲與電價通膨', desc: '基本費率受公共運輸政策高度管制，台電工業電價調漲與新車資本支出壓縮利潤彈性。' },
      { tag: '新車採購與折舊高峰', desc: '採購 N700ST 新世代列車涉及鉅額資本支出與日圓匯率風險，並拉高後續折舊費用。' },
      { tag: '國旅外流與地震停駛風險', desc: '2025 國人大量出國分流部分週末國旅運量；強震與極端氣候亦考驗軌道維修與準點率。' }
    ],
    citations: [
      { cite: 'Kasarda & Lindsay (2011), Aerotropolis；Doganis (2019), Flying Off Course', note: '空鐵聯運（Air-Rail Intermodality）如何擴大國際機場腹地並提升觀光目的地可及性。' }
    ]
  },

  // ======================== 4. 終端飯店、樂園與總體政策（最東岸） ========================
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
    metrics: '毛利率 ~35%｜ROE >30%｜餐飲＋商務客房＋麗晶精品收租三引擎',
    transit: '抗逆差護城河：外籍商務客＋高端餐飲＋精品商場租金三軌並行，大幅降低國旅外流與 Airbnb 替代衝擊',
    summary: '台灣觀光飯店業的獲利標竿！結合高人氣栢麗廳自助餐、地下室麗晶精品國際名牌收租，以及輕資產管理輸出的晶英／捷絲旅品牌，讓晶華在 2025 年國旅相對平淡的逆風中依然維持優異獲利表現。',
    financials: [
      { company: "晶華國際酒店", code: "2707.TW", period: "2025 全年", revenue: "NT$68.33 億", eps: "NT$11.42", prev: "2024 營收 62.97 億｜EPS 10.57 元（穩居飯店獲利王）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '台北晶華 × 國際商務客回流', tag: '高 ADR 房價', desc: '外籍高階商務與科技會展旅客支撐高平均房價，較不易受中低價共享旅宿 (Airbnb) 替代。' },
      { title: '麗晶精品奢華商場收租', tag: '穩定高毛利租金', desc: '一線國際精品旗艦進駐，提供不受旅遊淡旺季波動的現金流底氣。' },
      { title: '北投晶泉丰旅與台南晶英', tag: '輕資產輸出', desc: '以委託經營模式拓展頂級溫泉與文化古都版圖，極大化資本報酬率。' }
    ],
    risks: [
      { tag: '2025 入境尚未回到疫前', desc: '來台旅客約 857 萬仍低於 2019 年 1,184 萬，中南部與東部據點仍受國旅出境分流考驗。' },
      { tag: '旅宿缺工與薪資食材通膨', desc: '房務與餐飲人力長期吃緊，基本工資、電價與頂級食材上漲直接擠壓餐飲客房毛利。' },
      { tag: '天災與地震區域衝擊', desc: '如花蓮太魯閣晶英曾受強震與交通中斷影響營運，突顯單一景區天災不可抗力風險。' }
    ],
    citations: [
      { cite: 'Zervas, Proserpio & Byers (2017), J. Marketing Research 54(5)', note: '高階商務五星飯店相較低價休閒旅館，對 Airbnb 共享旅宿替代衝擊更具防禦力。' },
      { cite: 'Song & Li (2008), Tourism Management 29(2)', note: '國際商務與高端觀光客群對匯率波動的價格彈性相對較低。' }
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
    metrics: '毛利率 ~36%｜日月潭雲品平均房價破萬｜君品 Collection 輕資產代管',
    transit: '獨門商模：以「君品 Collection」輕資產代管全台古蹟、莊園與高端婚宴餐飲，搭配 OTA 數位導流與高鐵聯票',
    summary: '台灣最成功的「高端度假＋輕資產代管」典範！日月潭雲品溫泉酒店長年穩坐全台平均房價前段班，更透過君品 Collection 輸出餐飲與婚宴管理團隊至全台 20+ 處特色場域，在國旅外流環境下展現高度韌性。',
    financials: [
      { company: "雲品國際", code: "2748.TW", period: "2025 全年", revenue: "NT$24.25 億", eps: "NT$2.17", prev: "2024 營收 24.36 億｜EPS 3.13 元", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '日月潭雲品溫泉酒店', tag: '全台房價天花板', desc: '獨占日月潭湖光山色與頂級溫泉，透過行政酒廊與米其林聯名拉高奢華客單。' },
      { title: '君品 Collection 委託經營', tag: '輕資產擴張', desc: '進駐全台古蹟、莊園與高端宴會廳，零重資產折舊並快速複製高毛利宴會收入。' },
      { title: 'OTA 數位導流 × 國際莊園聯動', tag: '跨國品味', desc: '善用全球 OTA 導入外籍自由行高消費客群，並結合集團歐洲義大利莊園資源。' }
    ],
    risks: [
      { tag: '出境旺壓抑國旅高價房', desc: '2025 國人出國近 1,894 萬人次且日圓偏弱，台灣高端溫泉飯店面臨日本溫泉旅宿直接比價競爭。' },
      { tag: 'OTA 佣金與 Airbnb 競爭', desc: '過度依賴 Booking/Agoda 導流將付出 12%~20% 佣金，周邊特色民宿亦分食休閒客群。' },
      { tag: '婚宴市場少子化與缺工', desc: '台灣結婚對數長期趨勢下滑與外場人力缺口，考驗宴會廳轉型企業會議與餐飲承接力。' }
    ],
    citations: [
      { cite: 'Zervas, Proserpio & Byers (2017), JMR 54(5)；Xiang, Magnini & Fesenmaier (2015), JRCS 22', note: 'OTA 導流依賴、線上評價透明度以及共享旅宿對休閒度假飯店的定價與競爭效應。' }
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
    metrics: '台北信義區受惠 COMPUTEX 與國際展會｜花東／墾丁度假面臨出境分流',
    transit: '冰火對照：台北商務會展飯店（寒舍）受惠國際商務客；中南部與花東度假飯店（老爺／夏都）更直接感受 2025 出境旺、國旅弱的壓力',
    summary: '清晰呈現台灣旅宿業「都會商務強、景區國旅拚轉型」的雙軌結構！COMPUTEX、國際演唱會與外資訪台推升寒舍信義區房價；知本老爺與墾丁夏都則仰賴稀缺溫泉、潔白私房沙灘與差異化親子體驗力抗出境旅遊吸磁效應。',
    financials: [
      { company: "寒舍餐旅", code: "2739.TW", period: "2025 全年", revenue: "NT$51.70 億", eps: "NT$2.36", prev: "2024 營收 50.33 億｜EPS 5.39 元", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "老爺知", code: "5704.TW", period: "2025 全年", revenue: "NT$3.27 億", eps: "NT$0.39", prev: "2024 營收 3.52 億｜EPS 0.41 元", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "夏都", code: "2722.TW", period: "2025 全年", revenue: "NT$5.44 億", eps: "-NT$0.49", prev: "2024 營收 5.52 億｜EPS 0.03 元（受國旅分流影響）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '寒舍餐旅 (2739) 台北信義黃金聚落', tag: '會展商務贏家', desc: '台北喜來登、寒舍艾美與寒居酒店坐落精華區，大型國際科技展期間一房難求。' },
      { title: '知本老爺 (5704) / 礁溪寒沐', tag: '溫泉療癒經濟', desc: '主打一泊二食精緻溫泉假期，秋冬泡湯旺季住房率與餐飲收入具季節支撐。' },
      { title: '夏都 (2722) 獨家潔白沙灘', tag: '稀缺自然資產', desc: '擁有墾丁私房沙灘，搭配台南安平夏都城旅分散單一景區季節與天候波動。' }
    ],
    risks: [
      { tag: '2025 觀光逆差直接衝擊', desc: '出入境相差 1,037 萬人次，國人週末轉赴日韓沖繩，對墾丁與花東度假型飯店住房率造成結構壓力。' },
      { tag: 'Airbnb／特色民宿替代', desc: '休閒景區中低價位與民宿供給密集，拉高傳統渡假飯店的淡季促銷壓力（Zervas et al. 2017）。' },
      { tag: '高折舊租金與天災交通', desc: '大型飯店固定租金、翻修資本支出高，颱風與蘇花／南迴交通中斷直接衝擊花東與屏東旅宿。' }
    ],
    citations: [
      { cite: 'Zervas, Proserpio & Byers (2017), J. Marketing Research 54(5)；Song & Li (2008), Tourism Management 29(2)', note: '休閒景區飯店對匯率誘發之出境替代及共享民宿競爭最為敏感。' }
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
    metrics: '親子體驗剛需＋萬聖節／跨年爆款 IP＋南港六福萬怡三鐵共構',
    transit: '指標體驗：六福村＆關西六福莊 (2705)、劍湖山摩天輪 (5701)、遠雄悅來＆海洋公園 (2712)',
    summary: '台灣最具代表性的主題樂園與親子生態旅宿聚落！面對國人大量出國赴日本迪士尼／環球影城的競爭，台灣樂園業者正靠「墓碑鎮萬聖節」、關西六福莊野生動物生態體驗與三鐵共構商務飯店創造差異化護城河。',
    financials: [
      { company: "六福", code: "2705.TW", period: "2025 全年", revenue: "NT$22.90 億", eps: "NT$0.87", prev: "2024 營收 23.20 億｜EPS 0.46 元（獲利近倍增）", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "劍湖山", code: "5701.TW", period: "2025 全年", revenue: "NT$5.44 億", eps: "-NT$0.26", prev: "2024 營收 5.07 億｜EPS -0.52 元（虧損收斂）", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "遠雄來", code: "2712.TW", period: "2025 全年", revenue: "NT$5.25 億", eps: "-NT$0.38", prev: "2024 營收 3.55 億｜EPS -1.42 元（震後復甦虧損大減）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '六福 (2705) 六福村＋關西六福莊', tag: '稀缺生態旅宿', desc: '野生動物生態飯店搭配萬聖節爆款 IP，並結合南港六福萬怡三鐵共構商務餐飲。' },
      { title: '劍湖山 (5701) 巨型摩天輪地標', tag: '中南部親子王', desc: '結合跨年摩天輪煙火秀、咖啡主題文化與渡假大飯店，主打家庭兩天一夜輕旅行。' },
      { title: '遠雄來 (2712) 花蓮海洋公園', tag: '東部海景旗艦', desc: '坐擁太平洋海景的遠雄悅來大飯店與海洋公園，升級全包式親子假期體驗。' }
    ],
    risks: [
      { tag: '少子化與海外樂園分流', desc: '台灣出生率長期下滑壓縮親子基本盤，且日圓偏弱使家庭客更傾向赴日韓大型主題樂園。' },
      { tag: '高折舊維修與天候風險', desc: '大型遊樂設施定期安檢、翻新資本支出沉重，颱風豪雨與酷暑直接衝擊單日入園人數。' },
      { tag: '地震交通與疫情衝擊', desc: '東部強震影響花蓮鐵公路與旅宿信心；群聚型場域對重大傳染病極為敏感（Gössling et al. 2021）。' }
    ],
    citations: [
      { cite: 'Gössling, Scott & Hall (2021), J. Sustainable Tourism 29(1)', note: '高度依賴現場群聚體驗的樂園與景區旅宿，在公衛危機與交通中斷下之脆弱性分析。' }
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
    summary: '旅途從起點到終點最直接的消費出口！2025 年 1,894 萬出國人次帶旺機場出境免稅精品與伴手禮，而國內外聚餐剛需則湧入漢來「島語」頂級自助餐與王品多品牌，將人潮轉化為高毛利現金流。',
    financials: [
      { company: "王品", code: "2727.TW", period: "2025 全年", revenue: "NT$234.50 億", eps: "NT$16.02", prev: "2024 營收 222.70 億｜EPS 15.66 元", source: "公開資訊觀測站 MOPS 合併財報" },
      { company: "漢來美食", code: "1268.TW", period: "2025 全年", revenue: "逾 NT$62.0 億", eps: "NT$10.12", prev: "2024 營收 59.30 億｜EPS 10.06 元（連兩年賺逾一股本）", source: "公開資訊觀測站 MOPS 合併財報" }
    ],
    items: [
      { title: '漢來美食 (1268) 島語頂級自助餐', tag: '一位難求爆款', desc: '以「一餐檯搭一佐餐酒」顛覆飯店 Buffet 市場，成功進駐台北南港與漢神大店。' },
      { title: '王品 (2727) / 瓦城 (2729) 連鎖霸主', tag: '觀光商圈主力', desc: '密集進駐全台百貨與觀光商圈，受惠入境觀光客與國人假日聚餐消費成長。' },
      { title: '機場免稅精品與伴手禮專區', tag: '出入境金礦', desc: '受惠桃園機場出境人次創高，精品菸酒與台灣鳳梨酥伴手禮穩定變現；若入境客流補齊更具爆發力。' }
    ],
    risks: [
      { tag: '食材通膨與餐飲缺工', desc: '生鮮原物料上漲、電價調整與外場人力短缺，持續考驗連鎖餐飲單店營益率與展店節奏。' },
      { tag: '免稅抽成與匯率分流', desc: '機場權利金底標與抽成壓力高；日圓便宜亦使部分高價精品消費轉往日本百貨免稅店完成。' },
      { tag: '入境消費缺口', desc: '外籍旅客尚未完全回流至 2019 年水準，限制觀光夜市與商圈伴手禮整體客單規模。' }
    ],
    citations: [
      { cite: 'Song & Li (2008), Tourism Management 29(2)', note: '跨國匯率與相對物價水準直接決定旅客在出境地與目的地之零售購物配置。' }
    ]
  },
  {
    id: 'taiwan_inbound_policy',
    num: '23',
    ticker: '觀光署 / 2025 逆差',
    name: '台灣觀光總體與入境政策',
    subtitle: '2025 TOURISM DEFICIT & INBOUND POLICY',
    district: '總體政策・逆差 NT$7,010 億與 2030 千萬目標',
    category: '飯店樂園',
    landmark: 'policy_monument',
    q: 2,
    r: 3,
    accentColor: '#e11d48',
    deckColor: '#fbe6ec',
    metrics: '2025 來台 857 萬 (+9.12%) vs 出國 1,894 萬 (+12.43%)｜推估逆差 NT$7,010 億',
    transit: '政策核心：觀光署海外行銷、簽證便利化、會展獎勵與 2030 千萬來台目標，直接攸關「出境旺、入境弱」結構能否反轉',
    summary: '全圖最關鍵的總體經濟座標！2025 年台灣來台旅客約 857 萬人次（仍低於 2019 年 1,184 萬），國人出國卻衝上約 1,894 萬人次，出入境差距達 1,037 萬人次、依 2024 平均消費推估觀光逆差約 NT$7,010 億元。此結構直接造就「旅行社出境團火熱」與「國內飯店國旅承壓」的兩極格局。',
    financials: [
      { company: "台灣觀光總體帳", code: "總體統計", period: "2025 全年", revenue: "來台 857 萬 vs 出國 1,894 萬", eps: "逆差 ~NT$7,010 億", prev: "出入境差距 1,037 萬人次｜2030 目標 1,000 萬來台人次", source: "交通部觀光署官方統計 / Focus Taiwan / Taipei Times" }
    ],
    items: [
      { title: '2025 出入境失衡實況（觀光署口徑）', tag: '逆差 1,037 萬人', desc: '來台 857 萬 (+9.12%) 遠低於出國 1,894 萬 (+12.43%)；註：VisitBritain 對台灣出國估算為 1,440 萬，本圖統一採觀光署官方數字。' },
      { title: '四大歸因與 Song & Li 需求模型', tag: '學理對照', desc: '觀光署歸因於匯率、航班運能恢復、地緣政治及他國放寬簽證；與 Song & Li (2008) 強調匯率與所得主導觀光需求高度一致。' },
      { title: '2030 千萬人次目標與入境振興', tag: '簽證 × 行銷', desc: '推動東南亞／東北亞簽證簡化、歐美長程轉機過境半日遊、國際會展 MICE 與鐵道美食行銷，力拚縮小逆差。' }
    ],
    risks: [
      { tag: '地緣政治與兩岸客源缺口', desc: '2019 年疫情前陸客占比高，目前兩岸團隊旅遊尚未恢復且區域安全觀感影響部分國際長程客源。' },
      { tag: '鄰國簽證與匯率搶客', desc: '日本低匯率與泰國、韓國、東南亞免簽／退稅優惠強勢吸客，台灣面臨激烈亞太目的地競爭。' },
      { tag: '國旅價格觀感與品質升級', desc: '若國內旅宿未能同步提升特色體驗與交通友善度，高檔國旅消費將持續外溢至海外短程旅遊。' }
    ],
    citations: [
      { cite: '交通部觀光署 2025 統計 / Focus Taiwan (2026/01/26) / Taipei Times (2026/01/27)', note: '2025 來台 857 萬、出國 1,894 萬、逆差約 NT$7,010 億與 2030 千萬人次官方目標（附註 VisitBritain 1,440 萬口徑差異）。' },
      { cite: 'Song & Li (2008), Tourism Management 29(2)', note: '觀光需求計量模型實證：匯率與所得為驅動跨國觀光流量與逆差結構之主要經濟變數。' }
    ]
  }
];

/**
 * 22 條跨島「航太製造 ➔ 航空運輸／貨運 ➔ 旅遊通路／高鐵 ➔ 飯店樂園／總體政策」產業鏈動線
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
    description: '波音與空中巴士交付最新世代複材寬體客機給長榮航空，降低長程油耗並擴充北美軸輻航網運能。'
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
    resource: '機體大修與外包',
    color: '#36759c',
    title: '長榮航太 MRO 維修外包動脈',
    description: '呼應 Al-kaabi et al. (2007) 維修外包決策理論，長榮航太承接高規格機體大修與客改貨認證，新機延交更推升需求。'
  },
  {
    id: 'A04',
    from: 'jet_fuel',
    to: 'china_airlines',
    role: '航油風控官',
    resource: 'Jet A-1 與 SAF 燃油',
    color: '#d99a2b',
    title: '航油成本轉嫁 × ReFuelEU SAF 命脈',
    description: '航油變動具成本轉嫁效應——部分反映在獲利、部分反映在票價（產業共同衝擊轉嫁率 >50%）；避險用於平抑 EBIT 波動，並須因應歐盟 SAF 強制添加時程。'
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
    resource: '軸輻轉機客流',
    color: '#1f8a5b',
    title: '長榮軸輻航網 ➔ 桃園轉機樞紐',
    description: '長榮航將東南亞客源匯聚至桃園樞紐轉乘北美長程航班，放大軸輻密度經濟，同時需管理尖峰樞紐壅塞外部性。'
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
    title: '虎航點對點日本航點 ➔ 雄獅包機線',
    description: '台灣虎航採 LCC 次級機場策略（Dobruszkes 2006）直飛逾 20 個日本航點，搭配雄獅強大出境客源創造高毛利包機。'
  },
  {
    id: 'A09',
    from: 'starlux',
    to: 'richmond_lifetour',
    role: '精緻團控員',
    resource: '精品機位配額',
    color: '#e05336',
    title: '星宇精品航班 ➔ 山富／五福組團線',
    description: '星宇高質感航班攜手山富與五福旅遊打造高單價日本與北美精緻旅遊團，精準承接 2025 強勁出境浪潮。'
  },
  {
    id: 'A10',
    from: 'tpe_airport',
    to: 'phoenix_star',
    role: '領隊導遊',
    resource: '出境旅遊人潮',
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
    description: '網路平台徹底改變旅遊規劃（Xiang et al. 2015），Booking、Agoda 與 Trip.com 導流高端客群至雲品，亦須平衡佣金與共享旅宿競爭。'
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
    description: '透過航空機加酒與國旅套裝，把海內外旅客送往台北寒舍艾美、知本老爺溫泉與墾丁夏都沙灘。'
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
    description: '桃園機場龐大出入境人流帶動昇恆昌免稅精品、伴手禮，以及漢來島語自助餐與王品商圈聚餐消費。'
  },
  {
    id: 'A19',
    from: 'china_airlines',
    to: 'air_cargo_hub',
    role: '空運冷鏈長',
    resource: 'AI 伺服器溫控急件',
    color: '#0f766e',
    title: '全貨機艦隊 ➔ AI 伺服器與半導體空運',
    description: '華航與長榮航全貨機搭配中菲行、台驊貨代，將台灣 AI 伺服器與半導體曝光機跨太平洋急送歐美科技巨頭。'
  },
  {
    id: 'A20',
    from: 'tpe_airport',
    to: 'thsr_ground',
    role: '空鐵聯運官',
    resource: '機捷 × 高鐵轉乘',
    color: '#ea580c',
    title: '桃園機場 ➔ 台灣高鐵南北最後一哩',
    description: '桃園機場捷運無縫銜接高鐵桃園站，實現空鐵聯運（Air-Rail），把抵台旅客在 90 分鐘內送達中南部景區。'
  },
  {
    id: 'A21',
    from: 'thsr_ground',
    to: 'silks_hotel',
    role: '高鐵假期專員',
    resource: '高鐵聯票住房',
    color: '#f97316',
    title: '台灣高鐵假期 ➔ 全台五星飯店導流',
    description: '透過高鐵聯票與交通套裝，串聯台北、台南晶英與全台溫泉度假飯店，強化國內外自由行最後一哩體驗。'
  },
  {
    id: 'A22',
    from: 'taiwan_inbound_policy',
    to: 'dutyfree_dining',
    role: '觀光推廣大使',
    resource: '入境簽證與消費振興',
    color: '#e11d48',
    title: '入境觀光政策 ➔ 平衡 7,010 億逆差',
    description: '觀光署以簽證便利化、海外行銷與 2030 千萬來台目標吸引外籍旅客，直接挹注免稅零售、飯店與觀光餐飲。'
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
