import {
  FOCUS_NEWS,
  MARKET_CONTEXT,
  PRESET_COMBOS,
  PRICE_DRIVERS,
  RETURN_MONTHS,
  SECTORS,
  STOCKS,
  TOURISM_SERIES
} from './dashboard-data.js';

const COMPARE_COLORS = ['#0284c7', '#dc2626', '#16a34a', '#9333ea'];

// State
let activeCode = '2618';
let activeSectorFilter = 'all';
let activeTab = 'matrix';
let activeSubtab = 'radar';
let compareCodes = ['2618', '2610', '6757', '2646'];
let compareMonths = 12;
let quadYAxis = 'yield';
let screenerSort = 'code';

// Parse URL params (?stock=2618 or ?island=eva_air)
const params = new URLSearchParams(window.location.search);
if (params.get('stock')) {
  const found = STOCKS.find((s) => s.code.toLowerCase() === params.get('stock').toLowerCase());
  if (found) activeCode = found.code;
} else if (params.get('island')) {
  const found = STOCKS.find((s) => s.islandId === params.get('island'));
  if (found) activeCode = found.code;
}

const getStock = (code) => STOCKS.find((s) => s.code === code) || STOCKS[0];

// Normalize 5-Force scores (0–100) across all 22 stocks
function computeFiveForces(stock) {
  const norm = (val, min, max, invert = false) => {
    const clamped = Math.max(min, Math.min(max, val));
    const ratio = (clamped - min) / (max - min || 1);
    return Math.round((invert ? 1 - ratio : ratio) * 100);
  };
  const sYield = norm(stock.yield, 0, 8.2);
  const sGm = norm(stock.grossMargin, 8, 52);
  const sRoe = norm(stock.roe, 0, 38);
  const sLowPe = norm(stock.pe, 7.5, 42, true);
  const sPayout = stock.payoutStability;
  const composite = Math.round((sYield + sGm + sRoe + sLowPe + sPayout) / 5);
  return {
    yield: sYield,
    grossMargin: sGm,
    roe: sRoe,
    lowPe: sLowPe,
    payout: sPayout,
    composite
  };
}

// ==================== DOM Elements ====================
const sectorFilterEl = document.getElementById('sector-filter');
const stockSelectorEl = document.getElementById('stock-selector');
const globalSearchEl = document.getElementById('global-search');
const searchDropdownEl = document.getElementById('search-dropdown');

function populateSelectors() {
  sectorFilterEl.innerHTML = SECTORS.map(
    (sec) => `<option value="${sec.id}" ${sec.id === activeSectorFilter ? 'selected' : ''}>${sec.label}</option>`
  ).join('');

  const list =
    activeSectorFilter === 'all'
      ? STOCKS
      : STOCKS.filter((s) => s.sector === activeSectorFilter);

  stockSelectorEl.innerHTML = list
    .map(
      (s) =>
        `<option value="${s.code}" ${s.code === activeCode ? 'selected' : ''}>${s.code} ${s.name} (${s.sector.slice(0, 4)})</option>`
    )
    .join('');

  const addSel = document.getElementById('add-compare-select');
  if (addSel) {
    addSel.innerHTML = STOCKS.map(
      (s) => `<option value="${s.code}">${s.code} ${s.name} · ${s.sector}</option>`
    ).join('');
  }
}

function selectStock(code) {
  const s = getStock(code);
  activeCode = s.code;
  if (activeSectorFilter !== 'all' && s.sector !== activeSectorFilter) {
    activeSectorFilter = 'all';
  }
  populateSelectors();
  renderAll();
}

// ==================== Hero Snapshot ====================
function renderHero() {
  const s = getStock(activeCode);
  document.getElementById('hero-name').textContent = s.name;
  document.getElementById('hero-code').textContent = s.code;
  document.getElementById('hero-sector').textContent = s.sector;
  document.getElementById('hero-tag').textContent = `${s.tag} ｜ 財報來源：${s.source}`;
  document.getElementById('btn-jump-3d').href = `./index.html?island=${encodeURIComponent(s.islandId)}`;

  const kpis = [
    { lbl: '2025 全年營收', val: s.rev2025, sub: s.prevNote.split('；')[0], cls: '' },
    { lbl: '2025 全年 EPS', val: s.epsLabel, sub: `配發現金股利 ${s.currency}${s.divCash}`, cls: s.eps2025 >= 0 ? 'up' : 'down' },
    { lbl: '參考本益比 (PE)', val: s.peDisplay || `${s.pe.toFixed(1)}x`, sub: '參考區間估值', cls: 'blue' },
    { lbl: '預估現金殖利率', val: `${s.yield.toFixed(2)}%`, sub: `配息率 ${s.payout.toFixed(1)}%`, cls: s.yield >= 5 ? 'up' : '' },
    { lbl: '毛利率 / ROE', val: `${s.grossMargin.toFixed(1)}% / ${s.roe.toFixed(1)}%`, sub: '2025 獲利品質', cls: '' },
    { lbl: 'OCF ÷ 淨利 / CapEx', val: `${s.ocfToNetIncome}% / ${s.capexRatio}%`, sub: s.ocfToNetIncome >= 120 ? '高含金量現金流' : '穩健現金流', cls: 'blue' }
  ];

  document.getElementById('hero-kpis').innerHTML = kpis
    .map(
      (k) => `
      <div class="kpi-tile">
        <div class="kpi-lbl">${k.lbl}</div>
        <div class="kpi-val ${k.cls}">${k.val}</div>
        <div class="kpi-sub">${k.sub}</div>
      </div>
    `
    )
    .join('');
}

// ==================== TAB 1A: 5-Force Radar & Same-Sector Ranking ====================
function renderRadarAndRanking() {
  const s = getStock(activeCode);
  const peers = STOCKS.filter((x) => x.sector === s.sector);
  const fStock = computeFiveForces(s);

  const avg = {
    yield: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).yield, 0) / peers.length),
    grossMargin: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).grossMargin, 0) / peers.length),
    roe: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).roe, 0) / peers.length),
    lowPe: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).lowPe, 0) / peers.length),
    payout: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).payout, 0) / peers.length)
  };

  document.getElementById('radar-caption').textContent = `${s.name} (${s.code}) vs「${s.sector}」同業平均`;

  const axes = [
    { key: 'yield', label: '殖利率' },
    { key: 'grossMargin', label: '毛利率' },
    { key: 'roe', label: 'ROE' },
    { key: 'lowPe', label: '低本益比' },
    { key: 'payout', label: '配息穩定度' }
  ];

  const cx = 165;
  const cy = 158;
  const maxR = 104;
  const ptAt = (idx, pct) => {
    const ang = -Math.PI / 2 + (idx * Math.PI * 2) / 5;
    const r = (pct / 100) * maxR;
    return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r];
  };

  const rings = [25, 50, 75, 100]
    .map((p) => {
      const pts = axes.map((_, i) => ptAt(i, p).map((n) => n.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="${p === 100 ? '' : '3 3'}" />`;
    })
    .join('');

  const spokes = axes
    .map((ax, i) => {
      const [x, y] = ptAt(i, 100);
      const [lx, ly] = ptAt(i, 123);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#cbd5e1" stroke-width="1" />
        <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${ax.label}</text>
      `;
    })
    .join('');

  const avgPts = axes.map((ax, i) => ptAt(i, avg[ax.key]).map((n) => n.toFixed(1)).join(',')).join(' ');
  const curPts = axes.map((ax, i) => ptAt(i, fStock[ax.key]).map((n) => n.toFixed(1)).join(',')).join(' ');
  const curDots = axes
    .map((ax, i) => {
      const [x, y] = ptAt(i, fStock[ax.key]);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#0284c7" stroke="#fff" stroke-width="1.5"><title>${ax.label}: ${fStock[ax.key]} 分</title></circle>`;
    })
    .join('');

  document.getElementById('radar-svg-wrap').innerHTML = `
    <svg viewBox="0 0 330 310" width="100%" style="max-width:330px;" role="img" aria-label="次族群五力雷達圖">
      ${rings}
      ${spokes}
      <polygon points="${avgPts}" fill="rgba(148,163,184,0.22)" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3" />
      <polygon points="${curPts}" fill="rgba(2,132,199,0.24)" stroke="#0284c7" stroke-width="2.6" />
      ${curDots}
    </svg>
  `;

  // Rank peers
  const ranked = peers
    .map((p) => ({ stock: p, forces: computeFiveForces(p) }))
    .sort((a, b) => b.forces.composite - a.forces.composite);

  const myRank = ranked.findIndex((r) => r.stock.code === s.code) + 1;
  const bestAxis = axes.slice().sort((a, b) => fStock[b.key] - fStock[a.key])[0];
  const weakAxis = axes.slice().sort((a, b) => fStock[a.key] - fStock[b.key])[0];

  document.getElementById('radar-diagnosis').innerHTML = `
    <h4>🎯 同賽道五力診斷：${s.name}（${s.sector} 第 ${myRank} / ${ranked.length} 名，綜合 ${fStock.composite} 分）</h4>
    <p>
      最強維度為 <strong>${bestAxis.label} (${fStock[bestAxis.key]} 分)</strong>，相對需留意 <strong>${weakAxis.label} (${fStock[weakAxis.key]} 分)</strong>。
      目前參考殖利率 <strong>${s.yield.toFixed(2)}%</strong>、ROE <strong>${s.roe.toFixed(1)}%</strong>、毛利率 <strong>${s.grossMargin.toFixed(1)}%</strong>，
      現金流品質 OCF ÷ 淨利達 <strong>${s.ocfToNetIncome}%</strong>（來源：${s.source}）。
    </p>
  `;

  document.getElementById('rank-table-title').textContent = `同賽道排名表：${s.sector}（共 ${ranked.length} 檔，點擊切換個股）`;
  document.getElementById('peer-rank-table').innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>名次</th>
          <th>公司</th>
          <th>綜合五力分數</th>
          <th>殖利率</th>
          <th>毛利率</th>
          <th>ROE</th>
          <th>PE</th>
          <th>配息率</th>
        </tr>
      </thead>
      <tbody>
        ${ranked
          .map(
            (r, idx) => `
          <tr data-pick-stock="${r.stock.code}" class="${r.stock.code === s.code ? 'is-active' : ''}">
            <td><span class="rank-badge ${idx === 0 ? 'top1' : idx === 1 ? 'top2' : idx === 2 ? 'top3' : ''}">${idx + 1}</span></td>
            <td><strong>${r.stock.name}</strong> <span style="font-family:var(--font-mono); font-size:11px; color:var(--muted);">${r.stock.code}</span></td>
            <td>
              <div class="score-bar-wrap">
                <div class="score-track"><div class="score-fill" style="width:${r.forces.composite}%"></div></div>
                <strong style="font-family:var(--font-mono);">${r.forces.composite}</strong>
              </div>
            </td>
            <td style="font-family:var(--font-mono); font-weight:700; color:${r.stock.yield >= 5 ? 'var(--up)' : 'inherit'};">${r.stock.yield.toFixed(2)}%</td>
            <td style="font-family:var(--font-mono);">${r.stock.grossMargin.toFixed(1)}%</td>
            <td style="font-family:var(--font-mono); font-weight:700;">${r.stock.roe.toFixed(1)}%</td>
            <td style="font-family:var(--font-mono);">${r.stock.peDisplay || `${r.stock.pe.toFixed(1)}x`}</td>
            <td style="font-family:var(--font-mono);">${r.stock.payout.toFixed(1)}%</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;

  document.querySelectorAll('#peer-rank-table [data-pick-stock]').forEach((tr) => {
    tr.addEventListener('click', () => selectStock(tr.dataset.pickStock));
  });
}

// ==================== TAB 1B: Multi-Stock Cumulative Returns ====================
function renderReturnsChart() {
  // Preset buttons
  document.getElementById('preset-combos').innerHTML =
    '<span style="font-size:12px; font-weight:700; color:var(--muted);">一鍵預設組合：</span>' +
    PRESET_COMBOS.map(
      (c) => `<button type="button" class="chip-btn" data-preset="${c.id}">${c.label}</button>`
    ).join('');

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = PRESET_COMBOS.find((p) => p.id === btn.dataset.preset);
      if (preset) {
        compareCodes = [...preset.codes];
        renderReturnsChart();
      }
    });
  });

  // Active chips
  document.getElementById('active-compare-chips').innerHTML = compareCodes
    .map((code, idx) => {
      const st = getStock(code);
      return `
        <button type="button" class="chip-btn" data-remove-compare="${code}" title="點擊移除">
          <span class="color-dot" style="background:${COMPARE_COLORS[idx % COMPARE_COLORS.length]}"></span>
          <span>${st.code} ${st.name}</span>
          ${compareCodes.length > 1 ? '<span style="color:var(--muted);">✕</span>' : ''}
        </button>
      `;
    })
    .join('');

  document.querySelectorAll('[data-remove-compare]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (compareCodes.length <= 1) return;
      compareCodes = compareCodes.filter((c) => c !== btn.dataset.removeCompare);
      renderReturnsChart();
    });
  });

  // Slice and rebase series to 0% at window start
  const startIdx = Math.max(0, RETURN_MONTHS.length - 1 - compareMonths);
  const labels = RETURN_MONTHS.slice(startIdx);
  const seriesList = compareCodes.map((code, idx) => {
    const st = getStock(code);
    const raw = st.returns12m.slice(startIdx);
    const base = raw[0] || 0;
    const rebased = raw.map((v) => Number((v - base).toFixed(1)));
    return { stock: st, color: COMPARE_COLORS[idx % COMPARE_COLORS.length], data: rebased };
  });

  const allVals = seriesList.flatMap((s) => s.data);
  const minV = Math.min(-5, Math.floor(Math.min(...allVals) / 5) * 5 - 5);
  const maxV = Math.max(10, Math.ceil(Math.max(...allVals) / 5) * 5 + 5);

  const W = 820;
  const H = 300;
  const padL = 52;
  const padR = 76;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (i) => padL + (i / Math.max(1, labels.length - 1)) * plotW;
  const yOf = (v) => padT + ((maxV - v) / (maxV - minV || 1)) * plotH;

  // Gridlines
  const step = maxV - minV > 30 ? 10 : 5;
  let gridSvg = '';
  for (let v = Math.ceil(minV / step) * step; v <= maxV; v += step) {
    const y = yOf(v);
    gridSvg += `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${v === 0 ? '#64748b' : '#e2e8f0'}" stroke-width="${v === 0 ? '1.5' : '1'}" stroke-dasharray="${v === 0 ? '4 3' : ''}" />
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" font-family="monospace" fill="#64748b">${v > 0 ? '+' : ''}${v}%</text>
    `;
  }

  const xLabelsSvg = labels
    .map((lb, i) => {
      if (labels.length > 8 && i % 2 !== 0 && i !== labels.length - 1) return '';
      return `<text x="${xOf(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" font-family="monospace" fill="#64748b">${lb}</text>`;
    })
    .join('');

  const linesSvg = seriesList
    .map((ser) => {
      const d = ser.data
        .map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`)
        .join(' ');
      const lastV = ser.data[ser.data.length - 1];
      const lx = xOf(ser.data.length - 1);
      const ly = yOf(lastV);
      return `
        <path d="${d}" fill="none" stroke="${ser.color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4.5" fill="${ser.color}" stroke="#fff" stroke-width="1.5" />
        <text x="${(lx + 7).toFixed(1)}" y="${(ly + 4).toFixed(1)}" font-size="11" font-weight="800" font-family="monospace" fill="${ser.color}">${lastV >= 0 ? '+' : ''}${lastV.toFixed(1)}%</text>
      `;
    })
    .join('');

  document.getElementById('returns-svg-wrap').innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="多檔累計報酬率走勢對比圖">
      ${gridSvg}
      ${xLabelsSvg}
      ${linesSvg}
    </svg>
    <div style="font-size:11px; color:var(--muted); text-align:right; margin-top:4px;">基準日歸一化至 0%（近 ${compareMonths} 個月參考區間累計報酬走勢）</div>
  `;

  document.getElementById('returns-summary-cards').innerHTML = seriesList
    .map((ser) => {
      const endR = ser.data[ser.data.length - 1];
      const maxR = Math.max(...ser.data);
      const minR = Math.min(...ser.data);
      return `
        <div class="kpi-tile" style="border-top:3px solid ${ser.color}; cursor:pointer;" data-pick-ret="${ser.stock.code}">
          <div class="kpi-lbl">${ser.stock.code} ${ser.stock.name}</div>
          <div class="kpi-val ${endR >= 0 ? 'up' : 'down'}">${endR >= 0 ? '+' : ''}${endR.toFixed(1)}%</div>
          <div class="kpi-sub">區間高 ${maxR >= 0 ? '+' : ''}${maxR.toFixed(1)}% / 低 ${minR >= 0 ? '+' : ''}${minR.toFixed(1)}%</div>
        </div>
      `;
    })
    .join('');

  document.querySelectorAll('[data-pick-ret]').forEach((el) => {
    el.addEventListener('click', () => selectStock(el.dataset.pickRet));
  });
}

// ==================== TAB 1C: Full Industry 4-Quadrant Valuation Scatter ====================
function renderQuadrantChart() {
  const yMeta = {
    yield: { label: '預估殖利率 (%)', max: 9, median: 4.3, unit: '%' },
    roe: { label: 'ROE 股東權益報酬率 (%)', max: 40, median: 16.5, unit: '%' },
    grossMargin: { label: '營業毛利率 (%)', max: 54, median: 22.0, unit: '%' }
  }[quadYAxis];

  const peMax = 44;
  const peMedian = 16.0;

  const W = 840;
  const H = 370;
  const padL = 56;
  const padR = 26;
  const padT = 26;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (pe) => padL + (Math.min(peMax, Math.max(6, pe)) - 6) / (peMax - 6) * plotW;
  const yOf = (val) => padT + ((yMeta.max - Math.min(yMeta.max, Math.max(0, val))) / yMeta.max) * plotH;

  const mx = xOf(peMedian);
  const my = yOf(yMeta.median);

  const sectorColor = (sec) => SECTORS.find((x) => x.id === sec)?.color || '#0284c7';

  // Quadrant background zones
  const zonesSvg = `
    <rect x="${padL}" y="${padT}" width="${mx - padL}" height="${my - padT}" fill="rgba(22,163,74,0.08)" />
    <rect x="${mx}" y="${padT}" width="${W - padR - mx}" height="${my - padT}" fill="rgba(2,132,199,0.06)" />
    <rect x="${padL}" y="${my}" width="${mx - padL}" height="${H - padB - my}" fill="rgba(234,179,8,0.07)" />
    <rect x="${mx}" y="${my}" width="${W - padR - mx}" height="${H - padB - my}" fill="rgba(220,38,38,0.06)" />
    <text x="${padL + 10}" y="${padT + 18}" font-size="11.5" font-weight="800" fill="#15803d">★ 黃金價值區（低本益比＋高${yMeta.label.split(' ')[0]}）</text>
    <text x="${W - padR - 10}" y="${padT + 18}" text-anchor="end" font-size="11.5" font-weight="800" fill="#0369a1">成長溢價區（高本益比＋高${yMeta.label.split(' ')[0]}）</text>
    <text x="${padL + 10}" y="${H - padB - 10}" font-size="11" font-weight="700" fill="#a16207">低估修復觀察區</text>
    <text x="${W - padR - 10}" y="${H - padB - 10}" text-anchor="end" font-size="11" font-weight="700" fill="#be123c">高估值擴張／轉型區</text>
  `;

  // Grid & crosshairs
  const crossSvg = `
    <line x1="${mx.toFixed(1)}" y1="${padT}" x2="${mx.toFixed(1)}" y2="${H - padB}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
    <line x1="${padL}" y1="${my.toFixed(1)}" x2="${W - padR}" y2="${my.toFixed(1)}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
    <text x="${(mx + 4).toFixed(1)}" y="${H - padB + 16}" font-size="10.5" font-family="monospace" fill="#475569">PE 中位 ${peMedian}x</text>
    <text x="${padL - 8}" y="${(my + 4).toFixed(1)}" text-anchor="end" font-size="10.5" font-family="monospace" fill="#475569">${yMeta.median}%</text>
    <text x="${padL + plotW / 2}" y="${H - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">參考本益比 (PE，越往左越便宜) ➔</text>
    <text x="15" y="${padT + plotH / 2}" transform="rotate(-90 15 ${padT + plotH / 2})" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">${yMeta.label}</text>
  `;

  const ptsSvg = STOCKS.map((st) => {
    const valY = st[quadYAxis];
    const cx = xOf(st.pe);
    const cy = yOf(valY);
    const isMe = st.code === activeCode;
    const col = sectorColor(st.sector);
    return `
      <g class="quad-dot" data-quad-stock="${st.code}" style="cursor:pointer;">
        ${isMe ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="12" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="2" />` : ''}
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isMe ? 6.5 : 5.2}" fill="${isMe ? '#dc2626' : col}" stroke="#fff" stroke-width="1.6">
          <title>${st.code} ${st.name}｜PE ${st.peDisplay || st.pe + 'x'}｜${yMeta.label}: ${valY}%</title>
        </circle>
        <text x="${(cx + 8).toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" font-size="${isMe ? '11.5' : '10'}" font-weight="${isMe ? '900' : '600'}" fill="${isMe ? '#dc2626' : '#1e293b'}">${st.name}</text>
      </g>
    `;
  }).join('');

  document.getElementById('quadrant-svg-wrap').innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="全產業估值四象限散佈圖">
      ${zonesSvg}
      ${crossSvg}
      ${ptsSvg}
    </svg>
  `;

  document.querySelectorAll('[data-quad-stock]').forEach((g) => {
    g.addEventListener('click', () => selectStock(g.dataset.quadStock));
  });

  const me = getStock(activeCode);
  const myQuad =
    me.pe <= peMedian && me[quadYAxis] >= yMeta.median
      ? '黃金價值區（低估值＋高回報）'
      : me.pe > peMedian && me[quadYAxis] >= yMeta.median
      ? '成長溢價區（高獲利／高毛利支撐高估值）'
      : me.pe <= peMedian
      ? '低估修復觀察區'
      : '高估值擴張／轉型區';

  document.getElementById('quad-legend').innerHTML = `
    <div class="quad-box" style="border-left:4px solid #16a34a;">
      <strong>焦點個股座標：${me.name} (${me.code})</strong>
      目前位於 <strong>${myQuad}</strong>（PE ${me.peDisplay || me.pe.toFixed(1) + 'x'}，${yMeta.label} ${me[quadYAxis].toFixed(1)}%）。
    </div>
    <div class="quad-box" style="border-left:4px solid #0284c7;">
      <strong>次族群圖例（點擊圖上任一圓點即可切換個股）</strong>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:4px;">
        ${SECTORS.filter((x) => x.id !== 'all')
          .map((x) => `<span><span class="color-dot" style="background:${x.color}"></span> ${x.label}</span>`)
          .join('')}
      </div>
    </div>
  `;
}

// ==================== TAB 2: Scissors, FX Sensitivity & Cash Flow KPI ====================
function renderScissorsAndSim() {
  const s = getStock(activeCode);
  const sc = s.scissors;

  document.getElementById('scissors-cards').innerHTML = `
    <div class="info-card">
      <div class="info-card-head">
        <h3 class="info-card-title">✂️ 原料／航油傳導至毛利率時間差</h3>
        <span class="pill-tag">${sc.lag.split('（')[0]}</span>
      </div>
      <p><strong>傳導遞延：</strong>${sc.lag}</p>
      <p><strong>實證轉嫁機制：</strong>${sc.passThrough}</p>
    </div>

    <div class="info-card">
      <div class="info-card-head">
        <h3 class="info-card-title">💱 雙匯率敏感度（USD/TWD &amp; JPY/TWD）</h3>
        <span class="pill-tag">USD ${MARKET_CONTEXT.usdTwd} / JPY ${MARKET_CONTEXT.jpyTwd}</span>
      </div>
      <p><strong>美元敏感度：</strong>${sc.fxUsd}</p>
      <p><strong>日圓敏感度：</strong>${sc.fxJpy}</p>
    </div>

    <div class="info-card">
      <div class="info-card-head">
        <h3 class="info-card-title">🎯 次族群專屬營運 KPI</h3>
        <span class="pill-tag">${s.sector}</span>
      </div>
      <p><strong>核心追蹤指標：</strong>${sc.sectorKpiTitle}</p>
      <p><strong>最新實績亮點：</strong>${sc.sectorKpiValue}</p>
    </div>

    <div class="info-card">
      <div class="info-card-head">
        <h3 class="info-card-title">💰 現金流與配息品質（OCF ÷ 淨利）</h3>
        <span class="pill-tag">${s.ocfToNetIncome >= 130 ? '高現金流品質' : '穩健收現'}</span>
      </div>
      <div class="grid-3" style="margin-top:4px; gap:8px;">
        <div class="kpi-tile">
          <div class="kpi-lbl">OCF ÷ 淨利</div>
          <div class="kpi-val blue">${s.ocfToNetIncome}%</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-lbl">資本支出比重</div>
          <div class="kpi-val">${s.capexRatio}%</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-lbl">近 3 年配息率</div>
          <div class="kpi-val up">${s.payout.toFixed(1)}%</div>
        </div>
      </div>
      <p style="margin-top:4px;">${
        s.capexRatio >= 45
          ? '屬重資產擴張／機隊或軌道折舊型態，營業現金流遠高於帳面淨利，需留意資本支出高峰期之配息彈性。'
          : '屬輕資產高週轉型態，資本支出低且預收現金充沛，獲利可直接轉化為高現金配息與高 ROE。'
      }</p>
    </div>
  `;

  document.getElementById('sim-stock-name').textContent = `${s.name} (${s.code})`;
  updateSensitivitySim();
}

function updateSensitivitySim() {
  const s = getStock(activeCode);
  const dFuel = Number(document.getElementById('sl-fuel').value);
  const usd = Number(document.getElementById('sl-usd').value);
  const jpy = Number(document.getElementById('sl-jpy').value);
  const dUsd = Number((usd - MARKET_CONTEXT.usdTwd).toFixed(2));
  const dJpyPct = Number((((jpy - MARKET_CONTEXT.jpyTwd) / MARKET_CONTEXT.jpyTwd) * 100).toFixed(1));

  document.getElementById('val-fuel').textContent = `${dFuel > 0 ? '+' : ''}${dFuel} 美元`;
  document.getElementById('val-usd').textContent = `${usd.toFixed(2)} (${dUsd >= 0 ? '+' : ''}${dUsd})`;
  document.getElementById('val-jpy').textContent = `${jpy.toFixed(3)} (${dJpyPct >= 0 ? '+' : ''}${dJpyPct}%)`;

  // Sector-aware empirical impact estimation (clearly labeled educational model)
  let fuelImpact = 0;
  let usdImpact = 0;
  let jpyImpact = 0;

  if (s.sector === '航空運輸與貨運') {
    // Pass-through > 50%: only ~40% of fuel shock stays on airline margin
    fuelImpact = -dFuel * 0.14;
    usdImpact = s.code === '6757' || s.code === '2646' ? -dUsd * 0.9 : dUsd * 0.35;
    jpyImpact = s.code === '6757' ? -dJpyPct * 0.45 : -dJpyPct * 0.18;
  } else if (s.sector === '航太製造與維保') {
    fuelImpact = dFuel * 0.03; // higher fuel nudges fleet renewal / MRO efficiency
    usdImpact = dUsd * 1.15; // strong USD exporter benefit
    jpyImpact = 0;
  } else if (s.sector === '旅遊通路與高鐵') {
    fuelImpact = -dFuel * 0.05;
    usdImpact = -dUsd * 0.25;
    jpyImpact = s.code === '2633' ? -dJpyPct * 0.12 : -dJpyPct * 0.55; // weaker JPY supercharges outbound Japan tours
  } else {
    fuelImpact = -dFuel * 0.02;
    usdImpact = dUsd * 0.25;
    jpyImpact = dJpyPct * 0.32; // stronger JPY helps keep domestic travelers in Taiwan hotels!
  }

  const net = Number((fuelImpact + usdImpact + jpyImpact).toFixed(2));
  const tone = net > 0.4 ? '#4ade80' : net < -0.4 ? '#fb7185' : '#fde047';
  const verdict =
    net > 0.4 ? '整體偏正向順風' : net < -0.4 ? '整體偏成本／需求逆風' : '多空因子大致抵銷（中性）';

  document.getElementById('sim-result').innerHTML = `
    <strong style="color:${tone};">試算結論：${verdict}（預估營業利潤率敏感度變化 ${net >= 0 ? '+' : ''}${net} 個百分點）</strong><br />
    拆解貢獻 ➔ 航油轉嫁淨效應 <code>${fuelImpact >= 0 ? '+' : ''}${fuelImpact.toFixed(2)}%</code>（已扣除 >50% 票價轉嫁）｜
    美元匯率效應 <code>${usdImpact >= 0 ? '+' : ''}${usdImpact.toFixed(2)}%</code>｜
    日圓觀光彈性效應 <code>${jpyImpact >= 0 ? '+' : ''}${jpyImpact.toFixed(2)}%</code>（對應 Song &amp; Li 2008 匯率需求模型）。
  `;
}

// ==================== TAB 3: Moats & Stock Price Drivers ====================
function renderMoatsAndDrivers() {
  const s = getStock(activeCode);
  document.getElementById('moat-stock-title').textContent = `${s.name} (${s.code})`;

  document.getElementById('moats-grid').innerHTML = s.moats
    .map(
      (m, idx) => `
      <div class="info-card" style="border-top:3px solid ${['#0284c7', '#16a34a', '#7c3aed'][idx]};">
        <div class="info-card-head">
          <h3 class="info-card-title">0${idx + 1}. ${m.title}</h3>
          <span class="pill-tag">核心護城河</span>
        </div>
        <p>${m.desc}</p>
      </div>
    `
    )
    .join('');

  document.getElementById('drivers-grid').innerHTML = PRICE_DRIVERS.map(
    (d) => `
      <div class="info-card">
        <div class="info-card-head">
          <h3 class="info-card-title">${d.icon} ${d.title}</h3>
          <span class="pill-tag">${d.horizon}</span>
        </div>
        <div style="font-size:11.5px; font-weight:700; color:var(--orange);">影響板塊：${d.impact}</div>
        <p>${d.desc}</p>
      </div>
    `
  ).join('');
}

// ==================== TAB 4: Tourism Counts & Focus News ====================
function renderTourismAndNews() {
  document.getElementById('tourism-kpis').innerHTML = TOURISM_SERIES.hubStats
    .map(
      (h) => `
      <div class="kpi-tile">
        <div class="kpi-lbl">${h.label}</div>
        <div class="kpi-val ${h.tone === 'red' ? 'up' : h.tone === 'blue' ? 'blue' : ''}">${h.value}</div>
        <div class="kpi-sub">${h.sub}</div>
      </div>
    `
    )
    .join('');

  // Dual Bar SVG Chart (2019, 2023, 2024, 2025, 2030 Target)
  const years = TOURISM_SERIES.years;
  const W = 820;
  const H = 290;
  const padL = 58;
  const padR = 24;
  const padT = 26;
  const padB = 54;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxY = 2100;
  const yOf = (v) => padT + ((maxY - v) / maxY) * plotH;

  let grid = '';
  for (let v = 0; v <= 2000; v += 500) {
    const y = yOf(v);
    grid += `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1" />
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" font-family="monospace" fill="#64748b">${v}萬</text>
    `;
  }

  const groupW = plotW / years.length;
  const bars = years
    .map((item, i) => {
      const gx = padL + i * groupW + groupW / 2;
      const bw = 34;
      const inH = plotH - (yOf(item.inbound) - padT);
      const inY = yOf(item.inbound);
      const isGoal = item.outbound === null;
      const inColor = isGoal ? '#d97706' : '#0284c7';

      let outSvg = '';
      if (!isGoal) {
        const outH = plotH - (yOf(item.outbound) - padT);
        const outY = yOf(item.outbound);
        outSvg = `
          <rect x="${(gx + 3).toFixed(1)}" y="${outY.toFixed(1)}" width="${bw}" height="${outH.toFixed(1)}" rx="6" fill="#dc2626" />
          <text x="${(gx + 3 + bw / 2).toFixed(1)}" y="${(outY - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" font-family="monospace" fill="#dc2626">${item.outbound.toFixed(0)}萬</text>
        `;
      }

      const inX = isGoal ? gx - bw / 2 : gx - bw - 3;
      return `
        <rect x="${inX.toFixed(1)}" y="${inY.toFixed(1)}" width="${bw}" height="${inH.toFixed(1)}" rx="6" fill="${inColor}" />
        <text x="${(inX + bw / 2).toFixed(1)}" y="${(inY - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" font-family="monospace" fill="${inColor}">${item.inbound.toFixed(0)}萬</text>
        ${outSvg}
        <text x="${gx.toFixed(1)}" y="${H - 28}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">${item.year}</text>
        <text x="${gx.toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="10" fill="#64748b">${item.note}</text>
      `;
    })
    .join('');

  document.getElementById('tourism-svg-wrap').innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="台灣 2019 至 2030 來台與出國旅遊客數對比圖">
      ${grid}
      ${bars}
    </svg>
  `;

  document.getElementById('tourism-deficit-text').textContent = TOURISM_SERIES.deficitSummary;

  document.getElementById('news-grid').innerHTML = FOCUS_NEWS.map(
    (n) => `
      <article class="news-card">
        <div class="news-meta">
          <span class="news-tag" style="background:${n.tagColor}">${n.tag}</span>
          <span class="news-date">${n.date}</span>
        </div>
        <h3 class="news-title">${n.title}</h3>
        <p style="margin:0; font-size:12.5px; line-height:1.55; color:#475569;">${n.summary}</p>
        <div class="news-impact">💡 投資連動：${n.impact}</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:2px;">
          ${n.stocks
            .map((code) => {
              const st = getStock(code);
              return `<button type="button" class="chip-btn" data-news-stock="${code}">${code} ${st.name} ↗</button>`;
            })
            .join('')}
        </div>
      </article>
    `
  ).join('');

  document.querySelectorAll('[data-news-stock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectStock(btn.dataset.newsStock);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// ==================== TAB 5: Full 22-Stock Financial Screener ====================
function renderScreenerTable() {
  const sorted = STOCKS.slice().sort((a, b) => {
    if (screenerSort === 'code') return a.code.localeCompare(b.code);
    if (screenerSort === 'pe') return a.pe - b.pe;
    return b[screenerSort] - a[screenerSort];
  });

  document.getElementById('full-screener-table').innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>代號 / 公司</th>
          <th>所屬次族群</th>
          <th>2025 營收</th>
          <th>2025 EPS</th>
          <th>PE</th>
          <th>殖利率</th>
          <th>毛利率</th>
          <th>ROE</th>
          <th>OCF÷淨利</th>
          <th>CapEx / 配息率</th>
          <th>財報來源</th>
        </tr>
      </thead>
      <tbody>
        ${sorted
          .map(
            (s) => `
          <tr data-scr-stock="${s.code}" class="${s.code === activeCode ? 'is-active' : ''}">
            <td><strong>${s.name}</strong> <span style="font-family:var(--font-mono); font-size:11px; color:var(--blue);">${s.code}</span></td>
            <td style="font-size:11.5px; color:var(--muted);">${s.sector}</td>
            <td style="font-family:var(--font-mono); font-weight:700; white-space:nowrap;">${s.rev2025}</td>
            <td style="font-family:var(--font-mono); font-weight:800; color:${s.eps2025 >= 0 ? 'var(--up)' : 'var(--down)'}; white-space:nowrap;">${s.epsLabel}</td>
            <td style="font-family:var(--font-mono);">${s.peDisplay || `${s.pe.toFixed(1)}x`}</td>
            <td style="font-family:var(--font-mono); font-weight:700; color:${s.yield >= 5 ? 'var(--up)' : 'inherit'};">${s.yield.toFixed(2)}%</td>
            <td style="font-family:var(--font-mono);">${s.grossMargin.toFixed(1)}%</td>
            <td style="font-family:var(--font-mono); font-weight:700;">${s.roe.toFixed(1)}%</td>
            <td style="font-family:var(--font-mono); color:var(--blue); font-weight:700;">${s.ocfToNetIncome}%</td>
            <td style="font-family:var(--font-mono); font-size:11.5px;">${s.capexRatio}% / ${s.payout.toFixed(0)}%</td>
            <td style="font-family:var(--font-mono); font-size:10.5px; color:var(--muted);">${s.source}</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;

  document.querySelectorAll('[data-scr-stock]').forEach((tr) => {
    tr.addEventListener('click', () => {
      selectStock(tr.dataset.scrStock);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// ==================== Tab Visibility & Event Wiring ====================
function applyTabVisibility() {
  const sections = ['matrix', 'scissors', 'moats', 'tourism', 'financials'];
  sections.forEach((id) => {
    const el = document.getElementById(`sec-${id}`);
    if (el) el.classList.toggle('hidden', activeTab !== 'all' && activeTab !== id);
  });

  document.querySelectorAll('.nav-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === activeTab);
  });

  // Inside matrix: show all 3 subtabs when in Expand-All mode!
  const showAllSub = activeTab === 'all';
  document.getElementById('sub-radar').style.display = showAllSub || activeSubtab === 'radar' ? 'block' : 'none';
  document.getElementById('sub-returns').style.display = showAllSub || activeSubtab === 'returns' ? 'block' : 'none';
  document.getElementById('sub-quadrant').style.display = showAllSub || activeSubtab === 'quadrant' ? 'block' : 'none';

  document.querySelectorAll('.subtab-btn').forEach((b) => {
    b.classList.toggle('active', !showAllSub && b.dataset.subtab === activeSubtab);
  });
}

function renderAll() {
  renderHero();
  renderRadarAndRanking();
  renderReturnsChart();
  renderQuadrantChart();
  renderScissorsAndSim();
  renderMoatsAndDrivers();
  renderTourismAndNews();
  renderScreenerTable();
  applyTabVisibility();
}

// Listeners
sectorFilterEl.addEventListener('change', () => {
  activeSectorFilter = sectorFilterEl.value;
  populateSelectors();
  const list = activeSectorFilter === 'all' ? STOCKS : STOCKS.filter((s) => s.sector === activeSectorFilter);
  if (list.length && !list.some((s) => s.code === activeCode)) {
    activeCode = list[0].code;
    renderAll();
  }
});

stockSelectorEl.addEventListener('change', () => {
  selectStock(stockSelectorEl.value);
});

// Global search (supports both clicking dropdown AND pressing Enter!)
function updateSearchDropdown() {
  const q = globalSearchEl.value.trim().toLowerCase();
  if (!q) {
    searchDropdownEl.classList.remove('open');
    return;
  }
  const matches = STOCKS.filter(
    (s) =>
      s.code.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q) ||
      s.sector.toLowerCase().includes(q) ||
      s.tag.toLowerCase().includes(q)
  ).slice(0, 6);

  if (!matches.length) {
    searchDropdownEl.innerHTML = '<div style="padding:10px 12px; font-size:12px; color:var(--muted);">找不到符合的航空或觀光標的</div>';
  } else {
    searchDropdownEl.innerHTML = matches
      .map(
        (m) => `
        <button type="button" class="search-opt" data-search-pick="${m.code}">
          <span><strong>${m.code}</strong> ${m.name}</span>
          <span style="font-size:11px; color:var(--muted);">${m.sector}</span>
        </button>
      `
      )
      .join('');
    searchDropdownEl.querySelectorAll('[data-search-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        selectStock(b.dataset.searchPick);
        globalSearchEl.value = '';
        searchDropdownEl.classList.remove('open');
      });
    });
  }
  searchDropdownEl.classList.add('open');
}

globalSearchEl.addEventListener('input', updateSearchDropdown);
globalSearchEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const first = searchDropdownEl.querySelector('[data-search-pick]');
    if (first) {
      e.preventDefault();
      selectStock(first.dataset.searchPick);
      globalSearchEl.value = '';
      searchDropdownEl.classList.remove('open');
    }
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-box')) searchDropdownEl.classList.remove('open');
});

document.querySelectorAll('.nav-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeTab = btn.dataset.tab;
    applyTabVisibility();
  });
});

document.querySelectorAll('.subtab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeSubtab = btn.dataset.subtab;
    if (activeTab === 'all') activeTab = 'matrix';
    applyTabVisibility();
  });
});

document.getElementById('btn-add-compare').addEventListener('click', () => {
  const code = document.getElementById('add-compare-select').value;
  if (!code || compareCodes.includes(code)) return;
  if (compareCodes.length >= 4) compareCodes.shift();
  compareCodes.push(code);
  renderReturnsChart();
});

document.querySelectorAll('#range-pills [data-months]').forEach((btn) => {
  btn.addEventListener('click', () => {
    compareMonths = Number(btn.dataset.months);
    document.querySelectorAll('#range-pills [data-months]').forEach((b) =>
      b.classList.toggle('active', Number(b.dataset.months) === compareMonths)
    );
    renderReturnsChart();
  });
});

document.querySelectorAll('[data-yaxis]').forEach((btn) => {
  btn.addEventListener('click', () => {
    quadYAxis = btn.dataset.yaxis;
    document.querySelectorAll('[data-yaxis]').forEach((b) =>
      b.classList.toggle('active', b.dataset.yaxis === quadYAxis)
    );
    renderQuadrantChart();
  });
});

document.querySelectorAll('#sort-pills [data-sort]').forEach((btn) => {
  btn.addEventListener('click', () => {
    screenerSort = btn.dataset.sort;
    document.querySelectorAll('#sort-pills [data-sort]').forEach((b) =>
      b.classList.toggle('active', b.dataset.sort === screenerSort)
    );
    renderScreenerTable();
  });
});

['sl-fuel', 'sl-usd', 'sl-jpy'].forEach((id) => {
  document.getElementById(id).addEventListener('input', updateSensitivitySim);
});

document.getElementById('btn-reset-sim').addEventListener('click', () => {
  document.getElementById('sl-fuel').value = 0;
  document.getElementById('sl-usd').value = MARKET_CONTEXT.usdTwd;
  document.getElementById('sl-jpy').value = MARKET_CONTEXT.jpyTwd;
  updateSensitivitySim();
});

// Boot
populateSelectors();
renderAll();
