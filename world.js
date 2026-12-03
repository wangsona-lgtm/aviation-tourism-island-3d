import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HEX_R, HEX_SPACING, ISLANDS } from './data.js?v=20261203e';

export function axialToWorld(q, r) {
  const x = HEX_SPACING * Math.sqrt(3) * (q + r / 2);
  const z = HEX_SPACING * 1.5 * r;
  return new THREE.Vector3(x, 0, z);
}

export function createWorld(scene, env, renderer, { onLoaded } = {}) {
  const islandMeshes = [];
  const islandCenters = new Map();
  const adjacency = new Map();
  const rotatingProps = [];
  const ferrisWheels = [];
  const ferrisPods = [];
  const viaductCars = [];

  ISLANDS.forEach((isl) => {
    islandCenters.set(isl.id, axialToWorld(isl.q, isl.r));
    adjacency.set(isl.id, []);
  });

  const bridgePairs = [];
  for (let i = 0; i < ISLANDS.length; i++) {
    for (let j = i + 1; j < ISLANDS.length; j++) {
      const a = ISLANDS[i];
      const b = ISLANDS[j];
      const dq = a.q - b.q;
      const dr = a.r - b.r;
      const dist = (Math.abs(dq) + Math.abs(dq + dr) + Math.abs(dr)) / 2;
      if (dist === 1) {
        adjacency.get(a.id).push(b.id);
        adjacency.get(b.id).push(a.id);
        bridgePairs.push([a.id, b.id]);
      }
    }
  }

  const matCache = new Map();
  function stdMat(color, opts = {}) {
    const key = `${color}_${opts.roughness ?? 0.62}_${opts.metalness ?? 0.06}_${opts.transparent ?? false}_${opts.opacity ?? 1}`;
    if (matCache.has(key)) return matCache.get(key);
    const m = new THREE.MeshStandardMaterial({
      color,
      roughness: opts.roughness ?? 0.62,
      metalness: opts.metalness ?? 0.06,
      flatShading: opts.flatShading ?? true,
      transparent: opts.transparent ?? false,
      opacity: opts.opacity ?? 1
    });
    matCache.set(key, m);
    return m;
  }

  const matWinWarm = new THREE.MeshStandardMaterial({
    color: '#ffe2a8',
    emissive: new THREE.Color('#ffbe55'),
    emissiveIntensity: 0,
    roughness: 0.25
  });
  const matWinCool = new THREE.MeshStandardMaterial({
    color: '#c9edff',
    emissive: new THREE.Color('#58c7ff'),
    emissiveIntensity: 0,
    roughness: 0.22
  });
  const matLampGlow = new THREE.MeshStandardMaterial({
    color: '#fff2be',
    emissive: new THREE.Color('#ffd369'),
    emissiveIntensity: 0,
    roughness: 0.2
  });
  const matGlass = new THREE.MeshStandardMaterial({
    color: '#a8e1ee',
    transparent: true,
    opacity: 0.72,
    roughness: 0.12,
    metalness: 0.25
  });

  env.registerEmissive(matWinWarm, 1.9);
  env.registerEmissive(matWinCool, 1.65);
  env.registerEmissive(matLampGlow, 2.3);

  const stoneMat = stdMat('#c8bfb2', { roughness: 0.88 });
  const rimMat = stdMat('#f6efe6', { roughness: 0.72 });
  const woodMat = stdMat('#a9744f', { roughness: 0.82 });
  const metalMat = stdMat('#cbd5e1', { roughness: 0.35, metalness: 0.45 });
  const trunkMat = stdMat('#4a2f21', { roughness: 0.92 });
  const leafMatA = stdMat('#0b3d20', { roughness: 0.78 });
  const leafMatB = stdMat('#14532d', { roughness: 0.76 });
  const leafMatC = stdMat('#166534', { roughness: 0.74 });

  function makeStylizedTree(variant) {
    const tree = new THREE.Group();
    if (variant === 0) {
      // 蓬鬆多球闊葉樹（濃郁深森林綠）
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.06, 0.38, 6), trunkMat);
      trunk.position.y = 0.19;
      const puffMain = new THREE.Mesh(new THREE.IcosahedronGeometry(0.27, 1), leafMatA);
      puffMain.position.set(0, 0.54, 0);
      puffMain.scale.set(1.12, 0.94, 1.12);
      const puffL = new THREE.Mesh(new THREE.IcosahedronGeometry(0.19, 1), leafMatB);
      puffL.position.set(-0.16, 0.44, 0.08);
      const puffR = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18, 1), leafMatC);
      puffR.position.set(0.16, 0.46, -0.07);
      tree.add(trunk, puffMain, puffL, puffR);
    } else if (variant === 1) {
      // 三層疊翠深墨綠松柏樹
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.058, 0.30, 6), trunkMat);
      trunk.position.y = 0.15;
      const t1 = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.34, 7), leafMatA);
      t1.position.y = 0.40;
      const t2 = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.32, 7), leafMatB);
      t2.position.y = 0.62;
      const t3 = new THREE.Mesh(new THREE.ConeGeometry(0.145, 0.28, 7), leafMatC);
      t3.position.y = 0.82;
      tree.add(trunk, t1, t2, t3);
    } else {
      // 雙球圓頂深綠景觀喬木
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.058, 0.40, 6), trunkMat);
      trunk.position.y = 0.20;
      const lower = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), leafMatA);
      lower.position.set(0, 0.48, 0);
      lower.scale.set(1.18, 0.86, 1.18);
      const upper = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), leafMatB);
      upper.position.set(0.02, 0.72, 0);
      tree.add(trunk, lower, upper);
    }
    return tree;
  }

  function addDecor(grp, idx) {
    // 每座浮島均種植 2~3 棵不同造型的深綠立體樹木 ＋ 1 盞暖光路燈
    const treeSpots = [
      [-1.24, -0.80],
      [1.24, -0.76],
      [-1.18, 0.86]
    ];
    treeSpots.forEach(([tx, tz], k) => {
      if (k === 2 && idx % 2 === 1) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.50, 5), stdMat('#4a4e57', { metalness: 0.4 }));
        pole.position.set(tx, 0.46, tz);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), matLampGlow);
        bulb.position.set(tx, 0.73, tz);
        grp.add(pole, bulb);
      } else {
        const tree = makeStylizedTree((idx + k) % 3);
        tree.position.set(tx, 0.22, tz);
        tree.rotation.y = (idx * 1.7 + k * 2.1) % (Math.PI * 2);
        grp.add(tree);
      }
    });
  }

  function addWindowBands(grp, w, d, startY, count, stepY, x = 0, z = 0, cool = false) {
    const mat = cool ? matWinCool : matWinWarm;
    for (let i = 0; i < count; i++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, 0.085, d + 0.03), mat);
      band.position.set(x, startY + i * stepY, z);
      grp.add(band);
    }
  }

  function makeMiniJet(livery, scale = 1.0) {
    const cfg =
      typeof livery === 'string'
        ? { fuselage: '#fffaf2', belly: livery, wing: livery, stripe: livery, tail: livery, engine: '#334155' }
        : livery;
    const jet = new THREE.Group();
    jet.scale.setScalar(scale);

    const matFuse = stdMat(cfg.fuselage || '#fffaf2', { roughness: 0.35 });
    const matBelly = stdMat(cfg.belly || cfg.tail, { roughness: 0.38 });
    const matWing = stdMat(cfg.wing || cfg.tail, { roughness: 0.38 });
    const matStripe = stdMat(cfg.stripe || cfg.tail, { roughness: 0.35 });
    const matTail = stdMat(cfg.tail, { roughness: 0.38 });
    const matEng = stdMat(cfg.engine || '#334155', { roughness: 0.4, metalness: 0.25 });
    const matCockpit = stdMat('#0f172a', { roughness: 0.15, metalness: 0.4 });

    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.76, 6, 12), matFuse);
    body.rotation.z = Math.PI / 2;
    const belly = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.09, 0.22), matBelly);
    belly.position.set(-0.02, -0.055, 0);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.05, 0.245), matStripe);
    stripe.position.set(-0.02, 0.015, 0);
    const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.055, 0.14), matCockpit);
    cockpit.position.set(0.32, 0.055, 0);

    const wings = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.035, 1.06), matWing);
    wings.position.set(0.02, -0.02, 0);
    const tipL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.035), matStripe);
    tipL.position.set(0.0, 0.04, -0.52);
    const tipR = tipL.clone();
    tipR.position.z = 0.52;

    const engL = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.18, 8), matEng);
    engL.rotation.z = Math.PI / 2;
    engL.position.set(0.08, -0.065, -0.26);
    const engR = engL.clone();
    engR.position.z = 0.26;

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.32, 0.06), matTail);
    tail.position.set(-0.38, 0.17, 0);
    const hStab = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.44), matWing);
    hStab.position.set(-0.38, 0.03, 0);

    jet.add(body, belly, stripe, cockpit, wings, tipL, tipR, engL, engR, tail, hStab);
    return jet;
  }

  function buildLandmark(grp, isl) {
    const accent = stdMat(isl.accentColor, { roughness: 0.48 });
    const white = stdMat('#fffaf2', { roughness: 0.52 });
    const cream = stdMat('#f2e6d5', { roughness: 0.58 });
    const dark = stdMat('#3d434d', { roughness: 0.7 });
    const gold = stdMat('#e8b84b', { roughness: 0.42, metalness: 0.22 });

    switch (isl.landmark) {
      case 'aircraft_factory': {
        // 波音與空巴總裝大機棚 ＋ 停機坪寬體客機
        const hangar = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.25, 16, 1, false, 0, Math.PI), metalMat);
        hangar.rotation.z = Math.PI / 2;
        hangar.position.set(0, 0.24, -0.34);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.12, 0.14), accent);
        stripe.position.set(0, 0.86, -0.02);
        const jet = makeMiniJet(
          { fuselage: '#f0f7ff', belly: '#1d4ed8', wing: '#2563eb', stripe: '#38bdf8', tail: '#1e3a8a', engine: '#1e40af' },
          0.98
        );
        jet.position.set(0, 0.42, 0.54);
        grp.add(hangar, stripe, jet);
        break;
      }

      case 'jet_engine': {
        // 漢翔寶一駐龍：巨型旋轉渦扇發動機 ＋ 精密廠房
        const plant = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.64, 0.72, 2, 0.04), white);
        plant.position.set(-0.14, 0.54, -0.34);
        addWindowBands(grp, 1.18, 0.72, 0.54, 1, 0.2, -0.14, -0.34, true);
        const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.44, 0.78, 18, 1, true), accent);
        nacelle.rotation.x = Math.PI / 2;
        nacelle.position.set(0.22, 0.74, 0.36);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 8, 22), metalMat);
        rim.position.set(0.22, 0.74, 0.75);
        // 旋轉渦扇葉片 (noShadow = true)
        const fan = new THREE.Group();
        fan.position.set(0.22, 0.74, 0.72);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 10), gold);
        cone.rotation.x = Math.PI / 2;
        cone.userData.noShadow = true;
        fan.add(cone);
        for (let b = 0; b < 8; b++) {
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.38, 0.02), metalMat);
          blade.position.y = 0.20;
          blade.userData.noShadow = true;
          const piv = new THREE.Group();
          piv.rotation.z = (b * Math.PI * 2) / 8;
          piv.add(blade);
          fan.add(piv);
        }
        rotatingProps.push({ obj: fan, axis: 'z', speed: 3.2 });
        grp.add(plant, nacelle, rim, fan);
        break;
      }

      case 'fuel_depot': {
        // 航空燃油與 SAF 永續生質燃油塔
        [[-0.54, -0.32], [0.06, -0.44], [-0.52, 0.34]].forEach(([tx, tz]) => {
          const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.78, 16), metalMat);
          tank.position.set(tx, 0.61, tz);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.07, 16), accent);
          cap.position.set(tx, 1.02, tz);
          grp.add(tank, cap);
        });
        const safTower = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 1.48, 14), stdMat('#4c945c'));
        safTower.position.set(0.54, 0.96, 0.14);
        const glow = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), matWinWarm);
        glow.position.set(0.54, 1.78, 0.14);
        grp.add(safTower, glow);
        break;
      }

      case 'mro_hangar': {
        // 長榮航太 MRO 雙門機庫 ＋ 客機尾翼露出
        const bldg = new THREE.Mesh(new RoundedBoxGeometry(1.42, 0.96, 0.96, 2, 0.05), white);
        bldg.position.set(0, 0.70, -0.14);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.14, 1.00), accent);
        roof.position.set(0, 1.22, -0.14);
        const bayDoor = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.68, 0.05), dark);
        bayDoor.position.set(0, 0.56, 0.35);
        const tailPeek = makeMiniJet(
          { fuselage: '#ecfeff', belly: '#0f766e', wing: '#14b8a6', stripe: '#f59e0b', tail: '#0d9488', engine: '#115e59' },
          0.86
        );
        tailPeek.rotation.y = Math.PI / 2;
        tailPeek.position.set(0, 0.44, 0.68);
        grp.add(bldg, roof, bayDoor, tailPeek);
        break;
      }

      case 'eva_hub': {
        // 長榮航空：翠綠尾翼旗艦客機 ＋ 現代航廈
        const term = new THREE.Mesh(new RoundedBoxGeometry(1.32, 0.82, 0.74, 2, 0.05), white);
        term.position.set(0, 0.63, -0.30);
        const gBar = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.14, 0.78), accent);
        gBar.position.set(0, 1.08, -0.30);
        addWindowBands(grp, 1.32, 0.74, 0.58, 1, 0.2, 0, -0.30, false);
        const jet = makeMiniJet(
          { fuselage: '#f4fbf7', belly: '#15803d', wing: '#16a34a', stripe: '#f97316', tail: '#15803d', engine: '#166534' },
          1.08
        );
        jet.position.set(0, 0.44, 0.48);
        grp.add(term, gBar, jet);
        break;
      }

      case 'cal_cargo': {
        // 中華航空：梅花粉紫尾翼 777F 貨機 ＋ 貨運物流倉
        const cargoHall = new THREE.Mesh(new RoundedBoxGeometry(1.36, 0.78, 0.78, 2, 0.04), cream);
        cargoHall.position.set(0, 0.61, -0.28);
        const band = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.14, 0.82), accent);
        band.position.set(0, 1.04, -0.28);
        addWindowBands(grp, 1.36, 0.78, 0.56, 1, 0.2, 0, -0.28, true);
        const jet = makeMiniJet(
          { fuselage: '#fdf7fb', belly: '#3b82f6', wing: '#6366f1', stripe: '#ec4899', tail: '#d946ef', engine: '#db2777' },
          1.05
        );
        jet.position.set(0, 0.44, 0.50);
        grp.add(cargoHall, band, jet);
        break;
      }

      case 'tiger_gate': {
        // 台灣虎航：亮橘虎紋尾翼客機 ＋ 登機空橋塔
        const gate = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.76, 0.66, 2, 0.04), white);
        gate.position.set(0, 0.60, -0.34);
        const oBand = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.16, 0.70), accent);
        oBand.position.set(0, 1.02, -0.34);
        const stripeBlk = new THREE.Mesh(new THREE.BoxGeometry(1.23, 0.06, 0.71), dark);
        stripeBlk.position.set(0, 0.90, -0.34);
        const jet = makeMiniJet(
          { fuselage: '#fef08a', belly: '#f97316', wing: '#fb923c', stripe: '#1e293b', tail: '#ea580c', engine: '#1e293b' },
          1.02
        );
        jet.position.set(0, 0.44, 0.46);
        grp.add(gate, oBand, stripeBlk, jet);
        break;
      }

      case 'starlux_hq': {
        // 星宇航空：曜石金精品航廈 ＋ 金色尾翼 A350
        const hq = new THREE.Mesh(new RoundedBoxGeometry(1.34, 0.94, 0.76, 2, 0.05), dark);
        hq.position.set(0, 0.69, -0.28);
        addWindowBands(grp, 1.34, 0.76, 0.56, 2, 0.26, 0, -0.28, false);
        const gCrown = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.12, 0.80), gold);
        gCrown.position.set(0, 1.20, -0.28);
        const jet = makeMiniJet(
          { fuselage: '#faf6ee', belly: '#1e293b', wing: '#d4a029', stripe: '#b58d3d', tail: '#d4a029', engine: '#334155' },
          1.06
        );
        jet.position.set(0, 0.44, 0.50);
        grp.add(hq, gCrown, jet);
        break;
      }

      case 'airport_hub': {
        // 桃園機場：雙跑道 ＋ T3 波浪屋頂航廈 ＋ 高聳白紅塔台
        const runway = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.04, 0.42), dark);
        runway.position.set(0, 0.24, 0.46);
        const dash = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.045, 0.05), white);
        dash.position.set(0, 0.245, 0.46);
        const t3 = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.62, 0.64, 2, 0.05), matGlass);
        t3.position.set(-0.28, 0.53, -0.28);
        const t3Roof = new THREE.Mesh(new RoundedBoxGeometry(1.16, 0.14, 0.74, 2, 0.06), white);
        t3Roof.position.set(-0.28, 0.88, -0.28);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.19, 1.52, 10), white);
        stem.position.set(0.58, 0.98, -0.32);
        const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.34, 10), matWinCool);
        cab.position.set(0.58, 1.84, -0.32);
        const radar = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.09, 10), stdMat('#dc2626'));
        radar.position.set(0.58, 2.04, -0.32);
        grp.add(runway, dash, t3, t3Roof, stem, cab, radar);
        break;
      }

      case 'catering_hub': {
        // 國際聯盟與空廚地勤中心
        const kitchen = new THREE.Mesh(new RoundedBoxGeometry(1.36, 0.80, 0.86, 2, 0.05), white);
        kitchen.position.set(0, 0.62, -0.08);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.12, 0.90), accent);
        trim.position.set(0, 1.06, -0.08);
        addWindowBands(grp, 1.36, 0.86, 0.56, 2, 0.22, 0, -0.08, false);
        const van = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.28, 0.24, 1, 0.03), gold);
        van.position.set(0.32, 0.38, 0.62);
        grp.add(kitchen, trim, van);
        break;
      }

      case 'travel_station': {
        // 雄獅旅遊：總部 ＋ 鳴日號黑橘觀光列車 ＋ 旋轉地球儀
        const st = new THREE.Mesh(new RoundedBoxGeometry(1.24, 0.88, 0.72, 2, 0.05), cream);
        st.position.set(0, 0.66, -0.22);
        addWindowBands(grp, 1.24, 0.72, 0.56, 2, 0.24, 0, -0.22, false);
        const roof = new THREE.Mesh(new RoundedBoxGeometry(1.30, 0.12, 0.78, 1, 0.02), accent);
        roof.position.set(0, 1.14, -0.22);
        const train = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.28, 0.30, 1, 0.04), dark);
        train.position.set(0, 0.38, 0.52);
        const tStripe = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.08, 0.31), stdMat('#f97316'));
        tStripe.position.set(0, 0.34, 0.52);
        const tWin = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.09, 0.315), matWinWarm);
        tWin.position.set(0, 0.44, 0.52);
        const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 1), stdMat('#38bdf8', { roughness: 0.35 }));
        globe.position.set(0, 1.48, -0.22);
        globe.userData.noShadow = true;
        rotatingProps.push({ obj: globe, axis: 'y', speed: 0.9 });
        grp.add(st, roof, train, tStripe, tWin, globe);
        break;
      }

      case 'japan_gate': {
        // 山富・五福旅遊：日韓紅色鳥居 ＋ 櫻花樹 ＋ 旅遊旗艦館
        const hall = new THREE.Mesh(new RoundedBoxGeometry(1.22, 0.84, 0.68, 2, 0.04), cream);
        hall.position.set(0, 0.64, -0.28);
        addWindowBands(grp, 1.22, 0.68, 0.56, 2, 0.22, 0, -0.28, false);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(0.92, 0.36, 4), dark);
        roof.rotation.y = Math.PI / 4;
        roof.position.set(0, 1.24, -0.28);
        // 經典紅色鳥居
        const toriiMat = stdMat('#dc2626');
        const colL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.82, 8), toriiMat);
        colL.position.set(-0.34, 0.62, 0.54);
        const colR = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.82, 8), toriiMat);
        colR.position.set(0.34, 0.62, 0.54);
        const beamTop = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.08, 0.12), toriiMat);
        beamTop.position.set(0, 1.04, 0.54);
        const beamMid = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.06, 0.08), toriiMat);
        beamMid.position.set(0, 0.86, 0.54);
        // 粉紅櫻花樹
        const sakura = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), stdMat('#f9a8d4'));
        sakura.position.set(0.76, 0.68, 0.36);
        grp.add(hall, roof, colL, colR, beamTop, beamMid, sakura);
        break;
      }

      case 'balloon_agency': {
        // 鳳凰・燦星・易飛網：歐式鐘樓旅行社 ＋ 漂浮彩色熱氣球
        const bldg = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.88, 0.78, 2, 0.04), cream);
        bldg.position.set(-0.18, 0.66, 0.06);
        addWindowBands(grp, 1.06, 0.78, 0.56, 2, 0.24, -0.18, 0.06, false);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.52, 4), accent);
        spire.rotation.y = Math.PI / 4;
        spire.position.set(-0.18, 1.36, 0.06);
        // 彩色熱氣球
        const balloon = new THREE.Group();
        balloon.position.set(0.62, 1.52, -0.12);
        const envSphere = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), stdMat('#f43f5e'));
        envSphere.scale.set(1, 1.18, 1);
        const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.04, 8, 18), gold);
        stripe.rotation.x = Math.PI / 2;
        const basket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.14), woodMat);
        basket.position.y = -0.52;
        envSphere.userData.noShadow = true;
        stripe.userData.noShadow = true;
        basket.userData.noShadow = true;
        balloon.add(envSphere, stripe, basket);
        rotatingProps.push({ obj: balloon, axis: 'y', speed: 0.7 });
        grp.add(bldg, spire, balloon);
        break;
      }

      case 'cruise_pier': {
        // 國際郵輪與海上假期：多層豪華郵輪 ＋ 海岸燈塔
        const pier = new THREE.Mesh(new RoundedBoxGeometry(1.48, 0.16, 0.52, 1, 0.02), woodMat);
        pier.position.set(0, 0.28, -0.44);
        const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.38, 10), white);
        lh.position.set(-0.56, 0.94, -0.44);
        const lhStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.34, 10), stdMat('#dc2626'));
        lhStripe.position.set(-0.56, 0.96, -0.44);
        const lhLamp = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), matLampGlow);
        lhLamp.position.set(-0.56, 1.70, -0.44);
        // 豪華白色多層郵輪
        const hull = new THREE.Mesh(new RoundedBoxGeometry(1.52, 0.28, 0.50, 2, 0.08), white);
        hull.position.set(0.08, 0.42, 0.36);
        const blue = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.07, 0.52), stdMat('#0284c7'));
        blue.position.set(0.08, 0.35, 0.36);
        const deck1 = new THREE.Mesh(new RoundedBoxGeometry(1.14, 0.24, 0.40, 1, 0.04), white);
        deck1.position.set(0.02, 0.66, 0.36);
        const deck2 = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.20, 0.32, 1, 0.03), matWinWarm);
        deck2.position.set(-0.04, 0.88, 0.36);
        const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.28, 10), stdMat('#f59e0b'));
        funnel.position.set(-0.14, 1.10, 0.36);
        grp.add(pier, lh, lhStripe, lhLamp, hull, blue, deck1, deck2, funnel);
        break;
      }

      case 'ota_cloud': {
        // 全球 OTA 數位訂房平台：玻璃雲端塔樓 ＋ 發光訊號環
        const base = new THREE.Mesh(new RoundedBoxGeometry(1.28, 0.52, 0.96, 2, 0.05), white);
        base.position.set(0, 0.48, 0);
        const glassTower = new THREE.Mesh(new RoundedBoxGeometry(0.76, 1.45, 0.76, 2, 0.06), matGlass);
        glassTower.position.set(0, 1.24, 0);
        addWindowBands(grp, 0.76, 0.76, 0.84, 3, 0.30, 0, 0, true);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 8, 20), matWinCool);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(0, 2.08, 0);
        ring.userData.noShadow = true;
        rotatingProps.push({ obj: ring, axis: 'z', speed: 1.4 });
        grp.add(base, glassTower, ring);
        break;
      }

      case 'luxury_hotel': {
        // 晶華國際酒店：雙塔五星飯店 ＋ 頂樓無邊際發光泳池
        const lobby = new THREE.Mesh(new RoundedBoxGeometry(1.48, 0.52, 1.08, 2, 0.05), cream);
        lobby.position.set(0, 0.48, 0);
        const tA = new THREE.Mesh(new RoundedBoxGeometry(0.68, 1.65, 0.72, 2, 0.04), white);
        tA.position.set(-0.34, 1.32, -0.10);
        const tB = new THREE.Mesh(new RoundedBoxGeometry(0.58, 1.28, 0.68, 2, 0.04), cream);
        tB.position.set(0.38, 1.14, 0.04);
        addWindowBands(grp, 0.68, 0.72, 0.88, 4, 0.28, -0.34, -0.10, false);
        addWindowBands(grp, 0.58, 0.68, 0.88, 3, 0.26, 0.38, 0.04, false);
        const crown = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.12, 0.76, 1, 0.02), accent);
        crown.position.set(-0.34, 2.18, -0.10);
        const pool = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.52), matWinCool);
        pool.position.set(0.38, 1.80, 0.04);
        grp.add(lobby, tA, tB, crown, pool);
        break;
      }

      case 'resort_villa': {
        // 雲品國際酒店：湖景溫泉度假別墅 ＋ 原木涼亭 ＋ 發光溫泉水池
        const villa = new THREE.Mesh(new RoundedBoxGeometry(1.26, 0.88, 0.76, 2, 0.05), cream);
        villa.position.set(-0.08, 0.66, -0.22);
        addWindowBands(grp, 1.26, 0.76, 0.56, 2, 0.24, -0.08, -0.22, false);
        const vRoof = new THREE.Mesh(new THREE.ConeGeometry(0.92, 0.44, 4), accent);
        vRoof.rotation.y = Math.PI / 4;
        vRoof.position.set(-0.08, 1.32, -0.22);
        const poolRim = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.14, 14), stoneMat);
        poolRim.position.set(0.18, 0.28, 0.54);
        const poolWater = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.15, 14), matWinCool);
        poolWater.position.set(0.18, 0.29, 0.54);
        const gazeboRoof = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.24, 6), woodMat);
        gazeboRoof.position.set(-0.62, 0.76, 0.48);
        const gazeboPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.46, 6), woodMat);
        gazeboPole.position.set(-0.62, 0.45, 0.48);
        grp.add(villa, vRoof, poolRim, poolWater, gazeboRoof, gazeboPole);
        break;
      }

      case 'beach_resort': {
        // 寒舍・老爺・夏都：海景沙灘度假村 ＋ 泳池 ＋ 度假陽傘
        const hotel = new THREE.Mesh(new RoundedBoxGeometry(1.38, 0.96, 0.72, 2, 0.05), white);
        hotel.position.set(0, 0.70, -0.28);
        addWindowBands(grp, 1.38, 0.72, 0.58, 2, 0.26, 0, -0.28, false);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 0.76), accent);
        trim.position.set(0, 1.22, -0.28);
        const pool = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 0.56), matWinCool);
        pool.position.set(0, 0.26, 0.48);
        [-0.58, 0.58].forEach((ux, k) => {
          const st = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.34, 6), woodMat);
          st.position.set(ux, 0.40, 0.52);
          const umb = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.14, 8), k === 0 ? stdMat('#f97316') : gold);
          umb.position.set(ux, 0.58, 0.52);
          grp.add(st, umb);
        });
        grp.add(hotel, trim, pool);
        break;
      }

      case 'ferris_park': {
        // 六福・劍湖山・遠雄來：旋轉 3D 彩色摩天輪 ＋ 童話尖頂城堡
        const castle = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.72, 0.68, 2, 0.04), cream);
        castle.position.set(-0.56, 0.58, 0.18);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.56, 8), accent);
        spire.position.set(-0.56, 1.22, 0.18);
        addWindowBands(grp, 0.76, 0.68, 0.56, 1, 0.2, -0.56, 0.18, false);

        const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 1.25, 6), white);
        legL.position.set(0.36, 0.80, -0.26);
        legL.rotation.z = -0.18;
        const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 1.25, 6), white);
        legR.position.set(0.58, 0.80, -0.26);
        legR.rotation.z = 0.18;

        const wheel = new THREE.Group();
        wheel.name = 'FerrisWheel';
        wheel.position.set(0.47, 1.38, -0.14);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.038, 8, 28), white);
        rim.userData.noShadow = true;
        wheel.add(rim);

        const podColors = ['#f43f5e', '#f59e0b', '#10b981', '#0ea5e9', '#8b5cf6', '#ec4899', '#f97316', '#14b8a6'];
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI * 2) / 8;
          const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.024, 1.50, 0.02), metalMat);
          spoke.rotation.z = ang;
          spoke.userData.noShadow = true;
          wheel.add(spoke);

          const pod = new THREE.Group();
          pod.name = `FerrisPod_${k}`;
          pod.position.set(Math.cos(ang) * 0.76, Math.sin(ang) * 0.76, 0);
          const cab = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.18, 0.18, 1, 0.04), stdMat(podColors[k]));
          cab.position.y = -0.06;
          cab.userData.noShadow = true;
          pod.add(cab);
          wheel.add(pod);
          ferrisPods.push(pod);
        }
        ferrisWheels.push(wheel);
        grp.add(castle, spire, legL, legR, wheel);
        break;
      }

      case 'cargo_hub': {
        // 航空貨運與 AI 空運專島：冷鏈科技倉 ＋ AI 伺服器溫控貨櫃 ＋ 全貨機
        const depot = new THREE.Mesh(new RoundedBoxGeometry(1.36, 0.78, 0.76, 2, 0.04), white);
        depot.position.set(0, 0.61, -0.34);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.12, 0.80), accent);
        roof.position.set(0, 1.04, -0.34);
        addWindowBands(grp, 1.36, 0.76, 0.56, 1, 0.2, 0, -0.34, true);
        // 堆疊 AI 伺服器溫控航空貨櫃 (ULD)
        const uldColors = ['#0ea5e9', '#f59e0b', '#10b981'];
        [[-0.66, 0.34, 0.18], [-0.40, 0.34, 0.18], [-0.53, 0.54, 0.18]].forEach(([ux, uy, uz], k) => {
          const box = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.20, 0.24, 1, 0.02), stdMat(uldColors[k]));
          box.position.set(ux, uy, uz);
          grp.add(box);
        });
        const freighter = makeMiniJet(
          { fuselage: '#e0f2fe', belly: '#0f766e', wing: '#0d9488', stripe: '#f59e0b', tail: '#0f766e', engine: '#0f172a' },
          0.98
        );
        freighter.position.set(0.18, 0.44, 0.54);
        grp.add(depot, roof, freighter);
        break;
      }

      case 'hsr_station': {
        // 台灣高鐵與地面聯運：弧形玻璃高鐵車站 ＋ 經典白橘 700T 列車
        const trackBed = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.08, 0.46), stoneMat);
        trackBed.position.set(0, 0.26, 0.46);
        const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 1.32, 16, 1, false, 0, Math.PI), matGlass);
        canopy.rotation.z = Math.PI / 2;
        canopy.position.set(0, 0.40, -0.26);
        const archTrim = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.10, 0.86), accent);
        archTrim.position.set(0, 0.34, -0.26);
        // 台灣高鐵白橘黑流線列車
        const train = new THREE.Mesh(new RoundedBoxGeometry(1.38, 0.26, 0.28, 2, 0.08), white);
        train.position.set(0, 0.43, 0.46);
        const noseL = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 10), white);
        noseL.rotation.z = Math.PI / 2;
        noseL.position.set(-0.78, 0.41, 0.46);
        const noseR = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 10), white);
        noseR.rotation.z = -Math.PI / 2;
        noseR.position.set(0.78, 0.41, 0.46);
        const oStripe = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.065, 0.295), stdMat('#f97316'));
        oStripe.position.set(0, 0.38, 0.46);
        const bStripe = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.075, 0.295), dark);
        bStripe.position.set(0, 0.46, 0.46);
        grp.add(trackBed, canopy, archTrim, train, noseL, noseR, oStripe, bStripe);
        break;
      }

      case 'policy_monument': {
        // 台灣觀光總體與入境政策：觀光署推廣館 ＋ 2025 出入境逆差立體柱狀圖地標
        const baseDeck = new THREE.Mesh(new RoundedBoxGeometry(1.44, 0.22, 1.04, 2, 0.04), cream);
        baseDeck.position.set(0, 0.33, 0);
        const pavilion = new THREE.Mesh(new RoundedBoxGeometry(1.28, 0.56, 0.56, 2, 0.04), white);
        pavilion.position.set(0, 0.68, -0.32);
        const pRoof = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.10, 0.60), accent);
        pRoof.position.set(0, 1.00, -0.32);
        addWindowBands(grp, 1.28, 0.56, 0.62, 1, 0.2, 0, -0.32, false);
        // 立體 3D 觀光逆差柱狀圖：來台 857 萬 (藍) vs 2030 目標 1,000 萬 (金) vs 出國 1,894 萬 (紅)
        const barIn = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.64, 0.28, 1, 0.03), stdMat('#0284c7'));
        barIn.position.set(-0.42, 0.74, 0.34);
        const barGoal = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.80, 0.28, 1, 0.03), gold);
        barGoal.position.set(0, 0.82, 0.34);
        const barOut = new THREE.Mesh(new RoundedBoxGeometry(0.28, 1.38, 0.28, 1, 0.03), stdMat('#e11d48'));
        barOut.position.set(0.42, 1.11, 0.34);
        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), matWinWarm);
        orb.position.set(0, 1.46, -0.32);
        orb.userData.noShadow = true;
        rotatingProps.push({ obj: orb, axis: 'y', speed: 1.2 });
        grp.add(baseDeck, pavilion, pRoof, barIn, barGoal, barOut, orb);
        break;
      }

      default: {
        // 免稅零售與觀光餐飲商城
        const mall = new THREE.Mesh(new RoundedBoxGeometry(1.38, 1.02, 0.96, 2, 0.05), cream);
        mall.position.set(0, 0.73, 0);
        addWindowBands(grp, 1.38, 0.96, 0.54, 2, 0.30, 0, 0, false);
        const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 1.00), accent);
        roofTrim.position.set(0, 1.28, 0);
        [-0.36, 0.36].forEach((ux, k) => {
          const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.34, 6), dark);
          stick.position.set(ux, 1.48, 0);
          const umb = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.16, 8), k === 0 ? stdMat('#db6a41') : gold);
          umb.position.set(ux, 1.66, 0);
          grp.add(stick, umb);
        });
        grp.add(mall, roofTrim);
        break;
      }
    }
  }

  // Build all 20 Hexagonal Floating Islands
  const islandHeights = new Map();
  const hexGeo = new THREE.CylinderGeometry(HEX_R, HEX_R * 1.04, 0.36, 6);
  const skirtGeo = new THREE.CylinderGeometry(HEX_R * 0.98, HEX_R * 0.74, 0.42, 6);
  const trimGeo = new THREE.CylinderGeometry(HEX_R * 1.015, HEX_R * 1.015, 0.06, 6);

  ISLANDS.forEach((isl, idx) => {
    const center = islandCenters.get(isl.id);
    const grp = new THREE.Group();
    grp.name = `Island_${isl.id}`;
    grp.position.set(center.x, 0, center.z);

    const deck = new THREE.Mesh(hexGeo, stdMat(isl.deckColor, { roughness: 0.82 }));
    deck.position.y = 0.04;
    const skirt = new THREE.Mesh(skirtGeo, stoneMat);
    skirt.position.y = -0.34;
    const trim = new THREE.Mesh(trimGeo, stdMat(isl.accentColor, { roughness: 0.55 }));
    trim.position.y = 0.21;

    grp.add(deck, skirt, trim);
    buildLandmark(grp, isl);
    addDecor(grp, idx);

    grp.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.userData.islandId = isl.id;
      islandMeshes.push(obj);
      obj.castShadow = !obj.userData.noShadow;
      obj.receiveShadow = true;
    });

    scene.add(grp);
    grp.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(grp);
    islandHeights.set(isl.id, box.max.y);
  });

  // Canal Bridges between all adjacent islands
  bridgePairs.forEach(([idA, idB]) => {
    const pA = islandCenters.get(idA);
    const pB = islandCenters.get(idB);
    const mid = pA.clone().add(pB).multiplyScalar(0.5);
    const dir = pB.clone().sub(pA);
    const angle = Math.atan2(dir.x, dir.z);

    const bridge = new THREE.Group();
    bridge.position.set(mid.x, 0.21, mid.z);
    bridge.rotation.y = angle;

    const plank = new THREE.Mesh(new RoundedBoxGeometry(0.52, 0.08, 0.88, 1, 0.02), woodMat);
    plank.receiveShadow = true;
    plank.castShadow = true;
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.88), rimMat);
    railL.position.set(-0.24, 0.08, 0);
    const railR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.88), rimMat);
    railR.position.set(0.24, 0.08, 0);

    bridge.add(plank, railL, railR);
    scene.add(bridge);
  });

  // Elevated Airport MRT & Tour Bus Express Viaduct north of all 20 islands
  const viaductCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-13.5, -0.25, -6.5),
    new THREE.Vector3(-9.5, 1.85, -7.7),
    new THREE.Vector3(-2.0, 2.25, -7.95),
    new THREE.Vector3(5.0, 2.25, -7.95),
    new THREE.Vector3(10.5, 1.95, -7.5),
    new THREE.Vector3(14.5, -0.25, -6.2)
  ]);

  const viaductSamples = 72;
  const roadMat = new THREE.MeshStandardMaterial({ color: '#494d54', roughness: 0.82 });
  const guardMat = new THREE.MeshStandardMaterial({ color: '#e6dfd5', roughness: 0.7 });
  const dashMat = new THREE.MeshBasicMaterial({ color: '#fcea8b' });
  const pierMat = new THREE.MeshStandardMaterial({ color: '#cfc4b6', roughness: 0.85 });

  const deckGeos = [];
  const curbGeos = [];
  const dashGeos = [];
  const pierGeos = [];

  const pts = viaductCurve.getPoints(viaductSamples);
  const segMatrix = new THREE.Matrix4();
  const segQuat = new THREE.Quaternion();
  const upVec = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const segLen = p0.distanceTo(p1);
    const mid = p0.clone().add(p1).multiplyScalar(0.5);

    const mLook = new THREE.Matrix4().lookAt(p0, p1, upVec);
    segQuat.setFromRotationMatrix(mLook);

    const deck = new THREE.BoxGeometry(0.92, 0.14, segLen + 0.06);
    segMatrix.compose(mid, segQuat, new THREE.Vector3(1, 1, 1));
    deck.applyMatrix4(segMatrix);
    deckGeos.push(deck);

    for (const side of [-0.44, 0.44]) {
      const curb = new THREE.BoxGeometry(0.08, 0.20, segLen + 0.06);
      const offset = new THREE.Vector3(side, 0.08, 0).applyQuaternion(segQuat);
      segMatrix.compose(mid.clone().add(offset), segQuat, new THREE.Vector3(1, 1, 1));
      curb.applyMatrix4(segMatrix);
      curbGeos.push(curb);
    }

    if (i % 2 === 0) {
      const dash = new THREE.BoxGeometry(0.05, 0.01, segLen * 0.55);
      const offset = new THREE.Vector3(0, 0.075, 0).applyQuaternion(segQuat);
      segMatrix.compose(mid.clone().add(offset), segQuat, new THREE.Vector3(1, 1, 1));
      dash.applyMatrix4(segMatrix);
      dashGeos.push(dash);
    }

    if (i % 10 === 7 && mid.y > 0.65) {
      const pierH = mid.y + 0.26;
      const pier = new THREE.CylinderGeometry(0.14, 0.18, pierH, 8);
      pier.translate(mid.x, mid.y - pierH * 0.5, mid.z);
      pierGeos.push(pier);
    }
  }

  const mergedDeck = new THREE.Mesh(mergeGeometries(deckGeos), roadMat);
  mergedDeck.castShadow = true;
  mergedDeck.receiveShadow = true;
  const mergedCurbs = new THREE.Mesh(mergeGeometries(curbGeos), guardMat);
  mergedCurbs.castShadow = true;
  mergedCurbs.receiveShadow = true;
  const mergedDashes = new THREE.Mesh(mergeGeometries(dashGeos), dashMat);
  scene.add(mergedDeck, mergedCurbs, mergedDashes);

  if (pierGeos.length > 0) {
    const mergedPiers = new THREE.Mesh(mergeGeometries(pierGeos), pierMat);
    mergedPiers.castShadow = true;
    mergedPiers.receiveShadow = true;
    scene.add(mergedPiers);
  }
  deckGeos.forEach((g) => g.dispose());
  curbGeos.forEach((g) => g.dispose());
  dashGeos.forEach((g) => g.dispose());
  pierGeos.forEach((g) => g.dispose());

  // Animated Airport MRT Trains (Purple) & Tour Coaches
  const coachColors = ['#7c3aed', '#0284c7', '#db6a41', '#fffaf2', '#e87c24'];
  const busGeo = new RoundedBoxGeometry(0.22, 0.16, 0.56, 1, 0.03);
  const topGeo = new RoundedBoxGeometry(0.18, 0.06, 0.48, 1, 0.02);
  const topMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 });

  for (let i = 0; i < 12; i++) {
    const coach = new THREE.Group();
    const body = new THREE.Mesh(busGeo, new THREE.MeshStandardMaterial({ color: coachColors[i % coachColors.length], roughness: 0.4 }));
    body.position.y = 0.10;
    const roof = new THREE.Mesh(topGeo, topMat);
    roof.position.y = 0.19;
    coach.add(body, roof);
    scene.add(coach);

    viaductCars.push({
      mesh: coach,
      t: (i / 12) % 1,
      dir: i % 2 === 0 ? 1 : -1,
      laneOffset: i % 2 === 0 ? 0.2 : -0.2,
      speed: 0.042 + (i % 3) * 0.007
    });
  }

  if (renderer) renderer.shadowMap.needsUpdate = true;
  if (onLoaded) {
    requestAnimationFrame(() => onLoaded(islandHeights));
  }

  const _pos = new THREE.Vector3();
  const _tan = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _look = new THREE.Vector3();

  function update(dt) {
    for (const wheel of ferrisWheels) {
      wheel.rotation.z += dt * 0.38;
      for (const pod of ferrisPods) {
        pod.rotation.z = -wheel.rotation.z;
      }
    }
    for (const rp of rotatingProps) {
      rp.obj.rotation[rp.axis] += dt * rp.speed;
    }
    for (const c of viaductCars) {
      c.t = (c.t + dt * c.speed * c.dir + 1) % 1;
      viaductCurve.getPointAt(c.t, _pos);
      viaductCurve.getTangentAt(c.t, _tan);
      _right.set(-_tan.z, 0, _tan.x).normalize();

      c.mesh.position.copy(_pos).addScaledVector(_right, c.laneOffset);
      c.mesh.position.y += 0.075;

      _look.copy(_tan);
      if (c.dir < 0) _look.negate();
      c.mesh.lookAt(
        _pos.x + _right.x * c.laneOffset + _look.x,
        c.mesh.position.y + _look.y,
        _pos.z + _right.z * c.laneOffset + _look.z
      );

      const edgeScale = c.t < 0.05 ? c.t / 0.05 : c.t > 0.95 ? (1 - c.t) / 0.05 : 1;
      c.mesh.scale.setScalar(Math.max(0.01, edgeScale));
    }
  }

  return {
    islandMeshes,
    islandCenters,
    adjacency,
    update
  };
}
