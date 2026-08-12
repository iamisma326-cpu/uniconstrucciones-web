import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function House3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 500;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.background = null; // Transparent background to blend with CSS gradient

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(8, 6, 12);

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 4. Controls Setup
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.05; // Don't go below ground level
    controls.minDistance = 5;
    controls.maxDistance = 25;

    controls.addEventListener('start', () => {
      isDragging.current = true;
    });
    controls.addEventListener('end', () => {
      isDragging.current = false;
    });

    // 5. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(10, 15, 8);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 30;
    const d = 10;
    directionalLight.shadow.camera.left = -d;
    directionalLight.shadow.camera.right = d;
    directionalLight.shadow.camera.top = d;
    directionalLight.shadow.camera.bottom = -d;
    scene.add(directionalLight);

    // Architectural Uplight / Accent Light inside windows (Warm Yellow glow)
    const houseInternalLight = new THREE.PointLight(0xffd166, 1.5, 8);
    houseInternalLight.position.set(1.0, 2.0, -1.0);
    scene.add(houseInternalLight);

    // 6. Building Model Creation (Basic Geometries styled elegantly)
    const houseGroup = new THREE.Group();

    // -- Materials --
    const foundationMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b, // Slate-800 for a crisp, high-contrast dark-slate plaza base
      roughness: 0.8,
    });
    const wallMainMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc, // Crisp off-white panels
      roughness: 0.4,
    });
    const wallAccentMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a, // Deep charcoal slate-900 for solid architectural cores
      roughness: 0.5,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xD4AF37, // Real metallic gold
      metalness: 0.9,
      roughness: 0.15,
    });
    const glassMatDefault = new THREE.MeshStandardMaterial({
      color: 0x38bdf8, // Sky-400
      emissive: 0x0ea5e9, // Sky-500
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.75,
      roughness: 0.1,
    });
    const glassWarmMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a, // Warm yellow glow
      emissive: 0xeab308, // Yellow-500
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.8,
      roughness: 0.1,
    });
    const glassDarkMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a, // Dark blue/slate glass
      roughness: 0.05,
      metalness: 0.9,
      transparent: true,
      opacity: 0.75,
    });
    const columnMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8, // Slate-400 concrete columns
      roughness: 0.5,
    });
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, // Cyan-500 reflecting pool
      roughness: 0.05,
      metalness: 0.6,
      transparent: true,
      opacity: 0.8,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x78350f, // Warm rich mahogany door panels
      roughness: 0.5,
    });
    const treeLeavesMat = new THREE.MeshStandardMaterial({
      color: 0x115e59, // Dark teal foliage
      roughness: 0.9,
    });
    const glassRailingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
      roughness: 0.02,
      metalness: 0.2,
    });
    const marbleMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9, // Polished white marble
      roughness: 0.1,
      metalness: 0.1,
    });
    const blackMetalMat = new THREE.MeshStandardMaterial({
      color: 0x020617, // Matte black metal
      roughness: 0.4,
    });

    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xef4444,
      emissiveIntensity: 1.0,
      roughness: 0.1,
    });

    // -- Geometries & Meshes --

    // A. Main Plaza Foundation
    const slabGeo = new THREE.BoxGeometry(9.5, 0.3, 8.5);
    const slab = new THREE.Mesh(slabGeo, foundationMat);
    slab.position.y = 0.15;
    slab.receiveShadow = true;
    houseGroup.add(slab);

    // B. Reflecting Pool with Marble Borders
    const poolBorderGeo = new THREE.BoxGeometry(3.2, 0.06, 2.2);
    const poolBorder = new THREE.Mesh(poolBorderGeo, marbleMat);
    poolBorder.position.set(-2.8, 0.3, -2.5);
    poolBorder.receiveShadow = true;
    houseGroup.add(poolBorder);

    const poolWaterGeo = new THREE.BoxGeometry(2.9, 0.08, 1.9);
    const poolWater = new THREE.Mesh(poolWaterGeo, waterMat);
    poolWater.position.set(-2.8, 0.31, -2.5);
    houseGroup.add(poolWater);

    // Modern Gold Geometric Sculpture inside reflecting pool
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(-2.8, 0.35, -2.5);
    
    const ringGeo1 = new THREE.TorusGeometry(0.4, 0.03, 8, 32);
    const ring1 = new THREE.Mesh(ringGeo1, goldMat);
    ring1.rotation.x = Math.PI / 4;
    ring1.rotation.y = Math.PI / 4;
    sculptureGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo1, goldMat);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = -Math.PI / 4;
    sculptureGroup.add(ring2);

    const coreSphereGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const coreSphere = new THREE.Mesh(coreSphereGeo, goldMat);
    sculptureGroup.add(coreSphere);
    
    houseGroup.add(sculptureGroup);

    // Symmetrical Minimalist Planters along the front plaza
    const planterMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.6 });
    const planterGeo = new THREE.BoxGeometry(1.6, 0.4, 0.5);
    const planterBushGeo = new THREE.BoxGeometry(1.5, 0.3, 0.4);
    
    const planter1 = new THREE.Mesh(planterGeo, planterMat);
    planter1.position.set(-2.0, 0.4, 3.4);
    planter1.castShadow = true;
    houseGroup.add(planter1);

    const planterBush1 = new THREE.Mesh(planterBushGeo, treeLeavesMat);
    planterBush1.position.set(-2.0, 0.6, 3.4);
    houseGroup.add(planterBush1);

    const planter2 = new THREE.Mesh(planterGeo, planterMat);
    planter2.position.set(2.0, 0.4, 3.4);
    planter2.castShadow = true;
    houseGroup.add(planter2);

    const planterBush2 = new THREE.Mesh(planterBushGeo, treeLeavesMat);
    planterBush2.position.set(2.0, 0.6, 3.4);
    houseGroup.add(planterBush2);

    // Plaza benches
    const benchGroup = new THREE.Group();
    benchGroup.position.set(-2.8, 0.3, 0.8);
    const benchBase = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.15, 0.4), foundationMat);
    benchBase.position.y = 0.075;
    benchBase.castShadow = true;
    benchGroup.add(benchBase);
    const benchTop = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 0.35), woodMat);
    benchTop.position.y = 0.17;
    benchTop.castShadow = true;
    benchGroup.add(benchTop);
    houseGroup.add(benchGroup);

    // Concrete pathway/pavement tiles
    const tileMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.7 });
    const tileGeo = new THREE.BoxGeometry(1.4, 0.02, 0.6);
    for (let i = 0; i < 4; i++) {
      const tile = new THREE.Mesh(tileGeo, tileMat);
      tile.position.set(0, 0.31, 1.8 + i * 0.75);
      tile.receiveShadow = true;
      houseGroup.add(tile);
    }

    // C. TWIN TOWERS ARCHITECTURE
    const towersGroup = new THREE.Group();
    towersGroup.position.set(0, 0.3, 0);

    // --- TOWER A (Taller Tower - Left Side) ---
    const towerAGroup = new THREE.Group();
    towerAGroup.position.set(-1.3, 0, 0.2);

    const numAFloors = 7;
    const flHeight = 0.62;
    const towerAWidth = 2.4;
    const towerADepth = 2.4;

    // Tower A Concrete Central Core - Back side
    const coreAHeight = numAFloors * flHeight + 0.3;
    const coreAGeo = new THREE.BoxGeometry(0.8, coreAHeight, towerADepth - 0.2);
    const coreA = new THREE.Mesh(coreAGeo, wallAccentMat);
    coreA.position.set(-0.6, coreAHeight / 2, -0.1);
    coreA.castShadow = true;
    coreA.receiveShadow = true;
    towerAGroup.add(coreA);

    // Vertical design stripes on Core A
    const coreStripeA = new THREE.Mesh(new THREE.BoxGeometry(0.04, coreAHeight, 0.04), goldMat);
    coreStripeA.position.set(-1.01, coreAHeight / 2, 0);
    towerAGroup.add(coreStripeA);

    // Loop to build floors for Tower A
    for (let f = 0; f <= numAFloors; f++) {
      const isTop = f === numAFloors;
      const isOut = f === 3 || f === 5;
      const w = isOut ? towerAWidth + 0.4 : towerAWidth;
      const d = isOut ? towerADepth + 0.4 : towerADepth;

      // Slab Mesh
      const slabMesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), columnMat);
      slabMesh.position.set(0, f * flHeight, 0);
      slabMesh.castShadow = true;
      slabMesh.receiveShadow = true;
      towerAGroup.add(slabMesh);

      // Gold metallic edge band around slab
      const slabBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.02, d + 0.02), goldMat);
      slabBand.position.set(0, f * flHeight, 0);
      towerAGroup.add(slabBand);

      if (!isTop) {
        let selectedGlass = glassMatDefault;
        if (f % 3 === 0) selectedGlass = glassWarmMat;
        else if (f % 2 === 0) selectedGlass = glassDarkMat;

        const officeGlass = new THREE.Mesh(new THREE.BoxGeometry(towerAWidth - 0.1, flHeight - 0.06, towerADepth - 0.1), selectedGlass);
        officeGlass.position.set(0, f * flHeight + flHeight / 2, 0);
        towerAGroup.add(officeGlass);

        // Steel framing/mullions
        const frameV = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, flHeight - 0.06, 8), blackMetalMat);
        const fv1 = frameV.clone();
        fv1.position.set(towerAWidth / 2 - 0.05, f * flHeight + flHeight / 2, towerADepth / 2 - 0.05);
        towerAGroup.add(fv1);

        const fv2 = frameV.clone();
        fv2.position.set(-towerAWidth / 2 + 0.05, f * flHeight + flHeight / 2, towerADepth / 2 - 0.05);
        towerAGroup.add(fv2);

        const fv3 = frameV.clone();
        fv3.position.set(towerAWidth / 2 - 0.05, f * flHeight + flHeight / 2, -towerADepth / 2 + 0.05);
        towerAGroup.add(fv3);
      }
    }

    // Tower A Rooftop Penthouse & Iconic Spire
    const topAY = numAFloors * flHeight;
    const penthouseA = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 1.6), wallMainMat);
    penthouseA.position.set(0, topAY + 0.25, 0);
    penthouseA.castShadow = true;
    towerAGroup.add(penthouseA);

    // High Tech Spire
    const spireBase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 8), blackMetalMat);
    spireBase.position.set(0, topAY + 0.5, 0);
    towerAGroup.add(spireBase);

    const spireGeo = new THREE.CylinderGeometry(0.015, 0.04, 1.6, 8);
    const spire = new THREE.Mesh(spireGeo, goldMat);
    spire.position.set(0, topAY + 1.3, 0);
    spire.castShadow = true;
    towerAGroup.add(spire);

    // Pulsing Red Warning Light
    const beaconGeo = new THREE.SphereGeometry(0.05, 8, 8);
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(0, topAY + 2.1, 0);
    towerAGroup.add(beacon);

    const beaconLight = new THREE.PointLight(0xef4444, 1.5, 6);
    beaconLight.position.set(0, topAY + 2.1, 0);
    towerAGroup.add(beaconLight);


    // --- TOWER B (Shorter Tower - Right Side) ---
    const towerBGroup = new THREE.Group();
    towerBGroup.position.set(1.3, 0, -0.3);

    const numBFloors = 5;
    const towerBWidth = 2.0;
    const towerBDepth = 2.0;

    // Tower B Central Concrete Core
    const coreBHeight = numBFloors * flHeight + 0.3;
    const coreBGeo = new THREE.BoxGeometry(0.7, coreBHeight, towerBDepth - 0.2);
    const coreB = new THREE.Mesh(coreBGeo, wallAccentMat);
    coreB.position.set(0.5, coreBHeight / 2, -0.1);
    coreB.castShadow = true;
    coreB.receiveShadow = true;
    towerBGroup.add(coreB);

    // Loop to build floors for Tower B
    for (let f = 0; f <= numBFloors; f++) {
      const isTop = f === numBFloors;
      const w = towerBWidth;
      const d = towerBDepth;

      // Slab Mesh
      const slabMesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), columnMat);
      slabMesh.position.set(0, f * flHeight, 0);
      slabMesh.castShadow = true;
      slabMesh.receiveShadow = true;
      towerBGroup.add(slabMesh);

      // Gold band
      const slabBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.02, d + 0.02), goldMat);
      slabBand.position.set(0, f * flHeight, 0);
      towerBGroup.add(slabBand);

      if (!isTop) {
        let selectedGlass = glassMatDefault;
        if (f % 2 === 0) selectedGlass = glassWarmMat;
        else if (f === 3) selectedGlass = glassDarkMat;

        const officeGlass = new THREE.Mesh(new THREE.BoxGeometry(towerBWidth - 0.1, flHeight - 0.06, towerBDepth - 0.1), selectedGlass);
        officeGlass.position.set(0, f * flHeight + flHeight / 2, 0);
        towerBGroup.add(officeGlass);

        // Mullions
        const frameV = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, flHeight - 0.06, 8), blackMetalMat);
        const fv1 = frameV.clone();
        fv1.position.set(towerBWidth / 2 - 0.05, f * flHeight + flHeight / 2, towerBDepth / 2 - 0.05);
        towerBGroup.add(fv1);

        const fv2 = frameV.clone();
        fv2.position.set(-towerBWidth / 2 + 0.05, f * flHeight + flHeight / 2, towerBDepth / 2 - 0.05);
        towerBGroup.add(fv2);
      }
    }

    // Tower B Rooftop Sky Lounge & Heliport
    const topBY = numBFloors * flHeight;
    const skyLounge = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 1.4), wallMainMat);
    skyLounge.position.set(0, topBY + 0.25, 0);
    towerBGroup.add(skyLounge);

    // Small helipad on Tower B
    const helipad = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.02, 16), blackMetalMat);
    helipad.position.set(0, topBY + 0.51, 0);
    towerBGroup.add(helipad);

    const padH1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.01, 0.4), goldMat);
    padH1.position.set(-0.15, topBY + 0.53, 0);
    towerBGroup.add(padH1);

    const padH2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.01, 0.4), goldMat);
    padH2.position.set(0.15, topBY + 0.53, 0);
    towerBGroup.add(padH2);

    const padHCross = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.01, 0.08), goldMat);
    padHCross.position.set(0, topBY + 0.53, 0);
    towerBGroup.add(padHCross);


    // --- SKYBRIDGE CONNECTOR ---
    const bridgeHeight = 4 * flHeight + flHeight / 2;
    const bridgeLength = 1.0;
    const bridgeGeo = new THREE.BoxGeometry(bridgeLength, 0.45, 0.7);
    const bridgeGlass = new THREE.Mesh(bridgeGeo, glassWarmMat);
    bridgeGlass.position.set(0, bridgeHeight, -0.05);
    
    // Bridge metal framing
    const bridgeFrameB = new THREE.Mesh(new THREE.BoxGeometry(bridgeLength, 0.04, 0.72), blackMetalMat);
    bridgeFrameB.position.set(0, bridgeHeight - 0.23, -0.05);
    towersGroup.add(bridgeFrameB);

    const bridgeFrameT = new THREE.Mesh(new THREE.BoxGeometry(bridgeLength, 0.04, 0.72), blackMetalMat);
    bridgeFrameT.position.set(0, bridgeHeight + 0.23, -0.05);
    towersGroup.add(bridgeFrameT);

    const bridgeGoldRail = new THREE.Mesh(new THREE.BoxGeometry(bridgeLength, 0.02, 0.02), goldMat);
    bridgeGoldRail.position.set(0, bridgeHeight, 0.31);
    towersGroup.add(bridgeGoldRail);

    towersGroup.add(bridgeGlass);


    // --- DOUBLE-HEIGHT GRAND ENTRANCE LOBBY ---
    const lobbyWidth = 4.2;
    const lobbyHeight = flHeight * 1.5;
    const lobbyGeo = new THREE.BoxGeometry(lobbyWidth, lobbyHeight, 1.8);
    const lobbyGlass = new THREE.Mesh(lobbyGeo, glassWarmMat);
    lobbyGlass.position.set(0, lobbyHeight / 2, 0.4);
    towersGroup.add(lobbyGlass);

    // Grand Entrance Canopy
    const canopyGeo = new THREE.BoxGeometry(lobbyWidth + 0.4, 0.08, 1.2);
    const canopy = new THREE.Mesh(canopyGeo, blackMetalMat);
    canopy.position.set(0, lobbyHeight, 1.4);
    canopy.castShadow = true;
    towersGroup.add(canopy);

    const canopyTrim = new THREE.Mesh(new THREE.BoxGeometry(lobbyWidth + 0.44, 0.04, 1.24), goldMat);
    canopyTrim.position.set(0, lobbyHeight, 1.4);
    towersGroup.add(canopyTrim);

    // Support columns
    const colGeo = new THREE.CylinderGeometry(0.04, 0.04, lobbyHeight, 8);
    const col1 = new THREE.Mesh(colGeo, goldMat);
    col1.position.set(-lobbyWidth / 2 - 0.1, lobbyHeight / 2, 1.8);
    col1.castShadow = true;
    towersGroup.add(col1);

    const col2 = new THREE.Mesh(colGeo, goldMat);
    col2.position.set(lobbyWidth / 2 + 0.1, lobbyHeight / 2, 1.8);
    col2.castShadow = true;
    towersGroup.add(col2);

    // Double glass doors
    const entryDoors = new THREE.Mesh(new THREE.BoxGeometry(1.4, lobbyHeight * 0.8, 0.05), woodMat);
    entryDoors.position.set(0, lobbyHeight * 0.4, 1.31);
    entryDoors.castShadow = true;
    towersGroup.add(entryDoors);


    // Add Towers to main group
    towersGroup.add(towerAGroup);
    towersGroup.add(towerBGroup);
    houseGroup.add(towersGroup);

    // H. Plaza Landscaping Elements (Bushes/Trees)
    const bushGeo = new THREE.DodecahedronGeometry(0.35, 1);
    const bushMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e, // Teal foliage
      roughness: 0.9,
    });
    
    const bush1 = new THREE.Mesh(bushGeo, bushMat);
    bush1.position.set(-3.2, 0.4, 1.8);
    bush1.castShadow = true;
    houseGroup.add(bush1);

    const bush2 = new THREE.Mesh(bushGeo, bushMat);
    bush2.scale.set(0.7, 0.8, 0.7);
    bush2.position.set(-3.5, 0.35, 1.2);
    bush2.castShadow = true;
    houseGroup.add(bush2);

    const bush3 = new THREE.Mesh(bushGeo, bushMat);
    bush3.scale.set(1.2, 1.1, 1.2);
    bush3.position.set(3.4, 0.45, -2.2);
    bush3.castShadow = true;
    houseGroup.add(bush3);

    // Modern Stylized Architectural Tree
    const treeGroup = new THREE.Group();
    const trunkGeo = new THREE.CylinderGeometry(0.05, 0.08, 2.2, 8);
    const trunk = new THREE.Mesh(trunkGeo, woodMat);
    trunk.position.y = 1.1;
    trunk.castShadow = true;
    treeGroup.add(trunk);

    const leavesGeo = new THREE.SphereGeometry(0.55, 8, 8);
    const leafPositions = [
      [0, 2.0, 0, 1.0],
      [0.25, 2.3, 0.1, 0.85],
      [-0.2, 2.2, -0.15, 0.8],
      [0.05, 2.5, -0.05, 0.65]
    ];
    leafPositions.forEach(([x, y, z, scale]) => {
      const leaves = new THREE.Mesh(leavesGeo, treeLeavesMat);
      leaves.position.set(x, y, z);
      leaves.scale.set(scale, scale, scale);
      leaves.castShadow = true;
      treeGroup.add(leaves);
    });
    treeGroup.position.set(3.2, 0.3, 2.4);
    houseGroup.add(treeGroup);

    // Adjust group position slightly to center it
    houseGroup.position.y = -2.2; // Lowered further because the tower structure is majestically taller
    scene.add(houseGroup);

    // 7. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Slow auto-rotation when user is not actively interacting
      if (!isDragging.current) {
        houseGroup.rotation.y += 0.003;
      }

      // Smooth pulsing intensity on internal lights
      const elapsed = clock.getElapsedTime();
      houseInternalLight.intensity = 1.2 + Math.sin(elapsed * 2) * 0.4;

      // Pulsing red aviation warning beacon on tower spire
      const isBeaconOn = Math.floor(elapsed * 2.5) % 2 === 0;
      if (beaconLight) {
        beaconLight.intensity = isBeaconOn ? 1.8 : 0;
      }
      if (beaconMat) {
        beaconMat.emissiveIntensity = isBeaconOn ? 2.0 : 0.1;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // 8. Resize Handler with ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="house-3d-canvas"
      style={{
        width: '100%',
        height: '100%',
        minHeight: '400px',
        position: 'relative',
        cursor: 'grab',
      }}
    />
  );
}
