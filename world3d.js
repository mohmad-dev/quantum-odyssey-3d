/* =========================================================
   THE QUANTUM ODYSSEY — CONTINUOUS 3D FLIGHT UNIVERSE (THREE.JS)
   One unbroken 3D world with 14 physically-lit PBR monuments,
   a flying Hero Quantum Core vessel, and 7 live physics demos.
   Zero raw wireframes — pure studio PBR, glass, gold & bokeh!
   ========================================================= */
(function () {
  'use strict';

  function createBokehTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0.0, 'rgba(255,255,255,1)');
    g.addColorStop(0.24, 'rgba(255,248,232,0.85)');
    g.addColorStop(0.58, 'rgba(255,220,170,0.22)');
    g.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createCoinFaceTexture(digit, bgA, bgB, ringCol) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(200, 180, 20, 256, 256, 256);
    g.addColorStop(0, bgA);
    g.addColorStop(1, bgB);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = ringCol;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(256, 256, 224, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 256, 194, 0, Math.PI * 2);
    ctx.stroke();

    // Precision milled ticks around rim
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * 202, 256 + Math.sin(a) * 202);
      ctx.lineTo(256 + Math.cos(a) * 214, 256 + Math.sin(a) * 214);
      ctx.stroke();
    }

    ctx.fillStyle = '#fff9eb';
    ctx.font = 'bold 210px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`|${digit}⟩`, 256, 266);

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createGateTexture(symbol, accentHex) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#091122';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 12;
    ctx.strokeRect(14, 14, 228, 228);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 112px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, 128, 134);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createChipLabelTexture(brand, sub, accentHex) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0a0e18';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 500, 116);
    ctx.fillStyle = accentHex;
    ctx.textAlign = 'center';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText(brand, 256, 56);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 22px Consolas, monospace';
    ctx.fillText(sub, 256, 98);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function buildStudioEnvMap(renderer) {
    if (!THREE.PMREMGenerator) return null;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#040711');
    const panels = [
      { pos: [0, 10, 5], rot: [Math.PI / 2.3, 0, 0], size: [16, 6], color: '#f8fafc' },
      { pos: [-10, 3, 6], rot: [0, Math.PI / 3, 0], size: [7, 11], color: '#bae6fd' },
      { pos: [10, 2, 5], rot: [0, -Math.PI / 2.5, 0], size: [7, 10], color: '#f5d08a' },
      { pos: [0, -9, 4], rot: [-Math.PI / 2.2, 0, 0], size: [14, 5], color: '#60a5fa' },
      { pos: [0, 4, -11], rot: [0, 0, 0], size: [14, 5], color: '#cbd5e1' }
    ];
    panels.forEach((p) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(p.size[0], p.size[1]),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      m.position.set(...p.pos);
      m.rotation.set(...p.rot);
      envScene.add(m);
    });
    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  window.initQuantumWorld = function initQuantumWorld(canvas, onDemoFeedback) {
    if (!window.THREE || !canvas) return null;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#03050b');
    scene.fog = new THREE.FogExp2('#03050b', 0.0195);

    const envTex = buildStudioEnvMap(renderer);
    if (envTex) scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 260);
    const bokehTex = createBokehTexture();

    // Global Cinema Lighting attached to camera rig so every station gleams like a studio shoot
    scene.add(new THREE.AmbientLight('#dbeafe', 0.55));
    const rigKey = new THREE.DirectionalLight('#fff5e4', 2.4);
    const rigRim = new THREE.PointLight('#60a5fa', 3.2, 48);
    const rigGold = new THREE.PointLight('#f5c068', 2.4, 42);
    scene.add(rigKey, rigRim, rigGold);

    // Shared Studio PBR Materials
    const goldMat = new THREE.MeshPhysicalMaterial({ color: '#ecc06f', emissive: '#5c3c0d', emissiveIntensity: 0.24, metalness: 0.95, roughness: 0.18, clearcoat: 0.35, envMapIntensity: 2.1 });
    const copperMat = new THREE.MeshPhysicalMaterial({ color: '#cc8049', emissive: '#451f0a', emissiveIntensity: 0.18, metalness: 0.92, roughness: 0.24, envMapIntensity: 1.9 });
    const titaniumMat = new THREE.MeshPhysicalMaterial({ color: '#cfd8e3', metalness: 0.92, roughness: 0.22, clearcoat: 0.3, envMapIntensity: 2.0 });
    const obsidianMat = new THREE.MeshPhysicalMaterial({ color: '#111622', metalness: 0.72, roughness: 0.28, clearcoat: 0.65, envMapIntensity: 1.7 });
    const sapphireGlassMat = new THREE.MeshPhysicalMaterial({ color: '#2563eb', emissive: '#1d4ed8', emissiveIntensity: 0.35, metalness: 0.12, roughness: 0.06, clearcoat: 1.0, transparent: true, opacity: 0.42, envMapIntensity: 2.8, side: THREE.DoubleSide });
    const cyanGlowMat = new THREE.MeshPhysicalMaterial({ color: '#7dd3fc', emissive: '#38bdf8', emissiveIntensity: 1.6, metalness: 0.2, roughness: 0.15 });
    const goldGlowMat = new THREE.MeshPhysicalMaterial({ color: '#fde68a', emissive: '#f59e0b', emissiveIntensity: 1.5, metalness: 0.25, roughness: 0.15 });
    const crimsonGlowMat = new THREE.MeshPhysicalMaterial({ color: '#fca5a5', emissive: '#ef4444', emissiveIntensity: 1.5, metalness: 0.2, roughness: 0.2 });
    const emeraldGlowMat = new THREE.MeshPhysicalMaterial({ color: '#6ee7b7', emissive: '#10b981', emissiveIntensity: 1.35, metalness: 0.2, roughness: 0.2 });

    // =========================================================
    // 1. CONTINUOUS 3D FLIGHT CORRIDOR (14 STATIONS IN ONE SPACE!)
    // =========================================================
    const NUM_STATIONS = 14;
    const STEP_Z = 32;
    const stationCenters = [];
    const camWaypoints = [];
    const lookWaypoints = [];
    const probeWaypoints = [];

    for (let i = 0; i < NUM_STATIONS; i++) {
      const cx = Math.sin(i * 0.78) * 6.2;
      const cy = Math.cos(i * 0.62) * 2.1;
      const cz = -i * STEP_Z;
      const center = new THREE.Vector3(cx, cy, cz);
      stationCenters.push(center);
      camWaypoints.push(new THREE.Vector3(cx, cy + 0.18, cz + 11.4));
      lookWaypoints.push(new THREE.Vector3(cx, cy, cz));
      const isCentered = (i === 12 || i === 13);
      probeWaypoints.push(new THREE.Vector3(
        cx + (isCentered ? 0 : 3.25),
        cy + (i === 12 ? -1.95 : (i === 13 ? 0.0 : 2.15)),
        cz + 0.4
      ));
    }

    const camCurve = new THREE.CatmullRomCurve3(camWaypoints);
    const lookCurve = new THREE.CatmullRomCurve3(lookWaypoints);
    const probeCurve = new THREE.CatmullRomCurve3(probeWaypoints);

    // Continuous luminous golden flight rail threading through the entire 3D cosmos!
    const railPts = probeCurve.getPoints(320);
    const railGeo = new THREE.TubeGeometry(probeCurve, 320, 0.022, 8, false);
    const railMat = new THREE.MeshBasicMaterial({ color: '#e8b86d', transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false });
    scene.add(new THREE.Mesh(railGeo, railMat));

    // Deep cosmic bokeh starfield spanning all 450 units of the journey
    const STAR_COUNT = 1600;
    const starPos = new Float32Array(STAR_COUNT * 3);
    const starCol = new Float32Array(STAR_COUNT * 3);
    const cGold = new THREE.Color('#f5d08a');
    const cCyan = new THREE.Color('#7dd3fc');
    const cWhite = new THREE.Color('#e2e8f0');
    for (let i = 0; i < STAR_COUNT; i++) {
      const u = Math.random();
      const pt = lookCurve.getPointAt(u);
      starPos[i * 3] = pt.x + (Math.random() - 0.5) * 44;
      starPos[i * 3 + 1] = pt.y + (Math.random() - 0.5) * 28;
      starPos[i * 3 + 2] = pt.z + (Math.random() - 0.5) * 42;
      const pick = i % 3 === 0 ? cGold : (i % 3 === 1 ? cCyan : cWhite);
      starCol[i * 3] = pick.r; starCol[i * 3 + 1] = pick.g; starCol[i * 3 + 2] = pick.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.26, map: bokehTex, vertexColors: true, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // =========================================================
    // 2. THE LIVING HERO VESSEL — "THE QUANTUM CORE"
    //    Flies continuously alongside the camera from station to station!
    // =========================================================
    const heroProbe = new THREE.Group();
    const probeCore = new THREE.Mesh(new THREE.SphereGeometry(0.24, 32, 32), goldGlowMat);
    const probeRingA = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.022, 16, 64), goldMat);
    const probeRingB = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.015, 16, 64), cyanGlowMat);
    probeRingB.rotation.x = Math.PI / 2.2;
    const probeGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    probeGlow.scale.set(1.55, 1.55, 1);
    heroProbe.add(probeCore, probeRingA, probeRingB, probeGlow);
    scene.add(heroProbe);

    // Glowing comet wake behind the Hero Quantum Core during flight
    const TRAIL_N = 28;
    const trailNodes = [];
    for (let i = 0; i < TRAIL_N; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: i % 2 === 0 ? '#f5d08a' : '#7dd3fc',
        transparent: true, opacity: (1 - i / TRAIL_N) * 0.55, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      const sz = (1 - i / TRAIL_N) * 0.65 + 0.1;
      sp.scale.set(sz, sz, 1);
      sp.position.copy(probeWaypoints[0]);
      scene.add(sp);
      trailNodes.push(sp);
    }
    const trailHistory = Array.from({ length: TRAIL_N }, () => probeWaypoints[0].clone());

    // =========================================================
    // 3. BUILD ALL 14 STUDIO-LIT PBR MONUMENTS IN 3D SPACE!
    // =========================================================
    const stationRoots = [];
    const stationSpinners = [];
    const stationUpdaters = [];
    const demoTriggers = {};

    function makeStationRoot(idx, centered = false) {
      const anchor = new THREE.Group();
      anchor.position.copy(stationCenters[idx]);
      anchor.userData.centered = centered;
      const spinner = new THREE.Group();
      anchor.add(spinner);
      scene.add(anchor);
      stationRoots[idx] = anchor;
      stationSpinners[idx] = spinner;
      return spinner;
    }

    // --- STATION 01: THE GOLDEN QUANTUM DILUTION CHANDELIER (15 mK) ---
    {
      const g = makeStationRoot(0);
      const chand = new THREE.Group();
      chand.scale.setScalar(0.96);
      chand.position.y = 0.25;
      g.add(chand);

      // Top dark cryostat mounting flange
      const topFlange = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 0.14, 48), obsidianMat);
      topFlange.position.y = 2.05;
      chand.add(topFlange);

      // 5 tiered brushed-gold cryogenic plates (50K -> 4K -> 1K -> 100mK -> 15mK Mixing Chamber)
      const plateSpecs = [
        { y: 1.55, r: 1.48, h: 0.08 },
        { y: 0.85, r: 1.28, h: 0.075 },
        { y: 0.18, r: 1.06, h: 0.07 },
        { y: -0.46, r: 0.86, h: 0.065 },
        { y: -1.08, r: 0.68, h: 0.08 }
      ];
      plateSpecs.forEach((p, pi) => {
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(p.r, p.r, p.h, 48), goldMat);
        plate.position.y = p.y;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(p.r, 0.025, 12, 48), copperMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = p.y;
        chand.add(plate, rim);

        // Support pillars & copper thermal coax tubes between stages
        if (pi < plateSpecs.length - 1) {
          const next = plateSpecs[pi + 1];
          const midY = (p.y + next.y) / 2;
          const len = p.y - next.y;
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + pi * 0.25;
            const rr = next.r * 0.82;
            const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, len, 12), k % 2 === 0 ? goldMat : copperMat);
            rod.position.set(Math.cos(a) * rr, midY, Math.sin(a) * rr);
            chand.add(rod);
          }
          // Delicate helical coax lines
          for (let c = 0; c < 4; c++) {
            const a = (c / 4) * Math.PI * 2 + 0.4;
            const r1 = p.r * 0.65, r2 = next.r * 0.55;
            const curve = new THREE.CatmullRomCurve3([
              new THREE.Vector3(Math.cos(a) * r1, p.y, Math.sin(a) * r1),
              new THREE.Vector3(Math.cos(a + 0.35) * ((r1 + r2) * 0.55), midY, Math.sin(a + 0.35) * ((r1 + r2) * 0.55)),
              new THREE.Vector3(Math.cos(a + 0.15) * r2, next.y, Math.sin(a + 0.15) * r2)
            ]);
            chand.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.015, 6, false), copperMat));
          }
        }
      });

      // Central Cryo Core Column & Glowing Sapphire QPU Processor at the 15 mK Tip!
      const coreCol = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 3.1, 24), copperMat);
      coreCol.position.y = 0.52;
      const qpuShield = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.62, 32), obsidianMat);
      qpuShield.position.y = -1.48;
      const qpuRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.028, 16, 48), cyanGlowMat);
      qpuRing.rotation.x = Math.PI / 2;
      qpuRing.position.y = -1.58;
      const qpuGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: '#60a5fa', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      qpuGlow.scale.set(2.2, 2.2, 1);
      qpuGlow.position.y = -1.62;
      chand.add(coreCol, qpuShield, qpuRing, qpuGlow);

      stationUpdaters[0] = (t) => {
        chand.rotation.y = t * 0.24;
        qpuRing.scale.setScalar(1 + Math.sin(t * 2.6) * 0.07);
      };
    }

    // --- STATION 02: THE ATOMIC REALM ---
    {
      const g = makeStationRoot(1);
      const nuc = new THREE.Group();
      for (let i = 0; i < 14; i++) {
        const phi = Math.acos(1 - 2 * (i + 0.5) / 14);
        const th = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 0.26;
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), i % 2 === 0 ? goldMat : cyanGlowMat);
        p.position.set(r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
        nuc.add(p);
      }
      g.add(nuc);

      const orbits = [];
      const tilts = [[0.55, 0.2, 0], [-0.62, 0.4, 0.9], [0.25, -0.7, -0.8]];
      tilts.forEach((rot, oi) => {
        const piv = new THREE.Group();
        piv.rotation.set(...rot);
        const track = new THREE.Mesh(new THREE.TorusGeometry(1.75 + oi * 0.28, 0.024, 16, 96), oi === 0 ? goldMat : titaniumMat);
        const elec = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 24), cyanGlowMat);
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#7dd3fc', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
        halo.scale.set(0.95, 0.95, 1);
        elec.add(halo);
        piv.add(track, elec);
        g.add(piv);
        orbits.push({ piv, elec, r: 1.75 + oi * 0.28, spd: 1.35 + oi * 0.35, phase: oi * 2.1 });
      });

      stationUpdaters[1] = (t) => {
        nuc.rotation.y = t * 0.5;
        nuc.rotation.x = t * 0.32;
        orbits.forEach((o) => {
          const a = t * o.spd + o.phase;
          o.elec.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0);
        });
      };
    }

    // --- STATION 03: CLASSICAL BIT SWITCH vs. QUANTUM BLOCH SPHERE ---
    {
      const g = makeStationRoot(2);

      // Left: Machined Dark-Titanium Classical Bit Mechanical Switch (0 or 1)
      const bitBox = new THREE.Group();
      bitBox.position.set(-1.55, -0.1, 0);
      const swBase = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.55, 0.48), obsidianMat);
      const swTrim = new THREE.Mesh(new THREE.BoxGeometry(1.12, 1.62, 0.40), titaniumMat);
      const swLever = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.58, 0.42), goldMat);
      swLever.position.set(0, 0, 0.26);
      const swLed = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), crimsonGlowMat);
      swLed.position.set(0, 0.56, 0.26);
      bitBox.add(swTrim, swBase, swLever, swLed);
      g.add(bitBox);

      // Right: Frosted Crystal Quantum Bloch Sphere + Golden State Vector |ψ⟩
      const bloch = new THREE.Group();
      bloch.position.set(1.15, 0, 0);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(1.42, 48, 48), sapphireGlassMat);
      const eq = new THREE.Mesh(new THREE.TorusGeometry(1.44, 0.022, 16, 96), goldMat);
      eq.rotation.x = Math.PI / 2;
      const mer = new THREE.Mesh(new THREE.TorusGeometry(1.44, 0.015, 16, 96), titaniumMat);
      const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 3.2, 12), titaniumMat);
      const pole0 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), goldGlowMat); pole0.position.y = 1.48;
      const pole1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), cyanGlowMat); pole1.position.y = -1.48;

      const vecPivot = new THREE.Group();
      const vecShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.32, 16), goldGlowMat);
      vecShaft.position.y = 0.66;
      const vecTip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 20), goldGlowMat);
      vecTip.position.y = 1.36;
      vecPivot.add(vecShaft, vecTip);
      bloch.add(globe, eq, mer, axis, pole0, pole1, vecPivot);
      g.add(bloch);

      let bitState = 0;
      let targetTilt = 0.85;
      let curTilt = 0.85;

      demoTriggers[2] = () => {
        bitState = bitState === 0 ? 1 : 0;
        targetTilt = 0.35 + Math.random() * 2.2;
        swLed.material = bitState === 1 ? emeraldGlowMat : crimsonGlowMat;
        return `Classical Bit: ${bitState} (Fixed)  ·  Qubit |ψ⟩ tilted to ${(targetTilt * 57.3).toFixed(0)}° Superposition`;
      };

      stationUpdaters[2] = (t) => {
        const targetRotX = bitState === 1 ? -0.35 : 0.35;
        swLever.rotation.x += (targetRotX - swLever.rotation.x) * 0.14;
        curTilt += (targetTilt - curTilt) * 0.08;
        vecPivot.rotation.z = curTilt;
        vecPivot.rotation.y = t * 1.15;
        bloch.rotation.y = t * 0.22;
      };
    }

    // --- STATION 04: SUPERPOSITION — LIVE SPINNING 3D GOLD QUANTUM COIN! ---
    {
      const g = makeStationRoot(3);
      const face0Tex = createCoinFaceTexture('0', '#f7d58b', '#9e6b20', '#fff4d6');
      const face1Tex = createCoinFaceTexture('1', '#60a5fa', '#1e3a8a', '#e0f2fe');
      const coinEdgeMat = goldMat;
      const coinFace0 = new THREE.MeshPhysicalMaterial({ map: face0Tex, metalness: 0.78, roughness: 0.22, clearcoat: 0.5, envMapIntensity: 1.8 });
      const coinFace1 = new THREE.MeshPhysicalMaterial({ map: face1Tex, metalness: 0.72, roughness: 0.22, clearcoat: 0.6, envMapIntensity: 1.8 });

      const coin = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.20, 64), [coinEdgeMat, coinFace0, coinFace1]);
      coin.rotation.x = Math.PI / 2;
      const coinGroup = new THREE.Group();
      coinGroup.add(coin);

      const probRing = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.022, 16, 96), cyanGlowMat);
      const shockRing = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.04, 16, 80), new THREE.MeshBasicMaterial({
        color: '#fde68a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      g.add(coinGroup, probRing, shockRing);

      let collapsed = false;
      let outcome = 0;
      let count0 = 0, count1 = 0;
      let shockT = 0;

      demoTriggers[3] = () => {
        if (!collapsed) {
          collapsed = true;
          outcome = Math.random() < 0.5 ? 0 : 1;
          if (outcome === 0) count0++; else count1++;
          shockT = 1.0;
          return {
            status: `Collapsed to |${outcome}⟩ !  (Measurements — |0⟩: ${count0} · |1⟩: ${count1})`,
            nextLabel: 'Reset to Spinning Superposition',
            telemetry: `STATE · COLLAPSED TO |${outcome}⟩`
          };
        } else {
          collapsed = false;
          return {
            status: `Superposition Restored — Both |0⟩ & |1⟩ in Motion`,
            nextLabel: 'Measure Qubit (Collapse Coin)',
            telemetry: 'STATE · SPINNING SUPERPOSITION'
          };
        }
      };

      stationUpdaters[3] = (t) => {
        if (!collapsed) {
          coinGroup.rotation.y += 0.16;
          coinGroup.rotation.x = Math.sin(t * 2.1) * 0.28;
          probRing.scale.setScalar(1 + Math.sin(t * 3.0) * 0.04);
          probRing.rotation.z = t * 0.65;
        } else {
          const targetY = outcome === 0 ? 0 : Math.PI;
          const diff = ((targetY - coinGroup.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
          coinGroup.rotation.y += diff * 0.14;
          coinGroup.rotation.x += (0 - coinGroup.rotation.x) * 0.14;
        }
        if (shockT > 0.01) {
          shockT *= 0.91;
          shockRing.scale.setScalar(1 + (1 - shockT) * 1.45);
          shockRing.material.opacity = shockT * 0.85;
        } else {
          shockRing.material.opacity = 0;
        }
      };
    }

    // --- STATION 05: QUANTUM ENTANGLEMENT — TWIN CORRELATED ORBS + ENERGY TETHER ---
    {
      const g = makeStationRoot(4);
      function makeParticle(xPos) {
        const pg = new THREE.Group();
        pg.position.x = xPos;
        const shell = new THREE.Mesh(new THREE.SphereGeometry(0.82, 40, 40), sapphireGlassMat);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.026, 16, 64), goldMat);
        const arrow = new THREE.Group();
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.82, 16), goldGlowMat);
        const head = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.30, 18), goldGlowMat);
        head.position.y = 0.52;
        arrow.add(shaft, head);
        pg.add(shell, ring, arrow);
        return { pg, ring, arrow, shaft, head };
      }
      const pA = makeParticle(-1.75);
      const pB = makeParticle(1.75);
      g.add(pA.pg, pB.pg);

      // Dynamic undulating entanglement plasma bridge
      const tetherPts = 36;
      const tetherPositions = new Float32Array(tetherPts * 3);
      const tetherGeo = new THREE.BufferGeometry();
      tetherGeo.setAttribute('position', new THREE.BufferAttribute(tetherPositions, 3));
      const tetherLine = new THREE.Line(tetherGeo, new THREE.LineBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.9 }));
      const tetherSprites = [];
      for (let i = 0; i < 18; i++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: i % 2 === 0 ? '#fde68a' : '#7dd3fc', transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
        sp.scale.set(0.48, 0.48, 1);
        g.add(sp);
        tetherSprites.push(sp);
      }
      g.add(tetherLine);

      let entState = 0; // 0 = oscillating, 1 = A up / B down, -1 = A down / B up
      let pulseWave = 0;

      demoTriggers[4] = () => {
        entState = entState === 1 ? -1 : 1;
        pulseWave = 1.0;
        const aMat = entState === 1 ? goldGlowMat : cyanGlowMat;
        const bMat = entState === 1 ? cyanGlowMat : goldGlowMat;
        pA.shaft.material = pA.head.material = aMat;
        pB.shaft.material = pB.head.material = bMat;
        return entState === 1
          ? 'Measured A: Spin ↑  ⟶  Particle B Instantly Correlated: Spin ↓'
          : 'Measured A: Spin ↓  ⟶  Particle B Instantly Correlated: Spin ↑';
      };

      stationUpdaters[4] = (t) => {
        pA.ring.rotation.x = t * 0.9; pA.ring.rotation.y = t * 0.5;
        pB.ring.rotation.x = -t * 0.9; pB.ring.rotation.y = -t * 0.5;
        if (entState === 0) {
          pA.arrow.rotation.z = t * 2.2;
          pB.arrow.rotation.z = t * 2.2 + Math.PI;
        } else {
          const tA = entState === 1 ? 0 : Math.PI;
          const tB = entState === 1 ? Math.PI : 0;
          pA.arrow.rotation.z += (tA - pA.arrow.rotation.z) * 0.16;
          pB.arrow.rotation.z += (tB - pB.arrow.rotation.z) * 0.16;
        }
        pulseWave *= 0.92;
        const arr = tetherGeo.attributes.position.array;
        for (let i = 0; i < tetherPts; i++) {
          const u = i / (tetherPts - 1);
          const x = -1.75 + u * 3.5;
          const env = Math.sin(u * Math.PI);
          const y = Math.sin(u * 10 - t * 5.0) * (0.28 + pulseWave * 0.35) * env;
          const z = Math.cos(u * 10 - t * 5.0) * 0.22 * env;
          arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = z;
        }
        tetherGeo.attributes.position.needsUpdate = true;
        tetherSprites.forEach((sp, i) => {
          const u = ((i / tetherSprites.length) + t * 0.35) % 1;
          const x = -1.75 + u * 3.5;
          const env = Math.sin(u * Math.PI);
          sp.position.set(x, Math.sin(u * 10 - t * 5.0) * 0.28 * env, Math.cos(u * 10 - t * 5.0) * 0.22 * env);
        });
      };
    }

    // --- STATION 06: QUANTUM INTERFERENCE — REAL 3D SMOOTH LIQUID METALLIC WAVE TANK ---
    {
      const g = makeStationRoot(5);
      const waveGeo = new THREE.PlaneGeometry(5.2, 4.2, 54, 44);
      waveGeo.rotateX(-Math.PI / 2);
      const waveMat = new THREE.MeshPhysicalMaterial({
        color: '#1e40af', emissive: '#0c2754', emissiveIntensity: 0.45,
        metalness: 0.78, roughness: 0.16, clearcoat: 1.0, clearcoatRoughness: 0.08, envMapIntensity: 2.3, side: THREE.DoubleSide
      });
      const waveMesh = new THREE.Mesh(waveGeo, waveMat);
      waveMesh.position.y = -0.35;

      // Sculpted brushed-gold wave tank bezel & twin wave emitter pillars
      const tankFrame = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.14, 4.4), obsidianMat);
      tankFrame.position.y = -0.82;
      const emitA = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 24), goldGlowMat);
      emitA.position.set(-1.35, 0.15, 0);
      const emitB = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 24), cyanGlowMat);
      emitB.position.set(1.35, 0.15, 0);

      const tankGroup = new THREE.Group();
      tankGroup.rotation.set(0.46, -0.32, 0);
      tankGroup.add(waveMesh, tankFrame, emitA, emitB);
      g.add(tankGroup);

      let destructive = false;
      let phaseShift = 0;

      demoTriggers[5] = () => {
        destructive = !destructive;
        return {
          status: destructive
            ? 'Destructive Interference (Phase π) — Opposite Waves Cancel Wrong Answers!'
            : 'Constructive Interference (Phase 0) — Aligned Waves Amplify Right Answer!',
          nextLabel: destructive ? 'Switch: Constructive Amplification' : 'Switch: Destructive Cancellation',
          telemetry: destructive ? 'WAVE PHASE · DESTRUCTIVE (π)' : 'WAVE PHASE · CONSTRUCTIVE (0)'
        };
      };

      const basePos = waveGeo.attributes.position.array.slice();
      stationUpdaters[5] = (t) => {
        const targetPhase = destructive ? Math.PI : 0;
        phaseShift += (targetPhase - phaseShift) * 0.08;
        const pos = waveGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = basePos[i * 3];
          const z = basePos[i * 3 + 2];
          const d1 = Math.hypot(x + 1.35, z);
          const d2 = Math.hypot(x - 1.35, z);
          const w1 = Math.sin(d1 * 4.4 - t * 4.2) * Math.exp(-d1 * 0.22);
          const w2 = Math.sin(d2 * 4.4 - t * 4.2 + phaseShift) * Math.exp(-d2 * 0.22);
          pos.setY(i, (w1 + w2) * 0.44);
        }
        pos.needsUpdate = true;
        waveGeo.computeVertexNormals();
        tankGroup.rotation.y = -0.32 + Math.sin(t * 0.35) * 0.15;
      };
    }

    // --- STATION 07: INSIDE A QUANTUM CIRCUIT (3D RAILS + GATES + LIVE PHOTON PULSE) ---
    {
      const g = makeStationRoot(6);
      const circ = new THREE.Group();
      circ.rotation.set(0.14, -0.32, 0);
      g.add(circ);

      const railYs = [0.95, 0, -0.95];
      railYs.forEach((ry) => {
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 5.2, 16), goldMat);
        rail.rotation.z = Math.PI / 2;
        rail.position.y = ry;
        circ.add(rail);
      });

      // Jewel-like 3D Quantum Gates: H (Hadamard), CNOT (vertical coupler), M (Measurement)
      const hMat = new THREE.MeshPhysicalMaterial({ map: createGateTexture('H', '#60a5fa'), metalness: 0.25, roughness: 0.14, clearcoat: 0.9 });
      const xMat = new THREE.MeshPhysicalMaterial({ map: createGateTexture('X', '#e8b86d'), metalness: 0.25, roughness: 0.14, clearcoat: 0.9 });
      const mMat = new THREE.MeshPhysicalMaterial({ map: createGateTexture('M', '#34d399'), metalness: 0.25, roughness: 0.14, clearcoat: 0.9 });

      const gateH = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.68, 0.68), hMat);
      gateH.position.set(-1.35, 0.95, 0);
      const gateX = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.68, 0.68), xMat);
      gateX.position.set(-1.35, -0.95, 0);

      // CNOT vertical golden coupler connecting Qubit 0 & Qubit 1
      const cnotBar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 16), cyanGlowMat);
      cnotBar.position.set(0.05, 0.475, 0);
      const cnotDot = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 24), cyanGlowMat);
      cnotDot.position.set(0.05, 0.95, 0);
      const cnotTarget = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.042, 16, 36), cyanGlowMat);
      cnotTarget.position.set(0.05, 0, 0);

      // 3 Measurement Detectors on right side + Classical Histogram Bars
      const bars = [];
      railYs.forEach((ry, idx) => {
        const gm = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.64, 0.64), mMat);
        gm.position.set(1.45, ry, 0);
        circ.add(gm);

        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.6, 0.24), idx === 1 ? cyanGlowMat : goldGlowMat);
        bar.position.set(2.35, ry, 0);
        circ.add(bar);
        bars.push(bar);
      });
      circ.add(gateH, gateX, cnotBar, cnotDot, cnotTarget);

      // 3 Flying Qubit Photons gliding along the 3D circuit rails
      const photons = railYs.map((ry) => {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
        s.scale.set(0.72, 0.72, 1);
        s.position.set(-2.5, ry, 0.15);
        circ.add(s);
        return s;
      });

      let pulseU = 0;
      let pulseSpeed = 0.28;
      let shots = 0;

      demoTriggers[6] = () => {
        pulseU = 0;
        pulseSpeed = 0.85;
        shots += 1024;
        return `Circuit Fired (${shots.toLocaleString()} Shots) — H → CNOT → Measurement Complete!`;
      };

      stationUpdaters[6] = (t) => {
        pulseU = (pulseU + 0.014 * pulseSpeed) % 1;
        if (pulseU > 0.94) pulseSpeed = 0.28;
        photons.forEach((p, i) => {
          p.position.x = -2.5 + pulseU * 4.4;
          p.scale.setScalar(0.58 + Math.sin(t * 8 + i) * 0.12);
        });
        bars.forEach((b, i) => {
          const targetH = pulseU > 0.78 ? (i === 0 ? 0.92 : (i === 1 ? 0.88 : 0.25)) : 0.35 + Math.sin(t * 2 + i) * 0.12;
          b.scale.y += (targetH - b.scale.y) * 0.12;
        });
      };
    }

    // --- STATION 08: REAL-WORLD BREAKTHROUGHS — PHOTOREALISTIC 3D DRUG MOLECULE ---
    {
      const g = makeStationRoot(7);
      const mol = new THREE.Group();
      const atomsData = [
        { p: [0, 0, 0], c: obsidianMat, r: 0.34 },
        { p: [1.05, 0.55, 0.2], c: obsidianMat, r: 0.32 },
        { p: [1.05, -0.65, -0.2], c: cyanGlowMat, r: 0.30 },
        { p: [-1.05, 0.60, -0.25], c: obsidianMat, r: 0.32 },
        { p: [-1.05, -0.62, 0.25], c: crimsonGlowMat, r: 0.30 },
        { p: [0, 1.25, -0.15], c: emeraldGlowMat, r: 0.28 },
        { p: [0, -1.25, 0.18], c: goldMat, r: 0.30 },
        { p: [1.95, 0.0, 0.15], c: titaniumMat, r: 0.24 },
        { p: [-1.95, 0.05, -0.1], c: titaniumMat, r: 0.24 },
        { p: [0.1, 0.1, 1.22], c: goldGlowMat, r: 0.26 },
        { p: [-0.15, -0.1, -1.22], c: cyanGlowMat, r: 0.26 }
      ];
      const bonds = [[0,1],[0,2],[0,3],[0,4],[0,9],[0,10],[1,5],[3,5],[2,6],[4,6],[1,7],[2,7],[3,8],[4,8]];
      atomsData.forEach((a) => {
        const sp = new THREE.Mesh(new THREE.SphereGeometry(a.r, 32, 32), a.c);
        sp.position.set(...a.p);
        mol.add(sp);
      });
      bonds.forEach(([ia, ib]) => {
        const va = new THREE.Vector3(...atomsData[ia].p);
        const vb = new THREE.Vector3(...atomsData[ib].p);
        const dist = va.distanceTo(vb);
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, dist, 14), titaniumMat);
        cyl.position.copy(va).add(vb).multiplyScalar(0.5);
        cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
        mol.add(cyl);
      });
      const outerHalo = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.018, 16, 96), emeraldGlowMat);
      outerHalo.rotation.x = Math.PI / 2.4;
      mol.add(outerHalo);
      g.add(mol);

      stationUpdaters[7] = (t) => {
        mol.rotation.y = t * 0.35;
        mol.rotation.x = Math.sin(t * 0.5) * 0.22;
      };
    }

    // --- STATION 09: CRYPTOGRAPHY — MACHINED RSA VAULT vs. SAPPHIRE POST-QUANTUM SHIELD ---
    {
      const g = makeStationRoot(8);
      const vault = new THREE.Group();
      const rsaCore = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.42, 32), goldMat);
      rsaCore.rotation.x = Math.PI / 2;
      const rsaRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.14, 18, 48, Math.PI * 1.72), obsidianMat);
      const rsaRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.11, 18, 56, Math.PI * 1.65), copperMat);
      const rsaRing3 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.08, 16, 64, Math.PI * 1.8), titaniumMat);

      // Smooth translucent sapphire crystalline Post-Quantum Shield Shell (no ugly wireframe!)
      const pqcShell = new THREE.Mesh(new THREE.IcosahedronGeometry(2.25, 1), new THREE.MeshPhysicalMaterial({
        color: '#38bdf8', emissive: '#1d4ed8', emissiveIntensity: 0.42, metalness: 0.15, roughness: 0.08,
        clearcoat: 1.0, transparent: true, opacity: 0.26, flatShading: true, side: THREE.DoubleSide
      }));
      const pqcHalo = new THREE.Mesh(new THREE.TorusGeometry(2.32, 0.028, 16, 96), cyanGlowMat);
      vault.add(rsaCore, rsaRing1, rsaRing2, rsaRing3, pqcShell, pqcHalo);
      g.add(vault);

      let attackT = 0;
      demoTriggers[8] = () => {
        attackT = 1.0;
        return 'Shor Pulse Unlocked Legacy RSA Ring — Deflected Safely by Post-Quantum Shield!';
      };

      stationUpdaters[8] = (t) => {
        const boost = attackT * 4.5;
        rsaRing1.rotation.z = t * 0.5 + boost;
        rsaRing2.rotation.z = -t * 0.7 - boost * 1.3;
        rsaRing3.rotation.z = t * 0.4 + boost * 1.6;
        pqcShell.rotation.y = t * 0.22;
        pqcShell.material.opacity = 0.24 + attackT * 0.36;
        pqcShell.scale.setScalar(1 + attackT * 0.06);
        attackT *= 0.94;
      };
    }

    // --- STATION 10: THE GLOBAL QUANTUM RACE — 3 MUSEUM 3D PROCESSOR CHIPS ---
    {
      const g = makeStationRoot(9);
      const trio = new THREE.Group();
      g.add(trio);

      function makePedestalChip(x, y, z, brand, sub, accentHex, buildTopFn) {
        const cg = new THREE.Group();
        cg.position.set(x, y, z);
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.22, 1.72), obsidianMat);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.06, 1.78), goldMat);
        trim.position.y = 0.11;
        const lbl = new THREE.Mesh(new THREE.PlaneGeometry(1.65, 0.42), new THREE.MeshBasicMaterial({ map: createChipLabelTexture(brand, sub, accentHex) }));
        lbl.position.set(0, -0.02, 0.89);
        cg.add(base, trim, lbl);
        buildTopFn(cg);
        return cg;
      }

      // 1. Google Willow (2024) — 5x5 golden-sapphire error-corrected grid die
      const chipGoogle = makePedestalChip(-1.85, 0.35, 0.3, 'GOOGLE WILLOW', '2024 · QEC MILESTONE', '#60a5fa', (cg) => {
        const die = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.10, 1.15), obsidianMat);
        die.position.y = 0.20;
        cg.add(die);
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            const q = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.11), (r + c) % 2 === 0 ? cyanGlowMat : goldMat);
            q.position.set(c * 0.2, 0.28, r * 0.2);
            cg.add(q);
          }
        }
      });

      // 2. IBM Quantum — Concentric gold-silver cryogenic wafer
      const chipIBM = makePedestalChip(0.05, -0.55, 0.9, 'IBM QUANTUM', 'UTILITY PROCESSORS', '#e8b86d', (cg) => {
        const wafer = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.64, 0.12, 40), titaniumMat);
        wafer.position.y = 0.20;
        const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.032, 12, 36), goldMat);
        ringA.rotation.x = Math.PI / 2; ringA.position.y = 0.28;
        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 24), goldGlowMat);
        core.position.y = 0.26;
        cg.add(wafer, ringA, core);
      });

      // 3. Microsoft Majorana 1 (2025) — Topological braided torus-ribbon architecture
      const chipMS = makePedestalChip(1.92, 0.42, -0.25, 'MAJORANA 1', '2025 · TOPOLOGICAL', '#34d399', (cg) => {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.10, 1.18), obsidianMat);
        pad.position.y = 0.20;
        const braid = new THREE.Mesh(new THREE.TorusKnotGeometry(0.34, 0.065, 64, 12, 2, 3), emeraldGlowMat);
        braid.position.y = 0.62;
        cg.add(pad, braid);
      });

      const chips = [chipGoogle, chipIBM, chipMS];
      chips.forEach((ch) => trio.add(ch));
      let focusIdx = -1;
      const chipNames = ['Google Willow (2024)', 'IBM Quantum Processors', 'Microsoft Majorana 1 (2025)'];

      demoTriggers[9] = () => {
        focusIdx = (focusIdx + 1) % 3;
        return `Spotlighting: ${chipNames[focusIdx]}`;
      };

      stationUpdaters[9] = (t) => {
        chips.forEach((ch, idx) => {
          const isHot = focusIdx === idx;
          const targetS = isHot ? 1.24 : (focusIdx === -1 ? 1.0 : 0.86);
          ch.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), 0.1);
          ch.rotation.y = Math.sin(t * 0.6 + idx) * 0.24;
        });
      };
    }

    // --- STATION 11: ENGINEERING CHALLENGES — 15 mK CRYO CHAMBER + THERMAL NOISE ---
    {
      const g = makeStationRoot(10);
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 3.1, 48, 1, true), sapphireGlassMat);
      const capTop = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.72, 0.16, 48), titaniumMat); capTop.position.y = 1.56;
      const capBot = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.72, 0.16, 48), titaniumMat); capBot.position.y = -1.56;
      const fragileCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 2), goldGlowMat);
      const stabRingA = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.032, 16, 64), cyanGlowMat);
      const stabRingB = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.024, 16, 64), titaniumMat);
      stabRingB.rotation.x = Math.PI / 2;

      const noiseSparks = [];
      for (let i = 0; i < 24; i++) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), crimsonGlowMat);
        g.add(s);
        noiseSparks.push({ mesh: s, a: (i / 24) * Math.PI * 2, y: (Math.random() - 0.5) * 2.2, spd: 1.5 + Math.random() * 2.0 });
      }
      g.add(bell, capTop, capBot, fragileCore, stabRingA, stabRingB);

      let cryoLocked = false;
      demoTriggers[10] = () => {
        cryoLocked = !cryoLocked;
        return {
          status: cryoLocked
            ? '15 mK Cryo Lock Engaged — Thermal Noise Suppressed, Qubit Coherent!'
            : 'Room-Temp Thermal Noise — Decoherence Destroying Quantum State!',
          nextLabel: cryoLocked ? 'Simulate Thermal Noise (Decoherence)' : 'Engage 15 mK Cryo Stabilization',
          telemetry: cryoLocked ? 'CRYO LOCK · 15 mK COHERENT' : 'NOISE HAZARD · THERMAL DRIFT'
        };
      };

      stationUpdaters[10] = (t) => {
        if (!cryoLocked) {
          fragileCore.position.set(Math.sin(t * 28) * 0.18, Math.cos(t * 33) * 0.18, Math.sin(t * 22) * 0.14);
          fragileCore.material = crimsonGlowMat;
          stabRingA.rotation.x = t * 2.4;
        } else {
          fragileCore.position.lerp(new THREE.Vector3(0, 0, 0), 0.16);
          fragileCore.material = goldGlowMat;
          stabRingA.rotation.x += (0 - stabRingA.rotation.x) * 0.1;
          stabRingA.rotation.z = t * 0.45;
        }
        stabRingB.rotation.z = -t * 0.35;
        noiseSparks.forEach((n) => {
          const r = cryoLocked ? 1.88 : 0.72 + Math.sin(t * 6 + n.a) * 0.35;
          n.mesh.position.set(Math.cos(t * n.spd + n.a) * r, n.y * (cryoLocked ? 1.15 : 0.65), Math.sin(t * n.spd + n.a) * r);
          n.mesh.scale.setScalar(cryoLocked ? 0.35 : 1.0);
        });
      };
    }

    // --- STATION 12: THE HYBRID FUTURE (QUANTUM CORE + CLASSICAL AI BLADES) ---
    {
      const g = makeStationRoot(11);
      const hyb = new THREE.Group();
      const qCore = new THREE.Mesh(new THREE.SphereGeometry(0.75, 40, 40), goldGlowMat);
      const qRing = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.04, 16, 72), goldMat);
      qRing.rotation.x = Math.PI / 2.5;
      hyb.add(qCore, qRing);

      // 8 Sleek Classical AI GPU Compute Blades orbiting in golden harmony
      const bladeRing = new THREE.Group();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.32, 0.68), obsidianMat);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.70), cyanGlowMat);
        strip.position.y = 0.42;
        const bGroup = new THREE.Group();
        bGroup.add(blade, strip);
        bGroup.position.set(Math.cos(a) * 2.05, 0, Math.sin(a) * 2.05);
        bGroup.rotation.y = -a;
        bladeRing.add(bGroup);
      }
      hyb.add(bladeRing);
      hyb.rotation.x = 0.25;
      g.add(hyb);

      stationUpdaters[11] = (t) => {
        bladeRing.rotation.y = t * 0.28;
        qRing.rotation.z = -t * 0.75;
      };
    }

    // --- STATION 13: MYTHS VS REALITY — CENTERED ARCHITECTURAL BALANCE BEAM ---
    {
      const g = makeStationRoot(12, true);
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 3.6, 24), obsidianMat);
      const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 1), goldMat); cap.position.y = 1.9;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 0.16), goldMat); beam.position.y = 1.4;
      const ringL = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 14, 48), crimsonGlowMat); ringL.position.set(-1.55, 0.9, 0);
      const ringR = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 14, 48), emeraldGlowMat); ringR.position.set(1.55, 0.9, 0);
      g.add(pillar, cap, beam, ringL, ringR);
      stationUpdaters[12] = (t) => {
        beam.rotation.z = Math.sin(t * 1.1) * 0.04;
        cap.rotation.y = t * 0.7;
      };
    }

    // --- STATION 14: GRAND QUANTUM PORTAL FINALE (CENTERED) ---
    {
      const g = makeStationRoot(13, true);
      const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.075, 24, 128), goldMat);
      const ringMid = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.045, 20, 110), titaniumMat);
      const ringInner = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.032, 18, 96), cyanGlowMat);
      const horizonGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: '#f5d08a', transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      horizonGlow.scale.set(6.4, 6.4, 1);
      g.add(ringOuter, ringMid, ringInner, horizonGlow);

      stationUpdaters[13] = (t) => {
        ringOuter.rotation.z = t * 0.14;
        ringMid.rotation.z = -t * 0.22;
        ringMid.rotation.x = Math.sin(t * 0.4) * 0.14;
        ringInner.rotation.z = t * 0.34;
        horizonGlow.scale.setScalar(6.2 + Math.sin(t * 1.5) * 0.45);
      };
    }

    // =========================================================
    // 4. CONTINUOUS FLIGHT STATE, DRAG 360° & 60FPS LOOP
    // =========================================================
    let currentStation = 0;
    let flightT = 0.0;        // continuous parameter 0..1 across the 14-station curve
    let targetFlightT = 0.0;
    let prevCamX = camWaypoints[0].x;
    let bankRoll = 0;
    let autoSpinY = 0;
    let isDragging = false, lastX = 0, lastY = 0;
    let dragTargetX = 0, dragTargetY = 0, dragX = 0, dragY = 0;
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    const startMs = Date.now();

    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.target.closest('button, a, .teleprompter-dock, .letterbox-top, .letterbox-bottom')) return;
      if (e.button !== 0) return;
      isDragging = true;
      lastX = e.clientX; lastY = e.clientY;
      document.body.classList.add('dragging-3d');
    });
    window.addEventListener('pointermove', (e) => {
      mouse.x = (e.clientX / window.innerWidth) - 0.5;
      mouse.y = (e.clientY / window.innerHeight) - 0.5;
      if (isDragging) {
        dragTargetY += (e.clientX - lastX) * 0.0085;
        dragTargetX = Math.max(-0.85, Math.min(0.85, dragTargetX + (e.clientY - lastY) * 0.0065));
        lastX = e.clientX; lastY = e.clientY;
      }
    }, { passive: true });
    const stopDrag = () => { isDragging = false; document.body.classList.remove('dragging-3d'); };
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const tmpCam = new THREE.Vector3();
    const tmpLook = new THREE.Vector3();
    const tmpProbe = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);
      const t = (Date.now() - startMs) * 0.001;
      const isMobile = window.innerWidth <= 900;

      mouse.sx += (mouse.x - mouse.sx) * 0.055;
      mouse.sy += (mouse.y - mouse.sy) * 0.055;
      dragX += (dragTargetX - dragX) * 0.085;
      dragY += (dragTargetY - dragY) * 0.085;

      // Smooth continuous 3D camera flight along spline!
      const deltaT = targetFlightT - flightT;
      flightT += deltaT * 0.055;
      const clampedT = Math.max(0, Math.min(1, flightT));

      camCurve.getPointAt(clampedT, tmpCam);
      lookCurve.getPointAt(clampedT, tmpLook);

      // Subtle lateral cinema banking during turns + live mouse parallax
      const vx = tmpCam.x - prevCamX;
      prevCamX = tmpCam.x;
      const targetBank = Math.max(-0.085, Math.min(0.085, -vx * 0.24));
      bankRoll += (targetBank - bankRoll) * 0.08;

      camera.position.set(
        tmpCam.x + mouse.sx * 1.15,
        tmpCam.y - mouse.sy * 0.72 + (isMobile ? -0.45 : 0),
        tmpCam.z + (isMobile ? 2.6 : 0)
      );
      camera.lookAt(tmpLook.x, tmpLook.y + (isMobile ? -0.55 : 0), tmpLook.z);
      camera.rotation.z += bankRoll;

      // Keep studio lighting traveling with camera so every station is dramatically lit
      rigKey.position.set(camera.position.x + 6, camera.position.y + 8, camera.position.z + 5);
      rigRim.position.set(camera.position.x - 8, camera.position.y + 2, camera.position.z - 4);
      rigGold.position.set(camera.position.x + 7, camera.position.y - 4, camera.position.z - 6);

      // Fly the Living Hero Quantum Core right along the spline & dock at each station!
      const leadT = Math.max(0, Math.min(1, clampedT + Math.sign(deltaT) * Math.min(0.025, Math.abs(deltaT) * 0.55)));
      probeCurve.getPointAt(leadT, tmpProbe);
      heroProbe.position.lerp(new THREE.Vector3(
        tmpProbe.x + Math.sin(t * 1.4) * 0.22,
        tmpProbe.y + Math.cos(t * 1.8) * 0.16,
        tmpProbe.z
      ), 0.14);
      probeRingA.rotation.x = t * 1.4;
      probeRingA.rotation.y = t * 0.9;
      probeRingB.rotation.z = -t * 1.8;

      // Update glowing comet trail behind the Hero Quantum Core
      for (let i = TRAIL_N - 1; i > 0; i--) {
        trailHistory[i].lerp(trailHistory[i - 1], 0.55);
        trailNodes[i].position.copy(trailHistory[i]);
      }
      trailHistory[0].copy(heroProbe.position);
      trailNodes[0].position.copy(heroProbe.position);

      // Update active + nearby 3D stations (smooth performance + responsive positioning)
      if (!isDragging) autoSpinY += 0.0024;
      const activeFloat = clampedT * (NUM_STATIONS - 1);

      for (let i = 0; i < NUM_STATIONS; i++) {
        const dist = Math.abs(i - activeFloat);
        const anchor = stationRoots[i];
        const spinner = stationSpinners[i];
        if (!anchor || !spinner) continue;

        // Keep nearby stations visible with smooth cosmic depth fade
        anchor.visible = dist < 2.25;
        if (!anchor.visible) continue;

        const isCentered = anchor.userData.centered;
        const baseX = stationCenters[i].x + (isCentered ? 0 : (isMobile ? 0 : 3.45));
        const baseY = stationCenters[i].y + (isMobile ? 1.55 : 0);
        anchor.position.set(baseX, baseY, stationCenters[i].z);

        const s = isMobile ? 0.64 : 1.0;
        spinner.scale.setScalar(s);

        if (i === currentStation) {
          spinner.rotation.y = dragY + (isCentered ? 0 : autoSpinY * 0.25) + mouse.sx * 0.28;
          spinner.rotation.x = dragX + mouse.sy * 0.18;
        }
        if (stationUpdaters[i]) stationUpdaters[i](t);
      }

      renderer.render(scene, camera);
    }
    animate();

    return {
      flyTo(stationIdx) {
        currentStation = Math.max(0, Math.min(NUM_STATIONS - 1, stationIdx));
        targetFlightT = currentStation / (NUM_STATIONS - 1);
        dragTargetX = 0;
        dragTargetY = 0;
      },
      triggerDemo(stationIdx) {
        const fn = demoTriggers[stationIdx];
        if (!fn) return null;
        const res = fn();
        if (onDemoFeedback && res) onDemoFeedback(res);
        return res;
      }
    };
  };
})();
