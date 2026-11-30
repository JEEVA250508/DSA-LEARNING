import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, Box } from 'lucide-react';
import { VizFrame } from './Visualizer2D';
import { VisualizationConfig } from '../../types/dsa';

interface Visualizer3DProps {
  config: VisualizationConfig;
  frame?: VizFrame;
  accentColor?: string;
}

interface NodeInspection {
  index: number;
  value: number | string;
  address: string;
  state: string;
}

const _targetPos = new THREE.Vector3();
const _targetScale = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function Visualizer3D({
  config,
  frame,
  accentColor = '#ea580c',
}: Visualizer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [exploded, setExploded] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<'iso' | 'front' | 'top'>('iso');
  const [selectedNode, setSelectedNode] = useState<NodeInspection | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const frameRef = useRef<VizFrame | undefined>(frame);
  const explodedRef = useRef(exploded);
  const presetRef = useRef(cameraPreset);
  const presetChangedRef = useRef(false);
  const accentColorRef = useRef(accentColor);

  useEffect(() => {
    frameRef.current = frame;
  }, [frame]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    accentColorRef.current = accentColor;
  }, [accentColor]);

  const handlePreset = (preset: 'iso' | 'front' | 'top') => {
    setCameraPreset(preset);
    presetRef.current = preset;
    presetChangedRef.current = true;
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 360;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09090d);
    scene.fog = new THREE.FogExp2(0x09090d, 0.032);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 5.8, 10.5);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 4;
    controls.maxDistance = 20;
    controls.target.set(0, 1.0, 0);

    controls.addEventListener('start', () => {
      presetChangedRef.current = false;
    });

    // 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x94a3b8, 0x18181b, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e6, 1.85);
    keyLight.position.set(6, 11, 7);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const accentThree = new THREE.Color(accentColorRef.current);
    const dimAccentThree = accentThree.clone().multiplyScalar(0.28);
    const activePillarThree = accentThree.clone().multiplyScalar(0.65);

    const rimLight = new THREE.DirectionalLight(accentThree, 1.35);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    // Stage floor & grid
    const floorGeo = new THREE.PlaneGeometry(40, 40);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b10,
      roughness: 0.85,
      metalness: 0.2,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);

    const gridHelper = new THREE.GridHelper(24, 24, accentThree.getHex(), 0x22222b);
    gridHelper.position.y = 0;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.35;
    scene.add(gridHelper);

    // Composite 3D Data Node Groups (3+ distinct parts per unit)
    const activeValues = frameRef.current?.values ?? config.initialData;
    const count = activeValues.length;
    const spacing = 1.65;
    const startX = -((count - 1) * spacing) / 2;

    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x16161e,
      roughness: 0.72,
      metalness: 0.35,
    });
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0x3f3f46,
      roughness: 0.28,
      metalness: 0.88,
    });

    const nodeGroups: THREE.Group[] = [];
    const hitMeshes: THREE.Mesh[] = [];
    const pillarMeshes: THREE.Mesh[] = [];
    const capMeshes: THREE.Mesh[] = [];
    const pillarMaterials: THREE.MeshPhysicalMaterial[] = [];
    const capMaterials: THREE.MeshStandardMaterial[] = [];

    const baseGeo = new THREE.BoxGeometry(1.18, 0.22, 1.18);
    const collarGeo = new THREE.CylinderGeometry(0.46, 0.52, 0.12, 20);
    const pillarGeo = new THREE.BoxGeometry(0.84, 1, 0.84);
    const capGeo = new THREE.BoxGeometry(0.9, 0.14, 0.9);
    const connectorGeo = new THREE.CylinderGeometry(0.035, 0.035, spacing - 1.1, 8);
    connectorGeo.rotateZ(Math.PI / 2);

    for (let i = 0; i < count; i++) {
      const group = new THREE.Group();
      group.position.set(startX + i * spacing, 0, 0);

      // Part 1: Machined obsidian base pedestal (bottom-center grounded)
      const base = new THREE.Mesh(baseGeo, pedestalMat);
      base.position.y = 0.11;
      base.castShadow = !isSoftwareGl;
      base.receiveShadow = !isSoftwareGl;
      group.add(base);

      // Part 2: Brushed steel collar ring
      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.position.y = 0.28;
      group.add(collar);

      // Part 3: Value pillar with clearcoat
      const pillarMat = new THREE.MeshPhysicalMaterial({
        color: 0x262632,
        roughness: 0.32,
        metalness: 0.55,
        clearcoat: 0.75,
        clearcoatRoughness: 0.2,
      });
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.castShadow = !isSoftwareGl;
      pillar.userData = { index: i };
      pillar.layers.enable(1);
      group.add(pillar);

      // Part 4: Accent cap crown
      const capMat = new THREE.MeshStandardMaterial({
        color: accentThree,
        roughness: 0.25,
        metalness: 0.7,
        emissive: dimAccentThree,
        emissiveIntensity: 0.4,
      });
      const cap = new THREE.Mesh(capGeo, capMat);
      group.add(cap);

      // Connector beam between adjacent blocks
      if (i < count - 1) {
        const beam = new THREE.Mesh(connectorGeo, collarMat);
        beam.position.set(spacing / 2, 0.11, 0);
        group.add(beam);
      }

      scene.add(group);
      nodeGroups.push(group);
      hitMeshes.push(pillar);
      pillarMeshes.push(pillar);
      capMeshes.push(cap);
      pillarMaterials.push(pillarMat);
      capMaterials.push(capMat);
    }

    // Raycasting
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let lastRaycast = 0;

    const getIntersects = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObjects(hitMeshes, false);
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRaycast < 45) return;
      lastRaycast = now;
      const hits = getIntersects(e);
      if (hits.length > 0) {
        setHoveredIndex(hits[0].object.userData.index as number);
      } else {
        setHoveredIndex(null);
      }
    };

    const onPointerClick = (e: PointerEvent) => {
      const hits = getIntersects(e);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.index as number;
        const cur = frameRef.current;
        const vals = cur?.values ?? config.initialData;
        const label = cur?.labels ? cur.labels[idx] : vals[idx];
        const isActive = cur?.activeIndices.includes(idx);
        const isFound = cur?.foundIndex === idx;
        const isSorted = cur?.sortedIndices?.includes(idx);
        setSelectedNode({
          index: idx,
          value: label,
          address: `0x${(0x100 + idx * 4).toString(16).toUpperCase()}`,
          state: isFound ? 'Matched' : isActive ? 'Active Pointer' : isSorted ? 'Sorted' : 'Idle',
        });
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onPointerClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const cur = frameRef.current;
      const vals = cur?.values ?? config.initialData;
      const maxV = Math.max(...vals, 1);

      // Smooth camera preset transition
      if (presetChangedRef.current) {
        if (presetRef.current === 'iso') _targetPos.set(0, 5.8, 10.5);
        else if (presetRef.current === 'front') _targetPos.set(0, 2.2, 11.2);
        else _targetPos.set(0, 12.2, 0.8);

        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 5, delta);
        if (camera.position.distanceTo(_targetPos) < 0.05) {
          presetChangedRef.current = false;
        }
      }

      // Animate 3D pillars and exploded elevation smoothly
      for (let i = 0; i < nodeGroups.length; i++) {
        const val = vals[i] ?? 10;
        const targetH = Math.max(0.65, (val / maxV) * 3.1);
        const pillar = pillarMeshes[i];
        const cap = capMeshes[i];
        const pMat = pillarMaterials[i];
        const cMat = capMaterials[i];

        const curH = pillar.scale.y;
        const nextH = THREE.MathUtils.damp(curH, targetH, 7, delta);
        _targetScale.set(1, nextH, 1);
        pillar.scale.copy(_targetScale);

        const lift = explodedRef.current * 0.65;
        pillar.position.y = 0.34 + lift * 0.4 + nextH / 2;
        cap.position.y = 0.34 + lift * 1.1 + nextH + 0.09;

        const isFound = cur?.foundIndex === i;
        const isActive = cur?.activeIndices.includes(i);
        const isCompare = cur?.compareIndices?.includes(i);
        const isSorted = cur?.sortedIndices?.includes(i);

        if (isFound) {
          pMat.color.setHex(0x059669);
          cMat.color.setHex(0x34d399);
          cMat.emissive.setHex(0x065f46);
          cMat.emissiveIntensity = 0.9;
        } else if (isActive) {
          pMat.color.copy(activePillarThree);
          cMat.color.copy(accentThree);
          cMat.emissive.copy(dimAccentThree);
          cMat.emissiveIntensity = 1.05;
        } else if (isCompare) {
          pMat.color.setHex(0xb45309);
          cMat.color.setHex(0xfbbf24);
          cMat.emissive.setHex(0x78350f);
          cMat.emissiveIntensity = 0.7;
        } else if (isSorted) {
          pMat.color.copy(dimAccentThree);
          cMat.color.copy(accentThree);
          cMat.emissive.copy(dimAccentThree);
          cMat.emissiveIntensity = 0.4;
        } else {
          pMat.color.setHex(0x272732);
          cMat.color.copy(accentThree);
          cMat.emissive.copy(dimAccentThree);
          cMat.emissiveIntensity = 0.25;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onPointerClick);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();

      baseGeo.dispose();
      collarGeo.dispose();
      pillarGeo.dispose();
      capGeo.dispose();
      connectorGeo.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      pedestalMat.dispose();
      collarMat.dispose();
      pillarMaterials.forEach((m) => m.dispose());
      capMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [config]);

  if (webglError) {
    return (
      <div className="flex h-[320px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0d0d12] p-6 text-center">
        <Box className="mb-2 h-8 w-8 lp-text" />
        <p className="text-sm font-semibold text-white">3D WebGL Viewport Unavailable</p>
        <p className="mt-1 text-xs text-zinc-400">
          Your browser hardware context is suspended. Use the interactive 2D visualization above.
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#09090d]">
      {/* Minimal Top-Left Spec Label */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-3">
        <span className="font-display text-xs font-semibold tracking-wide text-zinc-200">
          3D Spatial Memory View
        </span>
        <span className="text-zinc-600">·</span>
        <span className="text-xs text-zinc-400">
          {hoveredIndex !== null
            ? `Inspecting slot [${hoveredIndex}]`
            : 'Drag to orbit · Click any 3D block'}
        </span>
      </div>

      {/* Selected 3D Object Readout */}
      {selectedNode && (
        <div className="absolute right-4 top-4 z-10 rounded-lg border bg-[#0f0f15]/95 px-3.5 py-2 text-xs lp-soft-box">
          <div className="font-mono font-semibold text-white tabular-nums">
            Slot [{selectedNode.index}] = {selectedNode.value}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-zinc-400 tabular-nums">
            Addr {selectedNode.address} · {selectedNode.state}
          </div>
        </div>
      )}

      {/* Isolated 3D WebGL Mount Container */}
      <div
        ref={containerRef}
        data-cursor="viz-3d"
        className="h-[360px] w-full sm:h-[400px]"
      />

      {/* Collapsible Bottom Control Dock (Zero Center Occlusion, No backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex flex-col items-center px-3">
        <button
          type="button"
          onClick={() => setDockCollapsed((c) => !c)}
          className="pointer-events-auto mb-1.5 flex items-center gap-1 rounded-t-lg border border-b-0 border-white/15 bg-[#121218]/95 px-3 py-1 text-[11px] font-medium text-zinc-300 transition hover:text-white"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5 lp-text" /> Show 3D Controls
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5 lp-text" /> Hide Controls
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 rounded-xl border border-white/15 bg-[#121218]/95 px-4 py-2 text-xs shadow-2xl">
            <label className="flex items-center gap-2 text-zinc-300">
              <span className="whitespace-nowrap">Explode Layers</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={exploded}
                onChange={(e) => setExploded(Number(e.target.value))}
                className="w-24 lp-range"
              />
            </label>

            <span className="hidden h-4 w-px bg-white/10 sm:inline-block" />

            <div className="flex items-center gap-1">
              {(['iso', 'front', 'top'] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePreset(preset)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition whitespace-nowrap shrink-0 ${
                    cameraPreset === preset
                      ? 'lp-btn'
                      : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                  }`}
                >
                  {preset === 'iso' ? '3D Orbit' : preset}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setExploded(0);
                setSelectedNode(null);
                handlePreset('iso');
              }}
              className="flex items-center gap-1 rounded-md border border-white/10 px-2.5 py-1 text-xs text-zinc-300 transition lp-border-hover hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3 w-3" /> Reset View
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
