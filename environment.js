import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { DAY_PRESETS, HEX_R, HEX_SPACING, ISLANDS } from './data.js?v=20261203e';

export function createEnvironment(scene, renderer) {
  const emissiveTargets = [];
  const registeredMatIds = new Set();
  const animatedShips = [];
  const animatedPlanes = [];
  const animatedClouds = [];
  const animatedTurbines = [];
  const foamRings = [];

  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
  scene.environment = envTex;
  roomEnv.dispose();
  pmrem.dispose();

  const skyUniforms = {
    uZenith: { value: new THREE.Color(DAY_PRESETS.day.zenith) },
    uHorizon: { value: new THREE.Color(DAY_PRESETS.day.horizon) },
    uGround: { value: new THREE.Color(DAY_PRESETS.day.ground) }
  };

  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: skyUniforms,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col = h >= 0.0
          ? mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.55))
          : mix(uHorizon, uGround, clamp(-h * 3.0, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(165, 32, 20), skyMat);
  scene.add(skyDome);

  const waterMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(DAY_PRESETS.day.waterColor),
    roughness: 0.28,
    metalness: 0.14,
    envMapIntensity: 0.6
  });
  const water = new THREE.Mesh(new THREE.CircleGeometry(145, 64), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.y = -0.18;
  water.receiveShadow = true;
  scene.add(water);

  // Shoreline Hex Foam Rings around all 20 islands
  const sharedFoamGeo = new THREE.RingGeometry(HEX_R * 1.05, HEX_R * 1.13, 6);
  ISLANDS.forEach((isl, idx) => {
    const x = HEX_SPACING * Math.sqrt(3) * (isl.q + isl.r / 2);
    const z = HEX_SPACING * 1.5 * isl.r;
    const foamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    });
    const foam = new THREE.Mesh(sharedFoamGeo, foamMat);
    foam.rotation.x = -Math.PI / 2;
    foam.rotation.z = Math.PI / 6;
    foam.position.set(x, -0.165, z);
    scene.add(foam);
    foamRings.push({ mesh: foam, mat: foamMat, phase: idx * 0.65 });
  });

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.14,
    depthWrite: false
  });
  for (let i = 0; i < 6; i++) {
    const r = 14 + i * 5.8;
    const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.06, 64), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.168;
    scene.add(ring);
  }

  const hemiLight = new THREE.HemisphereLight(
    DAY_PRESETS.day.hemiSky,
    DAY_PRESETS.day.hemiGround,
    DAY_PRESETS.day.hemiIntensity
  );
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(
    DAY_PRESETS.day.sunColor,
    DAY_PRESETS.day.sunIntensity
  );
  sunLight.position.set(...DAY_PRESETS.day.sunPos);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 115;
  const shadowExtent = 25;
  sunLight.shadow.camera.left = -shadowExtent;
  sunLight.shadow.camera.right = shadowExtent;
  sunLight.shadow.camera.top = shadowExtent;
  sunLight.shadow.camera.bottom = -shadowExtent;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  // Outer Perimeter Islets with Wind Turbines & Tropical Trees
  const isletPositions = [
    [-22.5, -9.0, 1.5],
    [22.5, 9.0, 1.4],
    [-14.5, 20.5, 1.3],
    [18.5, -16.5, 1.4]
  ];
  const sandMat = new THREE.MeshStandardMaterial({ color: '#e6d8be', roughness: 0.88, flatShading: true });
  const hillMat = new THREE.MeshStandardMaterial({ color: '#2d6a4f', roughness: 0.85, flatShading: true });
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f9f6f0', roughness: 0.5, flatShading: true });
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#5c3d2e', roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#14532d', roughness: 0.78, flatShading: true });
  const leafMatAlt = new THREE.MeshStandardMaterial({ color: '#166534', roughness: 0.78, flatShading: true });

  isletPositions.forEach(([x, z, scale], idx) => {
    const grp = new THREE.Group();
    grp.position.set(x, -0.12, z);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(scale * 1.1, scale * 1.35, 0.35, 8), sandMat);
    base.castShadow = true;
    base.receiveShadow = true;
    grp.add(base);

    const hill = new THREE.Mesh(new THREE.CylinderGeometry(scale * 0.72, scale * 0.96, 0.25, 8), hillMat);
    hill.position.y = 0.22;
    hill.castShadow = true;
    hill.receiveShadow = true;
    grp.add(hill);

    if (idx % 2 === 0) {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 1.3, 6), whiteMat);
      mast.position.set(0, 0.95, 0);
      mast.castShadow = true;
      grp.add(mast);

      const rotor = new THREE.Group();
      rotor.position.set(0, 1.56, 0.05);
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.58, 0.02), whiteMat);
        blade.position.y = 0.28;
        const pivot = new THREE.Group();
        pivot.rotation.z = (b * Math.PI * 2) / 3;
        pivot.add(blade);
        rotor.add(pivot);
      }
      grp.add(rotor);
      animatedTurbines.push(rotor);
    } else {
      // 深綠蓬鬆闊葉雙樹叢
      [[0, 0, 1.0], [0.42, 0.24, 0.72]].forEach(([ox, oz, sc], ti) => {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * sc, 0.065 * sc, 0.42 * sc, 6), trunkMat);
        trunk.position.set(ox, 0.34 + 0.21 * sc, oz);
        const puffA = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32 * sc, 1), ti === 0 ? leafMat : leafMatAlt);
        puffA.position.set(ox, 0.34 + 0.56 * sc, oz);
        puffA.scale.set(1.12, 0.92, 1.12);
        puffA.castShadow = true;
        const puffB = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22 * sc, 1), ti === 0 ? leafMatAlt : leafMat);
        puffB.position.set(ox - 0.18 * sc, 0.34 + 0.46 * sc, oz + 0.10 * sc);
        puffB.castShadow = true;
        grp.add(trunk, puffA, puffB);
      });
    }
    scene.add(grp);
  });

  // 3 Animated White Cruise Ships sailing the perimeter sea (castShadow = false)
  const cruiseWhite = new THREE.MeshStandardMaterial({ color: '#fffaf4', roughness: 0.45 });
  const cruiseBlue = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.4 });
  const cruiseFunnel = new THREE.MeshStandardMaterial({ color: '#e05336', roughness: 0.5 });

  for (let i = 0; i < 3; i++) {
    const ship = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 1.15), cruiseWhite);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.05, 1.12), cruiseBlue);
    stripe.position.y = -0.02;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.84), cruiseWhite);
    deck.position.set(0, 0.15, -0.05);
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.18, 8), cruiseFunnel);
    funnel.position.set(0, 0.30, -0.18);
    ship.add(hull, stripe, deck, funnel);

    const radius = 18.8 + i * 1.9;
    const phase = i * 2.1;
    ship.position.set(Math.cos(phase) * radius, -0.10, Math.sin(phase) * radius);
    scene.add(ship);
    animatedShips.push({ mesh: ship, radius, phase, speed: 0.028 + i * 0.006 });
  }

  // 4 Animated Commercial Airliners with Distinct Iconic Airline Liveries!
  const skyLiveries = [
    // 長榮航空 EVA Air：翡翠綠機身翼面＋鮮橘腰帶＋翠綠大尾翼
    { name: 'EVA', fuselage: '#f4fbf7', belly: '#15803d', wing: '#16a34a', stripe: '#f97316', tail: '#15803d', engine: '#166534' },
    // 中華航空 China Airlines：梅花粉紫尾翼＋天青藍機翼＋桃粉腰帶
    { name: 'CAL', fuselage: '#fdf7fb', belly: '#3b82f6', wing: '#6366f1', stripe: '#ec4899', tail: '#d946ef', engine: '#db2777' },
    // 台灣虎航 Tigerair：亮橘金黃機翼與機尾＋曜黑虎紋機身帶
    { name: 'TIGER', fuselage: '#fef08a', belly: '#f97316', wing: '#fb923c', stripe: '#1e293b', tail: '#ea580c', engine: '#1e293b' },
    // 星宇航空 STARLUX：香檳金機翼與尾翼＋曜石深灰機腹
    { name: 'STARLUX', fuselage: '#faf6ee', belly: '#1e293b', wing: '#d4a029', stripe: '#b58d3d', tail: '#d4a029', engine: '#334155' }
  ];
  const cockpitMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.15, metalness: 0.4 });

  skyLiveries.forEach((liv, i) => {
    const plane = new THREE.Group();
    const matFuse = new THREE.MeshStandardMaterial({ color: liv.fuselage, roughness: 0.35 });
    const matBelly = new THREE.MeshStandardMaterial({ color: liv.belly, roughness: 0.38 });
    const matWing = new THREE.MeshStandardMaterial({ color: liv.wing, roughness: 0.38 });
    const matStripe = new THREE.MeshStandardMaterial({ color: liv.stripe, roughness: 0.35 });
    const matTail = new THREE.MeshStandardMaterial({ color: liv.tail, roughness: 0.35 });
    const matEng = new THREE.MeshStandardMaterial({ color: liv.engine, roughness: 0.4, metalness: 0.2 });

    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.86, 6, 12), matFuse);
    body.rotation.x = Math.PI / 2;
    const belly = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.10, 0.78), matBelly);
    belly.position.set(0, -0.06, -0.02);
    const cheatline = new THREE.Mesh(new THREE.BoxGeometry(0.275, 0.055, 0.76), matStripe);
    cheatline.position.set(0, 0.01, -0.02);
    const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.14), cockpitMat);
    cockpit.position.set(0, 0.06, 0.36);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.04, 0.30), matWing);
    wing.position.set(0, -0.02, 0.04);
    const wingletL = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, 0.14), matStripe);
    wingletL.position.set(-0.67, 0.05, 0.02);
    const wingletR = wingletL.clone();
    wingletR.position.x = 0.67;

    const engL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 8), matEng);
    engL.rotation.x = Math.PI / 2;
    engL.position.set(-0.32, -0.07, 0.10);
    const engR = engL.clone();
    engR.position.x = 0.32;

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.24), matTail);
    tail.position.set(0, 0.19, -0.38);
    const hStab = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.03, 0.15), matWing);
    hStab.position.set(0, 0.04, -0.38);

    plane.add(body, belly, cheatline, cockpit, wing, wingletL, wingletR, engL, engR, tail, hStab);
    plane.scale.setScalar(1.22);

    const radius = 8.4 + i * 2.45;
    const altitude = 4.6 + i * 0.65;
    const phase = i * 1.58;
    scene.add(plane);
    animatedPlanes.push({ mesh: plane, radius, altitude, phase, speed: 0.13 + i * 0.022 });
  });

  // Drifting Low-Poly Clouds
  const cloudPuffGeo = new THREE.IcosahedronGeometry(1, 1);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.95,
    flatShading: true,
    transparent: true,
    opacity: 0.88
  });
  for (let i = 0; i < 9; i++) {
    const cloud = new THREE.Group();
    const puffs = [
      [0, 0, 0, 0.88],
      [0.68, -0.08, 0.1, 0.66],
      [-0.64, -0.1, -0.1, 0.62]
    ];
    puffs.forEach(([px, py, pz, r]) => {
      const puff = new THREE.Mesh(cloudPuffGeo, cloudMat);
      puff.position.set(px, py, pz);
      puff.scale.set(r, r * 0.58, r);
      cloud.add(puff);
    });
    const baseZ = -14 + i * 3.8;
    const baseX = -23 + ((i * 7) % 44);
    cloud.position.set(baseX, 9.2 + (i % 3) * 0.85, baseZ);
    scene.add(cloud);
    animatedClouds.push({ mesh: cloud, speed: 0.25 + (i % 3) * 0.08 });
  }

  let currentKey = 'day';
  let transitionProgress = 1;
  let fromState = clonePreset(DAY_PRESETS.day);
  let targetState = clonePreset(DAY_PRESETS.day);
  let nightFactor = 0;

  function clonePreset(p) {
    return {
      zenith: new THREE.Color(p.zenith),
      horizon: new THREE.Color(p.horizon),
      ground: new THREE.Color(p.ground),
      sunPos: new THREE.Vector3(...p.sunPos),
      sunColor: new THREE.Color(p.sunColor),
      sunIntensity: p.sunIntensity,
      hemiSky: new THREE.Color(p.hemiSky),
      hemiGround: new THREE.Color(p.hemiGround),
      hemiIntensity: p.hemiIntensity,
      waterColor: new THREE.Color(p.waterColor),
      nightFactor: p.nightFactor
    };
  }

  function applyEmissives() {
    const glowFactor = THREE.MathUtils.smoothstep(nightFactor, 0.28, 0.95);
    for (const item of emissiveTargets) {
      item.material.emissiveIntensity = glowFactor * item.maxIntensity;
    }
  }

  function setTimePreset(key) {
    if (!DAY_PRESETS[key] || key === currentKey) return;
    currentKey = key;
    fromState = {
      zenith: skyUniforms.uZenith.value.clone(),
      horizon: skyUniforms.uHorizon.value.clone(),
      ground: skyUniforms.uGround.value.clone(),
      sunPos: sunLight.position.clone(),
      sunColor: sunLight.color.clone(),
      sunIntensity: sunLight.intensity,
      hemiSky: hemiLight.color.clone(),
      hemiGround: hemiLight.groundColor.clone(),
      hemiIntensity: hemiLight.intensity,
      waterColor: waterMat.color.clone(),
      nightFactor
    };
    targetState = clonePreset(DAY_PRESETS[key]);
    transitionProgress = 0;
  }

  function registerEmissive(material, maxIntensity = 1.6) {
    if (!material || registeredMatIds.has(material.uuid)) return;
    registeredMatIds.add(material.uuid);
    emissiveTargets.push({ material, maxIntensity });
    const glowFactor = THREE.MathUtils.smoothstep(nightFactor, 0.28, 0.95);
    material.emissiveIntensity = glowFactor * maxIntensity;
  }

  function update(rawDt, simDt, simElapsed) {
    for (const f of foamRings) {
      const wave = Math.sin(simElapsed * 1.8 + f.phase);
      const s = 1.0 + wave * 0.018;
      f.mesh.scale.set(s, s, 1);
      f.mat.opacity = 0.20 + (wave * 0.5 + 0.5) * 0.14;
    }

    for (const s of animatedShips) {
      const a = s.phase + simElapsed * s.speed;
      const nx = Math.cos(a) * s.radius;
      const nz = Math.sin(a) * s.radius;
      s.mesh.position.set(nx, -0.10 + Math.sin(simElapsed * 2.0 + s.phase) * 0.02, nz);
      s.mesh.rotation.y = -a;
    }

    for (const p of animatedPlanes) {
      const a = p.phase + simElapsed * p.speed;
      const nx = Math.cos(a) * p.radius + 1.6;
      const nz = Math.sin(a) * p.radius + 2.2;
      p.mesh.position.set(nx, p.altitude + Math.sin(simElapsed * 1.4 + p.phase) * 0.18, nz);
      p.mesh.rotation.y = -a;
      p.mesh.rotation.z = -0.18; // gentle realistic bank angle into the turn
    }

    for (const c of animatedClouds) {
      c.mesh.position.x += c.speed * simDt;
      if (c.mesh.position.x > 24) c.mesh.position.x = -24;
    }

    for (const rotor of animatedTurbines) {
      rotor.rotation.z -= simDt * 1.45;
    }

    if (transitionProgress < 1) {
      transitionProgress = Math.min(1, transitionProgress + rawDt * 1.25);
      const t = 1 - Math.pow(1 - transitionProgress, 3);

      skyUniforms.uZenith.value.copy(fromState.zenith).lerp(targetState.zenith, t);
      skyUniforms.uHorizon.value.copy(fromState.horizon).lerp(targetState.horizon, t);
      skyUniforms.uGround.value.copy(fromState.ground).lerp(targetState.ground, t);

      sunLight.position.copy(fromState.sunPos).lerp(targetState.sunPos, t);
      sunLight.color.copy(fromState.sunColor).lerp(targetState.sunColor, t);
      sunLight.intensity = THREE.MathUtils.lerp(fromState.sunIntensity, targetState.sunIntensity, t);

      hemiLight.color.copy(fromState.hemiSky).lerp(targetState.hemiSky, t);
      hemiLight.groundColor.copy(fromState.hemiGround).lerp(targetState.hemiGround, t);
      hemiLight.intensity = THREE.MathUtils.lerp(fromState.hemiIntensity, targetState.hemiIntensity, t);

      waterMat.color.copy(fromState.waterColor).lerp(targetState.waterColor, t);
      nightFactor = THREE.MathUtils.lerp(fromState.nightFactor, targetState.nightFactor, t);

      renderer.shadowMap.needsUpdate = true;
      applyEmissives();
    }
  }

  return {
    update,
    setTimePreset,
    registerEmissive
  };
}
