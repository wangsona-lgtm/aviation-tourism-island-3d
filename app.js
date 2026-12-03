import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { FLOWS, ISLANDS, MACRO_DATA } from './data.js?v=20261203e';
import { createEnvironment } from './environment.js?v=20261203e';
import { axialToWorld, createWorld } from './world.js?v=20261203e';
import { createSimulation } from './simulation.js?v=20261203e';
import { createAudioController } from './audio.js?v=20261203e';

const stageEl = document.getElementById('stage');
const canvasEl = document.getElementById('webgl-canvas');
const labelsEl = document.getElementById('labels');
const loadingOverlayEl = document.getElementById('loading-overlay');

const renderer = new THREE.WebGLRenderer({
  canvas: canvasEl,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;

const labelRenderer = new CSS2DRenderer();
labelRenderer.domElement.style.position = 'absolute';
labelRenderer.domElement.style.inset = '0';
labelRenderer.domElement.style.pointerEvents = 'none';
labelsEl.appendChild(labelRenderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.2, 320);
const OVERVIEW_DIR = new THREE.Vector3(0.02, 0.68, 0.74).normalize();
const OVERVIEW_TARGET = new THREE.Vector3(1.6, 0.2, 3.0);

function getOverviewPos() {
  const dist = Math.min(72, Math.max(34, 43.0 / Math.max(0.55, camera.aspect)));
  return OVERVIEW_TARGET.clone().addScaledVector(OVERVIEW_DIR, dist);
}

const AERIAL_CAM = {
  pos: new THREE.Vector3(1.6, 41.0, 5.8),
  target: new THREE.Vector3(1.6, 0.1, 3.0)
};

const controls = new OrbitControls(camera, canvasEl);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.46;
controls.minDistance = 4.2;
controls.maxDistance = 74;
controls.target.copy(OVERVIEW_TARGET);

function resize() {
  const rect = stageEl.getBoundingClientRect();
  const w = Math.max(1, Math.floor(rect.width));
  const h = Math.max(1, Math.floor(rect.height));
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
  labelRenderer.setSize(w, h);
}
window.addEventListener('resize', resize);
resize();
camera.position.copy(getOverviewPos());

// Floating CSS2D Aviation & Tourism Pills
const labelObjects = new Map();
ISLANDS.forEach((island) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'island-label';
  const shortTicker = island.ticker.replace('.TW', '');
  btn.innerHTML = `<span class="island-label-num" style="background:${island.accentColor}">${island.num}</span><span>${island.name}</span><span class="island-label-ticker">${shortTicker}</span>`;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    selectIsland(island.id);
  });

  const labelObj = new CSS2DObject(btn);
  const center = axialToWorld(island.q, island.r);
  labelObj.position.set(center.x, 1.9, center.z);
  scene.add(labelObj);
  labelObjects.set(island.id, { btn, obj: labelObj });
});

const env = createEnvironment(scene, renderer);
const world = createWorld(scene, env, renderer, {
  onLoaded(islandHeights) {
    for (const [id, maxY] of islandHeights.entries()) {
      const lbl = labelObjects.get(id);
      if (lbl) {
        lbl.obj.position.y = Math.max(1.65, maxY + 0.38);
      }
    }
    loadingOverlayEl.classList.add('hidden');
  }
});

const logListEl = document.getElementById('log-list');
const logBuffer = [];
let showLabels = true;
let showLog = false;

const sim = createSimulation(scene, world, appendCityLog);
const audio = createAudioController();
let currentNarration = null;
renderer.shadowMap.needsUpdate = true;

let camGoalPos = null;
let camGoalTarget = null;

function flyCameraTo(pos, target) {
  camGoalPos = pos.clone();
  camGoalTarget = target.clone();
}

let activeTab = 'islands';
let activeCategory = 'all';
let selectedIslandId = null;
let selectedFlowId = null;
let isPaused = false;
let isAerial = false;

const searchInput = document.getElementById('search-input');
const sidebarListEl = document.getElementById('sidebar-list');
const countIslandsEl = document.getElementById('count-islands');
const countFlowsEl = document.getElementById('count-flows');
const detailCardEl = document.getElementById('detail-card');
const detailMetricsEl = document.getElementById('detail-metrics');
const detailTransitEl = document.getElementById('detail-transit');
const detailFinancialsSectionEl = document.getElementById('detail-financials-section');
const detailFinancialsEl = document.getElementById('detail-financials');
const detailRisksSectionEl = document.getElementById('detail-risks-section');
const detailRisksEl = document.getElementById('detail-risks');
const detailCitationsSectionEl = document.getElementById('detail-citations-section');
const detailCitationsEl = document.getElementById('detail-citations');
const macroPanelEl = document.getElementById('macro-panel');
const macroBodyEl = document.getElementById('macro-body');
const btnMacro = document.getElementById('btn-macro');
const cityLogEl = document.getElementById('city-log');
let showMacro = false;
let activeMacroTab = 'financials';
let activeFinCat = 'all';
const btnAerial = document.getElementById('btn-aerial');
const btnLog = document.getElementById('btn-log');
const btnLabels = document.getElementById('btn-labels');
const btnCouriers = document.getElementById('btn-couriers');
const btnFlows = document.getElementById('btn-flows');
const btnPause = document.getElementById('btn-pause');
const btnBgm = document.getElementById('btn-bgm');
const btnVoice = document.getElementById('btn-voice');
const btnSpeakNow = document.getElementById('btn-speak-now');
const voiceStatusText = document.getElementById('voice-status-text');

function updateVoiceUI(state) {
  if (!btnSpeakNow || !voiceStatusText) return;
  const active = state === 'playing';
  btnSpeakNow.classList.toggle('playing', active);
  if (state === 'playing') {
    btnSpeakNow.textContent = '⏹ 停止語音';
    voiceStatusText.textContent = '正在語音導覽航旅產業定位中…';
  } else if (state === 'error') {
    btnSpeakNow.textContent = '🔊 播放語音導覽';
    voiceStatusText.textContent = '此瀏覽器不支援語音合成';
  } else {
    btnSpeakNow.textContent = '🔊 播放語音導覽';
    voiceStatusText.textContent = audio.isVoiceEnabled()
      ? '自動語音已開啟'
      : '點此立即語音介紹本浮島';
  }
}

function buildIslandNarration(isl) {
  const finText = (isl.financials || []).length
    ? `最新財報：${isl.financials.map((f) => `${f.company} ${f.period}營收 ${f.revenue}，EPS ${f.eps}`).join('；')}。`
    : '';
  const highlights = isl.items.map((it) => `${it.title}，${it.desc}`).join(' ');
  const riskText = (isl.risks || []).length
    ? `主要風險包含：${isl.risks.map((r) => `${r.tag}，${r.desc}`).join(' ')}`
    : '';
  return `${isl.category}，${isl.name}，代號 ${isl.ticker}。${finText}${isl.summary} 核心亮點包含：${highlights} ${riskText}`;
}

function buildFlowNarration(flow, fromIsl, toIsl) {
  return `航線 ${flow.id}，${flow.title}。從${fromIsl.name}串聯${flow.resource}前往${toIsl.name}。${flow.description}`;
}

controls.addEventListener('start', () => {
  camGoalPos = null;
  camGoalTarget = null;
  if (isAerial) {
    isAerial = false;
    btnAerial.classList.remove('active');
  }
});

const islandMap = new Map(ISLANDS.map((i) => [i.id, i]));
const flowMap = new Map(FLOWS.map((f) => [f.id, f]));

function renderLogList() {
  if (!showLog) return;
  logListEl.innerHTML = logBuffer
    .map(
      (entry) => `
      <li class="log-entry">
        <span class="log-time">${entry.time}</span>
        <span class="log-badge">${entry.flowId}</span>
        <span>${entry.role} 調度「${entry.resource}」：${entry.fromName} → ${entry.toName}</span>
      </li>
    `
    )
    .join('');
}

function appendCityLog(entry) {
  logBuffer.unshift(entry);
  if (logBuffer.length > 25) logBuffer.length = 25;
  if (showLog) renderLogList();
}

function setActiveTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach((b) => {
    const active = b.dataset.tab === activeTab;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
}

function renderSidebar() {
  const q = searchInput.value.trim().toLowerCase();

  const filteredIslands = ISLANDS.filter((isl) => {
    if (activeCategory !== 'all' && isl.category !== activeCategory) return false;
    if (!q) return true;
    return (
      isl.name.toLowerCase().includes(q) ||
      isl.ticker.toLowerCase().includes(q) ||
      isl.subtitle.toLowerCase().includes(q) ||
      isl.district.toLowerCase().includes(q) ||
      isl.category.toLowerCase().includes(q) ||
      isl.summary.toLowerCase().includes(q) ||
      isl.transit.toLowerCase().includes(q) ||
      isl.items.some(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.tag.toLowerCase().includes(q) ||
          it.desc.toLowerCase().includes(q)
      ) ||
      (isl.risks || []).some(
        (rk) => rk.tag.toLowerCase().includes(q) || rk.desc.toLowerCase().includes(q)
      ) ||
      (isl.citations || []).some(
        (ct) => ct.cite.toLowerCase().includes(q) || ct.note.toLowerCase().includes(q)
      ) ||
      (isl.financials || []).some(
        (fn) =>
          fn.company.toLowerCase().includes(q) ||
          fn.code.toLowerCase().includes(q) ||
          fn.revenue.toLowerCase().includes(q) ||
          fn.eps.toLowerCase().includes(q) ||
          fn.source.toLowerCase().includes(q)
      )
    );
  });

  const filteredFlows = FLOWS.filter((f) => {
    if (!q) return true;
    const fromName = islandMap.get(f.from)?.name || '';
    const toName = islandMap.get(f.to)?.name || '';
    return (
      f.id.toLowerCase().includes(q) ||
      f.title.toLowerCase().includes(q) ||
      f.role.toLowerCase().includes(q) ||
      f.resource.toLowerCase().includes(q) ||
      f.description.toLowerCase().includes(q) ||
      fromName.toLowerCase().includes(q) ||
      toName.toLowerCase().includes(q)
    );
  });

  countIslandsEl.textContent = String(filteredIslands.length);
  countFlowsEl.textContent = String(filteredFlows.length);
  sidebarListEl.innerHTML = '';

  if (activeTab === 'islands') {
    if (filteredIslands.length === 0) {
      sidebarListEl.innerHTML = '<div class="empty-state">找不到符合的航空或旅遊股</div>';
      return;
    }

    filteredIslands.forEach((isl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `list-row${selectedIslandId === isl.id ? ' active' : ''}`;
      btn.innerHTML = `
        <div class="row-main">
          <span class="row-num" style="color:${isl.accentColor}">${isl.num}</span>
          <div>
            <div class="row-title">${isl.name}</div>
            <div class="row-sub">${isl.category} · ${isl.ticker}</div>
          </div>
        </div>
        <span class="row-meta">詳情 ↗</span>
      `;
      btn.addEventListener('click', () => selectIsland(isl.id));
      sidebarListEl.appendChild(btn);
    });
  } else {
    if (filteredFlows.length === 0) {
      sidebarListEl.innerHTML = '<div class="empty-state">找不到符合的航旅產業鏈動線</div>';
      return;
    }

    filteredFlows.forEach((f) => {
      const fromName = islandMap.get(f.from)?.name || f.from;
      const toName = islandMap.get(f.to)?.name || f.to;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `list-row${selectedFlowId === f.id ? ' active' : ''}`;
      btn.innerHTML = `
        <div class="row-main">
          <span class="row-num" style="color:${f.color}">${f.id}</span>
          <div>
            <div class="row-title">${f.title}</div>
            <div class="row-sub">${fromName} → ${toName}</div>
          </div>
        </div>
        <span class="row-meta">${f.resource}</span>
      `;
      btn.addEventListener('click', () => selectFlow(f.id));
      sidebarListEl.appendChild(btn);
    });
  }
}

function updateLabelHighlight() {
  for (const [id, entry] of labelObjects.entries()) {
    entry.btn.classList.toggle('active', id === selectedIslandId);
  }
}

function epsToneClass(epsStr) {
  if (!epsStr) return '';
  if (epsStr.includes('-') || epsStr.includes('逆差')) return 'neg';
  if (epsStr.includes('非公開')) return '';
  return 'pos';
}

function renderMacroPanel() {
  if (!macroBodyEl) return;

  document.querySelectorAll('.macro-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.macroTab === activeMacroTab);
  });

  if (activeMacroTab === 'financials') {
    const cats = ['all', '航太製造', '航空運輸', '旅遊通路', '飯店樂園'];
    const filterHtml = cats
      .map(
        (c) =>
          `<button type="button" class="cat-pill${activeFinCat === c ? ' active' : ''}" data-fin-cat="${c}">${c === 'all' ? '全部產業' : c}</button>`
      )
      .join('');

    const rows = [];
    ISLANDS.forEach((isl) => {
      if (activeFinCat !== 'all' && isl.category !== activeFinCat) return;
      (isl.financials || []).forEach((f) => {
        rows.push({ islandId: isl.id, islandNum: isl.num, category: isl.category, ...f });
      });
    });

    const trHtml = rows
      .map(
        (r) => `
        <tr data-fly-island="${r.islandId}" title="點擊飛往 ${r.islandNum} ${r.company}">
          <td>
            <div style="font-weight:800; color:var(--ink);">${r.company}</div>
            <div style="font-family:var(--font-mono); font-size:10px; color:var(--muted);">${r.code} · ${r.period}</div>
          </td>
          <td style="font-family:var(--font-mono); font-weight:700; white-space:nowrap;">${r.revenue}</td>
          <td>
            <div class="fin-eps-badge ${epsToneClass(r.eps)}">${r.eps}</div>
            <div style="font-size:10px; color:var(--muted); margin-top:2px;">${r.prev}</div>
          </td>
          <td style="font-family:var(--font-mono); font-size:10px; color:#0369a1;">${r.source}</td>
        </tr>
      `
      )
      .join('');

    macroBodyEl.innerHTML = `
      <div class="fin-filter-row" role="group" aria-label="財報產業分類篩選">${filterHtml}</div>
      <div style="margin-top:8px; font-size:11px; color:var(--muted);">共收錄 <strong>${rows.length}</strong> 家代表企業與總體指標（點擊任一列即可飛往對應 3D 浮島）</div>
      <div class="fin-table-wrap">
        <table class="fin-table">
          <thead>
            <tr>
              <th>公司 / 代號</th>
              <th>年度營收</th>
              <th>年度 EPS / 前期對照</th>
              <th>財報來源</th>
            </tr>
          </thead>
          <tbody>${trHtml}</tbody>
        </table>
      </div>
      <p class="macro-disclaimer">資料來源說明：台股數據採公開資訊觀測站（MOPS）各公司公告之 2025／2024 年度合併財報；美股／歐股採 SEC Form 10-K、Form 20-F 與公司 IFRS 年報（GAAP Diluted EPS 為主）；桃園機場公司為 100% 國營未上市公司故列營運統計。</p>
    `;

    macroBodyEl.querySelectorAll('[data-fin-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFinCat = btn.dataset.finCat;
        renderMacroPanel();
      });
    });

    macroBodyEl.querySelectorAll('[data-fly-island]').forEach((tr) => {
      tr.addEventListener('click', () => {
        const targetId = tr.dataset.flyIsland;
        setMacroVisibility(false);
        selectIsland(targetId);
      });
    });
    return;
  }

  const kpiHtml = MACRO_DATA.kpis
    .map(
      (k) => `
      <div class="macro-kpi ${k.tone === 'danger' ? 'danger' : ''}">
        <div class="macro-kpi-label">${k.label}</div>
        <div class="macro-kpi-value">${k.value}</div>
        <div class="macro-kpi-sub">${k.sub}</div>
      </div>
    `
    )
    .join('');

  const causesHtml = MACRO_DATA.causes
    .map(
      (c) => `
      <div class="detail-item">
        <div class="detail-item-head"><span>${c.title}</span></div>
        <div class="detail-item-desc">${c.desc}</div>
      </div>
    `
    )
    .join('');

  const safHtml = MACRO_DATA.safSchedule
    .map(
      (s) => `
      <div class="saf-step" title="${s.note}">
        <div class="saf-step-year">${s.year}</div>
        <div class="saf-step-pct">${s.pct}</div>
        <div class="saf-step-note">${s.note}</div>
      </div>
    `
    )
    .join('');

  const litHtml = MACRO_DATA.coreLiterature
    .map(
      (l) => `
      <li class="cite-item">
        <div class="cite-ref">${l.topic}｜${l.refs}</div>
        <div class="cite-note">${l.finding}</div>
      </li>
    `
    )
    .join('');

  macroBodyEl.innerHTML = `
    <div class="macro-kpi-grid">${kpiHtml}</div>

    <div class="deficit-bars" aria-label="2025 出入境人次與 2019 比較">
      <div class="deficit-bar-row">
        <span class="deficit-bar-label">2025 來台旅客</span>
        <div class="deficit-bar-track"><div class="deficit-bar-fill" style="width:45%; background:#0284c7"></div></div>
        <span class="deficit-bar-val">857 萬</span>
      </div>
      <div class="deficit-bar-row">
        <span class="deficit-bar-label">2030 政策目標</span>
        <div class="deficit-bar-track"><div class="deficit-bar-fill" style="width:53%; background:#d99a2b"></div></div>
        <span class="deficit-bar-val">1,000 萬</span>
      </div>
      <div class="deficit-bar-row">
        <span class="deficit-bar-label">2019 疫前水準</span>
        <div class="deficit-bar-track"><div class="deficit-bar-fill" style="width:62.5%; background:#64748b"></div></div>
        <span class="deficit-bar-val">1,184 萬</span>
      </div>
      <div class="deficit-bar-row">
        <span class="deficit-bar-label">2025 國人出國</span>
        <div class="deficit-bar-track"><div class="deficit-bar-fill" style="width:100%; background:#e11d48"></div></div>
        <span class="deficit-bar-val">1,894 萬</span>
      </div>
    </div>

    <div class="detail-section">
      <div class="section-label">觀光署逆差四大歸因（對應 Song &amp; Li 2008 觀光需求模型）</div>
      <div class="macro-subgrid">${causesHtml}</div>
    </div>

    <div class="detail-section">
      <div class="section-label">歐盟 ReFuelEU SAF 強制添加時程（Regulation (EU) 2023/2405）</div>
      <div class="saf-timeline">${safHtml}</div>
    </div>

    <div class="detail-section">
      <div class="section-label">📚 航空與觀光經濟核心實證文獻總覽</div>
      <ul class="detail-citations">${litHtml}</ul>
    </div>

    <div class="detail-section" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
      <span style="font-size:11.5px; color:var(--muted);">想在 3D 地圖查看觀光逆差柱狀圖？</span>
      <button type="button" class="flow-chip" id="btn-fly-policy"><span class="chip-dot" style="background:#e11d48"></span><span>飛往 23 台灣觀光總體與入境政策島 ↗</span></button>
    </div>

    <p class="macro-disclaimer">${MACRO_DATA.disclaimer}</p>
  `;

  const flyBtn = document.getElementById('btn-fly-policy');
  if (flyBtn) {
    flyBtn.addEventListener('click', () => {
      setMacroVisibility(false);
      selectIsland('taiwan_inbound_policy');
    });
  }
}

function setMacroVisibility(visible) {
  showMacro = visible;
  if (btnMacro) btnMacro.classList.toggle('active', visible);
  if (macroPanelEl) {
    macroPanelEl.classList.toggle('hidden', !visible);
    macroPanelEl.inert = !visible;
  }
  if (visible) {
    closeDetailDrawer();
    renderMacroPanel();
  }
}

function openDetailDrawer() {
  if (showMacro) {
    showMacro = false;
    if (btnMacro) btnMacro.classList.remove('active');
    if (macroPanelEl) {
      macroPanelEl.classList.add('hidden');
      macroPanelEl.inert = true;
    }
  }
  detailCardEl.classList.remove('hidden');
  detailCardEl.inert = false;
}

function closeDetailDrawer() {
  selectedIslandId = null;
  selectedFlowId = null;
  currentNarration = null;
  audio.stopSpeech(updateVoiceUI);
  sim.highlightFlow(null);
  detailCardEl.classList.add('hidden');
  detailCardEl.inert = true;
  updateLabelHighlight();
  renderSidebar();
}

function selectIsland(id) {
  const isl = islandMap.get(id);
  if (!isl) return;
  selectedIslandId = id;
  selectedFlowId = null;
  isAerial = false;
  btnAerial.classList.remove('active');
  sim.highlightFlow(null);
  setActiveTab('islands');

  const center = axialToWorld(isl.q, isl.r);
  flyCameraTo(
    new THREE.Vector3(center.x + 3.4, 4.4, center.z + 4.8),
    new THREE.Vector3(center.x, 0.35, center.z)
  );

  const deepBtn = document.getElementById('btn-open-dashboard');
  if (deepBtn) {
    deepBtn.href = `./dashboard.html?island=${encodeURIComponent(isl.id)}`;
  }

  document.getElementById('detail-eyebrow').textContent = `${isl.category} · ${isl.ticker}`;
  document.getElementById('detail-title').textContent = isl.name;
  document.getElementById('detail-subtitle').textContent = `${isl.district} · ${isl.subtitle}`;
  detailMetricsEl.textContent = `📊 ${isl.metrics}`;
  detailMetricsEl.style.display = 'block';
  document.getElementById('detail-summary').textContent = isl.summary;
  detailTransitEl.textContent = `✈️ 產業眉角：${isl.transit}`;
  detailTransitEl.style.display = 'block';

  if (detailFinancialsSectionEl && detailFinancialsEl) {
    const fins = isl.financials || [];
    detailFinancialsSectionEl.style.display = fins.length ? 'block' : 'none';
    detailFinancialsEl.innerHTML = fins
      .map(
        (f) => `
        <div class="fin-card">
          <div class="fin-card-head">
            <div><span class="fin-company">${f.company}</span><span class="fin-code">${f.code}</span></div>
            <span class="fin-period">${f.period}</span>
          </div>
          <div class="fin-metrics-row">
            <div class="fin-stat">
              <div class="fin-stat-lbl">年度營收</div>
              <div class="fin-stat-val">${f.revenue}</div>
            </div>
            <div class="fin-stat">
              <div class="fin-stat-lbl">每股盈餘 (EPS)</div>
              <div class="fin-stat-val ${epsToneClass(f.eps)}">${f.eps}</div>
            </div>
          </div>
          <div class="fin-meta-line">前期對照：${f.prev}</div>
          <div class="fin-source">來源：${f.source}</div>
        </div>
      `
      )
      .join('');
  }

  document.getElementById('detail-items-label').textContent = '核心競爭力與營收引擎';
  document.getElementById('detail-links-label').textContent = '串聯上下游航旅產業鏈';

  const itemsEl = document.getElementById('detail-items');
  itemsEl.innerHTML = isl.items
    .map(
      (it) => `
      <li class="detail-item">
        <div class="detail-item-head">
          <span>${it.title}</span>
          <span class="detail-item-tag">${it.tag}</span>
        </div>
        <div class="detail-item-desc">${it.desc}</div>
      </li>
    `
    )
    .join('');

  if (detailRisksSectionEl && detailRisksEl) {
    const risks = isl.risks || [];
    detailRisksSectionEl.style.display = risks.length ? 'block' : 'none';
    detailRisksEl.innerHTML = risks
      .map(
        (rk) => `
        <li class="risk-item">
          <div class="risk-tag">▲ ${rk.tag}</div>
          <div class="risk-desc">${rk.desc}</div>
        </li>
      `
      )
      .join('');
  }

  if (detailCitationsSectionEl && detailCitationsEl) {
    const cits = isl.citations || [];
    detailCitationsSectionEl.style.display = cits.length ? 'block' : 'none';
    detailCitationsEl.innerHTML = cits
      .map(
        (ct) => `
        <li class="cite-item">
          <div class="cite-ref">${ct.cite}</div>
          <div class="cite-note">${ct.note}</div>
        </li>
      `
      )
      .join('');
  }

  const relatedFlows = FLOWS.filter((f) => f.from === id || f.to === id);
  const chipsEl = document.getElementById('detail-chips');
  chipsEl.innerHTML = '';
  if (relatedFlows.length === 0) {
    chipsEl.innerHTML = '<span style="font-size:11.5px; color:var(--muted);">點擊鄰近島嶼探索更多跨鏈關聯</span>';
  } else {
    relatedFlows.forEach((f) => {
      const dirBadge = f.from === id ? '➔ 輸送下游' : '⬅ 來自上游';
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'flow-chip';
      chip.innerHTML = `<span class="chip-dot" style="background:${f.color}"></span><span>${f.id} ${f.title} (${dirBadge})</span>`;
      chip.addEventListener('click', () => selectFlow(f.id));
      chipsEl.appendChild(chip);
    });
  }

  openDetailDrawer();
  updateLabelHighlight();
  renderSidebar();

  currentNarration = { id: `island_${isl.id}`, text: buildIslandNarration(isl) };
  if (audio.isVoiceEnabled()) {
    audio.speak(currentNarration.id, currentNarration.text, updateVoiceUI);
  } else {
    updateVoiceUI('idle');
  }
}

function selectFlow(flowId) {
  const flow = flowMap.get(flowId);
  if (!flow) return;
  selectedFlowId = flowId;
  selectedIslandId = null;
  isAerial = false;
  btnAerial.classList.remove('active');
  sim.highlightFlow(flowId);
  setActiveTab('flows');

  const fromIsl = islandMap.get(flow.from);
  const toIsl = islandMap.get(flow.to);
  const pA = axialToWorld(fromIsl.q, fromIsl.r);
  const pB = axialToWorld(toIsl.q, toIsl.r);
  const mid = pA.clone().add(pB).multiplyScalar(0.5);

  flyCameraTo(
    new THREE.Vector3(mid.x + 4.8, 6.8, mid.z + 6.4),
    new THREE.Vector3(mid.x, 0.4, mid.z)
  );

  document.getElementById('detail-eyebrow').textContent = `ROUTE ${flow.id}`;
  document.getElementById('detail-title').textContent = flow.title;
  document.getElementById('detail-subtitle').textContent = `${fromIsl.name} (${fromIsl.ticker}) → ${toIsl.name} (${toIsl.ticker})`;
  detailMetricsEl.style.display = 'none';
  document.getElementById('detail-summary').textContent = flow.description;
  detailTransitEl.style.display = 'none';
  document.getElementById('detail-items-label').textContent = '動線角色與流通客流／資源';

  document.getElementById('detail-items').innerHTML = `
    <li class="detail-item">
      <div class="detail-item-head">
        <span>執行角色：${flow.role}</span>
        <span class="detail-item-tag">${flow.resource}</span>
      </div>
      <div class="detail-item-desc">由「${fromIsl.name}」經跨海浮島橋樑串聯至「${toIsl.name}」，呈現航空與觀光旅遊產業的完整價值鏈。</div>
    </li>
  `;
  if (detailFinancialsSectionEl) detailFinancialsSectionEl.style.display = 'none';
  if (detailRisksSectionEl) detailRisksSectionEl.style.display = 'none';
  if (detailCitationsSectionEl) detailCitationsSectionEl.style.display = 'none';

  document.getElementById('detail-links-label').textContent = '飛往上下游連結浮島';
  const chipsEl = document.getElementById('detail-chips');
  chipsEl.innerHTML = '';
  [fromIsl, toIsl].forEach((isl, idx) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'flow-chip';
    chip.innerHTML = `<span class="chip-dot" style="background:${isl.accentColor}"></span><span>${idx === 0 ? '上游：' : '下游：'}${isl.name}</span>`;
    chip.addEventListener('click', () => selectIsland(isl.id));
    chipsEl.appendChild(chip);
  });

  openDetailDrawer();
  updateLabelHighlight();
  renderSidebar();

  currentNarration = { id: `flow_${flow.id}`, text: buildFlowNarration(flow, fromIsl, toIsl) };
  if (audio.isVoiceEnabled()) {
    audio.speak(currentNarration.id, currentNarration.text, updateVoiceUI);
  } else {
    updateVoiceUI('idle');
  }
}

function resetOverview() {
  isAerial = false;
  btnAerial.classList.remove('active');
  setMacroVisibility(false);
  closeDetailDrawer();
  flyCameraTo(getOverviewPos(), OVERVIEW_TARGET);
}

document.querySelectorAll('[data-time]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-time]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.body.dataset.theme = btn.dataset.time;
    env.setTimePreset(btn.dataset.time);
  });
});

btnLabels.addEventListener('click', () => {
  showLabels = btnLabels.classList.toggle('active');
  labelsEl.style.display = showLabels ? 'block' : 'none';
});

btnCouriers.addEventListener('click', () => {
  const on = btnCouriers.classList.toggle('active');
  sim.setShowCouriers(on);
});

btnFlows.addEventListener('click', () => {
  const on = btnFlows.classList.toggle('active');
  sim.setShowFlows(on);
});

btnPause.addEventListener('click', () => {
  isPaused = btnPause.classList.toggle('active');
  btnPause.innerHTML = isPaused
    ? '<span class="icon">▶</span><span>繼續</span>'
    : '<span class="icon">⏸</span><span>暫停</span>';
});

btnAerial.addEventListener('click', () => {
  isAerial = btnAerial.classList.toggle('active');
  if (isAerial) {
    flyCameraTo(AERIAL_CAM.pos, AERIAL_CAM.target);
  } else {
    flyCameraTo(getOverviewPos(), OVERVIEW_TARGET);
  }
});

function setLogVisibility(visible) {
  showLog = visible;
  btnLog.classList.toggle('active', visible);
  cityLogEl.classList.toggle('hidden', !visible);
  cityLogEl.inert = !visible;
  if (visible) renderLogList();
}

btnLog.addEventListener('click', () => setLogVisibility(!showLog));
if (btnMacro) btnMacro.addEventListener('click', () => setMacroVisibility(!showMacro));
const btnCloseMacro = document.getElementById('btn-close-macro');
if (btnCloseMacro) btnCloseMacro.addEventListener('click', () => setMacroVisibility(false));
document.querySelectorAll('.macro-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeMacroTab = btn.dataset.macroTab;
    renderMacroPanel();
  });
});

btnBgm.addEventListener('click', async () => {
  const on = await audio.toggleBgm();
  btnBgm.classList.toggle('active', on);
});

btnVoice.addEventListener('click', () => {
  const next = !audio.isVoiceEnabled();
  audio.setVoiceEnabled(next);
  btnVoice.classList.toggle('active', next);
  if (!next) audio.stopSpeech(updateVoiceUI);
  else updateVoiceUI('idle');
});

btnSpeakNow.addEventListener('click', () => {
  if (!currentNarration) return;
  if (audio.getSpeechState() === 'playing') {
    audio.stopSpeech(updateVoiceUI);
  } else {
    audio.speak(currentNarration.id, currentNarration.text, updateVoiceUI);
  }
});

document.getElementById('btn-close-log').addEventListener('click', () => setLogVisibility(false));
document.getElementById('btn-close-detail').addEventListener('click', closeDetailDrawer);
document.getElementById('btn-overview').addEventListener('click', resetOverview);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (document.activeElement === searchInput) {
      searchInput.blur();
      return;
    }
    resetOverview();
  }
});

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveTab(btn.dataset.tab);
    renderSidebar();
  });
});

document.querySelectorAll('.cat-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCategory = btn.dataset.cat;
    document.querySelectorAll('.cat-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.cat === activeCategory);
    });
    setActiveTab('islands');
    renderSidebar();
  });
});

searchInput.addEventListener('input', renderSidebar);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };

function raycastIsland(clientX, clientY) {
  const rect = canvasEl.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(world.islandMeshes, false);
  return hits.length > 0 ? hits[0].object.userData.islandId : null;
}

canvasEl.addEventListener('pointerdown', (e) => {
  if (e.button === 0) downPos = { x: e.clientX, y: e.clientY };
});

canvasEl.addEventListener('pointermove', (e) => {
  if (e.buttons !== 0) return;
  const hitId = raycastIsland(e.clientX, e.clientY);
  canvasEl.style.cursor = hitId ? 'pointer' : 'grab';
});

canvasEl.addEventListener('pointerup', (e) => {
  if (e.button !== 0) return;
  const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
  if (dist > 6) return;

  const hitId = raycastIsland(e.clientX, e.clientY);
  if (hitId) {
    selectIsland(hitId);
  } else if (selectedIslandId || selectedFlowId) {
    closeDetailDrawer();
  }
});

renderSidebar();

// Support deep link from dashboard.html (?island=eva_air)
const urlIsland = new URLSearchParams(window.location.search).get('island');
if (urlIsland && islandMap.has(urlIsland)) {
  setTimeout(() => selectIsland(urlIsland), 450);
}

const clock = new THREE.Clock();
let simElapsed = 0;

function animate() {
  requestAnimationFrame(animate);
  const rawDt = Math.min(clock.getDelta(), 0.05);
  const simDt = isPaused ? 0 : rawDt;
  simElapsed += simDt;

  env.update(rawDt, simDt, simElapsed);
  world.update(simDt, simElapsed);
  sim.update(simDt, simElapsed);

  if (camGoalPos && camGoalTarget) {
    const lerpAlpha = 1 - Math.exp(-rawDt * 5.2);
    camera.position.lerp(camGoalPos, lerpAlpha);
    controls.target.lerp(camGoalTarget, lerpAlpha);
    if (
      camera.position.distanceTo(camGoalPos) < 0.03 &&
      controls.target.distanceTo(camGoalTarget) < 0.03
    ) {
      camGoalPos = null;
      camGoalTarget = null;
    }
  }

  controls.update();
  renderer.render(scene, camera);
  if (showLabels) {
    labelRenderer.render(scene, camera);
  }
}

animate();
